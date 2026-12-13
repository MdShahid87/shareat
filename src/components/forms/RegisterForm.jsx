/**
 * Implements reusable form UI and reports user input or submit events to its parent.
 */
import { useState } from "react";
import Button from "../common/Button";
import Input from "../common/Input";

export default function RegisterForm({
  onSubmit,
  busy = false,
  mode = "donor",
}) {
  const [values, setValues] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
  });
  const [error, setError] = useState("");
  const set = (event) =>
    setValues((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  async function submit(event) {
    event.preventDefault();
    setError("");
    if (values.fullName.trim().length < 2 || values.password.length < 8) {
      setError("Enter a name and a password of at least eight characters.");
      return;
    }
    try {
      await onSubmit?.({
        ...values,
        fullName: values.fullName.trim(),
        email: values.email.trim(),
      });
    } catch (cause) {
      setError(cause.message || "Registration failed.");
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
        id="register-name"
        name="fullName"
        label="Full name"
        autoComplete="name"
        minLength={2}
        required
        value={values.fullName}
        onChange={set}
      />
      <Input
        id="register-email"
        name="email"
        type="email"
        label="Email address"
        autoComplete="email"
        required
        value={values.email}
        onChange={set}
      />
      <Input
        id="register-phone"
        name="phone"
        type="tel"
        label="Phone (optional)"
        autoComplete="tel"
        value={values.phone}
        onChange={set}
      />
      <Input
        id="register-password"
        name="password"
        type="password"
        label="Password"
        autoComplete="new-password"
        minLength={8}
        required
        value={values.password}
        onChange={set}
      />
      <Button type="submit" className="w-full" disabled={busy}>
        {busy
          ? "Creating…"
          : mode === "ngo"
            ? "Create NGO demo account"
            : "Create donor demo account"}
      </Button>
      <p className="text-xs leading-5 text-amber-800">
        Demo mode only. Do not enter a password you use elsewhere.
      </p>
    </form>
  );
}
