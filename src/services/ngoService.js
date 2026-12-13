/**
 * Reads and updates fictional NGO preview records and organization verification data in browser storage.
 */
import {
  createDemoId,
  getCurrentDemoUser,
  readCollection,
  writeCollection,
} from "./demoStore";
import { deleteLocalFile, loadLocalFile, saveLocalFile } from "./localFiles";

export async function getApprovedNGOs() {
  return readCollection("ngos")
    .filter((ngo) => ngo.verification_status === "approved")
    .sort((a, b) => a.name.localeCompare(b.name));
}

export async function getMyNGO() {
  const user = getCurrentDemoUser();
  if (!user) throw new Error("Sign in to view your organization.");
  if (user.role !== "ngo")
    throw new Error("This page is for NGO demo accounts.");
  return readCollection("ngos").find((ngo) => ngo.id === user.ngo_id) ?? null;
}

export async function updateMyNGOProfile(values) {
  const current = await getMyNGO();
  if (!current)
    throw new Error("No organization is linked to this demo account.");
  const ngos = readCollection("ngos");
  const updated = {
    ...current,
    ...values,
    website: values.website?.trim() || "",
    updated_at: new Date().toISOString(),
  };
  writeCollection(
    "ngos",
    ngos.map((ngo) => (ngo.id === current.id ? updated : ngo)),
  );
  return updated;
}

export async function getMyVerificationDocuments(ngoId) {
  const user = getCurrentDemoUser();
  if (!user || (user.role !== "admin" && user.ngo_id !== ngoId))
    throw new Error("You cannot view these demo documents.");
  const docs = readCollection("verificationDocuments").filter(
    (doc) => doc.ngo_id === ngoId,
  );
  return Promise.all(
    docs.map(async (doc) => ({
      ...doc,
      url: (await loadLocalFile(doc.storage_path))?.url || "",
    })),
  );
}

export async function uploadNGOVerificationDocument(ngoId, file, documentType) {
  const user = getCurrentDemoUser();
  const ngo = readCollection("ngos").find((item) => item.id === ngoId);
  if (
    !user ||
    user.role !== "ngo" ||
    user.ngo_id !== ngoId ||
    !ngo ||
    ngo.verification_status !== "pending"
  )
    throw new Error(
      "Only the linked pending NGO demo account can upload verification documents.",
    );
  if (!documentType.trim() || documentType.trim().length > 80)
    throw new Error("Enter a document type of 1 to 80 characters.");
  if (!new Set(["application/pdf", "image/jpeg", "image/png"]).has(file.type))
    throw new Error("Verification documents must be PDF, JPG, or PNG.");

  if (file.size > 10 * 1024 * 1024)
    throw new Error("Each verification document must be 10 MB or smaller.");

  const storage_path = createDemoId("verification-file");
  await saveLocalFile(storage_path, file);
  const document = {
    id: createDemoId("verification-document"),
    ngo_id: ngoId,
    storage_path,
    document_type: documentType.trim(),
    created_at: new Date().toISOString(),
    demoOnly: true,
  };
  try {
    writeCollection("verificationDocuments", [
      document,
      ...readCollection("verificationDocuments"),
    ]);
  } catch (cause) {
    await deleteLocalFile(storage_path);
    throw cause;
  }
}

export async function removeNGOVerificationDocument(document) {
  const user = getCurrentDemoUser();
  const ngo = readCollection("ngos").find(
    (item) => item.id === document.ngo_id,
  );
  if (
    !user ||
    user.role !== "ngo" ||
    user.ngo_id !== document.ngo_id ||
    ngo?.verification_status !== "pending"
  )
    throw new Error(
      "Only the linked pending NGO demo account can remove verification documents.",
    );
  writeCollection(
    "verificationDocuments",
    readCollection("verificationDocuments").filter(
      (item) => item.id !== document.id,
    ),
  );
  await deleteLocalFile(document.storage_path);
}
