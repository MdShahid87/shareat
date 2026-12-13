/**
 * Implements a reusable UI component with consistent Shareat styling and accessible interaction.
 */
import { Link } from "react-router-dom";
import { ArrowLeft, Leaf } from "lucide-react";

export default function PagePlaceholder({
  title,
  description = "This area is ready for the next Shareat feature phase.",
}) {
  return (
    <main className="flex min-h-[55vh] items-center justify-center px-5 py-16">
      <div className="max-w-lg text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-green-50 text-green-800">
          <Leaf size={26} />
        </div>
        <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-green-800">
          Shareat workspace
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900">
          {title}
        </h1>
        <p className="mt-3 leading-7 text-gray-600">{description}</p>
        <Link
          to="/"
          className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-green-800 hover:text-green-900"
        >
          <ArrowLeft size={16} />
          Back to home
        </Link>
      </div>
    </main>
  );
}
