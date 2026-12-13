/**
 * Renders a donor page and loads or changes the signed-in demo user data through services.
 */
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  PackageCheck,
  Plus,
  Shirt,
} from "lucide-react";
import Loader from "../../components/common/Loader";
import StatusBadge from "../../components/common/StatusBadge";
import { getDonorStats, getMyDonations } from "../../services/donationService";

const statCards = [
  { key: "total", label: "Donation requests", icon: Shirt },
  { key: "active", label: "In progress", icon: Clock3 },
  { key: "handedOff", label: "Collected or beyond", icon: PackageCheck },
  { key: "completed", label: "Completed", icon: CheckCircle2 },
];

export default function DonorDashboard() {
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    Promise.all([getDonorStats(), getMyDonations()])
      .then(([nextStats, donations]) => {
        if (active) {
          setStats(nextStats);
          setRecent(donations.slice(0, 5));
        }
      })
      .catch((cause) => {
        if (active) setError(cause.message || "Could not load your dashboard.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);
  if (loading) return <Loader label="Loading your dashboard" />;
  if (error)
    return (
      <p role="alert" className="rounded-lg bg-red-50 p-4 text-sm text-red-800">
        {error}
      </p>
    );
  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-green-800">Donor workspace</p>
          <h1 className="mt-1 text-2xl font-bold text-gray-900">
            Your giving, at a glance
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            These figures are calculated from your donation records.
          </p>
        </div>
        <Link
          to="/donor/donations/new"
          className="inline-flex items-center gap-2 rounded-lg bg-green-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-900"
        >
          <Plus size={17} />
          Create donation
        </Link>
      </div>
      <div className="mt-7 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {statCards.map(({ key, label, icon: Icon }) => (
          <article
            key={key}
            className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-gray-500 sm:text-sm">
                {label}
              </p>
              <Icon size={18} className="text-green-700" />
            </div>
            <p className="mt-3 text-3xl font-bold text-gray-900">
              {stats[key]}
            </p>
          </article>
        ))}
      </div>
      <section className="mt-8 rounded-2xl border border-gray-200 bg-white">
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
          <div>
            <h2 className="font-semibold text-gray-900">Recent donations</h2>
            <p className="mt-1 text-xs text-gray-500">
              Latest requests from your history
            </p>
          </div>
          <Link
            to="/donor/donations"
            className="inline-flex items-center gap-1 text-sm font-semibold text-green-800 hover:underline"
          >
            View all <ArrowRight size={15} />
          </Link>
        </div>
        {recent.length === 0 ? (
          <div className="p-8 text-center">
            <p className="font-medium text-gray-800">No donations yet</p>
            <p className="mt-1 text-sm text-gray-500">
              Your submitted requests will appear here.
            </p>
            <Link
              to="/donor/donations/new"
              className="mt-4 inline-flex text-sm font-semibold text-green-800 hover:underline"
            >
              Create your first donation
            </Link>
          </div>
        ) : (
          <ul className="divide-y divide-gray-100">
            {recent.map((donation) => (
              <li key={donation.id}>
                <Link
                  to={"/donor/donations/" + donation.id}
                  className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 hover:bg-gray-50"
                >
                  <div>
                    <p className="font-medium text-gray-900">
                      {donation.item_name}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {donation.category} · Qty {donation.quantity} ·{" "}
                      {donation.ngos?.name ?? "No organization selected"}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <StatusBadge
                      status={donation.status.replaceAll("_", " ")}
                    />
                    <ArrowRight size={15} className="text-gray-400" />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
