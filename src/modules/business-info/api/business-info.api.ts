import { getAccessToken } from "@/modules/auth/utils";
import {
  Business,
  BusinessFormData,
  BusinessResponse,
  BusinessCreateResponse,
} from "../types";

const apiUrl = process.env.NEXT_PUBLIC_API_URL;

function getAuthHeaders() {
  const token = getAccessToken?.();
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

// Get business for current user
export async function getAllBusinesses(): Promise<Business[]> {
  try {
    const res = await fetch(`${apiUrl}/api/business`, {
      method: "GET",
      headers: getAuthHeaders(),
    });

    if (!res.ok) {
      if (res.status === 404) {
        // No business found, return empty array
        return [];
      }
      throw new Error(await res.text());
    }

    const response: BusinessResponse = await res.json();

    return response.data ? [response.data] : [];
  } catch (error) {
    console.error("Error fetching business:", error);
    return [];
  }
}

// Create new business
export async function createBusiness(
  data: BusinessFormData
): Promise<BusinessCreateResponse> {
  const res = await fetch(`${apiUrl}/api/business`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// Update business
export async function updateBusiness(
  id: number,
  data: Partial<BusinessFormData>
): Promise<BusinessCreateResponse> {
  const res = await fetch(`${apiUrl}/api/business/${id}`, {
    method: "PATCH",
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// Delete business
export async function deleteBusiness(
  id: number
): Promise<BusinessCreateResponse> {
  const res = await fetch(`${apiUrl}/api/business/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}
