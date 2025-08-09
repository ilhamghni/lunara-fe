import dayjs from "dayjs";
import { DateRange } from "@/modules/analytics/types";
import { getAllProducts } from "@/modules/product/api/product.api";
import { Product } from "@/modules/product/types";
import { getAllIncomes } from "@/modules/financial-report/api/income.api";
import { getAllExpenses } from "@/modules/financial-report/api/expense.api";
import { calculateFinancialMetrics } from "@/modules/financial-report/utils";
import { getAllChats } from "@/modules/ask-nara/api/ask-nara.api";
import { Chat } from "@/modules/ask-nara/types";
import { FinancialSummary } from "./types";

export const getLast30DaysRange = (): DateRange => {
  const endDate = dayjs().format("YYYY-MM-DD");
  const startDate = dayjs().subtract(30, "day").format("YYYY-MM-DD");
  return { start_date: startDate, end_date: endDate };
};

export const formatCurrency = (amount: number): string =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(amount);

export const getRecentProducts = async (
  limit: number = 4
): Promise<Product[]> => {
  try {
    const response = await getAllProducts();
    const products: Product[] = response.products || [];

    // Sort by created_at descending (newest first) and take the limit
    return products
      .sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      )
      .slice(0, limit);
  } catch (error) {
    console.error("Failed to fetch recent products:", error);
    return [];
  }
};

export const getFinancialSummary = async (): Promise<FinancialSummary> => {
  try {
    // Fetch income and expense data in parallel
    const [incomes, expenses] = await Promise.all([
      getAllIncomes(),
      getAllExpenses(),
    ]);

    // Calculate metrics using the financial report utility
    const metrics = calculateFinancialMetrics(incomes, expenses);

    return {
      totalIncome: metrics.totalIncome,
      totalExpenses: metrics.totalExpenses,
      netProfit: metrics.netProfit,
    };
  } catch (error) {
    console.error("Failed to fetch financial summary:", error);
    // Return default values on error
    return {
      totalIncome: 0,
      totalExpenses: 0,
      netProfit: 0,
    };
  }
};

export const getRecentConversations = async (
  limit: number = 2
): Promise<Chat[]> => {
  try {
    const response = await getAllChats();
    const chats: Chat[] = response.chats || [];

    // Sort by most recent activity (based on last message timestamp) and take the limit
    return chats
      .filter((chat) => chat.chat_history && chat.chat_history.length > 0) // Only chats with messages
      .sort((a, b) => {
        // Get the last message timestamp from each chat
        const lastMessageA = a.chat_history[a.chat_history.length - 1];
        const lastMessageB = b.chat_history[b.chat_history.length - 1];

        const timestampA = lastMessageA.timestamp
          ? new Date(lastMessageA.timestamp).getTime()
          : 0;
        const timestampB = lastMessageB.timestamp
          ? new Date(lastMessageB.timestamp).getTime()
          : 0;

        return timestampB - timestampA; // Most recent first
      })
      .slice(0, limit);
  } catch (error) {
    console.error("Failed to fetch recent conversations:", error);
    return [];
  }
};

export const getMonthlyTarget = async (): Promise<number> => {
  try {
    // Get historical income data to calculate a realistic target
    const incomes = await getAllIncomes();

    if (incomes.length === 0) {
      // Default target if no historical data
      return 15000000; // Rp 15,000,000
    }

    // Calculate average monthly income from last 3 months
    const now = dayjs();
    const threeMonthsAgo = now.subtract(3, "month");

    const recentIncomes = incomes.filter((income) =>
      dayjs(income.date).isAfter(threeMonthsAgo)
    );

    const totalRecentIncome = recentIncomes.reduce(
      (sum, income) => sum + income.amount,
      0
    );
    const monthsWithData = Math.max(1, dayjs().diff(threeMonthsAgo, "month"));
    const averageMonthlyIncome = totalRecentIncome / monthsWithData;

    // Set target to 120% of average monthly income (encouraging growth)
    const calculatedTarget = Math.max(averageMonthlyIncome * 1.2, 5000000); // Minimum 5M

    return Math.round(calculatedTarget);
  } catch (error) {
    console.error("Failed to calculate monthly target:", error);
    return 15000000; // Default fallback
  }
};

export const getDashboardSuggestions = () => [
  "Bagaimana penjualan hari ini?",
  "Analisis tren penjualan bulan ini",
  "Berapa total pendapatan minggu lalu?",
  "Produk mana yang paling laris?",
  "Bandingkan penjualan Q1 vs Q2",
  "Prediksi penjualan bulan depan",
  "Bagaimana performa keuangan bulan ini?",
  "Analisis pengeluaran terbesar",
];
