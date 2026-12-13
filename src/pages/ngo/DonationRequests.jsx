/**
 * Renders an NGO page and accesses organization or donation data through local demo services.
 */
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Loader from "../../components/common/Loader";
import StatusBadge from "../../components/common/StatusBadge";
import { getNGODonations } from "../../services/donationService";
import { getMyNGO } from "../../services/ngoService";

export default function DonationRequests({ historyOnly = false }) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    getMyNGO()
      .then((ngo) => {
        if (!ngo) throw new Error("No organization is linked to this account.");
        return getNGODonations(ngo.id);
      })
      .then((data) => {
        if (active) setRows(data);
      })
      .catch((cause) => {
        if (active) setError(cause.message || "Could not load requests.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);
  if (loading) return <Loader label="Loading donation requests" />;
  if (error)
    return (
      <p role="alert" className="rounded-lg bg-red-50 p-4 text-sm text-red-800">
        {error}
      </p>
    );
  const closed = ["completed", "rejected", "cancelled"];
  const visible = rows.filter((row) =>
    historyOnly ? closed.includes(row.status) : !closed.includes(row.status),
  );
  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="text-2xl font-bold text-gray-900">
        {historyOnly ? "Donation history" : "Donation requests"}
      </h1>
      <p className="mt-1 text-sm text-gray-600">
        Requests available to this organization under its current permissions.
      </p>
      {visible.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center text-sm text-gray-500">
          No matching donation requests yet.
        </div>
      ) : (
        <ul className="mt-5 divide-y divide-gray-100 overflow-hidden rounded-2xl border border-gray-200 bg-white">
          {visible.map((row) => (
            <li key={row.id}>
              <Link
                to={"/ngo/requests/" + row.id}
                className="flex flex-wrap items-center justify-between gap-3 p-4 hover:bg-gray-50"
              >
                <div>
                  <p className="font-semibold text-gray-900">{row.item_name}</p>
                  <p className="mt-1 text-sm text-gray-500">
                    {row.category} · {row.condition} · qty {row.quantity} ·{" "}
                    {row.pickup_city}
                  </p>
                </div>
                <StatusBadge status={row.status.replaceAll("_", " ")} />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
