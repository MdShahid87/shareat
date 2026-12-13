/**
 * Composes a page frame, shared navigation, and nested route content for one audience.
 */
import { Link, Outlet } from "react-router-dom";
import { Heart, ArrowLeft } from "lucide-react";

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-green-50/60 px-4 py-8 sm:py-12">
      <div className="mx-auto max-w-md">
        <Link
          to="/"
          className="mx-auto mb-8 flex w-fit items-center gap-2 text-gray-900"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-800 text-white">
            <Heart size={20} fill="currentColor" />
          </span>
          <span className="text-xl font-extrabold">shareat</span>
        </Link>
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <Outlet />
        </div>
        <Link
          to="/"
          className="mx-auto mt-6 flex w-fit items-center gap-1.5 text-sm text-gray-600 hover:text-green-800"
        >
          <ArrowLeft size={15} />
          Return to Shareat
        </Link>
      </div>
    </div>
  );
}
