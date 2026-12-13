/**
 * Composes a page frame, shared navigation, and nested route content for one audience.
 */
import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import Sidebar from "../components/dashboard/Sidebar";
import { useAuth } from "../context/useAuth";

export default function DashboardLayout({ role, title, links }) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const { profile, signOut } = useAuth();
  const navigate = useNavigate();
  async function leave() {
    setError("");
    try {
      await signOut();
      navigate("/login", { replace: true });
    } catch (cause) {
      setError(cause.message || "Could not sign out.");
    }
  }
  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader title={title} role={role} profile={profile} onMenuClick={() => setOpen((value) => !value)} onSignOut={leave} signOutError={error} />
      <div className="mx-auto flex max-w-[1600px]">
        <Sidebar role={role} links={links} open={open} onNavigate={() => setOpen(false)} onSignOut={leave} className="fixed inset-x-0 top-16 z-30 max-h-[calc(100vh-4rem)] overflow-y-auto border-b border-gray-200 lg:static lg:h-[calc(100vh-4rem)] lg:max-h-none" />
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
