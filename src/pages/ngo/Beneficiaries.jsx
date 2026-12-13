/**
 * Renders an NGO page and accesses organization or donation data through local demo services.
 */
import { useEffect, useState } from "react";
import { z } from "zod";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import Loader from "../../components/common/Loader";
import {
  getBeneficiaries,
  saveBeneficiary,
  deleteBeneficiary,
} from "../../services/beneficiaryService";
import { getMyNGO } from "../../services/ngoService";

export default function Beneficiaries() {
  const [ngoId, setNgoId] = useState("");
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [editId, setEditId] = useState("");
  const [values, setValues] = useState({ name: "", household: "", notes: "" });
  async function refresh(id) {
    setRows(await getBeneficiaries(id));
  }
  useEffect(() => {
    let active = true;
    getMyNGO()
      .then(async (ngo) => {
        if (!ngo) throw new Error("No organization is linked to this account.");
        const data = await getBeneficiaries(ngo.id);
        if (active) {
          setNgoId(ngo.id);
          setRows(data);
        }
      })
      .catch((cause) => {
        if (active)
          setError(cause.message || "Could not load beneficiary records.");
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
  function edit(row) {
    setEditId(row.id);
    setValues({
      name: row.display_name,
      household: row.household_size || "",
      notes: row.notes || "",
    });
  }
  async function submit(event) {
    event.preventDefault();
    setError("");
    setMessage("");
    const parsed = z
      .object({
        name: z.string().trim().min(2).max(160),
        household: z.string().optional(),
        notes: z.string().max(2000),
      })
      .safeParse(values);
    if (!parsed.success) {
      setError(parsed.error.issues[0].message);
      return;
    }
    if (
      values.household &&
      (!Number.isInteger(Number(values.household)) ||
        Number(values.household) < 1)
    ) {
      setError("Household size must be a positive whole number.");
      return;
    }
    setBusy(true);
    try {
      await saveBeneficiary(
        ngoId,
        {
          display_name: values.name,
          household_size: values.household,
          notes: values.notes,
        },
        editId || undefined,
      );
      await refresh(ngoId);
      setValues({ name: "", household: "", notes: "" });
      setEditId("");
      setMessage("Beneficiary record saved.");
    } catch (cause) {
      setError(cause.message || "Could not save beneficiary record.");
    } finally {
      setBusy(false);
    }
  }
  async function remove(id) {
    if (!window.confirm("Remove this beneficiary record?")) return;
    try {
      await deleteBeneficiary(id);
      await refresh(ngoId);
    } catch (cause) {
      setError(cause.message || "Could not remove record.");
    }
  }
  if (loading) return <Loader label="Loading beneficiaries" />;
  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="text-2xl font-bold text-gray-900">Beneficiaries</h1>
      <p className="mt-1 text-sm text-gray-600">
        Private to your organization. Avoid entering unnecessary sensitive
        personal data.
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
      <div className="mt-5 grid gap-5 lg:grid-cols-[.8fr_1.2fr]">
        <form
          onSubmit={submit}
          className="h-fit space-y-4 rounded-2xl border border-gray-200 bg-white p-5"
        >
          <h2 className="font-semibold">
            {editId ? "Edit beneficiary record" : "Add beneficiary record"}
          </h2>
          <Input
            id="name"
            name="name"
            label="Display name or reference"
            required
            value={values.name}
            onChange={set}
          />
          <Input
            id="household"
            name="household"
            label="Household size (optional)"
            type="number"
            min="1"
            value={values.household}
            onChange={set}
          />
          <div>
            <label
              htmlFor="notes"
              className="mb-1.5 block text-sm font-medium text-gray-700"
            >
              Notes
            </label>
            <textarea
              id="notes"
              name="notes"
              maxLength={2000}
              rows={4}
              className="w-full rounded-lg border border-gray-300 p-3 text-sm"
              value={values.notes}
              onChange={set}
            />
          </div>
          <div className="flex gap-2">
            <Button type="submit" disabled={busy}>
              {busy ? "Saving…" : editId ? "Save changes" : "Add record"}
            </Button>
            {editId && (
              <Button
                variant="secondary"
                onClick={() => {
                  setEditId("");
                  setValues({ name: "", household: "", notes: "" });
                }}
              >
                Cancel
              </Button>
            )}
          </div>
        </form>
        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
          <h2 className="border-b border-gray-100 px-5 py-4 font-semibold">
            Organization records
          </h2>
          {rows.length === 0 ? (
            <p className="p-8 text-center text-sm text-gray-500">
              No beneficiary records added.
            </p>
          ) : (
            <ul className="divide-y divide-gray-100">
              {rows.map((row) => (
                <li key={row.id} className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold">{row.display_name}</p>
                      <p className="mt-1 text-sm text-gray-500">
                        {row.household_size || "—"} household members
                      </p>
                      {row.notes && (
                        <p className="mt-2 text-sm text-gray-600">
                          {row.notes}
                        </p>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => edit(row)}
                      >
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="danger"
                        onClick={() => remove(row.id)}
                      >
                        Remove
                      </Button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
