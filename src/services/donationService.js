/**
 * Implements local demo donation reads, creation, image metadata, pickup scheduling, status transitions, history, statistics, and notifications.
 */
import {
  createDemoId,
  getCurrentDemoUser,
  readCollection,
  writeCollection,
} from "./demoStore";
import { deleteLocalFile, loadLocalFile, saveLocalFile } from "./localFiles";

const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
// Allow-list of valid next states; service actions cannot skip required donation milestones.
const transitionMap = {
  pending: ["accepted", "rejected", "cancelled"],
  accepted: ["pickup_scheduled", "cancelled"],
  pickup_scheduled: ["collected", "cancelled"],
  collected: ["distributed"],
  distributed: ["completed"],
};

// Demo-only role check. Browser data is user-controlled, so this is not production authorization.
function requireActor(role) {
  const user = getCurrentDemoUser();
  if (!user) throw new Error("Sign in to continue.");
  if (role && user.role !== role && user.role !== "admin")
    throw new Error(`This action is available to ${role} demo accounts.`);
  if (user.account_status !== "active")
    throw new Error("This demo account is suspended.");
  return user;
}

function addNotification(userId, title, body, linkPath) {
  const rows = readCollection("notifications");
  writeCollection("notifications", [
    {
      id: createDemoId("notification"),
      user_id: userId,
      title,
      body,
      link_path: linkPath,
      read_at: null,
      created_at: new Date().toISOString(),
      demoOnly: true,
    },
    ...rows,
  ]);
}

function enrich(donation) {
  const ngo = readCollection("ngos").find(
    (item) => item.id === donation.ngo_id,
  );
  return {
    ...donation,
    ngos: ngo ? { id: ngo.id, name: ngo.name, city: ngo.city } : null,
  };
}

export async function getActiveCategories() {
  return readCollection("categories")
    .filter((item) => item.active)
    .sort((a, b) => a.name.localeCompare(b.name));
}

export async function getMyDonations() {
  const user = requireActor("donor");
  return readCollection("donations")
    .filter((item) => item.donor_id === user.id)
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .map(enrich);
}

export async function getDonorStats() {
  const donations = await getMyDonations();
  return donations.reduce(
    (stats, donation) => {
      stats.total += 1;
      stats.items += donation.quantity;
      if (["pending", "accepted", "pickup_scheduled"].includes(donation.status))
        stats.active += 1;
      if (["collected", "distributed", "completed"].includes(donation.status))
        stats.handedOff += 1;
      if (donation.status === "completed") stats.completed += 1;
      return stats;
    },
    { total: 0, items: 0, active: 0, handedOff: 0, completed: 0 },
  );
}

export async function getDonationDetails(donationId) {
  const actor = requireActor();
  const donation = readCollection("donations").find(
    (item) => item.id === donationId,
  );
  const actorNgo = actor.ngo_id;
  if (
    !donation ||
    (actor.role === "donor" && donation.donor_id !== actor.id) ||
    (actor.role === "ngo" && donation.ngo_id !== actorNgo) ||
    !["donor", "ngo", "admin"].includes(actor.role)
  )
    throw new Error("This donation could not be found for your demo account.");
  const images = await Promise.all(
    (donation.images ?? []).map(async (image) => {
      const file = await loadLocalFile(image.storage_path);
      return { ...image, url: file?.url || "" };
    }),
  );
  return {
    ...enrich(donation),
    pickupRequest: donation.pickupRequest ?? null,
    history: donation.history ?? [],
    images,
  };
}

// Check the demo actor, uploaded file limits, and selected approved partner before creating records.
export async function createDonation(payload, files = []) {
  const user = requireActor("donor");
  if (files.length > 5) throw new Error("Choose no more than five images.");
  for (const file of files) {
    if (!ALLOWED_TYPES.has(file.type))
      throw new Error("Images must be JPG, PNG, or WebP.");
    if (file.size > MAX_IMAGE_BYTES)
      throw new Error("Each image must be 10 MB or smaller.");
  }
  const organizations = readCollection("ngos");
  const ngo = payload.ngo_id
    ? organizations.find(
        (item) =>
          item.id === payload.ngo_id && item.verification_status === "approved",
      )
    : null;
  if (payload.ngo_id && !ngo)
    throw new Error("Choose an approved demo organization.");
  const now = new Date().toISOString();
  const id = createDemoId("donation");
  const donation = {
    id,
    donor_id: user.id,
    ngo_id: ngo?.id ?? null,
    item_name: payload.item_name.trim(),
    category: payload.category,
    condition: payload.condition,
    quantity: Number(payload.quantity),
    description: payload.description.trim(),
    pickup_address: payload.pickup_address.trim(),
    pickup_city: payload.pickup_city.trim(),
    pickup_postal_code: payload.pickup_postal_code?.trim() || "",
    status: "pending",
    created_at: now,
    pickupRequest: {
      id: createDemoId("pickup"),
      requested_at: payload.requested_at,
      scheduled_at: null,
      donor_note: payload.pickup_note?.trim() || "",
    },
    images: [],
    history: [
      {
        id: createDemoId("history"),
        from_status: null,
        to_status: "pending",
        note: "Donation request submitted",
        created_at: now,
      },
    ],
    demoOnly: true,
  };
  // Collect stored image references so the donation can attach them after every file is saved.
  const storedImages = [];
  // Save blobs first; if a later write fails, remove earlier blobs to avoid orphan files.
  try {
    for (const file of files) {
      const storage_path = createDemoId("file");
      await saveLocalFile(storage_path, file);
      storedImages.push({
        id: createDemoId("image"),
        storage_path,
        created_at: now,
        name: file.name,
      });
    }
  } catch (cause) {
    await Promise.all(
      storedImages.map((image) =>
        deleteLocalFile(image.storage_path).catch(() => {}),
      ),
    );
    throw new Error(`Local demo image storage failed: ${cause.message}`, {
      cause,
    });
  }
  donation.images = storedImages;
  writeCollection("donations", [donation, ...readCollection("donations")]);
  if (ngo)
    addNotification(
      readCollection("users").find((item) => item.ngo_id === ngo.id)?.id,
      "New donation request",
      `${donation.item_name} is ready for review.`,
      `/ngo/requests/${id}`,
    );
  return { id };
}

export async function getNGODonations(ngoId, { status, limit } = {}) {
  const actor = requireActor("ngo");
  if (actor.role !== "admin" && actor.ngo_id !== ngoId)
    throw new Error("You cannot view requests for another demo organization.");
  let rows = readCollection("donations")
    .filter((item) => item.ngo_id === ngoId)
    .sort((a, b) => b.created_at.localeCompare(a.created_at));
  if (status) rows = rows.filter((item) => item.status === status);
  if (limit) rows = rows.slice(0, limit);
  return rows.map((item) => ({
    ...item,
    pickup_requests: item.pickupRequest ? [item.pickupRequest] : [],
  }));
}

// Apply an allowed transition, append a history entry, and notify the donor.
export async function updateDonationStatus(donationId, status, note = null) {
  const actor = requireActor();
  const rows = readCollection("donations");
  const item = rows.find((row) => row.id === donationId);
  if (!item) throw new Error("Donation was not found.");
  if (
    actor.role !== "admin" &&
    (actor.role !== "ngo" || actor.ngo_id !== item.ngo_id)
  )
    throw new Error("You cannot update this donation from your demo account.");
  if (!transitionMap[item.status]?.includes(status))
    throw new Error(
      `The demo status cannot move from ${item.status.replaceAll("_", " ")} to ${status.replaceAll("_", " ")}.`,
    );
  const now = new Date().toISOString();
  const updated = {
    ...item,
    status,
    updated_at: now,
    history: [
      ...(item.history ?? []),
      {
        id: createDemoId("history"),
        from_status: item.status,
        to_status: status,
        note: note?.trim() || "",
        created_at: now,
      },
    ],
  };
  writeCollection(
    "donations",
    rows.map((row) => (row.id === donationId ? updated : row)),
  );
  addNotification(
    item.donor_id,
    "Donation status updated",
    note?.trim() || `Your donation is now ${status.replaceAll("_", " ")}.`,
    `/donor/donations/${donationId}`,
  );
}

export async function scheduleDonationPickup(
  donationId,
  scheduledAt,
  note = null,
) {
  const actor = requireActor("ngo");
  const rows = readCollection("donations");
  const item = rows.find((row) => row.id === donationId);
  if (!item || actor.ngo_id !== item.ngo_id)
    throw new Error("You cannot schedule this demo donation.");
  if (item.status !== "accepted")
    throw new Error("Only accepted donations can be scheduled.");
  if (!scheduledAt || new Date(scheduledAt) <= new Date())
    throw new Error("Choose a future collection time.");
  item.pickupRequest = {
    ...(item.pickupRequest ?? {}),
    scheduled_at: scheduledAt,
    donor_note: note?.trim() || item.pickupRequest?.donor_note || "",
  };
  writeCollection("donations", rows);
  await updateDonationStatus(donationId, "pickup_scheduled", note);
  addNotification(
    item.donor_id,
    "Pickup scheduled",
    "A collection time was set for your donation.",
    `/donor/donations/${donationId}`,
  );
}

export async function changePickupPreference(
  donationId,
  requestedAt,
  note = null,
) {
  const actor = requireActor("donor");
  const rows = readCollection("donations");
  const item = rows.find(
    (row) => row.id === donationId && row.donor_id === actor.id,
  );
  if (!item || !["pending", "accepted"].includes(item.status))
    throw new Error("You cannot update this pickup preference.");
  if (!requestedAt || new Date(requestedAt) <= new Date())
    throw new Error("Choose a future preferred time.");
  item.pickupRequest = {
    ...(item.pickupRequest ?? {}),
    requested_at: requestedAt,
    donor_note: note?.trim() || "",
  };
  writeCollection("donations", rows);
  const ngoUser = readCollection("users").find(
    (user) => user.ngo_id === item.ngo_id,
  );
  if (ngoUser)
    addNotification(
      ngoUser.id,
      "Pickup preference updated",
      "A donor updated their preferred collection time.",
      `/ngo/requests/${donationId}`,
    );
}

export async function getNGOStats(ngoId) {
  const donations = await getNGODonations(ngoId);
  return donations.reduce(
    (stats, donation) => {
      stats.total += 1;
      stats[donation.status] = (stats[donation.status] ?? 0) + 1;
      return stats;
    },
    { total: 0 },
  );
}
