/*Synchronizes the current browser demo session and profile into React context, listening for same-tab and cross-tab storage events.*/

import { useCallback, useEffect, useMemo, useState } from "react";
import { getProfile, signOut as signOutService } from "../services/authService";
import {
  currentDemoSession,
  getCurrentDemoUser,
  publicDemoUser,
} from "../services/demoStore";
import { AuthContext } from "./AuthContextValue";

export function AuthProvider({ children }) {
  const [session, setSession] = useState(currentDemoSession);
  const [profile, setProfile] = useState(() => {
    const initialSession = currentDemoSession();
    return initialSession?.user?.id
      ? publicDemoUser(getCurrentDemoUser())
      : null;
  });
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState("");
  /*
   * Synchronize session and profile information.
   *
   * If a valid user session exists, fetch the user's profile.
   * Otherwise, clear the profile.
   */
  const syncSession = useCallback(async (nextSession) => {
    setSession(nextSession);
    setAuthError("");
    if (!nextSession?.user?.id) {
      setProfile(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const nextProfile = await getProfile(nextSession.user.id);
      setProfile(nextProfile);
      if (!nextProfile)
        setAuthError("The local demo profile could not be found.");
    } catch (error) {
      setProfile(null);
      setAuthError(error.message || "Could not load the local demo profile.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const handleAuth = (event) => syncSession(event.detail ?? null);
    const handleProfileChange = () => syncSession(currentDemoSession());
    window.addEventListener("shareat:demo-auth", handleAuth);
    window.addEventListener("shareat:demo-data", handleProfileChange);
    window.addEventListener("storage", handleProfileChange);
    return () => {
      window.removeEventListener("shareat:demo-auth", handleAuth);
      window.removeEventListener("shareat:demo-data", handleProfileChange);
      window.removeEventListener("storage", handleProfileChange);
    };
  }, [syncSession]);

  const refreshProfile = useCallback(async () => {
    if (!session?.user) return null;
    const nextProfile = await getProfile(session.user.id);
    setProfile(nextProfile);
    return nextProfile;
  }, [session]);
  const signOut = useCallback(async () => signOutService(), []);
  const value = useMemo(
    () => ({
      session,
      user: session?.user ?? null,
      profile,
      loading,
      authError,
      isDemoMode: true,
      refreshProfile,
      signOut,
    }),
    [session, profile, loading, authError, refreshProfile, signOut],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
