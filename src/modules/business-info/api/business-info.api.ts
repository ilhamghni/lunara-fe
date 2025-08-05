import { getAccessToken, isTokenValid } from "@/modules/auth/utils";
import {
  Business,
  BusinessFormData,
  BusinessResponse,
  BusinessCreateResponse,
} from "../types";

const apiUrl = process.env.NEXT_PUBLIC_API_URL;

function getAuthHeaders() {
  const token = getAccessToken?.();

  if (!token || !isTokenValid(token)) {
    throw new Error("Invalid or missing authentication token");
  }

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

// Get business for current user
export async function getAllBusinesses(): Promise<Business[]> {
  try {
    const headers = getAuthHeaders();

    const res = await fetch(`${apiUrl}/api/business`, {
      method: "GET",
      headers,
    });

    if (!res.ok) {
      if (res.status === 401) {
        throw new Error("Authentication token is invalid or expired");
      }
      if (res.status === 404) {
        console.log("No business found for user (404)");
        return [];
      }
      const errorText = await res.text();
      throw new Error(`API Error: ${res.status} - ${errorText}`);
    }

    const response: BusinessResponse = await res.json();


    const result = response.data ? [response.data] : [];
    console.log("API business response:", { hasData: !!response.data, result });

    return result;
  } catch (error) {
    console.error("Error fetching business:", error);

    if (
      error instanceof Error &&
      (error.message.includes("token") ||
        error.message.includes("Authentication"))
    ) {
      throw error;
    }

    return [];
  }
}

// Create new business
export async function createBusiness(
  data: BusinessFormData
): Promise<BusinessCreateResponse> {
  try {
    const headers = getAuthHeaders();

    const res = await fetch(`${apiUrl}/api/business`, {
      method: "POST",
      headers,
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      if (res.status === 401) {
        throw new Error("Authentication token is invalid or expired");
      }
      const errorText = await res.text();
      throw new Error(`API Error: ${res.status} - ${errorText}`);
    }

    return res.json();
  } catch (error) {
    console.error("Error creating business:", error);
    throw error;
  }
}

// Update business
export async function updateBusiness(
  id: number,
  data: Partial<BusinessFormData>
): Promise<BusinessCreateResponse> {
  try {
    const headers = getAuthHeaders();

    const res = await fetch(`${apiUrl}/api/business/${id}`, {
      method: "PATCH",
      headers,
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      if (res.status === 401) {
        throw new Error("Authentication token is invalid or expired");
      }
      const errorText = await res.text();
      throw new Error(`API Error: ${res.status} - ${errorText}`);
    }

    return res.json();
  } catch (error) {
    console.error("Error updating business:", error);
    throw error;
  }
}

// Delete business
export async function deleteBusiness(
  id: number
): Promise<BusinessCreateResponse> {
  try {
    const headers = getAuthHeaders();

    const res = await fetch(`${apiUrl}/api/business/${id}`, {
      method: "DELETE",
      headers,
    });

    if (!res.ok) {
      if (res.status === 401) {
        throw new Error("Authentication token is invalid or expired");
      }
      const errorText = await res.text();
      throw new Error(`API Error: ${res.status} - ${errorText}`);
    }

    return res.json();
  } catch (error) {
    console.error("Error deleting business:", error);
    throw error;
  }
}
