/**
 * Implements a reusable dashboard UI from the data and callbacks supplied by its parent.
 */
import { useEffect, useState } from "react";
import { Bell, Check, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import {
  getMyNotifications,
  markNotificationRead,
} from "../../services/notificationService";

export default function NotificationDropdown({ limit = 5, role = "donor" }) {
  const [open, setOpen] = useState(false);
  const [rows, setRows] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    const load = () =>
      getMyNotifications(limit)
        .then((data) => {
          if (active) setRows(data);
        })
        .catch((cause) => {
          if (active)
            setError(cause.message || "Could not load demo notifications.");
        });
    load();
    window.addEventListener("shareat:demo-data", load);
    window.addEventListener("storage", load);
    return () => {
      active = false;
      window.removeEventListener("shareat:demo-data", load);
      window.removeEventListener("storage", load);
    };
  }, [limit]);
  const unread = rows.filter((row) => !row.read_at).length;
  async function markRead(row) {
    if (row.read_at) return;
    try {
      await markNotificationRead(row.id);
      setRows((items) =>
        items.map((item) =>
          item.id === row.id
            ? { ...item, read_at: new Date().toISOString() }
            : item,
        ),
      );
    } catch (cause) {
      setError(cause.message || "Could not update this notification.");
    }
  }
  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label={`Notifications${unread ? `, ${unread} unread` : ""}`}
        className="relative rounded-lg p-2 text-gray-600 hover:bg-green-50 hover:text-green-800"
      >
        <Bell size={19} />
        {unread > 0 && (
          <span className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full bg-red-600 ring-2 ring-white" />
        )}
      </button>
      {open && (
        <div className="absolute right-0 z-50 mt-2 w-[min(22rem,calc(100vw-2rem))] overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl">
          <div className="flex items-center justify-between border-b border-gray-100 p-4">
            <h2 className="font-semibold text-gray-900">Notifications</h2>
            <span className="text-xs text-gray-500">{unread} unread</span>
          </div>
          {error && (
            <p role="alert" className="p-3 text-sm text-red-700">
              {error}
            </p>
          )}
          {rows.length === 0 ? (
            <p className="p-6 text-center text-sm text-gray-500">
              No demo notifications.
            </p>
          ) : (
            <ul className="max-h-80 divide-y divide-gray-100 overflow-y-auto">
              {rows.map((row) => (
                <li key={row.id}>
                  <Link
                    to={row.link_path || "#"}
                    onClick={(event) => {
                      if (!row.link_path) event.preventDefault();
                      void markRead(row);
                      setOpen(false);
                    }}
                    className={`block p-3 hover:bg-gray-50 ${row.read_at ? "" : "bg-green-50/60"}`}
                  >
                    <div className="flex justify-between gap-3">
                      <p className="text-sm font-semibold text-gray-900">
                        {row.title}
                      </p>
                      {!row.read_at && (
                        <Check size={15} className="shrink-0 text-green-800" />
                      )}
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs leading-5 text-gray-600">
                      {row.body}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <Link
            to={`/${role}/notifications`}
            onClick={() => setOpen(false)}
            className="flex items-center justify-between border-t border-gray-100 px-4 py-3 text-sm font-semibold text-green-800 hover:bg-green-50"
          >
            All notifications <ChevronRight size={16} />
          </Link>
        </div>
      )}
    </div>
  );
}
