/*Implements reusable NGO discovery or verification UI using data supplied by its parent.*/
import { MapPin, ExternalLink } from "lucide-react";
import VerificationBadge from "./VerificationBadge";

export default function NGOCard({ ngo, onSelect }) {
  // Return nothing if no NGO information is provided.
  if (!ngo) return null;

  // Check whether the NGO website uses a valid HTTP or HTTPS URL.
  const safeWebsite = /^https?:\/\//i.test(ngo.website || "");
  return (
    <article className="flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:border-green-200 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 font-bold text-green-900">
          {ngo.name?.slice(0, 2).toUpperCase() || "NG"}
        </span>
        <VerificationBadge status={ngo.verification_status} />
      </div>

      <h2 className="mt-4 text-lg font-semibold text-gray-900">{ngo.name}</h2>
      <p className="mt-2 flex-1 text-sm leading-6 text-gray-600">
        {ngo.description || "Demo organization profile."}
      </p>
      {(ngo.city || ngo.state || ngo.country) && (
        <p className="mt-4 flex items-center gap-1.5 text-sm text-gray-500">
          <MapPin size={15} />
          {[ngo.city, ngo.state, ngo.country].filter(Boolean).join(", ")}
        </p>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">
        {safeWebsite ? (
          <a
            href={ngo.website}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-green-800 hover:underline"
          >
            Example website <ExternalLink size={14} />
          </a>
        ) : (
          <span className="text-xs text-gray-500">Local demo profile</span>
        )}
        {onSelect && (
          <button
            type="button"
            onClick={() => onSelect(ngo)}
            className="text-sm font-semibold text-green-800 hover:underline"
          >
            Select
          </button>
        )}
      </div>
    </article>
  );
}
