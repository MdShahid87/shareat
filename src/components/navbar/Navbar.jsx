/**
 * Implements shared site navigation or footer content with responsive links.
 */
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Heart, Menu, X, ArrowRight } from "lucide-react";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Explore NGOs", path: "/explore-ngos" },
  { name: "How It Works", path: "/how-it-works" },
  { name: "Contact", path: "/contact" },
];

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/95 backdrop-blur-md">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10"
        >
          {/* LOGO */}
          <Link
            to="/"
            onClick={closeMenu}
            className="group flex shrink-0 items-center gap-2.5"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-800 text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
              <Heart size={23} strokeWidth={2.5} fill="currentColor" />
            </div>

            <div className="flex flex-col">
              <span className="text-[21px] font-extrabold tracking-tight text-gray-900">
                shareat
              </span>

              <span className="-mt-1 text-[9px] font-semibold uppercase tracking-[1.8px] text-green-700">
                Give more. Waste less.
              </span>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === "/"}
                className={({ isActive }) =>
                  `relative py-2 text-[13px] font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-green-800"
                      : "text-gray-600 hover:text-green-800"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.name}

                    {isActive && (
                      <span className="absolute -bottom-1 left-0 h-[2px] w-full rounded-full bg-green-700" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* DESKTOP ACTION BUTTONS */}
          <div className="hidden items-center gap-3 lg:flex">
            <Link
              to="/login"
              className="rounded-lg px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 hover:text-green-800"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="group flex items-center gap-2 rounded-lg bg-green-800 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition duration-200 hover:bg-green-900 hover:shadow-md"
            >
              Get Started
              <ArrowRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="shareat-mobile-navigation"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 text-gray-700 transition hover:bg-gray-50 lg:hidden"
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>

        {/* MOBILE MENU */}
        {isMenuOpen && (
          <div
            id="shareat-mobile-navigation"
            className="border-t border-gray-100 bg-white shadow-lg lg:hidden"
          >
            <div className="mx-auto max-w-7xl px-5 py-5 sm:px-8">
              {/* MOBILE LINKS */}
              <div className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.name}
                    to={link.path}
                    end={link.path === "/"}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `rounded-lg px-4 py-3 text-sm font-semibold transition ${
                        isActive
                          ? "bg-green-50 text-green-800"
                          : "text-gray-600 hover:bg-gray-50 hover:text-green-800"
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                ))}
              </div>

              {/* MOBILE ACTION BUTTONS */}
              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-gray-100 pt-5">
                <Link
                  to="/login"
                  onClick={closeMenu}
                  className="flex items-center justify-center rounded-lg border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  onClick={closeMenu}
                  className="flex items-center justify-center gap-2 rounded-lg bg-green-800 px-4 py-3 text-sm font-semibold text-white transition hover:bg-green-900"
                >
                  Get Started
                  <ArrowRight size={16} />
                </Link>
              </div>

              {/* MOBILE FOOTER TEXT */}
              <div className="mt-5 rounded-xl bg-green-50 p-4">
                <p className="text-sm font-semibold text-green-900">
                  Give your unused items a new purpose.
                </p>

                <p className="mt-1 text-xs leading-5 text-green-700">
                  Donate clothes and household essentials to people who need
                  them.
                </p>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}

export default Navbar;
