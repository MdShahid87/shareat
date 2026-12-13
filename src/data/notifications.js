/**
 * Contains clearly labeled fictional development-preview records used to seed local browser storage, not live platform information.
 */
// Demonstration fixtures only. These entries exist only in the current browser profile.
export const notifications = [
  {
    id: "demo-notification-1",
    user_id: "demo-donor-1",
    title: "Pickup scheduled",
    body: "Your winter clothing bundle has a demo collection time of 22 Nov 2026.",
    link_path: "/donor/donations/demo-donation-1001",
    read_at: null,
    created_at: "2026-11-14T09:00:00.000Z",
  },
  {
    id: "demo-notification-2",
    user_id: "demo-donor-1",
    title: "Donation completed",
    body: "Your kitchen essentials demo donation has completed its journey.",
    link_path: "/donor/donations/demo-donation-1002",
    read_at: "2026-11-07T10:00:00.000Z",
    created_at: "2026-11-06T08:00:00.000Z",
  },
  {
    id: "demo-notification-3",
    user_id: "demo-ngo-1",
    title: "New donation request",
    body: "A demo clothing bundle is waiting for your review.",
    link_path: "/ngo/requests/demo-donation-1001",
    read_at: null,
    created_at: "2026-11-12T08:31:00.000Z",
  },
  {
    id: "demo-notification-4",
    user_id: "demo-admin-1",
    title: "NGO review queue",
    body: "One illustrative organization profile is awaiting a demo review.",
    link_path: "/admin/ngos",
    read_at: null,
    created_at: "2026-11-18T08:00:00.000Z",
  },
];
