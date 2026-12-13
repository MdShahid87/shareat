/**
 * Exposes the shared authentication context and reports a clear error if a component uses it outside its provider.
 */
import { useContext } from "react";
import { AuthContext } from "./AuthContextValue";

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
