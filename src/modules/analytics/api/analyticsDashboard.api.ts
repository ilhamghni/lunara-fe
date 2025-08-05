import { getAccessToken } from "@/modules/auth/utils";
import {
  DateRange,
  DashboardMetrics,
  TransactionOverTime,
  CategoryBreakdown,
  TopProduct,
} from "../types";

const apiUrl = process.env.NEXT_PUBLIC_API_URL;

export async function getDashboardMetrics(
  dateRange?: DateRange
): Promise<DashboardMetrics> {
  const token = getAccessToken();
  const params = new URLSearchParams();

  if (dateRange?.start_date) params.append("start_date", dateRange.start_date);
  if (dateRange?.end_date) params.append("end_date", dateRange.end_date);

  const res = await fetch(`${apiUrl}/api/analytics/dashboard?${params}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    let message = "Failed to fetch dashboard metrics";
    try {
      const errorData = await res.json();
      message = errorData.error || message;
    } catch {}
    throw new Error(message);
  }

  return res.json();
}

export async function getTransactionsOverTime(
  dateRange?: DateRange,
  grouping: "hour" | "day" | "week" | "month" = "day"
): Promise<TransactionOverTime[]> {
  const token = getAccessToken();
  const params = new URLSearchParams();

  if (dateRange?.start_date) params.append("start_date", dateRange.start_date);
  if (dateRange?.end_date) params.append("end_date", dateRange.end_date);
  params.append("grouping", grouping);

  const res = await fetch(
    `${apiUrl}/api/analytics/transactions-over-time?${params}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!res.ok) {
    let message = "Failed to fetch transactions over time";
    try {
      const errorData = await res.json();
      message = errorData.error || message;
    } catch {}
    throw new Error(message);
  }

  return res.json();
}

export async function getCategoryBreakdown(
  dateRange?: DateRange
): Promise<CategoryBreakdown[]> {
  const token = getAccessToken();
  const params = new URLSearchParams();

  if (dateRange?.start_date) params.append("start_date", dateRange.start_date);
  if (dateRange?.end_date) params.append("end_date", dateRange.end_date);

  const res = await fetch(
    `${apiUrl}/api/analytics/category-breakdown?${params}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!res.ok) {
    let message = "Failed to fetch category breakdown";
    try {
      const errorData = await res.json();
      message = errorData.error || message;
    } catch {}
    throw new Error(message);
  }

  return res.json();
}

export async function getTopProducts(
  dateRange?: DateRange,
  limit: number = 10
): Promise<TopProduct[]> {
  const token = getAccessToken();
  const params = new URLSearchParams();

  if (dateRange?.start_date) params.append("start_date", dateRange.start_date);
  if (dateRange?.end_date) params.append("end_date", dateRange.end_date);
  params.append("limit", limit.toString());

  const res = await fetch(`${apiUrl}/api/analytics/top-products?${params}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    let message = "Failed to fetch top products";
    try {
      const errorData = await res.json();
      message = errorData.error || message;
    } catch {}
    throw new Error(message);
  }

  return res.json();
}
