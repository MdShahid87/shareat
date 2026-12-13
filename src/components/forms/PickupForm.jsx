/**
 * Implements reusable form UI and reports user input or submit events to its parent.
 */
import { useState } from "react";
import Button from "../common/Button";
import Input from "../common/Input";

// Define the PickupForm component and receive props from its parent.
export default function PickupForm({
  initialValues = {},
  onSubmit,
  busy = false,
  submitLabel = "Save pickup preference",
}) {
  const [requestedAt, setRequestedAt] = useState(
    initialValues.requested_at || "",
  );
  const [note, setNote] = useState(initialValues.note || "");
  const [error, setError] = useState("");

  // Handle form submission.
  async function submit(event) {
    event.preventDefault();
    setError("");
    const date = new Date(requestedAt);
    if (!requestedAt || Number.isNaN(date.valueOf()) || date <= new Date()) {
      setError("Choose a future pickup date and time.");
      return;
    }
    try {
      await onSubmit?.({ requested_at: date.toISOString(), note: note.trim() });
    } catch (cause) {
      setError(
        cause.message || "The demo pickup preference could not be saved.",
      );
    }
  }
  return (
    <form onSubmit={submit} className="space-y-4">
      {error && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 p-3 text-sm text-red-800"
        >
          {error}
        </p>
      )}
      <Input
        id="pickup-date"
        type="datetime-local"
        label="Preferred date and time"
        required
        value={requestedAt}
        onChange={(event) => setRequestedAt(event.target.value)}
      />
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium text-gray-700">
          Pickup notes (optional)
        </span>
        <textarea
          rows={3}
          maxLength={2000}
          value={note}
          onChange={(event) => setNote(event.target.value)}
          className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
        />
      </label>
      <Button type="submit" disabled={busy}>
        {busy ? "Saving…" : submitLabel}
      </Button>
    </form>
  );
}
