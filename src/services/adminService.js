/**
 * Implements admin-facing changes to fictional browser demo records; client-side role checks are only preview behavior, not secure admin authorization.
 */
import {
  createDemoId,
  getCurrentDemoUser,
  publicDemoUser,
  readCollection,
  writeCollection,
} from "./demoStore";
import { loadLocalFile } from "./localFiles";

function requireAdmin() {
  const user = getCurrentDemoUser();
  if (!user || user.role !== "admin" || user.account_status !== "active")
    throw new Error("Admin demo account required.");
  return user;
}

function notify(userId, title, body, link_path = null) {
  const notices = readCollection("notifications");
  writeCollection("notifications", [
    {
      id: createDemoId("notification"),
      user_id: userId,
      title,
      body,
      link_path,
      read_at: null,
      created_at: new Date().toISOString(),
      demoOnly: true,
    },
    ...notices,
  ]);
}

export async function getAdminOverview() {
  requireAdmin();
  const users = readCollection("users");
  const ngos = readCollection("ngos");
  const donations = readCollection("donations");
  const activity = donations
    .flatMap((donation) =>
      donation.history.map((event) => ({
        ...event,
        donation_id: donation.id,
        donations: { item_name: donation.item_name },
      })),
    )
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .slice(0, 8);
  return {
    donors: users.filter((user) => user.role === "donor").length,
    ngos: ngos.length,
    pendingNgos: ngos.filter((ngo) => ngo.verification_status === "pending")
      .length,
    donations: donations.length,
    collected: donations.filter((item) => item.status === "collected").length,
    distributed: donations.filter((item) => item.status === "distributed")
      .length,
    completed: donations.filter((item) => item.status === "completed").length,
    activity,
  };
}

export async function getUsers() {
  requireAdmin();
  return readCollection("users")
    .map(publicDemoUser)
    .sort((a, b) => b.id.localeCompare(a.id));
}

export async function setAccountStatus(userId, status) {
  const actor = requireAdmin();
  if (!new Set(["active", "suspended"]).has(status))
    throw new Error("Choose a valid account status.");
  if (actor.id === userId && status === "suspended")
    throw new Error("You cannot suspend your own demo admin account.");
  const users = readCollection("users");
  if (!users.some((user) => user.id === userId))
    throw new Error("Demo user was not found.");
  writeCollection(
    "users",
    users.map((user) =>
      user.id === userId ? { ...user, account_status: status } : user,
    ),
  );
  notify(
    userId,
    "Demo account status changed",
    `Your demo account is now ${status}.`,
  );
}

export async function getNGOVerificationRequests() {
  requireAdmin();
  const ngos = readCollection("ngos").sort((a, b) =>
    b.created_at.localeCompare(a.created_at),
  );
  const reviews = readCollection("ngoReviews");
  const documents = readCollection("verificationDocuments");
  return Promise.all(
    ngos.map(async (ngo) => {
      const files = await Promise.all(
        documents
          .filter((doc) => doc.ngo_id === ngo.id)
          .map(async (doc) => ({
            ...doc,
            url: (await loadLocalFile(doc.storage_path))?.url || "",
          })),
      );
      return {
        ...ngo,
        documents: files,
        latestReview:
          reviews.find((review) => review.ngo_id === ngo.id) ?? null,
      };
    }),
  );
}

export async function reviewNGO(ngoId, status, note) {
  const actor = requireAdmin();
  if (!new Set(["approved", "rejected", "suspended"]).has(status))
    throw new Error("Choose a valid verification action.");
  if (status === "rejected" && (note?.trim().length ?? 0) < 5)
    throw new Error("Add a rejection reason of at least five characters.");
  const ngos = readCollection("ngos");
  const ngo = ngos.find((item) => item.id === ngoId);
  if (!ngo) throw new Error("Organization was not found.");
  const updated = {
    ...ngo,
    verification_status: status,
    verification_note: note?.trim() || "",
    verified_at: status === "approved" ? new Date().toISOString() : null,
  };
  writeCollection(
    "ngos",
    ngos.map((item) => (item.id === ngoId ? updated : item)),
  );
  const reviews = readCollection("ngoReviews");
  writeCollection("ngoReviews", [
    {
      id: createDemoId("ngo-review"),
      ngo_id: ngoId,
      reviewed_by: actor.id,
      status,
      note: note?.trim() || "",
      created_at: new Date().toISOString(),
      demoOnly: true,
    },
    ...reviews,
  ]);
  const ngoUser = readCollection("users").find((user) => user.ngo_id === ngoId);
  if (ngoUser)
    notify(
      ngoUser.id,
      "Organization review updated",
      note?.trim() || `Demo review status: ${status}.`,
      "/ngo/profile",
    );
}

export async function getAllDonations() {
  requireAdmin();
  const ngos = readCollection("ngos");
  return readCollection("donations")
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .slice(0, 500)
    .map((item) => ({
      ...item,
      ngos: ngos.find((ngo) => ngo.id === item.ngo_id)
        ? { name: ngos.find((ngo) => ngo.id === item.ngo_id).name }
        : null,
    }));
}

export async function getCategories() {
  requireAdmin();
  return readCollection("categories").sort((a, b) =>
    a.name.localeCompare(b.name),
  );
}

export async function saveCategory(values, id) {
  requireAdmin();
  const rows = readCollection("categories");
  const payload = {
    name: values.name.trim(),
    slug: values.slug.trim().toLowerCase(),
    description: values.description.trim(),
    active: Boolean(values.active),
  };
  if (!payload.name || !payload.slug)
    throw new Error("Category name and slug are required.");
  if (rows.some((item) => item.slug === payload.slug && item.id !== id))
    throw new Error("That category slug already exists.");
  if (id && !rows.some((item) => item.id === id))
    throw new Error("Category was not found.");
  const result = id
    ? { ...rows.find((item) => item.id === id), ...payload }
    : {
        id: createDemoId("category"),
        ...payload,
        created_at: new Date().toISOString(),
        demoOnly: true,
      };
  writeCollection(
    "categories",
    id
      ? rows.map((item) => (item.id === id ? result : item))
      : [...rows, result],
  );
  return result;
}

export async function deleteCategory(id) {
  requireAdmin();
  const rows = readCollection("categories");
  if (!rows.some((item) => item.id === id))
    throw new Error("Category was not found.");
  writeCollection(
    "categories",
    rows.filter((item) => item.id !== id),
  );
}
