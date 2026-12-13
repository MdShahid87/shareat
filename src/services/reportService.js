/**
 * Provides local demo report and dispute operations for the admin preview.
 */
import {
  createDemoId,
  getCurrentDemoUser,
  readCollection,
  writeCollection,
} from "./demoStore";

export async function createReport(values) {
  const user = getCurrentDemoUser();
  if (!user) throw new Error("Sign in to submit a report.");
  const reports = readCollection("reports");
  const report = {
    id: createDemoId("report"),
    reporter_id: user.id,
    donation_id: values.donation_id || null,
    ngo_id: values.ngo_id || null,
    subject: values.subject.trim(),
    description: values.description.trim(),
    status: "open",
    admin_note: null,
    created_at: new Date().toISOString(),
    demoOnly: true,
  };
  writeCollection("reports", [report, ...reports]);
  return { id: report.id };
}

export async function getReports() {
  const user = getCurrentDemoUser();
  if (!user || user.role !== "admin")
    throw new Error("Admin demo account required.");
  return readCollection("reports").sort((a, b) =>
    b.created_at.localeCompare(a.created_at),
  );
}

export async function updateReport(id, status, adminNote) {
  const user = getCurrentDemoUser();
  if (!user || user.role !== "admin")
    throw new Error("Admin demo account required.");
  if (!new Set(["open", "in_review", "resolved", "dismissed"]).has(status))
    throw new Error("Choose a valid report status.");
  const rows = readCollection("reports");
  if (!rows.some((report) => report.id === id))
    throw new Error("Demo report was not found.");
  writeCollection(
    "reports",
    rows.map((report) =>
      report.id === id
        ? { ...report, status, admin_note: adminNote?.trim() || null }
        : report,
    ),
  );
}
