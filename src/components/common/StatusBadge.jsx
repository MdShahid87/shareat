/* Implements a reusable UI component with consistent Shareat styling and accessible interaction.*/
const styles = {
  pending: "bg-amber-50 text-amber-800 ring-amber-600/20",
  accepted: "bg-blue-50 text-blue-800 ring-blue-600/20",
  "pickup scheduled": "bg-violet-50 text-violet-800 ring-violet-600/20",
  collected: "bg-cyan-50 text-cyan-800 ring-cyan-600/20",
  distributed: "bg-green-50 text-green-800 ring-green-600/20",
  completed: "bg-green-100 text-green-900 ring-green-700/20",
  rejected: "bg-red-50 text-red-800 ring-red-600/20",
  cancelled: "bg-gray-100 text-gray-700 ring-gray-500/20",
  verified: "bg-green-50 text-green-800 ring-green-600/20",
  default: "bg-gray-100 text-gray-700 ring-gray-500/20",
};
export default function StatusBadge({ status = "Pending", className = "" }) {
  const normalized = String(status).trim().toLowerCase();
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold capitalize ring-1 ring-inset ${styles[normalized] ?? styles.default} ${className}`}
    >
      {status}
    </span>
  );
}
