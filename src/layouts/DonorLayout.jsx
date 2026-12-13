/**
 * Composes a page frame, shared navigation, and nested route content for one audience.
 */
import DashboardLayout from "./DashboardLayout";
const links = [
  { label: "Overview", to: "/donor" },
  { label: "Create donation", to: "/donor/donations/new" },
  { label: "My donations", to: "/donor/donations" },
  { label: "Donation history", to: "/donor/history" },
  { label: "Notifications", to: "/donor/notifications" },
  { label: "Profile", to: "/donor/profile" },
];
export default function DonorLayout() {
  return <DashboardLayout role="Donor" title="Donor dashboard" links={links} />;
}
