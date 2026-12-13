/**
 * Implements a reusable UI component with consistent Shareat styling and accessible interaction.
 */
export default function Loader({
  label = "Loading",
  fullScreen = false,
  className = "",
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex items-center justify-center gap-3 text-sm text-gray-600 ${fullScreen ? "min-h-[60vh]" : "py-8"} ${className}`}
    >
      <span
        aria-hidden="true"
        className="h-5 w-5 animate-spin rounded-full border-2 border-green-200 border-t-green-800"
      />
      {label}
      <span className="sr-only">...</span>
    </div>
  );
}
