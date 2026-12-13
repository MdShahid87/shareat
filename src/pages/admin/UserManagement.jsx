/**
 * Renders an admin screen over local demo records; client-side role checks do not provide secure admin authorization.
 */
import { useEffect, useState } from "react";
import Loader from "../../components/common/Loader";
import Button from "../../components/common/Button";
import StatusBadge from "../../components/common/StatusBadge";
import { getUsers, setAccountStatus } from "../../services/adminService";

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  async function refresh() {
    setUsers(await getUsers());
  }
  useEffect(() => {
    let active = true;
    getUsers()
      .then((data) => {
        if (active) setUsers(data);
      })
      .catch((e) => {
        if (active) setError(e.message || "Could not load users.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);
  async function toggle(user) {
    setError("");
    setBusy(user.id);
    try {
      await setAccountStatus(
        user.id,
        user.account_status === "active" ? "suspended" : "active",
      );
      await refresh();
    } catch (cause) {
      setError(cause.message || "Could not update account status.");
    } finally {
      setBusy("");
    }
  }
  if (loading) return <Loader label="Loading users" />;
  const donors = users.filter((user) => user.role === "donor");
  return (
    <div className="mx-auto max-w-7xl">
      <h1 className="text-2xl font-bold text-gray-900">User management</h1>
      <p className="mt-1 text-sm text-gray-600">
        Review donor accounts and suspend or restore access. Changes are
        enforced by database policies.
      </p>
      {error && (
        <p
          role="alert"
          className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-800"
        >
          {error}
        </p>
      )}
      <div className="mt-5 overflow-hidden rounded-2xl border border-gray-200 bg-white">
        <div className="border-b border-gray-100 px-5 py-4">
          <h2 className="font-semibold">Donors ({donors.length})</h2>
        </div>
        {donors.length === 0 ? (
          <p className="p-8 text-center text-sm text-gray-500">
            No donor accounts found.
          </p>
        ) : (
          <ul className="divide-y divide-gray-100">
            {donors.map((user) => (
              <li
                key={user.id}
                className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-semibold text-gray-900">
                    {user.full_name}
                  </p>
                  <p className="mt-1 text-sm text-gray-500">
                    {user.email} · Joined{" "}
                    {new Date(user.created_at).toLocaleDateString()}
                  </p>
                  <p className="mt-2">
                    <StatusBadge status={user.account_status} />
                  </p>
                </div>
                <Button
                  size="sm"
                  variant={
                    user.account_status === "active" ? "danger" : "secondary"
                  }
                  disabled={busy === user.id}
                  onClick={() => toggle(user)}
                >
                  {busy === user.id
                    ? "Saving…"
                    : user.account_status === "active"
                      ? "Suspend donor"
                      : "Restore donor"}
                </Button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
