/**
 * Seeds fictional preview records and provides the localStorage read/write, session, ID, and reset helpers shared by demo services. Browser storage is not secure production authentication or a backend.
 */
import { categories as seededCategories } from "../data/categories";
import { donations as seededDonations } from "../data/donations";
import { ngos as seededNgos } from "../data/ngos";
import { notifications as seededNotifications } from "../data/notifications";
import { users as seededUsers } from "../data/users";

const KEYS = {
  users: "shareat.demo.users",
  ngos: "shareat.demo.ngos",
  donations: "shareat.demo.donations",
  categories: "shareat.demo.categories",
  notifications: "shareat.demo.notifications",
  beneficiaries: "shareat.demo.beneficiaries",
  reports: "shareat.demo.reports",
  verificationDocuments: "shareat.demo.verificationDocuments",
  ngoReviews: "shareat.demo.ngoReviews",
  session: "shareat.demo.session",
};

// Fictional preview records are cloned into localStorage the first time a collection is read.
const seeds = {
  users: seededUsers,
  ngos: seededNgos,
  donations: seededDonations,
  categories: seededCategories,
  notifications: seededNotifications,
  beneficiaries: [
    {
      id: "demo-beneficiary-1",
      ngo_id: "demo-ngo-udaan",
      display_name: "Sample household A",
      household_size: 4,
      notes: "Fictional beneficiary record for interface preview.",
      created_at: "2026-11-01T09:00:00.000Z",
      demoOnly: true,
    },
    {
      id: "demo-beneficiary-2",
      ngo_id: "demo-ngo-udaan",
      display_name: "Sample household B",
      household_size: 2,
      notes: "Fictional beneficiary record for interface preview.",
      created_at: "2026-11-03T09:00:00.000Z",
      demoOnly: true,
    },
  ],
  reports: [
    {
      id: "demo-report-1",
      reporter_id: "demo-donor-1",
      donation_id: "demo-donation-1001",
      ngo_id: null,
      subject: "Sample report for review",
      description:
        "This is illustrative report content used to preview the admin screen.",
      status: "open",
      admin_note: null,
      created_at: "2026-11-18T09:00:00.000Z",
      demoOnly: true,
    },
  ],
  verificationDocuments: [],
  ngoReviews: [],
};

function hasBrowserStorage() {
  return typeof window !== "undefined" && Boolean(window.localStorage);
}

// Centralize collection seeding, parsing, and storage errors for every demo service.
export function readCollection(name) {
  if (!KEYS[name]) throw new Error(`Unknown demo collection: ${name}`);
  if (!hasBrowserStorage()) return structuredClone(seeds[name] ?? []);
  try {
    const value = window.localStorage.getItem(KEYS[name]);
    if (value === null) {
      const initial = structuredClone(seeds[name] ?? []);
      window.localStorage.setItem(KEYS[name], JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(value);
  } catch (cause) {
    throw new Error(
      `Could not read local demo ${name} data: ${cause.message}`,
      { cause },
    );
  }
}

// Persist a collection and emit an event so mounted contexts can refresh.
export function writeCollection(name, rows) {
  if (!KEYS[name]) throw new Error(`Unknown demo collection: ${name}`);
  if (!hasBrowserStorage()) return rows;
  try {
    window.localStorage.setItem(KEYS[name], JSON.stringify(rows));
    window.dispatchEvent(
      new CustomEvent("shareat:demo-data", { detail: { name } }),
    );
    return rows;
  } catch (cause) {
    if (cause?.name === "QuotaExceededError")
      throw new Error(
        "Browser storage is full. Remove some uploaded preview data and try again.",
        { cause },
      );
    throw new Error(
      `Could not save local demo ${name} data: ${cause.message}`,
      { cause },
    );
  }
}

export function currentDemoSession() {
  if (!hasBrowserStorage()) return null;
  try {
    return JSON.parse(window.localStorage.getItem(KEYS.session) || "null");
  } catch {
    return null;
  }
}

export function setDemoSession(session) {
  if (!hasBrowserStorage()) return;
  if (session)
    window.localStorage.setItem(KEYS.session, JSON.stringify(session));
  else window.localStorage.removeItem(KEYS.session);
  window.dispatchEvent(
    new CustomEvent("shareat:demo-auth", { detail: session }),
  );
}

export function getCurrentDemoUser() {
  const session = currentDemoSession();
  if (!session?.user?.id) return null;
  return (
    readCollection("users").find((user) => user.id === session.user.id) ?? null
  );
}

export function publicDemoUser(user) {
  return Object.fromEntries(
    Object.entries(user ?? {}).filter(([key]) => key !== "password"),
  );
}

export function createDemoId(prefix = "demo") {
  return `${prefix}-${globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`}`;
}

export function resetDemoData() {
  if (!hasBrowserStorage()) return;
  Object.entries(seeds).forEach(([name, rows]) =>
    window.localStorage.setItem(KEYS[name], JSON.stringify(rows)),
  );
}

export const isDemoMode = true;
