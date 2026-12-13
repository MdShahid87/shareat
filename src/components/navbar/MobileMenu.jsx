/**
 * Implements shared site navigation or footer content with responsive links.
 */
import { Link, NavLink } from "react-router-dom";
import { ArrowRight, X } from "lucide-react";

export default function MobileMenu({
  open,
  links = [],
  onClose,
  primaryLabel = "Get started",
  primaryTo = "/register",
}) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-[60] bg-gray-950/30 lg:hidden"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose?.();
      }}
    >
      <nav
        id="shareat-mobile-navigation"
        aria-label="Mobile navigation"
        className="ml-auto h-full w-[min(22rem,88vw)] overflow-y-auto bg-white p-5 shadow-xl"
      >
        <div className="flex items-center justify-between border-b border-gray-100 pb-4">
          <span className="font-bold text-gray-900">Shareat menu</span>
          <button
            type="button"
            aria-label="Close menu"
            onClick={onClose}
            className="rounded-lg p-2 text-gray-600 hover:bg-gray-100"
          >
            <X size={20} />
          </button>
        </div>
        <div className="mt-4 space-y-1">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              onClick={onClose}
              className={({ isActive }) =>
                `block rounded-lg px-3 py-3 text-sm font-semibold ${isActive ? "bg-green-50 text-green-900" : "text-gray-700 hover:bg-gray-50"}`
              }
            >
              {link.name || link.label}
            </NavLink>
          ))}
        </div>
        <div className="mt-5 grid gap-2 border-t border-gray-100 pt-5">
          <Link
            to="/login"
            onClick={onClose}
            className="rounded-lg border border-gray-200 px-4 py-3 text-center text-sm font-semibold text-gray-700"
          >
            Login
          </Link>
          <Link
            to={primaryTo}
            onClick={onClose}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-800 px-4 py-3 text-sm font-semibold text-white"
          >
            {primaryLabel}
            <ArrowRight size={16} />
          </Link>
        </div>
      </nav>
    </div>
  );
}
