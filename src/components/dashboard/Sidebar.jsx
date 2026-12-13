/**
 * Implements a reusable dashboard UI from the data and callbacks supplied by its parent.
 */
import { NavLink } from "react-router-dom";
import { Heart } from "lucide-react";
import Button from "../common/Button";
import { LogOut } from "lucide-react";

export default function Sidebar({
  role = "workspace",
  links = [],
  open = true,
  onNavigate,
  onSignOut,
  className = "",
}) {
  return (
    <aside
      className={`${open ? "block" : "hidden"} w-full border-b border-gray-200 bg-white p-4 lg:sticky lg:top-16 lg:block lg:h-[calc(100vh-4rem)] lg:w-64 lg:shrink-0 lg:border-b-0 lg:border-r lg:p-5 ${className}`}
    >
      <div className="mb-5 flex items-center gap-2 px-3 lg:hidden">
        <Heart size={18} className="text-green-800" />
        <span className="font-bold text-gray-900">Shareat</span>
      </div>
      <p className="mb-4 px-3 text-xs font-bold uppercase tracking-wider text-gray-400">
        {role} workspace
      </p>
      <nav aria-label={`${role} navigation`} className="space-y-1">
        {links.map(({ label, to, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === `/${String(role).toLowerCase()}`}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${isActive ? "bg-green-50 text-green-900" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"}`
            }
            onClick={onNavigate}
          >
            {Icon && <Icon size={17} aria-hidden="true" />}
            {label}
          </NavLink>
        ))}
      </nav>
      {onSignOut && (
        <div className="mt-6 border-t border-gray-100 pt-4 lg:hidden">
          <Button
            variant="secondary"
            className="w-full justify-start"
            onClick={onSignOut}
          >
            <LogOut size={16} />
            Sign out
          </Button>
        </div>
      )}
    </aside>
  );
}
