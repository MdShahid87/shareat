/**
 * Renders an admin screen over local demo records; client-side role checks do not provide secure admin authorization.
 */
import { useEffect, useState } from "react";
import Loader from "../../components/common/Loader";
import Button from "../../components/common/Button";
import StatusBadge from "../../components/common/StatusBadge";
import {
  getNGOVerificationRequests,
  reviewNGO,
} from "../../services/adminService";

export default function NGOVerification() {
  const [ngos, setNgos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [notes, setNotes] = useState({});
  async function refresh() {
    setNgos(await getNGOVerificationRequests());
  }
  useEffect(() => {
    let active = true;
    getNGOVerificationRequests()
      .then((data) => {
        if (active) setNgos(data);
      })
      .catch((e) => {
        if (active)
          setError(e.message || "Could not load verification requests.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);
  async function decide(ngo, status) {
    setError("");
    const note = (notes[ngo.id] || "").trim();
    if (status === "rejected" && note.length < 5) {
      setError("Enter a rejection reason of at least five characters.");
      return;
    }
    setBusy(ngo.id);
    try {
      await reviewNGO(ngo.id, status, note);
      await refresh();
    } catch (cause) {
      setError(cause.message || "Review action failed.");
    } finally {
      setBusy("");
    }
  }
  if (loading) return <Loader label="Loading NGO verification requests" />;
  return (
    <div className="mx-auto max-w-7xl">
      <h1 className="text-2xl font-bold text-gray-900">NGO verification</h1>
      <p className="mt-1 text-sm text-gray-600">
        Only approved organizations appear as verified donor partners. Review
        decisions are enforced by a database RPC restricted to admins.
      </p>
      {error && (
        <p
          role="alert"
          className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-800"
        >
          {error}
        </p>
      )}
      {ngos.length === 0 ? (
        <div className="mt-5 rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center text-sm text-gray-500">
          No organization applications found.
        </div>
      ) : (
        <div className="mt-5 grid gap-4">
          {ngos.map((ngo) => (
            <article
              key={ngo.id}
              className="rounded-2xl border border-gray-200 bg-white p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">
                    {ngo.name}
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    {ngo.city || ""}
                    {ngo.state ? ", " + ngo.state : ""}
                    {ngo.country ? " · " + ngo.country : ""} · Submitted{" "}
                    {new Date(ngo.created_at).toLocaleDateString()}
                  </p>
                </div>
                <StatusBadge status={ngo.verification_status} />
              </div>
              <div className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                <p>
                  <span className="text-gray-500">Registration:</span>{" "}
                  {ngo.registration_number}
                </p>
                <p>
                  <span className="text-gray-500">Contact:</span>{" "}
                  {ngo.contact_email} {ngo.contact_phone || ""}
                </p>
                <p className="sm:col-span-2 text-gray-700">{ngo.description}</p>
                {ngo.website && (
                  <a
                    href={ngo.website}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-green-800 underline"
                  >
                    Organization website
                  </a>
                )}
              </div>
              {ngo.latestReview?.note && (
                <p className="mt-3 rounded-lg bg-gray-50 p-3 text-sm text-gray-700">
                  <strong>Latest review note:</strong> {ngo.latestReview.note}
                </p>
              )}
              <div className="sm:col-span-2">
                <p className="font-medium text-gray-700">
                  Private verification documents ({ngo.documents.length})
                </p>
                {ngo.documents.length === 0 ? (
                  <p className="mt-1 text-sm text-amber-800">
                    No verification documents uploaded.
                  </p>
                ) : (
                  <ul className="mt-2 flex flex-wrap gap-3">
                    {ngo.documents.map((doc) => (
                      <li key={doc.id}>
                        <a
                          href={doc.url}
                          target="_blank"
                          rel="noreferrer"
                          className="font-semibold text-green-800 underline"
                        >
                          {doc.document_type}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              {ngo.verification_status === "pending" && (
                <div className="mt-4 border-t border-gray-100 pt-4">
                  <label
                    htmlFor={"review-" + ngo.id}
                    className="mb-1.5 block text-sm font-medium text-gray-700"
                  >
                    Review note (required when rejecting)
                  </label>
                  <textarea
                    id={"review-" + ngo.id}
                    rows={2}
                    maxLength={2000}
                    className="w-full rounded-lg border border-gray-300 p-3 text-sm"
                    value={notes[ngo.id] || ""}
                    onChange={(e) =>
                      setNotes((current) => ({
                        ...current,
                        [ngo.id]: e.target.value,
                      }))
                    }
                  />
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Button
                      size="sm"
                      disabled={busy === ngo.id}
                      onClick={() => decide(ngo, "approved")}
                    >
                      {busy === ngo.id ? "Saving…" : "Approve organization"}
                    </Button>
                    <Button
                      size="sm"
                      variant="danger"
                      disabled={busy === ngo.id}
                      onClick={() => decide(ngo, "rejected")}
                    >
                      Reject with reason
                    </Button>
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
