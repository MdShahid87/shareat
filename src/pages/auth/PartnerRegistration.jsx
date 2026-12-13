/**
 * Renders an account page and uses local demo authentication services; see the service layer for features unavailable in demo mode.
 */
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import { registerNGO } from "../../services/authService";

const schema = z.object({
  fullName: z.string().trim().min(2, "Enter the contact person's name."),
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(8, "Use at least 8 characters."),
  ngoName: z.string().trim().min(2, "Enter the organization name."),
  registrationNumber: z
    .string()
    .trim()
    .min(2, "Enter the registration identifier."),
  description: z
    .string()
    .trim()
    .min(20, "Add at least 20 characters describing your organization.")
    .max(2000),
  website: z
    .union([z.literal(""), z.string().url("Enter a valid URL.")])
    .optional(),
  phone: z.string().trim().max(32).optional(),
  ngoPhone: z.string().trim().max(32).optional(),
  city: z.string().trim().min(2, "Enter a city."),
  state: z.string().trim().optional(),
  country: z.string().trim().min(2, "Enter a country."),
});

export default function PartnerRegistration() {
  const navigate = useNavigate();
  const [values, setValues] = useState({
    fullName: "",
    email: "",
    password: "",
    ngoName: "",
    registrationNumber: "",
    description: "",
    website: "",
    phone: "",
    ngoPhone: "",
    city: "",
    state: "",
    country: "",
  });
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (event) =>
    setValues((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  async function submit(event) {
    event.preventDefault();
    setError("");
    setMessage("");
    const result = schema.safeParse(values);
    if (!result.success) {
      setError(result.error.issues[0].message);
      return;
    }
    setBusy(true);
    try {
      const response = await registerNGO(result.data);
      if (response.needsEmailConfirmation)
        setMessage(
          "Confirm your email to continue. Your organization will remain pending until an administrator reviews it.",
        );
      else navigate("/ngo", { replace: true });
    } catch (cause) {
      setError(
        cause.message || "We could not submit your partner registration.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <h1 className="text-2xl font-bold text-gray-900">Register an NGO</h1>
      <p className="mt-2 text-sm leading-6 text-gray-600">
        Submit your organization for review. NGO accounts remain pending until
        an administrator approves them.
      </p>
      {error && (
        <p
          role="alert"
          className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-800"
        >
          {error}
        </p>
      )}
      {message && (
        <p
          role="status"
          className="mt-4 rounded-lg bg-green-50 p-3 text-sm text-green-900"
        >
          {message}
        </p>
      )}
      <form className="mt-6 space-y-4" onSubmit={submit}>
        <h2 className="border-b border-gray-100 pb-2 text-sm font-bold uppercase tracking-wide text-gray-700">
          Account contact
        </h2>
        <Input
          id="fullName"
          name="fullName"
          label="Contact person"
          autoComplete="name"
          required
          value={values.fullName}
          onChange={set}
        />
        <Input
          id="email"
          name="email"
          label="Email address"
          type="email"
          autoComplete="email"
          required
          value={values.email}
          onChange={set}
        />
        <Input
          id="phone"
          name="phone"
          label="Contact phone"
          type="tel"
          autoComplete="tel"
          value={values.phone}
          onChange={set}
        />
        <Input
          id="password"
          name="password"
          label="Password"
          type="password"
          autoComplete="new-password"
          required
          minLength={8}
          value={values.password}
          onChange={set}
        />
        <h2 className="border-b border-gray-100 pb-2 pt-2 text-sm font-bold uppercase tracking-wide text-gray-700">
          Organization details
        </h2>
        <Input
          id="ngoName"
          name="ngoName"
          label="Organization name"
          required
          value={values.ngoName}
          onChange={set}
        />
        <Input
          id="registrationNumber"
          name="registrationNumber"
          label="Registration identifier"
          required
          value={values.registrationNumber}
          onChange={set}
        />
        <div>
          <label
            htmlFor="description"
            className="mb-1.5 block text-sm font-medium text-gray-700"
          >
            Organization description
          </label>
          <textarea
            id="description"
            name="description"
            required
            minLength={20}
            maxLength={2000}
            rows={4}
            className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-100"
            value={values.description}
            onChange={set}
          />
        </div>
        <Input
          id="website"
          name="website"
          label="Website (optional)"
          type="url"
          value={values.website}
          onChange={set}
        />
        <Input
          id="ngoPhone"
          name="ngoPhone"
          label="Organization phone"
          type="tel"
          value={values.ngoPhone}
          onChange={set}
        />
        <div className="grid grid-cols-2 gap-3">
          <Input
            id="city"
            name="city"
            label="City"
            required
            value={values.city}
            onChange={set}
          />
          <Input
            id="state"
            name="state"
            label="State / region"
            value={values.state}
            onChange={set}
          />
        </div>
        <Input
          id="country"
          name="country"
          label="Country"
          required
          value={values.country}
          onChange={set}
        />
        <Button type="submit" className="w-full" disabled={busy}>
          {busy ? "Submitting…" : "Submit for verification"}
        </Button>
      </form>
      <p className="mt-5 text-center text-sm text-gray-600">
        Already registered?{" "}
        <Link
          to="/login"
          className="font-semibold text-green-800 hover:underline"
        >
          Sign in
        </Link>
      </p>
    </>
  );
}
