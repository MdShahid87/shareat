/**
 * Loads and exposes donor donation data to React components through context.
 */
import { useCallback, useMemo, useState } from "react";
import {
  createDonation,
  getMyDonations,
  getNGODonations,
  updateDonationStatus,
} from "../services/donationService";
import { getMyNGO } from "../services/ngoService";
import { useAuth } from "./useAuth";
import { DonationContextValue } from "./DonationContextValue";

export function DonationProvider({ children }) {
  const { user, profile } = useAuth();
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const refresh = useCallback(async () => {
    if (!user) {
      setDonations([]);
      return [];
    }
    setLoading(true);
    setError("");
    try {
      let rows = [];
      if (profile?.role === "donor") rows = await getMyDonations();
      else if (profile?.role === "ngo") {
        const ngo = await getMyNGO();
        rows = ngo ? await getNGODonations(ngo.id) : [];
      }
      setDonations(rows);
      return rows;
    } catch (cause) {
      setError(cause.message || "Could not load demo donations.");
      throw cause;
    } finally {
      setLoading(false);
    }
  }, [user, profile]);
  const value = useMemo(
    () => ({
      donations,
      loading,
      error,
      refresh,
      createDonation,
      updateDonationStatus,
    }),
    [donations, loading, error, refresh],
  );
  return (
    <DonationContextValue.Provider value={value}>
      {children}
    </DonationContextValue.Provider>
  );
}
