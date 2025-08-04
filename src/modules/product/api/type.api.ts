import { getAccessToken } from "@/modules/auth/utils";
import { TypeResponse, TypesResponse } from "../types";

const apiUrl = process.env.NEXT_PUBLIC_API_URL;

function getAuthHeaders() {
  const token = getAccessToken?.();
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

// Create Type
export async function createType(data: { name: string }) {
  const res = await fetch(`${apiUrl}/api/type`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json() as Promise<TypeResponse>;
}

// Update Type
export async function updateType(id: number, data: Partial<{ name: string }>) {
  const res = await fetch(`${apiUrl}/api/type/${id}`, {
    method: "PUT",
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json() as Promise<TypeResponse>;
}

// Activate Type (restore dari deleted)
export async function activateType(id: number) {
  const res = await fetch(`${apiUrl}/api/type/activate/${id}`, {
    method: "PATCH",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json() as Promise<TypeResponse>;
}

// Delete Type (soft delete)
export async function deleteType(id: number) {
  const res = await fetch(`${apiUrl}/api/type/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json() as Promise<TypeResponse>;
}

// Toggle Type Status
export async function toggleTypeStatus(id: number, isCurrentlyActive: boolean) {
  if (isCurrentlyActive) {
    return await deleteType(id);
  } else {
    return await activateType(id);
  }
}

// Get All Types (include deleted)
export async function getAllTypes() {
  const res = await fetch(`${apiUrl}/api/types`, {
    method: "GET",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json() as Promise<TypesResponse>;
}
