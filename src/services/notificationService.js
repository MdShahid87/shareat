/**
 * Reads and updates the current demo user notification records stored in the browser.
 */
import {
  createDemoId,
  getCurrentDemoUser,
  readCollection,
  writeCollection,
} from "./demoStore";

export async function getMyNotifications(limit = 30) {
  const user = getCurrentDemoUser();
  if (!user) throw new Error("Sign in to view notifications.");
  return readCollection("notifications")
    .filter((item) => item.user_id === user.id)
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .slice(0, limit);
}

export async function markNotificationRead(id) {
  const user = getCurrentDemoUser();
  if (!user) throw new Error("Sign in to update notifications.");
  const rows = readCollection("notifications");
  if (!rows.some((item) => item.id === id && item.user_id === user.id))
    throw new Error("Notification was not found.");
  writeCollection(
    "notifications",
    rows.map((item) =>
      item.id === id ? { ...item, read_at: new Date().toISOString() } : item,
    ),
  );
}

export async function markAllNotificationsRead() {
  const user = getCurrentDemoUser();
  if (!user) throw new Error("Sign in to update notifications.");
  const now = new Date().toISOString();
  writeCollection(
    "notifications",
    readCollection("notifications").map((item) =>
      item.user_id === user.id
        ? { ...item, read_at: item.read_at || now }
        : item,
    ),
  );
}

export async function createDemoNotification(
  userId,
  title,
  body,
  link_path = null,
) {
  const rows = readCollection("notifications");
  writeCollection("notifications", [
    {
      id: createDemoId("notification"),
      user_id: userId,
      title,
      body,
      link_path,
      read_at: null,
      created_at: new Date().toISOString(),
      demoOnly: true,
    },
    ...rows,
  ]);
}
