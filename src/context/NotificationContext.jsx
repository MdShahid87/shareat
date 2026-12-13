/**
 * Loads and exposes notification data and actions to React components through context.
 */
import { useCallback, useMemo, useState } from "react";
import {
  getMyNotifications,
  markAllNotificationsRead,
  markNotificationRead,
} from "../services/notificationService";
import { useAuth } from "./useAuth";
import { NotificationContextValue } from "./NotificationContextValue";

export function NotificationProvider({ children }) {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const refresh = useCallback(async () => {
    if (!user) {
      setNotifications([]);
      return [];
    }
    setLoading(true);
    setError("");
    try {
      const rows = await getMyNotifications();
      setNotifications(rows);
      return rows;
    } catch (cause) {
      setError(cause.message || "Could not load demo notifications.");
      throw cause;
    } finally {
      setLoading(false);
    }
  }, [user]);
  const markRead = useCallback(async (id) => {
    await markNotificationRead(id);
    setNotifications((rows) =>
      rows.map((item) =>
        item.id === id ? { ...item, read_at: new Date().toISOString() } : item,
      ),
    );
  }, []);
  const markAllRead = useCallback(async () => {
    await markAllNotificationsRead();
    const now = new Date().toISOString();
    setNotifications((rows) =>
      rows.map((item) => ({ ...item, read_at: item.read_at || now })),
    );
  }, []);
  const value = useMemo(
    () => ({
      notifications,
      unreadCount: notifications.filter((item) => !item.read_at).length,
      loading,
      error,
      refresh,
      markRead,
      markAllRead,
    }),
    [notifications, loading, error, refresh, markRead, markAllRead],
  );
  return (
    <NotificationContextValue.Provider value={value}>
      {children}
    </NotificationContextValue.Provider>
  );
}
