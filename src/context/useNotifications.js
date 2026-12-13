/**
 * Exposes the shared notification context to components below its provider.
 */
import { useContext } from "react";
import { NotificationContextValue } from "./NotificationContextValue";

export function useNotifications() {
  const context = useContext(NotificationContextValue);
  if (!context)
    throw new Error(
      "useNotifications must be used inside NotificationProvider.",
    );
  return context;
}
