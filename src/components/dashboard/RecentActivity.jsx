/**
 * Implements a reusable dashboard UI from the data and callbacks supplied by its parent.
 */
import { Link } from "react-router-dom";
import { Activity, ArrowRight } from "lucide-react";
import StatusBadge from "../common/StatusBadge";

export default function RecentActivity({
  items = [],
  title = "Recent activity",
  emptyMessage = "No activity to show yet.",
  viewAllTo,
  getHref,
}) {
  return (
    <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
      <header className="flex items-center justify-between gap-3 border-b border-gray-100 px-5 py-4">
        <div>
          <h2 className="font-semibold text-gray-900">{title}</h2>
          <p className="mt-1 text-xs text-gray-500">
            Latest updates in this demo workspace
          </p>
        </div>
        {viewAllTo && (
          <Link
            to={viewAllTo}
            className="inline-flex items-center gap-1 text-sm font-semibold text-green-800 hover:underline"
          >
            View all <ArrowRight size={15} />
          </Link>
        )}
      </header>
      {items.length === 0 ? (
        <div className="px-5 py-10 text-center">
          <Activity className="mx-auto text-gray-400" size={22} />
          <p className="mt-3 text-sm text-gray-500">{emptyMessage}</p>
        </div>
      ) : (
        <ul className="divide-y divide-gray-100">
          {items.map((item) => {
            const key = item.id ?? `${item.created_at}-${item.to_status}`;
            const content = (
              <div className="flex min-w-0 flex-1 items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-gray-900">
                    {item.donations?.item_name ||
                      item.item_name ||
                      item.title ||
                      "Donation update"}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    {new Date(item.created_at).toLocaleString()}
                    {item.note ? ` · ${item.note}` : ""}
                  </p>
                </div>
                {(item.status || item.to_status) && (
                  <StatusBadge
                    status={(item.status || item.to_status).replaceAll(
                      "_",
                      " ",
                    )}
                  />
                )}
              </div>
            );
            const href = getHref?.(item);
            return (
              <li key={key} className="p-4">
                {href ? (
                  <Link
                    to={href}
                    className="flex items-start gap-3 hover:text-green-900"
                  >
                    {content}
                  </Link>
                ) : (
                  <div className="flex items-start gap-3">{content}</div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
