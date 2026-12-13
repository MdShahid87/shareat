/**
 * Renders an account page and uses local demo authentication services; see the service layer for features unavailable in demo mode.
 */
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import { signIn } from "../../services/authService";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [values, setValues] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (event) =>
    setValues((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  async function submit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      const { profile } = await signIn(values);
      const requested = location.state?.from?.pathname;
      navigate(
        requested && requested.startsWith("/" + profile.role)
          ? requested
          : "/" + profile.role,
        { replace: true },
      );
    } catch (cause) {
      setError(cause.message || "We could not sign you in.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <h1 className="text-2xl font-bold text-gray-900">Welcome back</h1>
      <p className="mt-2 text-sm text-gray-600">
        Sign in to your Shareat account.
      </p>
      <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-950">
        <strong>Local demo accounts</strong>
        <p className="mt-1">donor@shareat.demo · ngo@shareat.demo · admin@shareat.demo</p>
        <p>Password: <code>shareat-demo</code>. Data stays in this browser only.</p>
      </div>
      {error && (
        <p
          role="alert"
          className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-800"
        >
          {error}
        </p>
      )}
      <form className="mt-6 space-y-4" onSubmit={submit}>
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
          id="password"
          name="password"
          label="Password"
          type="password"
          autoComplete="current-password"
          required
          value={values.password}
          onChange={set}
        />
        <div className="text-right">
          <Link
            to="/forgot-password"
            className="text-sm font-semibold text-green-800 hover:underline"
          >
            Forgot password?
          </Link>
        </div>
        <Button type="submit" className="w-full" disabled={busy}>
          {busy ? "Signing in…" : "Sign in"}
        </Button>
      </form>
      <p className="mt-5 text-center text-sm text-gray-600">
        New to Shareat?{" "}
        <Link
          to="/register"
          className="font-semibold text-green-800 hover:underline"
        >
          Create donor account
        </Link>
      </p>
      <p className="mt-2 text-center text-sm text-gray-600">
        NGO?{" "}
        <Link
          to="/partner-registration"
          className="font-semibold text-green-800 hover:underline"
        >
          Register your organization
        </Link>
      </p>
    </>
  );
}
