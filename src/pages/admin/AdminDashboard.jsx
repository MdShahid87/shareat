import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Building2,
  CheckCircle2,
  Clock3,
  HandHeart,
  Users,
} from "lucide-react";
import Loader from "../../components/common/Loader";
import StatCard from "../../components/dashboard/StatCard";
import RecentActivity from "../../components/dashboard/RecentActivity";
import { getAdminOverview } from "../../services/adminService";

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    getAdminOverview()
      .then((result) => {
        if (active) setData(result);
      })
      .catch((cause) => {
        if (active) setError(cause.message || "Could not load admin overview.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);
  if (loading) return <Loader label="Loading platform overview" />;
  if (error)
    return (
      <p role="alert" className="rounded-lg bg-red-50 p-4 text-sm text-red-800">
        {error}
      </p>
    );
  const cards = [
    ["Total donors", data.donors, Users],
    ["Total NGOs", data.ngos, Building2],
    ["Pending verification", data.pendingNgos, Clock3],
    ["Total donations", data.donations, HandHeart],
    ["Collected", data.collected, CheckCircle2],
    ["Distributed", data.distributed, CheckCircle2],
    ["Completed", data.completed, CheckCircle2],
  ];
  return (
    <div className="mx-auto max-w-7xl">
      <p className="text-sm font-medium text-green-800">Administration</p>
      <h1 className="mt-1 text-2xl font-bold text-gray-900">
        Platform overview
      </h1>
      <p className="mt-1 text-sm text-gray-600">
        Sample counts from local demo records. They are not platform statistics.
      </p>
      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
        {cards.map(([label, value, icon]) => (
          <StatCard
            key={label}
            label={label}
            value={value}
            icon={icon}
            description="local demo value"
          />
        ))}
      </div>
      <div className="mt-7 grid gap-5 lg:grid-cols-[1fr_.7fr]">
        <RecentActivity
          items={data.activity}
          title="Recent demo activity"
          emptyMessage="No demo activity recorded."
          viewAllTo="/admin/donations"
        />
        <section className="rounded-2xl border border-gray-200 bg-white p-5">
          <h2 className="font-semibold">Admin shortcuts</h2>
          <div className="mt-4 grid gap-2">
            {[
              ["Review NGO applications", "/admin/ngos"],
              ["Manage users", "/admin/users"],
              ["Review reports and disputes", "/admin/reports"],
              ["Manage item categories", "/admin/categories"],
            ].map(([label, to]) => (
              <Link
                key={to}
                to={to}
                className="rounded-lg border border-gray-100 px-3 py-3 text-sm font-medium text-gray-700 hover:border-green-200 hover:bg-green-50 hover:text-green-900"
              >
                {label}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
