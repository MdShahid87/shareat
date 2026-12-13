/**
 * Renders an admin screen over local demo records; client-side role checks do not provide secure admin authorization.
 */
import { useEffect, useState } from "react";
import Loader from "../../components/common/Loader";
import Button from "../../components/common/Button";
import StatusBadge from "../../components/common/StatusBadge";
import { getAllDonations } from "../../services/adminService";
import { updateDonationStatus } from "../../services/donationService";

const next = {
  pending: ["accepted", "rejected", "cancelled"],
  accepted: ["pickup_scheduled", "cancelled"],
  pickup_scheduled: ["collected", "cancelled"],
  collected: ["distributed"],
  distributed: ["completed"],
};
export default function DonationManagement() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState("");
  const [selection, setSelection] = useState({});
  const [note, setNote] = useState("");
  const [search, setSearch] = useState("");
  async function refresh() {
    setRows(await getAllDonations());
  }
  useEffect(() => {
    let active = true;
    getAllDonations()
      .then((data) => { if (active) setRows(data); })
      .catch((e) => {
        if (active) setError(e.message || "Could not load donations.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);
  async function change(row) {
    const status = selection[row.id];
    if (!status) return;
    setBusy(row.id);
    setError("");
    try {
      await updateDonationStatus(row.id, status, note || null);
      setNote("");
      await refresh();
    } catch (cause) {
      setError(cause.message || "Could not update donation status.");
    } finally {
      setBusy("");
    }
  }
  if (loading) return <Loader label="Loading donation records" />;
  const visible = rows.filter((row) =>
    (row.item_name + " " + row.category + " " + row.id)
      .toLowerCase()
      .includes(search.toLowerCase()),
  );
  return (
    <div className="mx-auto max-w-7xl">
      <h1 className="text-2xl font-bold text-gray-900">Donation management</h1>
      <p className="mt-1 text-sm text-gray-600">
        Platform donation records with validated status transitions.
      </p>
      {error && (
        <p
          role="alert"
          className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-800"
        >
          {error}
        </p>
      )}
      <label className="mt-5 block max-w-lg">
        <span className="sr-only">Search donations</span>
        <input
          type="search"
          placeholder="Search item or donation ID"
          className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </label>
      <div className="mt-4 overflow-hidden rounded-2xl border border-gray-200 bg-white">
        {visible.length === 0 ? (
          <p className="p-8 text-center text-sm text-gray-500">
            No donation records found.
          </p>
        ) : (
          <ul className="divide-y divide-gray-100">
            {visible.map((row) => (
              <li key={row.id} className="p-4 sm:p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-gray-900">
                      {row.item_name}
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      {row.category} · {row.condition} · quantity {row.quantity}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      Donor {row.donor_id} ·{" "}
                      {row.ngos?.name || "No preferred NGO"} · {row.pickup_city}
                    </p>
                  </div>
                  <StatusBadge status={row.status.replaceAll("_", " ")} />
                </div>
                {next[row.status] && (
                  <div className="mt-4 grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
                    <select
                      aria-label="Next donation status"
                      className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
                      value={selection[row.id] || ""}
                      onChange={(e) =>
                        setSelection((current) => ({
                          ...current,
                          [row.id]: e.target.value,
                        }))
                      }
                    >
                      <option value="">Choose next status</option>
                      {next[row.status].map((status) => (
                        <option key={status} value={status}>
                          {status.replaceAll("_", " ")}
                        </option>
                      ))}
                    </select>
                    <input
                      aria-label="Status update note"
                      placeholder="Optional update note"
                      className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                    />
                    <Button
                      size="sm"
                      disabled={busy === row.id || !selection[row.id]}
                      onClick={() => change(row)}
                    >
                      {busy === row.id ? "Saving…" : "Update status"}
                    </Button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
