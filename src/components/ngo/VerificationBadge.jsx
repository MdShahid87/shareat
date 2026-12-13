/* Implements reusable NGO discovery or verification UI using data supplied by its parent.*/
import { ShieldCheck, ShieldX, Clock3 } from "lucide-react";

const configuration = {
  approved: {
    label: "Demo approved",
    icon: ShieldCheck,
    color: "bg-green-50 text-green-800 ring-green-700/20",
  },
  pending: {
    label: "Pending review",
    icon: Clock3,
    color: "bg-amber-50 text-amber-800 ring-amber-600/20",
  },
  rejected: {
    label: "Needs changes",
    icon: ShieldX,
    color: "bg-red-50 text-red-800 ring-red-600/20",
  },
  suspended: {
    label: "Suspended",
    icon: ShieldX,
    color: "bg-gray-100 text-gray-700 ring-gray-500/20",
  },
};

export default function VerificationBadge({
  status = "pending",
  className = "",
}) {
  const item =
    configuration[String(status).toLowerCase()] || configuration.pending;
  const Icon = item.icon;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${item.color} ${className}`}
    >
      <Icon size={14} />
      {item.label}
    </span>
  );
}
