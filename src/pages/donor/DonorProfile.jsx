/**
 * Renders a donor page and loads or changes the signed-in demo user data through services.
 */
import { useState } from "react";
import { z } from "zod";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import { useAuth } from "../../context/useAuth";
import { updateProfile } from "../../services/authService";

export default function DonorProfile() {
  const { profile, refreshProfile, user } = useAuth();
  const [draft, setDraft] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const values = draft || {
    full_name: profile?.full_name || "",
    phone: profile?.phone || "",
  };
  const set = (event) =>
    setDraft((current) => ({
      ...(current || values),
      [event.target.name]: event.target.value,
    }));
  async function submit(event) {
    event.preventDefault();
    setError("");
    setMessage("");
    const parsed = z
      .object({
        full_name: z.string().trim().min(2).max(160),
        phone: z.string().max(32),
      })
      .safeParse(values);
    if (!parsed.success) {
      setError(parsed.error.issues[0].message);
      return;
    }
    setBusy(true);
    try {
      await updateProfile(parsed.data);
      await refreshProfile();
      setMessage("Profile saved.");
    } catch (cause) {
      setError(cause.message || "Could not save your profile.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-2xl font-bold text-gray-900">Profile</h1>
      <p className="mt-1 text-sm text-gray-600">
        Manage your Shareat contact details.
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
      <form
        onSubmit={submit}
        className="mt-5 space-y-4 rounded-2xl border border-gray-200 bg-white p-5 sm:p-7"
      >
        <Input
          id="full_name"
          name="full_name"
          label="Full name"
          required
          value={values.full_name}
          onChange={set}
        />
        <Input
          id="email"
          label="Email"
          type="email"
          value={user?.email || ""}
          disabled
          hint="Email address is managed by your sign-in account."
        />
        <Input
          id="phone"
          name="phone"
          label="Phone"
          type="tel"
          value={values.phone}
          onChange={set}
        />
        <Button type="submit" disabled={busy}>
          {busy ? "Saving…" : "Save profile"}
        </Button>
      </form>
    </div>
  );
}
