import { getAccessToken } from "@/modules/auth/utils";
import { SubTypeResponse, SubTypesResponse } from "../types";

const apiUrl = process.env.NEXT_PUBLIC_API_URL;

function getAuthHeaders() {
  const token =
    getAccessToken?.() ||
    (typeof document !== "undefined"
      ? document.cookie
          .split("; ")
          .find((row) => row.startsWith("auth-token="))
          ?.split("=")[1]
      : "");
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

// Activate Sub Type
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

// Get All Sub Types (include deleted)
export async function getAllSubTypes() {
  const res = await fetch(`${apiUrl}/api/sub-types`, {
    method: "GET",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json() as Promise<SubTypesResponse>;
}
