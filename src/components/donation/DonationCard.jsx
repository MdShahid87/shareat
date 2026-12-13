/**
 * Implements reusable donation UI for displaying donation information or collecting workflow input.
 */
import { Link } from "react-router-dom";
import { CalendarDays, Package, Shirt } from "lucide-react";
import StatusBadge from "../common/StatusBadge";

export default function DonationCard({
  donation,
  to,
  showOrganization = true,
}) {
  // If donation data is missing, do not render the card.
  if (!donation) return null;
  // Use the custom URL if provided.
  // Otherwise, create the default donor donation details URL.
  const href = to || `/donor/donations/${donation.id}`;

  // Return the donation card UI.
  return (
    <article className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition hover:border-green-200 hover:shadow-md sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-800">
          <Package size={19} />
        </span>
        <StatusBadge
          status={String(donation.status || "pending").replaceAll("_", " ")}
        />
      </div>
      <Link
        to={href}
        className="mt-4 block text-base font-semibold text-gray-900 hover:text-green-800"
      >
        {donation.item_name || "Donation request"}
      </Link>
      <p className="mt-1 flex items-center gap-1.5 text-sm text-gray-500">
        <Shirt size={14} />
        {donation.category || "Uncategorized"} ·{" "}
        {donation.condition || "Condition not set"}
      </p>
      <p className="mt-3 text-sm text-gray-700">
        Quantity: {donation.quantity ?? "—"}
      </p>
      {showOrganization && (
        <p className="mt-1 text-sm text-gray-600">
          {donation.ngos?.name || "No preferred organization"}
        </p>
      )}
      <p className="mt-3 flex items-center gap-1.5 text-xs text-gray-500">
        <CalendarDays size={14} />
        {donation.created_at
          ? new Date(donation.created_at).toLocaleDateString()
          : "Date unavailable"}
      </p>
    </article>
  );
}
