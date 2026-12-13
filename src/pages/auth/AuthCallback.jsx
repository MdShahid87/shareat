/**
 * Renders an account page and uses local demo authentication services; see the service layer for features unavailable in demo mode.
 */
import { Link } from "react-router-dom";

export default function AuthCallback() {
  return (
    <div>
      <h1 className="text-xl font-bold text-gray-900">
        Email confirmation is disabled
      </h1>
      <p className="mt-2 text-sm leading-6 text-gray-600">
        This local demo does not send or confirm email. Use one of the sample
        accounts to preview the dashboards.
      </p>
      <Link
        to="/login"
        className="mt-5 inline-flex font-semibold text-green-800 underline"
      >
        Continue to demo sign in
      </Link>
    </div>
  );
}
