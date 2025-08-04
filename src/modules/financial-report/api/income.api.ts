import { getAccessToken } from "@/modules/auth/utils";
import { Income, IncomeCategory } from "../types";

const apiUrl = process.env.NEXT_PUBLIC_API_URL;

function getAuthHeaders() {
  const token = getAccessToken?.();
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

export async function getAllIncomes(): Promise<Income[]> {
  const res = await fetch(`${apiUrl}/api/incomes`, {
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function createIncome(data: Partial<Income>) {
  const res = await fetch(`${apiUrl}/api/income`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function updateIncome(id: number, data: Partial<Income>) {
  const res = await fetch(`${apiUrl}/api/income/${id}`, {
    method: "PATCH",
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function deleteIncome(id: number) {
  const res = await fetch(`${apiUrl}/api/income/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// Income Category
export async function getAllIncomeCategories(): Promise<IncomeCategory[]> {
  const res = await fetch(`${apiUrl}/api/income-categories`, {
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// Create Income Category
export async function createIncomeCategory(data: { name: string }) {
  const res = await fetch(`${apiUrl}/api/income-category`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// Update Income Category
export async function updateIncomeCategory(id: number, data: { name: string }) {
  const res = await fetch(`${apiUrl}/api/income-category/${id}`, {
    method: "PATCH",
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// Delete Income Category
export async function deleteIncomeCategory(id: number) {
  const res = await fetch(`${apiUrl}/api/income-category/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}