/**
 * Composes a page frame, shared navigation, and nested route content for one audience.
 */
import DashboardLayout from "./DashboardLayout";
const links = [
  { label: "Overview", to: "/ngo" },
  { label: "Donation requests", to: "/ngo/requests" },
  { label: "Donation history", to: "/ngo/history" },
  { label: "Beneficiaries", to: "/ngo/beneficiaries" },
  { label: "Notifications", to: "/ngo/notifications" },
  { label: "NGO profile", to: "/ngo/profile" },
];
export default function NGOLayout() {
  return <DashboardLayout role="NGO" title="Partner dashboard" links={links} />;
}
