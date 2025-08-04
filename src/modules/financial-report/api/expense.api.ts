import { getAccessToken } from "@/modules/auth/utils";
import { Expenses, ExpensesCategory } from "../types";

const apiUrl = process.env.NEXT_PUBLIC_API_URL;

function getAuthHeaders() {
  const token = getAccessToken?.();
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

export async function getAllExpenses(): Promise<Expenses[]> {
  const res = await fetch(`${apiUrl}/api/expenses`, {
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function createExpenses(data: Partial<Expenses>) {
  const res = await fetch(`${apiUrl}/api/expenses`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function updateExpenses(id: number, data: Partial<Expenses>) {
  const res = await fetch(`${apiUrl}/api/expenses/${id}`, {
    method: "PATCH",
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function deleteExpenses(id: number) {
  const res = await fetch(`${apiUrl}/api/expenses/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// Expenses Category
export async function getAllExpensesCategories(): Promise<ExpensesCategory[]> {
  const res = await fetch(`${apiUrl}/api/expenses-category`, {
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// Create Expenses Category
export async function createExpensesCategory(data: { name: string }) {
  const res = await fetch(`${apiUrl}/api/expenses-categories`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// Update Expenses Category
export async function updateExpensesCategory(id: number, data: { name: string }) {
  const res = await fetch(`${apiUrl}/api/expenses-category/${id}`, {
    method: "PATCH",
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// Delete Expenses Category
export async function deleteExpensesCategory(id: number) {
  const res = await fetch(`${apiUrl}/api/expenses-category/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}