/**
 * Exposes the shared donation context to components below its provider.
 */
import { useContext } from "react";
import { DonationContextValue } from "./DonationContextValue";

export function useDonations() {
  const context = useContext(DonationContextValue);
  if (!context)
    throw new Error("useDonations must be used inside DonationProvider.");
  return context;
}
