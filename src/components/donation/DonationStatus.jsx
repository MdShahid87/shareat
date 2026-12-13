/**
 * Builds a visual timeline by comparing the current donation status with recorded history events.
 */
import { Check, Circle, Clock3 } from "lucide-react";
import StatusBadge from "../common/StatusBadge";

// The normal forward path; rejected and cancelled are terminal paths shown separately.
const ordered = [
  "pending",
  "accepted",
  "pickup_scheduled",
  "collected",
  "distributed",
  "completed",
];

export default function DonationStatus({
  status = "pending",
  history = [],
  compact = false,
}) {
  const current = String(status).toLowerCase().replaceAll(" ", "_");
  const terminal = ["rejected", "cancelled"].includes(current);
  const currentIndex = ordered.indexOf(current);
  // Index history once so each timeline step can show its matching event.
  const eventsByStatus = new Map(
    history.map((event) => [event.to_status, event]),
  );
  const visible = terminal ? ["pending", current] : ordered;
  return (
    <section aria-label="Donation progress">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-semibold text-gray-900">Donation progress</h2>
        <StatusBadge status={current.replaceAll("_", " ")} />
      </div>
      {terminal ? (
        <p className="mt-4 rounded-lg bg-gray-50 p-3 text-sm text-gray-600">
          This demo request is {current}.
        </p>
      ) : (
        <ol className={`mt-5 ${compact ? "space-y-3" : "space-y-5"}`}>
          {visible.map((step, index) => {
            const reached = index <= currentIndex;
            const event = eventsByStatus.get(step);
            const Icon = reached ? Check : event ? Clock3 : Circle;
            return (
              <li key={step} className="flex gap-3">
                <span
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${reached ? "bg-green-700 text-white" : "border border-gray-300 text-gray-400"}`}
                >
                  <Icon size={14} />
                </span>
                <div className="min-w-0">
                  <p
                    className={`text-sm font-medium capitalize ${reached ? "text-gray-900" : "text-gray-500"}`}
                  >
                    {step.replaceAll("_", " ")}
                  </p>
                  {event && (
                    <>
                      <p className="mt-1 text-xs text-gray-500">
                        {new Date(event.created_at).toLocaleString()}
                      </p>
                      {event.note && !compact && (
                        <p className="mt-1 text-sm text-gray-600">
                          {event.note}
                        </p>
                      )}
                    </>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}
