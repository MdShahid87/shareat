/**

 * Maps public, auth, donor, NGO, and admin URLs to pages, wrapping dashboard branches in shared layouts and guards.

 */

import { Route, Routes } from "react-router-dom";
import PublicLayout from "../layouts/PublicLayout";
import AuthLayout from "../layouts/AuthLayout";
import DonorLayout from "../layouts/DonorLayout";
import NGOLayout from "../layouts/NGOLayout";
import AdminLayout from "../layouts/AdminLayout";
import ProtectedRoute from "./ProtectedRoute";
import RoleBasedRoute from "./RoleBasedRoute";
import Home from "../pages/public/Home";
import About from "../pages/public/About";
import ExploreNGOs from "../pages/public/ExploreNGOs";
import HowItWorks from "../pages/public/HowItWorks";
import Contact from "../pages/public/Contact";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import PartnerRegistration from "../pages/auth/PartnerRegistration";
import ForgotPassword from "../pages/auth/ForgotPassword";
import ResetPassword from "../pages/auth/ResetPassword";
import AuthCallback from "../pages/auth/AuthCallback";
import DonorDashboard from "../pages/donor/DonorDashboard";
import CreateDonation from "../pages/donor/CreateDonation";
import MyDonations from "../pages/donor/MyDonations";
import DonationDetails from "../pages/donor/DonationDetails";
import SchedulePickup from "../pages/donor/SchedulePickup";
import DonorProfile from "../pages/donor/DonorProfile";
import NGODashboard from "../pages/ngo/NGODashboard";
import DonationRequests from "../pages/ngo/DonationRequests";
import RequestDetails from "../pages/ngo/RequestDetails";
import NGOProfile from "../pages/ngo/NGOProfile";
import Beneficiaries from "../pages/ngo/Beneficiaries";
import NotificationCenter from "../components/dashboard/NotificationCenter";
import AdminDashboard from "../pages/admin/AdminDashboard";
import UserManagement from "../pages/admin/UserManagement";
import NGOVerification from "../pages/admin/NGOVerification";
import DonationManagement from "../pages/admin/DonationManagement";
import CategoryManagement from "../pages/admin/CategoryManagement";
import ReportManagement from "../pages/admin/ReportManagement";
import PagePlaceholder from "../components/common/PagePlaceholder";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="explore-ngos" element={<ExploreNGOs />} />
        <Route path="how-it-works" element={<HowItWorks />} />
        <Route path="contact" element={<Contact />} />
        <Route
          path="privacy-policy"
          element={
            <PagePlaceholder
              title="Privacy policy"
              description="Privacy information will be published before the live service launches."
            />
          }
        />
        <Route
          path="terms"
          element={
            <PagePlaceholder
              title="Terms and conditions"
              description="Service terms will be published before the live service launches."
            />
          }
        />
      </Route>
      <Route element={<AuthLayout />}>
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="partner-registration" element={<PartnerRegistration />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
        <Route path="reset-password" element={<ResetPassword />} />
        <Route path="auth/callback" element={<AuthCallback />} />
      </Route>
      <Route element={<ProtectedRoute />}>
        <Route element={<RoleBasedRoute roles={["donor"]} />}>
          <Route path="donor" element={<DonorLayout />}>
            <Route index element={<DonorDashboard />} />
            <Route path="donations/new" element={<CreateDonation />} />
            <Route path="donations" element={<MyDonations />} />
            <Route path="history" element={<MyDonations />} />
            <Route path="donations/:donationId" element={<DonationDetails />} />
            <Route
              path="donations/:donationId/schedule"
              element={<SchedulePickup />}
            />
            <Route path="profile" element={<DonorProfile />} />
            <Route path="notifications" element={<NotificationCenter />} />
          </Route>
        </Route>
        <Route element={<RoleBasedRoute roles={["ngo"]} />}>
          <Route path="ngo" element={<NGOLayout />}>
            <Route index element={<NGODashboard />} />
            <Route path="requests" element={<DonationRequests />} />
            <Route path="history" element={<DonationRequests historyOnly />} />
            <Route path="requests/:requestId" element={<RequestDetails />} />
            <Route path="profile" element={<NGOProfile />} />
            <Route path="beneficiaries" element={<Beneficiaries />} />
            <Route path="notifications" element={<NotificationCenter />} />
          </Route>
        </Route>
        <Route element={<RoleBasedRoute roles={["admin"]} />}>
          <Route path="admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="users" element={<UserManagement />} />
            <Route path="ngos" element={<NGOVerification />} />
            <Route path="donations" element={<DonationManagement />} />
            <Route path="categories" element={<CategoryManagement />} />
            <Route path="reports" element={<ReportManagement />} />
            <Route path="notifications" element={<NotificationCenter />} />
          </Route>
        </Route>
      </Route>
      <Route
        path="*"
        element={
          <PagePlaceholder
            title="Page not found"
            description="We could not find that page."
          />
        }
      />
    </Routes>
  );
}
