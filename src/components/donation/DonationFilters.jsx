// List of all available donation statuses.
const statuses = [
  "pending",
  "accepted",
  "pickup_scheduled",
  "collected",
  "distributed",
  "completed",
  "rejected",
  "cancelled",
];
// Define the DonationFilters component.
// All filter values and callback functions are received from the parent.
export default function DonationFilters({
  search = "",
  onSearchChange,
  status = "all",
  onStatusChange,
  category = "all",
  onCategoryChange,
  categories = [],
  className = "",
}) {
  // Render all donation filter controls.
  return (
    <div
      className={`grid gap-3 rounded-xl border border-gray-200 bg-white p-3 sm:grid-cols-2 lg:grid-cols-3 ${className}`}
    >
      <label className="block">
        <span className="mb-1 block text-xs font-semibold text-gray-600">
          Search donations
        </span>
        <input
          type="search"
          value={search}
          onChange={(event) => onSearchChange?.(event.target.value)}
          placeholder="Item, organization, or city"
          className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-100"
        />
      </label>
      <label className="block">
        <span className="mb-1 block text-xs font-semibold text-gray-600">
          Status
        </span>
        <select
          value={status}
          onChange={(event) => onStatusChange?.(event.target.value)}
          className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm"
        >
          <option value="all">All statuses</option>
          {statuses.map((value) => (
            <option key={value} value={value}>
              {value.replaceAll("_", " ")}
            </option>
          ))}
        </select>
      </label>

      {/* CATEGORY FILTER */}
      {/* Display this filter only when categories are available. */}
      {categories.length > 0 && (
        <label className="block">
          <span className="mb-1 block text-xs font-semibold text-gray-600">
            Category
          </span>
          <select
            value={category}
            onChange={(event) => onCategoryChange?.(event.target.value)}
            className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm"
          >
            <option value="all">All categories</option>
            {categories.map((item) => (
              <option key={item.id || item.name} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
      )}
    </div>
  );
}
