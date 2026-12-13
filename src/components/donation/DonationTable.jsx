import { Link } from "react-router-dom";
import StatusBadge from "../common/StatusBadge";

export default function DonationTable({
  donations = [],
  role = "donor",
  emptyMessage = "No demo donations found.",
  onSelect,
}) {
  // Generate the correct details page URL based on the user's role.
  const detailPath = (row) =>
    role === "ngo"
      ? `/ngo/requests/${row.id}`
      : role === "admin"
        ? null
        : `/donor/donations/${row.id}`;

  // Display an empty-state message when there are no donations.
  if (!donations.length)
    return (
      <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center text-sm text-gray-500">
        {emptyMessage}
      </div>
    );
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] divide-y divide-gray-100 text-left text-sm">
          {/* Define the table column headings. */}
          <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
            <tr>
              <th scope="col" className="px-4 py-3">
                Item
              </th>
              <th scope="col" className="px-4 py-3">
                Category
              </th>
              <th scope="col" className="px-4 py-3">
                Quantity
              </th>
              <th scope="col" className="px-4 py-3">
                Date
              </th>
              <th scope="col" className="px-4 py-3">
                Status
              </th>
              <th scope="col" className="px-4 py-3">
                Details
              </th>
            </tr>
          </thead>
          {/* Render one table row for each donation record. */}
          <tbody className="divide-y divide-gray-100">
            {donations.map((row) => {
              const path = detailPath(row);
              return (
                <tr key={row.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-900">
                    {row.item_name}
                  </td>
                  <td className="px-4 py-3 text-gray-600">{row.category}</td>
                  <td className="px-4 py-3 text-gray-600">{row.quantity}</td>
                  <td className="px-4 py-3 text-gray-600">
                    {row.created_at
                      ? new Date(row.created_at).toLocaleDateString()
                      : "—"}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge
                      status={String(row.status).replaceAll("_", " ")}
                    />
                  </td>
                  <td className="px-4 py-3">
                    {path ? (
                      <Link
                        to={path}
                        onClick={() => onSelect?.(row)}
                        className="font-semibold text-green-800 hover:underline"
                      >
                        Open
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onSelect?.(row)}
                        className="font-semibold text-green-800 hover:underline"
                      >
                        Review
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
