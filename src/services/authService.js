/**
 * Implements demo registration, login, profile updates, and logout by reading and writing local demo records. Password recovery and password changes are intentionally unavailable.
 */
import {
  createDemoId,
  currentDemoSession,
  getCurrentDemoUser,
  publicDemoUser,
  readCollection,
  setDemoSession,
  writeCollection,
} from "./demoStore";

const profileFor = publicDemoUser;

// Local demo account storage is not suitable for production password handling.
export async function registerDonor({ email, password, fullName, phone }) {
  const users = readCollection("users");
  const normalizedEmail = email.trim().toLowerCase();
  if (users.some((user) => user.email.toLowerCase() === normalizedEmail))
    throw new Error("An account with this email already exists.");
  const user = {
    id: createDemoId("donor"),
    email: normalizedEmail,
    password,
    role: "donor",
    account_status: "active",
    full_name: fullName.trim(),
    phone: phone?.trim() || "",
    demoOnly: true,
  };
  writeCollection("users", [...users, user]);
  const session = { user: { id: user.id, email: user.email } };
  setDemoSession(session);
  return {
    user: session.user,
    session,
    profile: profileFor(user),
    needsEmailConfirmation: false,
  };
}

export async function registerNGO({
  email,
  password,
  fullName,
  phone,
  ngoName,
  registrationNumber,
  description,
  website,
  ngoPhone,
  city,
  state,
  country,
}) {
  const users = readCollection("users");
  const normalizedEmail = email.trim().toLowerCase();
  if (users.some((user) => user.email.toLowerCase() === normalizedEmail))
    throw new Error("An account with this email already exists.");
  const ngos = readCollection("ngos");
  if (
    ngos.some(
      (ngo) =>
        ngo.registration_number.toLowerCase() ===
        registrationNumber.trim().toLowerCase(),
    )
  )
    throw new Error("That registration identifier is already in use.");
  const ngoId = createDemoId("ngo");
  const ngo = {
    id: ngoId,
    name: ngoName.trim(),
    registration_number: registrationNumber.trim(),
    description: description.trim(),
    website: website?.trim() || "",
    contact_email: normalizedEmail,
    contact_phone: ngoPhone?.trim() || "",
    city: city?.trim() || "",
    state: state?.trim() || "",
    country: country?.trim() || "",
    verification_status: "pending",
    created_at: new Date().toISOString(),
    demoOnly: true,
  };
  const user = {
    id: createDemoId("ngo-user"),
    email: normalizedEmail,
    password,
    role: "ngo",
    account_status: "active",
    full_name: fullName.trim(),
    phone: phone?.trim() || "",
    ngo_id: ngoId,
    demoOnly: true,
  };
  writeCollection("ngos", [...ngos, ngo]);
  writeCollection("users", [...users, user]);
  const session = { user: { id: user.id, email: user.email } };
  setDemoSession(session);
  return {
    user: session.user,
    session,
    profile: profileFor(user),
    needsEmailConfirmation: false,
  };
}

// Demo login compares local browser records and does not use trusted server authentication.
export async function signIn({ email, password }) {
  const normalizedEmail = email.trim().toLowerCase();
  const user = readCollection("users").find(
    (item) =>
      item.email.toLowerCase() === normalizedEmail &&
      item.password === password,
  );
  if (!user)
    throw new Error(
      "Email or password is incorrect. Try a listed demo account or create a local demo account.",
    );
  if (user.account_status !== "active")
    throw new Error("This demo account is suspended.");
  const session = { user: { id: user.id, email: user.email } };
  setDemoSession(session);
  return { user: session.user, profile: profileFor(user), session };
}

export async function signOut() {
  setDemoSession(null);
}
// Email delivery is not configured, so this local-only action fails explicitly.
export async function requestPasswordReset() {
  throw new Error(
    "Password recovery email is unavailable in local demo mode. Reset demo data or use a demo account.",
  );
}
export async function updatePassword() {
  throw new Error("Password changes are unavailable in local demo mode.");
}

export async function getProfile(userId) {
  const user = readCollection("users").find((item) => item.id === userId);
  return profileFor(user);
}

export async function updateProfile({ full_name, phone }) {
  const current = getCurrentDemoUser();
  if (!current) throw new Error("Sign in to update your profile.");
  const users = readCollection("users");
  const updated = {
    ...current,
    full_name: full_name.trim(),
    phone: phone?.trim() || "",
  };
  writeCollection(
    "users",
    users.map((user) => (user.id === current.id ? updated : user)),
  );
  return profileFor(updated);
}

export function getDemoSession() {
  return currentDemoSession();
}
