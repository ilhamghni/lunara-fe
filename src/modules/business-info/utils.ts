import { getAllBusinesses } from "./api/business-info.api";

/**
 * Check if user has completed business information
 * Returns true if user has at least one business, false otherwise
 */
export async function hasBusinessInfo(): Promise<boolean> {
  try {
    const businesses = await getAllBusinesses();
    return businesses && businesses.length > 0;
  } catch (error) {
    console.error("Error checking business info:", error);
    return false;
  }
}

/**
 * Get user's primary business (first business)
 */
export async function getPrimaryBusiness() {
  try {
    const businesses = await getAllBusinesses();
    return businesses && businesses.length > 0 ? businesses[0] : null;
  } catch (error) {
    console.error("Error getting primary business:", error);
    return null;
  }
}
