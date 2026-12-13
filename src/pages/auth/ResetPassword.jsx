/**
 * Renders an account page and uses local demo authentication services; see the service layer for features unavailable in demo mode.
 */
import { Link } from "react-router-dom";

export default function ResetPassword() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900">Password recovery unavailable</h1>
      <p className="mt-3 text-sm leading-6 text-gray-600">Shareat is running in local demo mode. Password recovery requires a real authentication service, which is not connected in this prototype.</p>
      <Link to="/login" className="mt-5 inline-flex font-semibold text-green-800 underline">Return to demo sign in</Link>
    </div>
  );
}
