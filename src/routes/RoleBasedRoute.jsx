/**
 * Allows only the requested demo profile role into a nested route and sends other roles to their dashboard. This is navigation behavior, not a security boundary.
 */
import { Navigate, Outlet } from "react-router-dom";
import Loader from "../components/common/Loader";
import { useAuth } from "../context/useAuth";

export default function RoleBasedRoute({ roles }) {
  const { profile, loading, user } = useAuth();
  if (loading) return <Loader label="Checking access" fullScreen />;
  if (!user) return <Navigate to="/login" replace />;
  if (!profile)
    return (
      <p className="p-8 text-center text-red-700">
        Your Shareat profile could not be loaded. Please contact support.
      </p>
    );
  if (!roles.includes(profile.role))
    return (
      <Navigate
        to={
          profile.role === "ngo"
            ? "/ngo"
            : profile.role === "admin"
              ? "/admin"
              : "/donor"
        }
        replace
      />
    );
  return <Outlet />;
}
