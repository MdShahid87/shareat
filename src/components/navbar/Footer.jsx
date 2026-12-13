/**
 * Implements shared site navigation or footer content with responsive links.
 */
import { Link } from "react-router-dom";
import { Heart, ArrowRight, Mail } from "lucide-react";

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Explore NGOs", path: "/explore-ngos" },
  { name: "How It Works", path: "/how-it-works" },
  { name: "Contact Us", path: "/contact" },
];

const donorLinks = [
  { name: "Donate Items", path: "/register" },
  { name: "Create Account", path: "/register" },
  { name: "Track Donations", path: "/login" },
  { name: "Donation History", path: "/login" },
];

const partnerLinks = [
  { name: "Partner With Us", path: "/partner-registration" },
  { name: "NGO Registration", path: "/partner-registration" },
  { name: "NGO Login", path: "/login" },
];

function Footer() {
  return (
    <footer className="bg-gray-950 text-white">
      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* BRAND */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-700">
                <Heart size={23} fill="white" strokeWidth={2.5} />
              </div>

              <div>
                <h2 className="text-xl font-extrabold tracking-tight">
                  shareat
                </h2>
                <p className="text-[10px] font-semibold uppercase tracking-[1.8px] text-green-400">
                  Give more. Waste less.
                </p>
              </div>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-gray-400">
              Giving unused clothes and household items a second life.
              Connecting generous people with organizations that make a real
              difference in communities.
            </p>

            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-green-400 transition hover:text-white"
            >
              <Mail size={16} /> Contact Shareat <ArrowRight size={15} />
            </Link>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="mb-5 text-sm font-bold text-white">Quick Links</h3>

            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-sm text-gray-400 transition hover:text-green-400"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* DONORS */}
          <div>
            <h3 className="mb-5 text-sm font-bold text-white">For Donors</h3>

            <ul className="space-y-3">
              {donorLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-sm text-gray-400 transition hover:text-green-400"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* NGO PARTNERS */}
          <div>
            <h3 className="mb-5 text-sm font-bold text-white">
              For NGO Partners
            </h3>

            <ul className="space-y-3">
              {partnerLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-sm text-gray-400 transition hover:text-green-400"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            <p className="mt-7 text-sm text-gray-400">
              Contact details will be available before a live launch.
            </p>
          </div>
        </div>

        {/* Newsletter CTA */}
        <div className="mt-14 rounded-2xl border border-gray-800 bg-gray-900 p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-bold text-white">
                Be part of something meaningful.
              </h3>
              <p className="mt-1 text-sm text-gray-400">
                Every small act of kindness creates a bigger impact.
              </p>
            </div>

            <Link
              to="/register"
              className="group inline-flex w-fit items-center gap-2 rounded-lg bg-green-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-600"
            >
              Start Donating
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-10 flex flex-col gap-5 border-t border-gray-800 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Shareat. All rights reserved.
          </p>

          <div className="flex flex-wrap gap-5">
            <Link
              to="/privacy-policy"
              className="text-xs text-gray-500 transition hover:text-green-400"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms"
              className="text-xs text-gray-500 transition hover:text-green-400"
            >
              Terms & Conditions
            </Link>
          </div>

          <p className="flex items-center gap-1.5 text-xs text-gray-500">
            Made with
            <Heart size={12} className="fill-red-500 text-red-500" />
            for a better world
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
