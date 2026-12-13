/**
 * Contains clearly labeled fictional development-preview records used to seed local browser storage, not live platform information.
 */
// Public demo credentials are for local previews only. Never use in production.
export const users = [
  {
    id: "demo-donor-1",
    email: "donor@shareat.demo",
    password: "shareat-demo",
    role: "donor",
    account_status: "active",
    full_name: "Aarav Mehta",
    phone: "+91 90000 00001",
    demoOnly: true,
  },
  {
    id: "demo-ngo-1",
    email: "ngo@shareat.demo",
    password: "shareat-demo",
    role: "ngo",
    account_status: "active",
    full_name: "Mira Shah",
    phone: "+91 90000 00002",
    ngo_id: "demo-ngo-udaan",
    demoOnly: true,
  },
  {
    id: "demo-admin-1",
    email: "admin@shareat.demo",
    password: "shareat-demo",
    role: "admin",
    account_status: "active",
    full_name: "Shareat Demo Admin",
    phone: "",
    demoOnly: true,
  },
];
