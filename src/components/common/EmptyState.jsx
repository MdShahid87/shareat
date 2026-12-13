/* Implements a reusable UI component with consistent Shareat styling and accessible interaction.*/
import { Search } from "lucide-react";
export default function EmptyState({
  icon: Icon = Search,
  title = "Nothing here yet",
  description,
}) {
  return (
    <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-10 text-center">
      <Icon className="mx-auto h-7 w-7 text-gray-400" aria-hidden="true" />
      <h2 className="mt-3 font-semibold text-gray-900">{title}</h2>
      {description && (
        <p className="mx-auto mt-1 max-w-md text-sm leading-6 text-gray-500">
          {description}
        </p>
      )}
    </div>
  );
}
