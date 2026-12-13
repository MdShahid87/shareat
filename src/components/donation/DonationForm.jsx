/**
 * Implements reusable donation UI for displaying donation information or collecting workflow input.
 */
import { useState } from "react";
import Button from "../common/Button";
import Input from "../common/Input";
import Select from "../common/Select";
import ItemImageUpload from "./ItemImageUpload";

// Stores the default values for the donation form.
const initial = {
  item_name: "",
  category: "",
  condition: "good",
  quantity: 1,
  description: "",
  ngo_id: "",
  pickup_address: "",
  pickup_city: "",
  pickup_postal_code: "",
  requested_at: "",
  pickup_note: "",
};

export default function DonationForm({
  categories = [],
  ngos = [],
  onSubmit,
  onCancel,
  busy = false,
  submitLabel = "Submit donation request",
}) {
  const [values, setValues] = useState(initial);
  const [files, setFiles] = useState([]);
  const [error, setError] = useState("");

  // Updates the value of the input field that triggered the event.
  const set = (event) =>
    setValues((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  // Handles form submission.
  async function submit(event) {
    event.preventDefault();
    setError("");
    if (new Date(values.requested_at) <= new Date()) {
      setError("Choose a future preferred pickup time.");
      return;
    }
    try {
      await onSubmit?.(
        {
          ...values,
          quantity: Number(values.quantity),
          requested_at: new Date(values.requested_at).toISOString(),
        },
        files,
      );
    } catch (cause) {
      setError(cause.message || "The demo donation could not be submitted.");
    }
  }
  return (
    <form
      onSubmit={submit}
      className="space-y-6 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7"
    >
      {error && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 p-3 text-sm text-red-800"
        >
          {error}
        </p>
      )}
      <section className="space-y-4">
        <h2 className="border-b border-gray-100 pb-2 text-sm font-bold uppercase tracking-wide text-gray-700">
          Item details
        </h2>
        <Input
          id="item_name"
          name="item_name"
          label="Item name"
          minLength={2}
          maxLength={180}
          required
          value={values.item_name}
          onChange={set}
        />
        <div className="grid gap-4 sm:grid-cols-3">
          <Select
            id="category"
            name="category"
            label="Category"
            required
            options={categories.map((item) => ({
              value: item.name,
              label: item.name,
            }))}
            value={values.category}
            onChange={set}
          />
          <Select
            id="condition"
            name="condition"
            label="Condition"
            required
            options={["new", "good", "fair"].map((value) => ({
              value,
              label: value[0].toUpperCase() + value.slice(1),
            }))}
            value={values.condition}
            onChange={set}
          />
          <Input
            id="quantity"
            name="quantity"
            type="number"
            min="1"
            max="10000"
            label="Quantity"
            required
            value={values.quantity}
            onChange={set}
          />
        </div>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-gray-700">
            Description
          </span>
          <textarea
            name="description"
            rows={4}
            maxLength={4000}
            value={values.description}
            onChange={set}
            className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-100"
          />
        </label>
      </section>
      <section>
        <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-gray-700">
          Item photos
        </h2>
        <ItemImageUpload files={files} onChange={setFiles} disabled={busy} />
        <p className="mt-2 text-xs leading-5 text-gray-500">
          In this prototype, files are saved to this browser only.
        </p>
      </section>
      <section className="space-y-4">
        <h2 className="border-b border-gray-100 pb-2 text-sm font-bold uppercase tracking-wide text-gray-700">
          Organization and pickup
        </h2>
        <Select
          id="ngo_id"
          name="ngo_id"
          label="Preferred organization (optional)"
          placeholder="No preference"
          options={ngos.map((item) => ({
            value: item.id,
            label: `${item.name}${item.city ? ` · ${item.city}` : ""}`,
          }))}
          value={values.ngo_id}
          onChange={set}
        />
        <Input
          id="pickup_address"
          name="pickup_address"
          label="Pickup address"
          minLength={5}
          required
          value={values.pickup_address}
          onChange={set}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            id="pickup_city"
            name="pickup_city"
            label="City"
            required
            value={values.pickup_city}
            onChange={set}
          />
          <Input
            id="pickup_postal_code"
            name="pickup_postal_code"
            label="Postal code"
            maxLength={24}
            value={values.pickup_postal_code}
            onChange={set}
          />
        </div>
        <Input
          id="requested_at"
          name="requested_at"
          label="Preferred pickup date and time"
          type="datetime-local"
          required
          value={values.requested_at}
          onChange={set}
        />
        <Input
          id="pickup_note"
          name="pickup_note"
          label="Pickup notes (optional)"
          maxLength={2000}
          value={values.pickup_note}
          onChange={set}
        />
      </section>
      <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={busy}>
          {busy ? "Saving…" : submitLabel}
        </Button>
      </div>
    </form>
  );
}
