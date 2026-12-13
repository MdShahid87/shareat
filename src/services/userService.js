/**
 * Provides local demo user-management operations for admin preview screens.
 */
import { getProfile, updateProfile } from "./authService";
import { getCurrentDemoUser, publicDemoUser } from "./demoStore";

export { getProfile, updateProfile };

export async function getCurrentUserProfile() {
  return publicDemoUser(getCurrentDemoUser());
}
