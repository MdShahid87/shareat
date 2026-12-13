/**
 * Implements reusable form UI and reports user input or submit events to its parent.
 */
import { useState } from "react";
import Button from "../common/Button";
import Input from "../common/Input";

export default function LoginForm({
  onSubmit,
  busy = false,
  error: externalError = "",
  submitLabel = "Sign in",
}) {
  const [values, setValues] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  async function submit(event) {
    event.preventDefault();
    setError("");
    try {
      await onSubmit?.({
        email: values.email.trim(),
        password: values.password,
      });
    } catch (cause) {
      setError(cause.message || "Sign in failed.");
    }
  }
  const update = (event) =>
    setValues((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  return (
    <form onSubmit={submit} className="space-y-4">
      {(externalError || error) && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 p-3 text-sm text-red-800"
        >
          {externalError || error}
        </p>
      )}
      <Input
        id="login-email"
        name="email"
        label="Email address"
        type="email"
        autoComplete="email"
        required
        value={values.email}
        onChange={update}
      />
      <Input
        id="login-password"
        name="password"
        label="Password"
        type="password"
        autoComplete="current-password"
        required
        value={values.password}
        onChange={update}
      />
      <Button type="submit" disabled={busy} className="w-full">
        {busy ? "Signing in…" : submitLabel}
      </Button>
    </form>
  );
}
