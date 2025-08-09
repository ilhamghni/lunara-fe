import { getAccessToken } from "@/modules/auth/utils";
import { Income, IncomeCategory } from "../types";
import { formatDateToRFC3339 } from "../utils";

const apiUrl = process.env.NEXT_PUBLIC_API_URL;

function getAuthHeaders() {
  const token = getAccessToken();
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
  const data = await res.json();
  return Array.isArray(data) ? data : [];
}

export async function createIncome(data: {
  name: string;
  amount: number;
  description: string;
  stock?: number;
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

    console.log(data)
    console.log("Creating income with data:", formattedData);

    const res = await fetch(`${apiUrl}/api/income`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(formattedData),
    });

    if (!res.ok) {
      const errorText = await res.text();
      console.error("Error creating income:", errorText);
      throw new Error(`Failed to create income: ${errorText}`);
    }

    return res.json();
  } catch (error) {
    console.error("Exception in createIncome:", error);
    throw error;
  }
}

export async function updateIncome(
  id: number,
  data: {
    name?: string;
    amount?: number;
    description?: string;
    date?: string;
    stock?: number
    category_id?: number;
    product_id?: number;
  }
) {
  // Format date to RFC3339 format if date is provided
  const formattedData = {
    ...data,
    ...(data.date && { date: formatDateToRFC3339(data.date) }),
  };

  const res = await fetch(`${apiUrl}/api/income/${id}`, {
    method: "PATCH",
    headers: getAuthHeaders(),
    body: JSON.stringify(formattedData),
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

// Income Category API
export async function getAllIncomeCategories(): Promise<IncomeCategory[]> {
  const res = await fetch(`${apiUrl}/api/income-categories`, {
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error(await res.text());
  const data = await res.json();
  return Array.isArray(data) ? data : [];
}

export async function createIncomeCategory(data: { name: string }) {
  const res = await fetch(`${apiUrl}/api/income-category`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function updateIncomeCategory(id: number, data: { name: string }) {
  const res = await fetch(`${apiUrl}/api/income-category/${id}`, {
    method: "PATCH",
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function deleteIncomeCategory(id: number) {
  const res = await fetch(`${apiUrl}/api/income-category/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}
