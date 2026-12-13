/**
 * Renders an account page and uses local demo authentication services; see the service layer for features unavailable in demo mode.
 */
import { useState } from "react";
import { Link } from "react-router-dom";
import { z } from "zod";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import { requestPasswordReset } from "../../services/authService";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  async function submit(event) {
    event.preventDefault();
    setError("");
    const parsed = z
      .string()
      .email("Enter a valid email address.")
      .safeParse(email.trim());
    if (!parsed.success) {
      setError(parsed.error.issues[0].message);
      return;
    }
    setBusy(true);
    try {
      await requestPasswordReset(parsed.data);
      setSent(true);
    } catch (cause) {
      setError(cause.message || "We could not send a reset email.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <h1 className="text-2xl font-bold text-gray-900">Reset your password</h1>
      <p className="mt-2 text-sm leading-6 text-gray-600">
        Enter your account email and we will send password reset instructions if
        an account matches.
      </p>
      {error && (
        <p
          role="alert"
          className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-800"
        >
          {error}
        </p>
      )}
      {sent ? (
        <p
          role="status"
          className="mt-5 rounded-lg bg-green-50 p-4 text-sm leading-6 text-green-900"
        >
          If that address is registered, a reset link is on its way. Check your
          inbox and spam folder.
        </p>
      ) : (
        <form className="mt-6 space-y-4" onSubmit={submit}>
          <Input
            id="email"
            label="Email address"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <Button type="submit" className="w-full" disabled={busy}>
            {busy ? "Sending…" : "Send reset link"}
          </Button>
        </form>
      )}
      <p className="mt-5 text-center text-sm text-gray-600">
        <Link
          to="/login"
          className="font-semibold text-green-800 hover:underline"
        >
          Back to sign in
        </Link>
      </p>
    </>
  );
}
