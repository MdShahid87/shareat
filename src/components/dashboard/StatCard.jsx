/**
 * Implements a reusable dashboard UI from the data and callbacks supplied by its parent.
 */
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

export default function StatCard({
  label,
  title,
  value,
  description,
  icon: Icon,
  trend,
  trendLabel,
  tone = "green",
}) {
  const heading = label || title;
  const tones = {
    green: "bg-green-50 text-green-800",
    blue: "bg-blue-50 text-blue-800",
    amber: "bg-amber-50 text-amber-800",
    violet: "bg-violet-50 text-violet-800",
  };
  const TrendIcon = Number(trend) < 0 ? ArrowDownRight : ArrowUpRight;
  return (
    <article className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-gray-600">{heading}</p>
        {Icon && (
          <span
            className={`flex h-10 w-10 items-center justify-center rounded-xl ${tones[tone] || tones.green}`}
          >
            <Icon size={19} aria-hidden="true" />
          </span>
        )}
      </div>
      <p className="mt-4 text-3xl font-bold tracking-tight text-gray-950">
        {value ?? "—"}
      </p>
      {(description || trendLabel) && (
        <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs text-gray-500">
          {trendLabel && (
            <span
              className={`inline-flex items-center gap-0.5 font-semibold ${Number(trend) < 0 ? "text-red-700" : "text-green-800"}`}
            >
              <TrendIcon size={14} />
              {trendLabel}
            </span>
          )}
          {description && <span>{description}</span>}
        </div>
      )}
    </article>
  );
}
