import { getAccessToken } from "@/modules/auth/utils";
import { SubTypeResponse, SubTypesResponse } from "../types";

const apiUrl = process.env.NEXT_PUBLIC_API_URL;

function getAuthHeaders() {
  const token = getAccessToken?.();
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

// Create Sub Type
export async function createSubType(data: { name: string; type_id: number }) {
  const res = await fetch(`${apiUrl}/api/sub-type`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json() as Promise<SubTypeResponse>;
}

// Update Sub Type
export async function updateSubType(
  id: number,
  data: Partial<{ name: string; type_id: number }>
) {
  const res = await fetch(`${apiUrl}/api/sub-type/${id}`, {
    method: "PUT",
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json() as Promise<SubTypeResponse>;
}

// Activate Sub Type (restore dari deleted)
export async function activateSubType(id: number) {
  const res = await fetch(`${apiUrl}/api/sub-type/activate/${id}`, {
    method: "PATCH",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json() as Promise<SubTypeResponse>;
}

// Delete Sub Type (soft delete)
export async function deleteSubType(id: number) {
  const res = await fetch(`${apiUrl}/api/sub-type/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json() as Promise<SubTypeResponse>;
}

// Toggle SubType Status
export async function toggleSubTypeStatus(
  id: number,
  isCurrentlyActive: boolean
) {
  if (isCurrentlyActive) {
    return await deleteSubType(id);
  } else {
    return await activateSubType(id);
  }
}

// Get All Sub Types 
export async function getAllSubTypes() {
  const res = await fetch(`${apiUrl}/api/sub-types`, {
    method: "GET",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json() as Promise<SubTypesResponse>;
}
