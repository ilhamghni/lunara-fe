import { getAccessToken } from "@/modules/auth/utils";
import { TransactionOverTime, DateRange } from "@/modules/analytics/types";
import { getTransactionsOverTime } from "@/modules/analytics/api/analyticsDashboard.api";
import { TransactionItem } from "../types";

const apiUrl = process.env.NEXT_PUBLIC_API_URL;

function getAuthHeaders() {
  const token = getAccessToken?.();
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

// Get dashboard transaction data
export async function getDashboardTransactions(
  dateRange: DateRange
): Promise<TransactionOverTime[]> {
  return getTransactionsOverTime(dateRange, "day");
}

// Get financial summary for dashboard
export async function getDashboardFinancialSummary() {
  try {
    const [incomeRes, expenseRes] = await Promise.all([
      fetch(`${apiUrl}/api/incomes`, { headers: getAuthHeaders() }),
      fetch(`${apiUrl}/api/expenses`, { headers: getAuthHeaders() }),
    ]);

    const incomeData = incomeRes.ok ? await incomeRes.json() : { data: [] };
    const expenseData = expenseRes.ok ? await expenseRes.json() : { data: [] };


    const totalIncome =
      incomeData.data?.reduce(
        (sum: number, item: TransactionItem) => sum + item.amount,
        0
      ) || 0;
    const totalExpenses =
      expenseData.data?.reduce(
        (sum: number, item: TransactionItem) => sum + item.amount,
        0
      ) || 0;

    return {
      totalIncome,
      totalExpenses,
      netProfit: totalIncome - totalExpenses,
    };
  } catch (error) {
    console.error("Error fetching financial summary:", error);
    return {
      totalIncome: 0,
      totalExpenses: 0,
      netProfit: 0,
    };
  }
}
