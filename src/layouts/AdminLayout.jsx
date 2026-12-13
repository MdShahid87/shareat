/**
 * Composes a page frame, shared navigation, and nested route content for one audience.
 */
import DashboardLayout from "./DashboardLayout";
const links = [
  { label: "Overview", to: "/admin" },
  { label: "User management", to: "/admin/users" },
  { label: "NGO verification", to: "/admin/ngos" },
  { label: "Donation management", to: "/admin/donations" },
  { label: "Categories", to: "/admin/categories" },
  { label: "Reports and disputes", to: "/admin/reports" },
  { label: "Notifications", to: "/admin/notifications" },
];
export default function AdminLayout() {
  return <DashboardLayout role="Admin" title="Administration" links={links} />;
}
