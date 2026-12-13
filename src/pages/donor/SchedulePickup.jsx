/**
 * Renders a donor page and loads or changes the signed-in demo user data through services.
 */
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { z } from "zod";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import { changePickupPreference } from "../../services/donationService";

export default function SchedulePickup() {
  const { donationId } = useParams();
  const navigate = useNavigate();
  const [requestedAt, setRequestedAt] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event) {
    event.preventDefault();
    const result = z
      .string()
      .min(1, "Choose a preferred pickup time.")
      .safeParse(requestedAt);
    if (!result.success) {
      setError(result.error.issues[0].message);
      return;
    }
    const date = new Date(result.data);
    if (Number.isNaN(date.valueOf()) || date <= new Date()) {
      setError("Choose a future date and time.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      await changePickupPreference(donationId, date.toISOString(), note);
      navigate("/donor/donations/" + donationId, { replace: true });
    } catch (cause) {
      setError(cause.message || "Could not update the preferred pickup time.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="mx-auto max-w-xl">
      <Link
        to={"/donor/donations/" + donationId}
        className="text-sm font-semibold text-green-800 hover:underline"
      >
        ← Donation details
      </Link>
      <h1 className="mt-3 text-2xl font-bold text-gray-900">
        Update pickup preference
      </h1>
      {error && (
        <p
          role="alert"
          className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-800"
        >
          {error}
        </p>
      )}
      <form
        onSubmit={submit}
        className="mt-5 space-y-4 rounded-2xl border border-gray-200 bg-white p-5 sm:p-7"
      >
        <Input
          id="requestedAt"
          label="Preferred date and time"
          type="datetime-local"
          required
          value={requestedAt}
          onChange={(event) => setRequestedAt(event.target.value)}
        />
        <div>
          <label
            htmlFor="note"
            className="mb-1.5 block text-sm font-medium text-gray-700"
          >
            Pickup notes
          </label>
          <textarea
            id="note"
            maxLength={2000}
            rows={3}
            className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-green-700 focus:outline-none"
            value={note}
            onChange={(event) => setNote(event.target.value)}
          />
        </div>
        <Button type="submit" disabled={busy} className="w-full">
          {busy ? "Saving…" : "Save preference"}
        </Button>
      </form>
    </div>
  );
}
