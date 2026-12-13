/**
 * Provides local demo pickup operations used by donation flows.
 */
import {
  changePickupPreference,
  scheduleDonationPickup,
} from "./donationService";

export { changePickupPreference, scheduleDonationPickup };

export async function getPickupDetails(donationId) {
  const { getDonationDetails } = await import("./donationService");
  const donation = await getDonationDetails(donationId);
  return donation.pickupRequest;
}
