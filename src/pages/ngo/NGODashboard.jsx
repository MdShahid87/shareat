/**
 * Renders an NGO page and accesses organization or donation data through local demo services.
 */
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Loader from "../../components/common/Loader";
import StatusBadge from "../../components/common/StatusBadge";
import { getMyNGO } from "../../services/ngoService";
import { getNGODonations, getNGOStats } from "../../services/donationService";

export default function NGODashboard() {
  const [ngo, setNgo] = useState(null);
  const [stats, setStats] = useState(null);
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    getMyNGO()
      .then(async (record) => {
        if (!record)
          throw new Error("No organization is linked to this account.");
        const [nextStats, donations] = await Promise.all([
          getNGOStats(record.id),
          getNGODonations(record.id, { limit: 5 }),
        ]);
        if (active) {
          setNgo(record);
          setStats(nextStats);
          setRows(donations);
        }
      })
      .catch((cause) => {
        if (active)
          setError(cause.message || "Could not load organization dashboard.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);
  if (loading) return <Loader label="Loading organization dashboard" />;
  if (error)
    return (
      <p role="alert" className="rounded-lg bg-red-50 p-4 text-sm text-red-800">
        {error}
      </p>
    );
  const cards = [
    ["Incoming requests", stats.pending || 0],
    ["Accepted", stats.accepted || 0],
    ["Collected", stats.collected || 0],
    ["Distributed", stats.distributed || 0],
  ];
  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-green-800">
            Partner workspace
          </p>
          <h1 className="mt-1 text-2xl font-bold text-gray-900">{ngo.name}</h1>
          <p className="mt-1 text-sm text-gray-600">
            Donation activity assigned to your organization.
          </p>
        </div>
        <StatusBadge status={ngo.verification_status} />
      </div>
      {ngo.verification_status !== "approved" && (
        <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
          <strong>Verification pending.</strong> Donors cannot choose your
          organization until an administrator approves the profile.{" "}
          <Link to="/ngo/profile" className="font-semibold underline">
            Update NGO profile
          </Link>
          .
        </div>
      )}
      <div className="mt-7 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {cards.map((card) => (
          <article
            key={card[0]}
            className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5"
          >
            <p className="text-sm text-gray-500">{card[0]}</p>
            <p className="mt-3 text-3xl font-bold text-gray-900">{card[1]}</p>
          </article>
        ))}
      </div>
      <section className="mt-8 rounded-2xl border border-gray-200 bg-white">
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
          <h2 className="font-semibold text-gray-900">
            Recent donation requests
          </h2>
          <Link
            to="/ngo/requests"
            className="text-sm font-semibold text-green-800 hover:underline"
          >
            View requests
          </Link>
        </div>
        {rows.length === 0 ? (
          <p className="p-9 text-center text-sm text-gray-500">
            No donation requests yet.
          </p>
        ) : (
          <ul className="divide-y divide-gray-100">
            {rows.map((row) => (
              <li key={row.id}>
                <Link
                  to={"/ngo/requests/" + row.id}
                  className="flex flex-wrap items-center justify-between gap-3 p-4 hover:bg-gray-50"
                >
                  <div>
                    <p className="font-semibold text-gray-900">
                      {row.item_name}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {row.category} · qty {row.quantity} · {row.pickup_city}
                    </p>
                  </div>
                  <StatusBadge status={row.status.replaceAll("_", " ")} />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
