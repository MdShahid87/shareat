/**
 * Loads donation choices, validates donor input, and submits the donation and optional images through local demo services.
 */
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import Select from "../../components/common/Select";
import Loader from "../../components/common/Loader";
import ItemImageUpload from "../../components/donation/ItemImageUpload";
import {
  createDonation,
  getActiveCategories,
} from "../../services/donationService";
import { getApprovedNGOs } from "../../services/ngoService";

// Validate form field shapes; the service layer repeats important workflow checks.
const schema = z.object({
  item_name: z.string().trim().min(2, "Enter an item name.").max(180),
  category: z.string().min(1, "Choose a category."),
  condition: z.enum(["new", "good", "fair"]),
  quantity: z.coerce.number().int().min(1).max(10000),
  description: z.string().trim().max(4000),
  ngo_id: z.string().optional(),
  pickup_address: z.string().trim().min(5, "Enter a complete pickup address."),
  pickup_city: z.string().trim().min(2, "Enter your pickup city."),
  pickup_postal_code: z.string().trim().max(24).optional(),
  requested_at: z.string().min(1, "Choose a preferred pickup date and time."),
  pickup_note: z.string().trim().max(2000).optional(),
});

export default function CreateDonation() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [ngos, setNgos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [files, setFiles] = useState([]);
  const [partialDonationId, setPartialDonationId] = useState(null);
  const [partialType, setPartialType] = useState(null);
  const [values, setValues] = useState({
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
  });
  // Load categories and approved demo NGOs together and ignore results after unmount.
  useEffect(() => {
    let active = true;
    Promise.all([getActiveCategories(), getApprovedNGOs()])
      .then(([nextCategories, nextNgos]) => {
        if (active) {
          setCategories(nextCategories);
          setNgos(nextNgos);
        }
      })
      .catch((cause) => {
        if (active)
          setError(cause.message || "We could not load donation options.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);
  const set = (event) =>
    setValues((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  // Validate input and a future pickup time before submitting through the demo service.
  async function submit(event) {
    event.preventDefault();
    setError("");
    setPartialDonationId(null);
    setPartialType(null);
    const result = schema.safeParse(values);
    if (!result.success) {
      setError(result.error.issues[0].message);
      return;
    }
    const requestedAt = new Date(result.data.requested_at);
    if (Number.isNaN(requestedAt.valueOf()) || requestedAt <= new Date()) {
      setError("Choose a future pickup preference.");
      return;
    }
    setBusy(true);
    try {
      const donation = await createDonation(
        { ...result.data, requested_at: requestedAt.toISOString() },
        files,
      );
      navigate("/donor/donations/" + donation.id, { replace: true });
    } catch (cause) {
      setPartialDonationId(cause.donationId || null);
      setPartialType(cause.partialType || null);
      setError(cause.message || "Your donation could not be submitted.");
    } finally {
      setBusy(false);
    }
  }
  if (loading) return <Loader label="Loading donation options" />;
  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6">
        <Link
          to="/donor/donations"
          className="text-sm font-medium text-green-800 hover:underline"
        >
          ← My donations
        </Link>
        <h1 className="mt-3 text-2xl font-bold text-gray-900">
          Create a donation
        </h1>
        <p className="mt-1 text-sm text-gray-600">
          Share clear details so the organization can plan a safe collection.
        </p>
      </div>
      {error && (
        <p
          role="alert"
          className="mb-5 rounded-lg bg-red-50 p-3 text-sm text-red-800"
        >
          {error}
        </p>
      )}
      {partialDonationId && (
        <p className="mb-5 text-sm text-gray-700">
          Your request exists. Open its details to review the saved request. The
          missing {partialType === "images" ? "images" : "pickup preference"}{" "}
          will need attention before the handoff can proceed:{" "}
          <Link
            className="font-semibold text-green-800 underline"
            to={`/donor/donations/${partialDonationId}`}
          >
            donation details
          </Link>
          .
        </p>
      )}
      <form
        onSubmit={submit}
        className="space-y-6 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7"
      >
        <section className="space-y-4">
          <h2 className="border-b border-gray-100 pb-2 text-sm font-bold uppercase tracking-wide text-gray-700">
            Item details
          </h2>
          <Input
            id="item_name"
            name="item_name"
            label="Item name"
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
              options={categories.map((category) => ({
                value: category.name,
                label: category.name,
              }))}
              value={values.category}
              onChange={set}
            />
            <Select
              id="condition"
              name="condition"
              label="Condition"
              required
              placeholder=""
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
          <div>
            <label
              htmlFor="description"
              className="mb-1.5 block text-sm font-medium text-gray-700"
            >
              Description
            </label>
            <textarea
              id="description"
              name="description"
              maxLength={4000}
              rows={4}
              className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-100"
              value={values.description}
              onChange={set}
            />
          </div>
        </section>
        <section className="space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-wide text-gray-700">
            Item photos
          </h2>
          <ItemImageUpload files={files} onChange={setFiles} disabled={busy} />
          <p className="text-xs text-gray-500">
            Files stay in this browser’s local demo storage.
          </p>
        </section>
        <section className="space-y-4">
          <h2 className="border-b border-gray-100 pb-2 text-sm font-bold uppercase tracking-wide text-gray-700">
            Organization and pickup
          </h2>
          <p className="text-xs text-gray-500">
            Only approved organizations are selectable. Your pickup address is
            shared only for coordination.
          </p>
          <Select
            id="ngo_id"
            name="ngo_id"
            label="Preferred organization (optional)"
            placeholder="No preference"
            options={ngos.map((ngo) => ({
              value: ngo.id,
              label: ngo.name + (ngo.city ? " · " + ngo.city : ""),
            }))}
            value={values.ngo_id}
            onChange={set}
          />
          <Input
            id="pickup_address"
            name="pickup_address"
            label="Pickup address"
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
            value={values.pickup_note}
            onChange={set}
          />
        </section>
        <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">
          <Button as={Link} to="/donor/donations" variant="secondary">
            Cancel
          </Button>
          <Button type="submit" disabled={busy}>
            {busy ? "Submitting…" : "Submit donation request"}
          </Button>
        </div>
      </form>
    </div>
  );
}
