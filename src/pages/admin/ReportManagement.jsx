/**
 * Renders an admin screen over local demo records; client-side role checks do not provide secure admin authorization.
 */
import { useEffect, useState } from "react";
import Button from "../../components/common/Button";
import Loader from "../../components/common/Loader";
import StatusBadge from "../../components/common/StatusBadge";
import { getReports, updateReport } from "../../services/reportService";

export default function ReportManagement() {
  const [rows, setRows] = useState([]);
  const [notes, setNotes] = useState({});
  const [statuses, setStatuses] = useState({});
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  async function refresh() {
    setRows(await getReports());
  }
  useEffect(() => {
    let active = true;
    getReports()
      .then((data) => { if (active) setRows(data); })
      .catch((e) => {
        if (active) setError(e.message || "Could not load reports.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);
  async function save(row) {
    setBusy(row.id);
    setError("");
    try {
      await updateReport(
        row.id,
        statuses[row.id] || row.status,
        notes[row.id] ?? row.admin_note,
      );
      await refresh();
    } catch (cause) {
      setError(cause.message || "Could not update report.");
    } finally {
      setBusy("");
    }
  }
  if (loading) return <Loader label="Loading reports" />;
  return (
    <div className="mx-auto max-w-7xl">
      <h1 className="text-2xl font-bold text-gray-900">Reports and disputes</h1>
      <p className="mt-1 text-sm text-gray-600">
        Review reports submitted by authenticated donors and organization
        members.
      </p>
      {error && (
        <p
          role="alert"
          className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-800"
        >
          {error}
        </p>
      )}
      {rows.length === 0 ? (
        <div className="mt-5 rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center text-sm text-gray-500">
          No reports have been submitted.
        </div>
      ) : (
        <div className="mt-5 grid gap-4">
          {rows.map((row) => (
            <article
              key={row.id}
              className="rounded-2xl border border-gray-200 bg-white p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-semibold text-gray-900">{row.subject}</h2>
                  <p className="mt-1 text-xs text-gray-500">
                    {new Date(row.created_at).toLocaleString()} · reporter{" "}
                    {row.reporter_id}
                  </p>
                  <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-gray-700">
                    {row.description}
                  </p>
                  <p className="mt-2 text-xs text-gray-500">
                    {row.donation_id
                      ? "Donation: " + row.donation_id
                      : "NGO: " + row.ngo_id}
                  </p>
                </div>
                <StatusBadge status={row.status.replaceAll("_", " ")} />
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_2fr_auto]">
                <select
                  aria-label="Report status"
                  className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
                  value={statuses[row.id] || row.status}
                  onChange={(e) =>
                    setStatuses((current) => ({
                      ...current,
                      [row.id]: e.target.value,
                    }))
                  }
                >
                  {["open", "in_review", "resolved", "dismissed"].map(
                    (status) => (
                      <option key={status} value={status}>
                        {status.replaceAll("_", " ")}
                      </option>
                    ),
                  )}
                </select>
                <textarea
                  aria-label="Admin note"
                  rows={2}
                  maxLength={2000}
                  placeholder="Internal resolution note"
                  className="rounded-lg border border-gray-300 p-2 text-sm"
                  value={notes[row.id] ?? row.admin_note ?? ""}
                  onChange={(e) =>
                    setNotes((current) => ({
                      ...current,
                      [row.id]: e.target.value,
                    }))
                  }
                />
                <Button
                  size="sm"
                  disabled={busy === row.id}
                  onClick={() => save(row)}
                >
                  {busy === row.id ? "Saving…" : "Save review"}
                </Button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
