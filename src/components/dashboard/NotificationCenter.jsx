/**
 * Implements a reusable dashboard UI from the data and callbacks supplied by its parent.
 */
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Bell, CheckCheck } from "lucide-react";
import Loader from "../common/Loader";
import {
  getMyNotifications,
  markAllNotificationsRead,
  markNotificationRead,
} from "../../services/notificationService";

export default function NotificationCenter() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    getMyNotifications()
      .then((data) => {
        if (active) setRows(data);
      })
      .catch((cause) => {
        if (active) setError(cause.message || "Could not load notifications.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  async function markAll() {
    setError("");
    try {
      await markAllNotificationsRead();
      setRows((current) =>
        current.map((row) => ({
          ...row,
          read_at: row.read_at || new Date().toISOString(),
        })),
      );
    } catch (cause) {
      setError(cause.message || "Could not mark notifications read.");
    }
  }
  async function openNotification(row) {
    if (!row.read_at) {
      try {
        await markNotificationRead(row.id);
        setRows((current) =>
          current.map((item) =>
            item.id === row.id
              ? { ...item, read_at: new Date().toISOString() }
              : item,
          ),
        );
      } catch (cause) {
        setError(cause.message || "Could not update notification.");
      }
    }
  }
  if (loading) return <Loader label="Loading notifications" />;
  return (
    <div className="mx-auto max-w-3xl">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
          <p className="mt-1 text-sm text-gray-600">
            Updates related to your Shareat account.
          </p>
        </div>
        {rows.some((row) => !row.read_at) && (
          <button
            type="button"
            onClick={markAll}
            className="inline-flex items-center gap-2 text-sm font-semibold text-green-800 hover:underline"
          >
            <CheckCheck size={16} />
            Mark all read
          </button>
        )}
      </div>
      {error && (
        <p
          role="alert"
          className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-800"
        >
          {error}
        </p>
      )}
      <ul className="mt-5 divide-y divide-gray-100 overflow-hidden rounded-2xl border border-gray-200 bg-white">
        {rows.length === 0 ? (
          <li className="p-10 text-center">
            <Bell className="mx-auto text-gray-400" />
            <p className="mt-3 font-medium text-gray-800">
              You’re all caught up
            </p>
            <p className="mt-1 text-sm text-gray-500">
              New updates will appear here.
            </p>
          </li>
        ) : (
          rows.map((row) => (
            <li key={row.id} className={row.read_at ? "" : "bg-green-50/50"}>
              <Link
                to={row.link_path || "#"}
                onClick={(event) => {
                  if (!row.link_path) event.preventDefault();
                  void openNotification(row);
                }}
                className="block p-4 hover:bg-gray-50"
              >
                <div className="flex justify-between gap-4">
                  <p className="font-semibold text-gray-900">{row.title}</p>
                  {!row.read_at && (
                    <span
                      aria-label="Unread"
                      className="mt-1 h-2 w-2 shrink-0 rounded-full bg-green-700"
                    />
                  )}
                </div>
                {row.body && (
                  <p className="mt-1 text-sm leading-6 text-gray-600">
                    {row.body}
                  </p>
                )}
                <p className="mt-2 text-xs text-gray-400">
                  {new Date(row.created_at).toLocaleString()}
                </p>
              </Link>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
