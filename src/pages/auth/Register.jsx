/**
 * Renders an account page and uses local demo authentication services; see the service layer for features unavailable in demo mode.
 */
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import { registerDonor } from "../../services/authService";

const schema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name."),
  email: z.string().trim().email("Enter a valid email address."),
  phone: z.string().trim().max(32).optional(),
  password: z.string().min(8, "Use at least 8 characters."),
});

export default function Register() {
  const navigate = useNavigate();
  const [values, setValues] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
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
      const response = await registerDonor(result.data);
      if (response.needsEmailConfirmation)
        setMessage("Check your email to confirm your account, then sign in.");
      else navigate("/donor", { replace: true });
    } catch (cause) {
      setError(cause.message || "We could not create your account.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <h1 className="text-2xl font-bold text-gray-900">
        Create a donor account
      </h1>
      <p className="mt-2 text-sm leading-6 text-gray-600">
        Join Shareat to share useful items with community organizations.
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
        <Input
          id="fullName"
          name="fullName"
          label="Full name"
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
          label="Phone (optional)"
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
          hint="At least 8 characters."
          value={values.password}
          onChange={set}
        />
        <Button type="submit" className="w-full" disabled={busy}>
          {busy ? "Creating account…" : "Create account"}
        </Button>
      </form>
      <p className="mt-5 text-center text-sm text-gray-600">
        Registering an organization?{" "}
        <Link
          to="/partner-registration"
          className="font-semibold text-green-800 hover:underline"
        >
          Partner with Shareat
        </Link>
      </p>
      <p className="mt-3 text-center text-sm text-gray-600">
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
