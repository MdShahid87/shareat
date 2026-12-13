/* Implements reusable NGO discovery or verification UI using data supplied by its parent. */
export default function NGOFilters({
  search = "",
  onSearchChange,
  city = "",
  onCityChange,
  verification = "approved",
  onVerificationChange,
  className = "",
}) {
  return (
    <div
      className={`grid gap-3 rounded-xl border border-gray-200 bg-white p-3 sm:grid-cols-2 lg:grid-cols-3 ${className}`}
    >
      <label>
        <span className="mb-1 block text-xs font-semibold text-gray-600">
          Search organizations
        </span>
        <input
          type="search"
          value={search}
          onChange={(event) => onSearchChange?.(event.target.value)}
          placeholder="Name, mission, location"
          className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-100"
        />
      </label>
      <label>
        <span className="mb-1 block text-xs font-semibold text-gray-600">
          City or region
        </span>
        <input
          type="search"
          value={city}
          onChange={(event) => onCityChange?.(event.target.value)}
          placeholder="Any location"
          className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-100"
        />
      </label>
      <label>
        <span className="mb-1 block text-xs font-semibold text-gray-600">
          Demo status
        </span>
        <select
          value={verification}
          onChange={(event) => onVerificationChange?.(event.target.value)}
          className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm"
        >
          <option value="approved">Approved sample only</option>
          <option value="all">All demo statuses</option>
          <option value="pending">Pending sample records</option>
          <option value="rejected">Rejected sample records</option>
        </select>
      </label>
    </div>
  );
}
