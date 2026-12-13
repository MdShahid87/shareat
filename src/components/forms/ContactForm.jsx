/**
 * Implements reusable form UI and reports user input or submit events to its parent.
 */
import { useState } from "react";
import Button from "../common/Button";
import Input from "../common/Input";

export default function ContactForm({ onSubmit, busy = false }) {
  const [values, setValues] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const set = (event) =>
    setValues((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  async function submit(event) {
    event.preventDefault();
    setError("");
    setNotice("");
    if (!onSubmit) {
      setError(
        "Contact sending is not configured in this local demo. Your message was not sent.",
      );
      return;
    }
    try {
      await onSubmit(values);
      setNotice("Your message was submitted.");
      setValues({ name: "", email: "", subject: "", message: "" });
    } catch (cause) {
      setError(cause.message || "Your message could not be sent.");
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
      {notice && (
        <p
          role="status"
          className="rounded-lg bg-green-50 p-3 text-sm text-green-900"
        >
          {notice}
        </p>
      )}
      <Input
        id="contact-name"
        name="name"
        label="Name"
        required
        value={values.name}
        onChange={set}
      />
      <Input
        id="contact-email"
        name="email"
        label="Email"
        type="email"
        required
        value={values.email}
        onChange={set}
      />
      <Input
        id="contact-subject"
        name="subject"
        label="Subject"
        maxLength={180}
        required
        value={values.subject}
        onChange={set}
      />
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium text-gray-700">
          Message
        </span>
        <textarea
          name="message"
          rows={5}
          minLength={10}
          maxLength={2000}
          required
          value={values.message}
          onChange={set}
          className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm"
        />
      </label>
      <Button type="submit" disabled={busy}>
        {busy ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
