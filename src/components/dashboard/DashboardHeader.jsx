/* Implements a reusable dashboard UI from the data and callbacks supplied by its parent. */
import { Menu } from "lucide-react";
import { Link } from "react-router-dom";
import { Heart, LogOut } from "lucide-react";
import Button from "../common/Button";
import NotificationDropdown from "./NotificationDropdown";

export default function DashboardHeader({
  title,
  subtitle,
  profile,
  role = "donor",
  onMenuClick,
  onSignOut,
  signOutError,
}) {
  return (
    <header className="sticky top-0 z-40 flex min-h-16 items-center justify-between gap-3 border-b border-gray-200 bg-white px-4 sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <Link to="/" className="flex shrink-0 items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-green-800 text-white">
            <Heart size={18} fill="currentColor" />
          </span>
          <span className="hidden text-lg font-extrabold text-gray-900 sm:block">
            shareat
          </span>
        </Link>
        {onMenuClick && (
          <button
            type="button"
            onClick={onMenuClick}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-gray-200 text-gray-700 lg:hidden"
            aria-label="Toggle workspace navigation"
          >
            <Menu size={19} />
          </button>
        )}
        <div className="min-w-0">
          <h1 className="truncate text-base font-semibold text-gray-900 sm:text-lg">
            {title}
          </h1>
          {subtitle && (
            <p className="hidden truncate text-xs text-gray-500 sm:block">
              {subtitle}
            </p>
          )}
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-3">
        <NotificationDropdown role={role} />
        <span className="hidden max-w-40 truncate text-sm text-gray-600 sm:block">
          {profile?.full_name || "Demo account"}
        </span>
        <Link
          to="/"
          className="hidden text-sm text-gray-600 hover:text-green-800 md:block"
        >
          View site
        </Link>
        {onSignOut && (
          <Button
            variant="secondary"
            size="sm"
            onClick={onSignOut}
            className="hidden sm:inline-flex"
          >
            <LogOut size={15} />
            Sign out
          </Button>
        )}
        {signOutError && (
          <span role="alert" className="sr-only">
            {signOutError}
          </span>
        )}
      </div>
    </header>
  );
}
