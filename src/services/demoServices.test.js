/**
 * Documents the purpose of this module within the Shareat frontend.
 */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { registerDonor, signIn, signOut } from "./authService";
import {
  getActiveCategories,
  getMyDonations,
  getDonationDetails,
  updateDonationStatus,
} from "./donationService";
import { getApprovedNGOs } from "./ngoService";

function installStorage() {
  const values = new Map();
  vi.stubGlobal("window", {
    localStorage: {
      getItem: (key) => values.get(key) ?? null,
      setItem: (key, value) => values.set(key, String(value)),
      removeItem: (key) => values.delete(key),
    },
    dispatchEvent: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  });
  vi.stubGlobal(
    "CustomEvent",
    class CustomEvent {
      constructor(type, init) {
        this.type = type;
        this.detail = init?.detail;
      }
    },
  );
}

describe("Shareat local demo data services", () => {
  beforeEach(() => {
    vi.unstubAllGlobals();
    installStorage();
  });

  it("signs into a clearly marked donor demo account", async () => {
    const result = await signIn({
      email: "donor@shareat.demo",
      password: "shareat-demo",
    });
    expect(result.profile).toMatchObject({
      role: "donor",
      full_name: "Aarav Mehta",
    });
    expect(result.profile.password).toBeUndefined();
  });

  it("rejects incorrect demo credentials", async () => {
    await expect(
      signIn({ email: "donor@shareat.demo", password: "wrong" }),
    ).rejects.toThrow("incorrect");
  });

  it("registers a local donor profile without making it an admin", async () => {
    const result = await registerDonor({
      email: "new@example.test",
      password: "test-password",
      fullName: "Test Donor",
      phone: "123",
    });
    expect(result.profile).toMatchObject({
      role: "donor",
      full_name: "Test Donor",
    });
  });

  it("returns demo categories and only approved-state demo organizations", async () => {
    expect(await getActiveCategories()).toHaveLength(4);
    const organizations = await getApprovedNGOs();
    expect(organizations.length).toBeGreaterThan(0);
    expect(
      organizations.every(
        (ngo) => ngo.verification_status === "approved" && ngo.demoOnly,
      ),
    ).toBe(true);
  });

  it("filters donations to the signed-in donor fixture", async () => {
    await signIn({ email: "donor@shareat.demo", password: "shareat-demo" });
    const rows = await getMyDonations();
    expect(rows).toHaveLength(3);
    await expect(
      getDonationDetails("demo-donation-1002"),
    ).resolves.toMatchObject({
      status: "completed",
      history: expect.any(Array),
    });
  });

  it("allows the NGO demo fixture to move a request through its next transition", async () => {
    await signIn({ email: "ngo@shareat.demo", password: "shareat-demo" });
    await updateDonationStatus(
      "demo-donation-1001",
      "collected",
      "Demo handoff",
    );
    await expect(
      getDonationDetails("demo-donation-1001"),
    ).resolves.toMatchObject({ status: "collected" });
  });

  it("clears the local session on sign out", async () => {
    await signIn({ email: "donor@shareat.demo", password: "shareat-demo" });
    await signOut();
    await expect(getMyDonations()).rejects.toThrow("Sign in");
  });
});
