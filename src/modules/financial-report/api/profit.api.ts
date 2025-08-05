import { getAccessToken } from "@/modules/auth/utils";
import { Profit } from "../types";

const apiUrl = process.env.NEXT_PUBLIC_API_URL;

function getAuthHeaders() {
  const token = getAccessToken?.();
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

// Get All Profits
export async function getAllProfits(): Promise<Profit[]> {
  const res = await fetch(`${apiUrl}/api/profits`, {
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error(await res.text());
  const response = await res.json();
  return response.data || [];
}

// Update Profit as Seen (untuk dashboard)
export async function updateProfitAsSeen(id: number) {
  const res = await fetch(`${apiUrl}/api/profit/show/${id}`, {
    method: "PATCH",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}
