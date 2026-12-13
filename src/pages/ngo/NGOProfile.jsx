/**
 * Renders an NGO page and accesses organization or donation data through local demo services.
 */
import { useEffect, useState } from "react";
import { z } from "zod";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import Loader from "../../components/common/Loader";
import StatusBadge from "../../components/common/StatusBadge";
import {
  getMyNGO,
  getMyVerificationDocuments,
  removeNGOVerificationDocument,
  updateMyNGOProfile,
  uploadNGOVerificationDocument,
} from "../../services/ngoService";

const emptyProfile = {
  name: "",
  description: "",
  website: "",
  contact_email: "",
  contact_phone: "",
  address: "",
  city: "",
  state: "",
  country: "",
};

const profileSchema = z.object({
  name: z.string().trim().min(2, "Enter an organization name.").max(180),
  description: z.string().trim().max(4000),
  website: z.union([
    z.literal(""),
    z.string().url().refine((value) => /^https?:\/\//i.test(value), "Use an http or https website URL."),
  ]),
  contact_email: z.string().trim().email("Enter a valid contact email."),
  contact_phone: z.string().max(32),
  address: z.string().max(300),
  city: z.string().max(120),
  state: z.string().max(120),
  country: z.string().max(120),
});

export default function NGOProfile() {
  const [ngo, setNgo] = useState(null);
  const [values, setValues] = useState(emptyProfile);
  const [documents, setDocuments] = useState([]);
  const [file, setFile] = useState(null);
  const [documentType, setDocumentType] = useState("Registration certificate");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const data = await getMyNGO();
        if (!data) throw new Error("No organization is linked to this account.");
        const docs = await getMyVerificationDocuments(data.id);
        if (!active) return;
        setNgo(data);
        setDocuments(docs);
        setValues({
          name: data.name,
          description: data.description || "",
          website: data.website || "",
          contact_email: data.contact_email,
          contact_phone: data.contact_phone || "",
          address: data.address || "",
          city: data.city || "",
          state: data.state || "",
          country: data.country || "",
        });
      } catch (cause) {
        if (active) setError(cause.message || "Could not load NGO profile.");
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => { active = false; };
  }, []);

  function updateField(event) {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    setError("");
    setMessage("");
    const parsed = profileSchema.safeParse(values);
    if (!parsed.success) {
      setError(parsed.error.issues[0].message);
      return;
    }
    setBusy(true);
    try {
      const updated = await updateMyNGOProfile(parsed.data);
      setNgo((current) => ({ ...current, ...updated }));
      setMessage("Organization profile saved.");
    } catch (cause) {
      setError(cause.message || "Could not save profile.");
    } finally {
      setBusy(false);
    }
  }

  async function upload(event) {
    event.preventDefault();
    setError("");
    setMessage("");
    if (!file) {
      setError("Choose a verification document first.");
      return;
    }
    setBusy(true);
    try {
      await uploadNGOVerificationDocument(ngo.id, file, documentType);
      setDocuments(await getMyVerificationDocuments(ngo.id));
      setFile(null);
      event.target.reset();
      setMessage("Verification document uploaded privately.");
    } catch (cause) {
      setError(cause.message || "Could not upload document.");
    } finally {
      setBusy(false);
    }
  }

  async function remove(document) {
    setBusy(true);
    setError("");
    try {
      await removeNGOVerificationDocument(document);
      setDocuments(await getMyVerificationDocuments(ngo.id));
    } catch (cause) {
      setError(cause.message || "Could not remove document.");
    } finally {
      setBusy(false);
    }
  }

  if (loading) return <Loader label="Loading NGO profile" />;
  if (!ngo) return <p role="alert" className="rounded-lg bg-red-50 p-4 text-sm text-red-800">{error || "No organization is linked to this account."}</p>;

  return (
    <div className="mx-auto max-w-3xl">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">NGO profile</h1>
          <p className="mt-1 text-sm text-gray-600">Keep organization details and verification materials current.</p>
        </div>
        <StatusBadge status={ngo.verification_status} />
      </div>
      <div className="mt-5 rounded-xl border border-gray-200 bg-white p-4 text-sm leading-6 text-gray-700">
        <strong>Verification status:</strong> {ngo.verification_status}. Only approved organizations appear to donors as verified partners. Registration number: {ngo.registration_number}.
      </div>
      {error && <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-800">{error}</p>}
      {message && <p role="status" className="mt-4 rounded-lg bg-green-50 p-3 text-sm text-green-900">{message}</p>}

      <form onSubmit={submit} className="mt-5 space-y-4 rounded-2xl border border-gray-200 bg-white p-5 sm:p-7">
        <h2 className="font-semibold">Organization information</h2>
        <Input id="name" name="name" label="Organization name" required value={values.name} onChange={updateField} />
        <div>
          <label htmlFor="description" className="mb-1.5 block text-sm font-medium">Description</label>
          <textarea id="description" name="description" rows={4} maxLength={4000} className="w-full rounded-lg border border-gray-300 p-3 text-sm" value={values.description} onChange={updateField} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input id="contact_email" name="contact_email" label="Public contact email" type="email" required value={values.contact_email} onChange={updateField} />
          <Input id="contact_phone" name="contact_phone" label="Organization phone" value={values.contact_phone} onChange={updateField} />
        </div>
        <Input id="website" name="website" label="Website" type="url" value={values.website} onChange={updateField} />
        <Input id="address" name="address" label="Address" value={values.address} onChange={updateField} />
        <div className="grid gap-4 sm:grid-cols-3">
          <Input id="city" name="city" label="City" value={values.city} onChange={updateField} />
          <Input id="state" name="state" label="State / region" value={values.state} onChange={updateField} />
          <Input id="country" name="country" label="Country" value={values.country} onChange={updateField} />
        </div>
        <Button type="submit" disabled={busy}>{busy ? "Saving…" : "Save profile"}</Button>
      </form>

      <section className="mt-5 rounded-2xl border border-gray-200 bg-white p-5 sm:p-7">
        <h2 className="font-semibold text-gray-900">Verification documents</h2>
        <p className="mt-1 text-sm leading-6 text-gray-600">Private documents are visible only to your organization and Shareat administrators. Upload registration or authorization records in PDF, JPG, or PNG format (10 MB maximum).</p>
        {ngo.verification_status === "pending" ? (
          <form onSubmit={upload} className="mt-4 grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
            <Input id="documentType" label="Document type" value={documentType} onChange={(event) => setDocumentType(event.target.value)} />
            <input aria-label="Choose verification document" type="file" accept="application/pdf,image/jpeg,image/png" onChange={(event) => setFile(event.target.files?.[0] || null)} className="block w-full text-sm" />
            <Button type="submit" disabled={busy}>{busy ? "Uploading…" : "Upload"}</Button>
          </form>
        ) : (
          <p className="mt-3 text-xs text-gray-500">Document uploads are locked after review. Contact an administrator if updated documents are needed.</p>
        )}
        {documents.length === 0 ? (
          <p className="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">No verification documents uploaded.</p>
        ) : (
          <ul className="mt-4 divide-y divide-gray-100">
            {documents.map((document) => (
              <li key={document.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div>
                  <a href={document.url} target="_blank" rel="noreferrer" className="font-medium text-green-800 underline">{document.document_type}</a>
                  <p className="mt-1 text-xs text-gray-500">Added {new Date(document.created_at).toLocaleDateString()} · private signed link expires in 5 minutes</p>
                </div>
                {ngo.verification_status === "pending" && <Button size="sm" variant="danger" disabled={busy} onClick={() => remove(document)}>Remove</Button>}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
