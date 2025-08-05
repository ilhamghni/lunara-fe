import { getAllBusinesses } from "./api/business-info.api";
import { getAccessToken, isTokenValid } from "@/modules/auth/utils";

/**
 * Check if user has completed business information
 * Returns true if user has at least one business, false otherwise
 * Should only be called from protected routes with valid authentication
 */
export async function hasBusinessInfo(): Promise<boolean> {
  try {
    const token = getAccessToken();
    if (!token || !isTokenValid(token)) {
      console.log("Invalid token in hasBusinessInfo");
      throw new Error("Invalid or missing authentication token");
    }

    const businesses = await getAllBusinesses();
    const hasData = businesses && businesses.length > 0;
    console.log("Business check result:", { businessCount: businesses?.length || 0, hasData });
    
    return hasData;
  } catch (error) {
    console.error("Error checking business info:", error);
    
    if (error instanceof Error && error.message.includes("token")) {
      throw error;
    }
    
    return false;
  }
}

/**
 * Get user's primary business (first business)
 */
export async function getPrimaryBusiness() {
  try {
    const token = getAccessToken();
    if (!token || !isTokenValid(token)) {
      console.log("Invalid token in getPrimaryBusiness");
      throw new Error("Invalid or missing authentication token");
    }

    const businesses = await getAllBusinesses();
    return businesses && businesses.length > 0 ? businesses[0] : null;
  } catch (error) {
    console.error("Error getting primary business:", error);
    
    // Re-throw token errors to be handled by the caller
    if (error instanceof Error && error.message.includes("token")) {
      throw error;
    }
    
    return null;
  }
}