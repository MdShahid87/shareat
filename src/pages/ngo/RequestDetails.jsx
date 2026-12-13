/**
 * Loads a donation request and exposes NGO demo actions for accepting/rejecting, scheduling pickup, and advancing its status.
 */
import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { z } from "zod";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import Loader from "../../components/common/Loader";
import StatusBadge from "../../components/common/StatusBadge";
import {
  getDonationDetails,
  scheduleDonationPickup,
  updateDonationStatus,
} from "../../services/donationService";

export default function RequestDetails() {
  const { requestId } = useParams();
  const [row, setRow] = useState(null);
  const [scheduledAt, setScheduledAt] = useState("");
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const reload = useCallback(
    async () => setRow(await getDonationDetails(requestId)),
    [requestId],
  );
  useEffect(() => {
    let active = true;
    getDonationDetails(requestId)
      .then((data) => {
        if (active) setRow(data);
      })
      .catch((cause) => {
        if (active) setError(cause.message || "Could not load this request.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [requestId]);
  async function act(action) {
    setError("");
    setBusy(true);
    try {
      if (action === "schedule") {
        const parsed = z
          .string()
          .min(1, "Choose a collection time.")
          .safeParse(scheduledAt);
        if (!parsed.success) throw new Error(parsed.error.issues[0].message);
        const date = new Date(parsed.data);
        if (Number.isNaN(date.valueOf()) || date <= new Date())
          throw new Error("Choose a future collection time.");
        await scheduleDonationPickup(requestId, date.toISOString(), note);
      } else await updateDonationStatus(requestId, action, note);
      await reload();
      setNote("");
    } catch (cause) {
      setError(cause.message || "This request could not be updated.");
    } finally {
      setBusy(false);
    }
  }
  if (loading) return <Loader label="Loading donation request" />;
  if (error && !row)
    return (
      <p role="alert" className="rounded-lg bg-red-50 p-4 text-sm text-red-800">
        {error}
      </p>
    );
  if (!row) return null;
  const dateFmt = (value) =>
    value ? new Date(value).toLocaleString() : "Not provided";
  return (
    <div className="mx-auto max-w-5xl">
      <Link
        to="/ngo/requests"
        className="text-sm font-semibold text-green-800 hover:underline"
      >
        ← Donation requests
      </Link>
      <div className="mt-3 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{row.item_name}</h1>
          <p className="mt-1 text-sm text-gray-500">
            Request received {dateFmt(row.created_at)}
          </p>
        </div>
        <StatusBadge status={row.status.replaceAll("_", " ")} />
      </div>
      {error && (
        <p
          role="alert"
          className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-800"
        >
          {error}
        </p>
      )}
      <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_.8fr]">
        <section className="space-y-4">
          <article className="rounded-2xl border border-gray-200 bg-white p-5">
            <h2 className="font-semibold">Donation details</h2>
            <dl className="mt-4 grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-gray-500">Category</dt>
                <dd className="mt-1 font-medium">{row.category}</dd>
              </div>
              <div>
                <dt className="text-gray-500">Condition</dt>
                <dd className="mt-1 font-medium capitalize">{row.condition}</dd>
              </div>
              <div>
                <dt className="text-gray-500">Quantity</dt>
                <dd className="mt-1 font-medium">{row.quantity}</dd>
              </div>
              <div>
                <dt className="text-gray-500">Donor</dt>
                <dd className="mt-1 font-mono text-xs">{row.donor_id}</dd>
              </div>
              <div className="col-span-2">
                <dt className="text-gray-500">Description</dt>
                <dd className="mt-1 whitespace-pre-wrap">
                  {row.description || "No additional description."}
                </dd>
              </div>
            </dl>
          </article>
          <article className="rounded-2xl border border-gray-200 bg-white p-5">
            <h2 className="font-semibold">Collection information</h2>
            <p className="mt-3 text-sm text-gray-700">
              {row.pickup_address}, {row.pickup_city} {row.pickup_postal_code}
            </p>
            <p className="mt-2 text-sm text-gray-600">
              Donor preferred: {dateFmt(row.pickupRequest?.requested_at)}
            </p>
            {row.pickupRequest?.donor_note && (
              <p className="mt-2 text-sm text-gray-600">
                Note: {row.pickupRequest.donor_note}
              </p>
            )}
            {row.images.length > 0 && (
              <div className="mt-4 grid grid-cols-2 gap-3">
                {row.images.map((image) => (
                  <img
                    key={image.id}
                    src={image.url}
                    alt="Donated items"
                    className="h-36 w-full rounded-lg object-cover"
                  />
                ))}
              </div>
            )}
          </article>
        </section>
        <aside className="space-y-4">
          <article className="rounded-2xl border border-gray-200 bg-white p-5">
            <h2 className="font-semibold">Request actions</h2>
            <div className="mt-4 space-y-3">
              {row.status === "pending" && (
                <>
                  <Button
                    className="w-full"
                    disabled={busy}
                    onClick={() => act("accepted")}
                  >
                    Accept request
                  </Button>
                  <Button
                    variant="danger"
                    className="w-full"
                    disabled={busy}
                    onClick={() => act("rejected")}
                  >
                    Reject request
                  </Button>
                </>
              )}
              {row.status === "accepted" && (
                <>
                  <Input
                    id="collection-time"
                    label="Collection date and time"
                    type="datetime-local"
                    value={scheduledAt}
                    onChange={(event) => setScheduledAt(event.target.value)}
                  />
                  <Button
                    className="w-full"
                    disabled={busy}
                    onClick={() => act("schedule")}
                  >
                    {busy ? "Saving…" : "Schedule collection"}
                  </Button>
                </>
              )}
              {row.status === "pickup_scheduled" && (
                <Button
                  className="w-full"
                  disabled={busy}
                  onClick={() => act("collected")}
                >
                  Mark collected
                </Button>
              )}
              {row.status === "collected" && (
                <Button
                  className="w-full"
                  disabled={busy}
                  onClick={() => act("distributed")}
                >
                  Mark distributed
                </Button>
              )}
              {row.status === "distributed" && (
                <Button
                  className="w-full"
                  disabled={busy}
                  onClick={() => act("completed")}
                >
                  Mark completed
                </Button>
              )}
              {["completed", "rejected", "cancelled"].includes(row.status) && (
                <p className="text-sm text-gray-500">This request is closed.</p>
              )}
              <div>
                <label
                  htmlFor="action-note"
                  className="mb-1.5 block text-sm font-medium text-gray-700"
                >
                  Update note (optional)
                </label>
                <textarea
                  id="action-note"
                  rows={3}
                  maxLength={1000}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                />
              </div>
            </div>
          </article>
          <article className="rounded-2xl border border-gray-200 bg-white p-5">
            <h2 className="font-semibold">Status history</h2>
            <ol className="mt-4 space-y-4">
              {row.history.map((event) => (
                <li key={event.id} className="border-l-2 border-green-200 pl-3">
                  <p className="text-sm font-semibold capitalize">
                    {event.to_status.replaceAll("_", " ")}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    {dateFmt(event.created_at)}
                  </p>
                  {event.note && (
                    <p className="mt-1 text-sm text-gray-600">{event.note}</p>
                  )}
                </li>
              ))}
            </ol>
          </article>
        </aside>
      </div>
    </div>
  );
}
