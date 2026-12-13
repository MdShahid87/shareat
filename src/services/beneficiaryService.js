/**
 * Manages fictional beneficiary records for the current demo NGO in browser storage.
 */
import {
  createDemoId,
  getCurrentDemoUser,
  readCollection,
  writeCollection,
} from "./demoStore";

function requireNGO(ngoId) {
  const user = getCurrentDemoUser();
  if (!user || user.role !== "ngo" || user.ngo_id !== ngoId)
    throw new Error(
      "Only the linked NGO demo account can manage these records.",
    );
}

export async function getBeneficiaries(ngoId) {
  requireNGO(ngoId);
  return readCollection("beneficiaries")
    .filter((item) => item.ngo_id === ngoId)
    .sort((a, b) => b.created_at.localeCompare(a.created_at));
}

export async function saveBeneficiary(ngoId, values, id) {
  requireNGO(ngoId);
  const rows = readCollection("beneficiaries");
  if (id && !rows.some((row) => row.id === id && row.ngo_id === ngoId))
    throw new Error("Demo beneficiary was not found.");
  const payload = {
    ngo_id: ngoId,
    display_name: values.display_name.trim(),
    household_size: values.household_size
      ? Number(values.household_size)
      : null,
    notes: values.notes?.trim() || "",
    updated_at: new Date().toISOString(),
  };
  const result = id
    ? { ...rows.find((row) => row.id === id), ...payload }
    : {
        id: createDemoId("beneficiary"),
        ...payload,
        created_at: new Date().toISOString(),
        demoOnly: true,
      };
  writeCollection(
    "beneficiaries",
    id ? rows.map((row) => (row.id === id ? result : row)) : [result, ...rows],
  );
  return result;
}

export async function deleteBeneficiary(id) {
  const user = getCurrentDemoUser();
  const rows = readCollection("beneficiaries");
  const item = rows.find((row) => row.id === id);
  if (!user || user.role !== "ngo" || item?.ngo_id !== user.ngo_id)
    throw new Error("You cannot remove this demo beneficiary.");
  writeCollection(
    "beneficiaries",
    rows.filter((row) => row.id !== id),
  );
}
