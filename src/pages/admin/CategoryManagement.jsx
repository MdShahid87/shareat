import { useEffect, useState } from "react";
import { z } from "zod";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import Loader from "../../components/common/Loader";
import {
  getCategories,
  saveCategory,
  deleteCategory,
} from "../../services/adminService";

const empty = { name: "", slug: "", description: "", active: true };
export default function CategoryManagement() {
  const [rows, setRows] = useState([]);
  const [values, setValues] = useState(empty);
  const [editId, setEditId] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  async function refresh() {
    setRows(await getCategories());
  }
  useEffect(() => {
    let active = true;
    getCategories()
      .then((data) => {
        if (active) setRows(data);
      })
      .catch((e) => {
        if (active) setError(e.message || "Could not load categories.");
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
      name: row.name,
      slug: row.slug,
      description: row.description,
      active: row.active,
    });
  }
  async function submit(event) {
    event.preventDefault();
    setError("");
    setMessage("");
    const parsed = z
      .object({
        name: z.string().trim().min(2).max(80),
        slug: z
          .string()
          .trim()
          .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
        description: z.string().max(1000),
      })
      .safeParse(values);
    if (!parsed.success) {
      setError(parsed.error.issues[0].message);
      return;
    }
    setBusy(true);
    try {
      await saveCategory(
        { ...parsed.data, active: values.active },
        editId || undefined,
      );
      await refresh();
      setEditId("");
      setValues(empty);
      setMessage("Category saved.");
    } catch (cause) {
      setError(cause.message || "Could not save category.");
    } finally {
      setBusy(false);
    }
  }
  async function remove(id) {
    if (!window.confirm("Delete this category from the active donor choices?"))
      return;
    try {
      await deleteCategory(id);
      await refresh();
    } catch (cause) {
      setError(cause.message || "Could not delete category.");
    }
  }
  if (loading) return <Loader label="Loading categories" />;
  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="text-2xl font-bold text-gray-900">Category management</h1>
      <p className="mt-1 text-sm text-gray-600">
        Manage item categories available in donation forms.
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
            {editId ? "Edit category" : "Add category"}
          </h2>
          <Input
            id="name"
            name="name"
            label="Name"
            required
            value={values.name}
            onChange={set}
          />
          <Input
            id="slug"
            name="slug"
            label="Slug"
            required
            hint="Lowercase words separated with hyphens."
            value={values.slug}
            onChange={set}
          />
          <div>
            <label
              htmlFor="description"
              className="mb-1.5 block text-sm font-medium"
            >
              Description
            </label>
            <textarea
              id="description"
              name="description"
              rows={3}
              maxLength={1000}
              className="w-full rounded-lg border border-gray-300 p-3 text-sm"
              value={values.description}
              onChange={set}
            />
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={values.active}
              onChange={(e) =>
                setValues((current) => ({
                  ...current,
                  active: e.target.checked,
                }))
              }
            />
            Available to donors
          </label>
          <div className="flex gap-2">
            <Button type="submit" disabled={busy}>
              {busy ? "Saving…" : editId ? "Save changes" : "Add category"}
            </Button>
            {editId && (
              <Button
                variant="secondary"
                onClick={() => {
                  setEditId("");
                  setValues(empty);
                }}
              >
                Cancel
              </Button>
            )}
          </div>
        </form>
        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
          <h2 className="border-b border-gray-100 px-5 py-4 font-semibold">
            Categories ({rows.length})
          </h2>
          {rows.length === 0 ? (
            <p className="p-8 text-center text-sm text-gray-500">
              No categories.
            </p>
          ) : (
            <ul className="divide-y divide-gray-100">
              {rows.map((row) => (
                <li
                  key={row.id}
                  className="flex flex-wrap items-center justify-between gap-3 p-4"
                >
                  <div>
                    <p className="font-semibold text-gray-900">
                      {row.name}{" "}
                      <span className="ml-2 text-xs font-normal text-gray-500">
                        {row.slug}
                      </span>
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      {row.description || "No description."} ·{" "}
                      {row.active ? "Active" : "Inactive"}
                    </p>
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
                      Delete
                    </Button>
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
