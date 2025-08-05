import { getAccessToken } from "@/modules/auth/utils";
import { Expenses, ExpensesCategory } from "../types";
import { formatDateToRFC3339 } from "../utils";

const apiUrl = process.env.NEXT_PUBLIC_API_URL;

function getAuthHeaders() {
  const token = getAccessToken();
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
  const data = await res.json();
  return Array.isArray(data) ? data : [];
}

export async function createExpenses(data: {
  name: string;
  amount: number;
  description: string;
  date: string;
  category_id: number;
  product_id?: number;
}) {
  try {
    // Format date to RFC3339 format that backend expects
    const formattedData = {
      ...data,
      date: formatDateToRFC3339(data.date),
    };

    console.log("Creating expense with data:", formattedData);

    const res = await fetch(`${apiUrl}/api/expenses`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(formattedData),
    });

    if (!res.ok) {
      const errorText = await res.text();
      console.error("Error creating expense:", errorText);
      throw new Error(`Failed to create expense: ${errorText}`);
    }

    return res.json();
  } catch (error) {
    console.error("Exception in createExpenses:", error);
    throw error;
  }
}

export async function updateExpenses(
  id: number,
  data: {
    name?: string;
    amount?: number;
    description?: string;
    date?: string;
    category_id?: number;
    product_id?: number;
  }
) {
  // Format date to RFC3339 format if date is provided
  const formattedData = {
    ...data,
    ...(data.date && { date: formatDateToRFC3339(data.date) }),
  };

  const res = await fetch(`${apiUrl}/api/expenses/${id}`, {
    method: "PATCH",
    headers: getAuthHeaders(),
    body: JSON.stringify(formattedData),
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

// Expenses Category API
export async function getAllExpensesCategories(): Promise<ExpensesCategory[]> {
  const res = await fetch(`${apiUrl}/api/expenses-categories`, {
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error(await res.text());
  const data = await res.json();
  return Array.isArray(data) ? data : [];
}

export async function createExpensesCategory(data: { name: string }) {
  const res = await fetch(`${apiUrl}/api/expenses-category`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function updateExpensesCategory(
  id: number,
  data: { name: string }
) {
  const res = await fetch(`${apiUrl}/api/expenses-category/${id}`, {
    method: "PATCH",
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function deleteExpensesCategory(id: number) {
  const res = await fetch(`${apiUrl}/api/expenses-category/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}
