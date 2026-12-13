/**
 * Renders a public-facing Shareat page and links it into the public navigation.
 */
import { useEffect, useState } from "react";
import { MapPin, Search, ShieldCheck } from "lucide-react";
import PageHero from "../../components/common/PageHero";
import Input from "../../components/common/Input";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";
import { getApprovedNGOs } from "../../services/ngoService";

export default function ExploreNGOs() {
  const [ngos, setNgos] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    getApprovedNGOs()
      .then((data) => {
        if (active) setNgos(data);
      })
      .catch((cause) => {
        if (active)
          setError(cause.message || "Could not load approved organizations.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);
  const filtered = ngos.filter((ngo) =>
    (
      ngo.name +
      " " +
      ngo.description +
      " " +
      (ngo.city || "") +
      " " +
      (ngo.state || "")
    )
      .toLowerCase()
      .includes(search.toLowerCase()),
  );
  return (
    <main>
      <PageHero
        eyebrow="Explore NGOs"
        title="Find an approved organization to support."
        description="Browse illustrative organization records for the local demo. No real organizations are connected or verified."
      />
      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-10">
        <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Demo organization directory
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Fictional sample records only. Approval badges show seeded
              workflow states, not real-world verification.
            </p>
          </div>
          <div className="w-full sm:max-w-sm">
            <Input
              id="ngo-search"
              type="search"
              aria-label="Search organizations"
              placeholder="Search by name, mission, or area"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
        </div>
        {error && (
          <p
            role="alert"
            className="mb-5 rounded-lg bg-red-50 p-3 text-sm text-red-800"
          >
            {error}
          </p>
        )}
        {loading ? (
          <Loader label="Loading demo organizations" />
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={Search}
            title={
              search
                ? "No organizations match your search"
                : "No approved demo organizations yet"
            }
            description={
              search
                ? "Try another name, mission, or location."
                : "Organizations will appear after a demo administrator completes a review."
            }
          />
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((ngo) => (
              <article
                key={ngo.id}
                className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 font-bold text-green-900">
                    {ngo.name.slice(0, 2).toUpperCase()}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-900">
                    <ShieldCheck size={14} />
                    Demo · {ngo.verification_status}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-gray-900">
                  {ngo.name}
                </h3>
                <p className="mt-2 line-clamp-4 text-sm leading-6 text-gray-600">
                  {ngo.description ||
                    "Community organization accepting item donations."}
                </p>
                {(ngo.city || ngo.state || ngo.country) && (
                  <p className="mt-4 flex items-center gap-1.5 text-sm text-gray-500">
                    <MapPin size={15} />
                    {[ngo.city, ngo.state, ngo.country]
                      .filter(Boolean)
                      .join(", ")}
                  </p>
                )}
                {ngo.website && (
                  <a
                    href={ngo.website}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex text-sm font-semibold text-green-800 underline"
                  >
                    Visit example website
                  </a>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
