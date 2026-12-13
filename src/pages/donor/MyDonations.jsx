/**
 * Renders a donor page and loads or changes the signed-in demo user data through services.
 */
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import Loader from "../../components/common/Loader";
import DonationFilters from "../../components/donation/DonationFilters";
import DonationTable from "../../components/donation/DonationTable";
import { getMyDonations } from "../../services/donationService";

export default function MyDonations() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  useEffect(() => {
    let active = true;
    getMyDonations()
      .then((data) => {
        if (active) setRows(data);
      })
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
  const visible = rows.filter(
    (row) =>
      (filter === "all" || row.status === filter) &&
      [row.item_name, row.category, row.ngos?.name ?? ""]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  if (loading) return <Loader label="Loading your donations" />;
  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My donations</h1>
          <p className="mt-1 text-sm text-gray-600">
            Track active requests and review your donation history.
          </p>
        </div>
        <Link
          to="/donor/donations/new"
          className="inline-flex items-center gap-2 rounded-lg bg-green-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-900"
        >
          <Plus size={17} />
          New donation
        </Link>
      </div>
      {error && (
        <p
          role="alert"
          className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-800"
        >
          {error}
        </p>
      )}
      <div className="mt-6">
        <DonationFilters
          search={search}
          onSearchChange={setSearch}
          status={filter}
          onStatusChange={setFilter}
          categories={[
            ...new Map(
              rows.map((row) => [row.category, { name: row.category }]),
            ).values(),
          ]}
        />
      </div>
      <div className="mt-4">
        {rows.length === 0 ? (
          <div className="rounded-2xl border border-gray-200 bg-white p-10 text-center">
            <p className="font-semibold text-gray-800">
              No donations submitted yet
            </p>
            <p className="mt-2 text-sm text-gray-500">
              Your local demo donation requests will appear here.
            </p>
            <Link
              to="/donor/donations/new"
              className="mt-4 inline-flex font-semibold text-green-800 hover:underline"
            >
              Create a donation
            </Link>
          </div>
        ) : (
          <DonationTable
            donations={visible}
            emptyMessage="No donations match these filters. Try another status or search term."
          />
        )}
      </div>
    </div>
  );
}
