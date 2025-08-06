import {
  Income,
  Expenses,
  MonthlyTrend,
  CategoryBreakdown,
  FinancialFilters,
  IncomeCategory,
  ExpensesCategory,
} from "./types";

// Format mata uang dalam Rupiah
export const formatCurrency = (amount: number): string =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(amount);

// Format tanggal ke bahasa Indonesia
export const formatDate = (date: string | Date): string => {
  const dateObj = typeof date === "string" ? new Date(date) : date;
  return dateObj.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

// Format tanggal dan waktu
export const formatDateTime = (date: string | Date): string => {
  const dateObj = typeof date === "string" ? new Date(date) : date;
  return dateObj.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

// Format tanggal ke format RFC3339 untuk permintaan API
export const formatDateToRFC3339 = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toISOString();
};

// Hitung persentase
export const calculatePercentage = (value: number, total: number): number => {
  return total > 0 ? (value / total) * 100 : 0;
};

// Hitung pertumbuhan bulanan
export const calculateMonthlyGrowth = (trends: MonthlyTrend[]): number => {
  if (trends.length < 2) return 0;
  const current = trends[trends.length - 1].profit;
  const previous = trends[trends.length - 2].profit;
  return previous !== 0 ? ((current - previous) / Math.abs(previous)) * 100 : 0;
};

// Buat tren bulanan untuk N bulan terakhir
export const generateMonthlyTrends = (
  incomes: Income[],
  expenses: Expenses[],
  months: number = 6
): MonthlyTrend[] => {
  const trends: MonthlyTrend[] = [];

  for (let i = months - 1; i >= 0; i--) {
    const date = new Date();
    date.setMonth(date.getMonth() - i);
    const monthKey = date.toISOString().slice(0, 7);

    const monthIncome = incomes
      .filter((item) => item.date.startsWith(monthKey))
      .reduce((sum, item) => sum + item.amount, 0);

    const monthExpenses = expenses
      .filter((item) => item.date.startsWith(monthKey))
      .reduce((sum, item) => sum + item.amount, 0);

    trends.push({
      month: date.toLocaleDateString("id-ID", {
        month: "short",
        year: "numeric",
      }),
      income: monthIncome,
      expenses: monthExpenses,
      profit: monthIncome - monthExpenses,
    });
  }

  return trends.reverse();
};

// Generate category breakdown
export const generateCategoryBreakdown = (
  incomes: Income[],
  expenses: Expenses[],
  incomeCategories: IncomeCategory[],
  expensesCategories: ExpensesCategory[]
): CategoryBreakdown[] => {
  const totalIncome = incomes.reduce((sum, i) => sum + i.amount, 0);
  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);

  const breakdown: CategoryBreakdown[] = [
    ...incomeCategories.map((cat) => ({
      category: cat.name,
      amount: incomes
        .filter((i) => i.category_id === cat.id)
        .reduce((sum, i) => sum + i.amount, 0),
      percentage: calculatePercentage(
        incomes
          .filter((i) => i.category_id === cat.id)
          .reduce((sum, i) => sum + i.amount, 0),
        totalIncome
      ),
      type: "income" as const,
    })),
    ...expensesCategories.map((cat) => ({
      category: cat.name,
      amount: expenses
        .filter((e) => e.category_id === cat.id)
        .reduce((sum, e) => sum + e.amount, 0),
      percentage: calculatePercentage(
        expenses
          .filter((e) => e.category_id === cat.id)
          .reduce((sum, e) => sum + e.amount, 0),
        totalExpenses
      ),
      type: "expense" as const,
    })),
  ].filter((item) => item.amount > 0);

  return breakdown;
};

// Apply filters to data
export const applyFiltersToData = (
  data: (Income | Expenses)[],
  filters: FinancialFilters
): (Income | Expenses)[] => {
  const filtered = data.filter((item) => {
    const itemDate = new Date(item.date);
    const startDate = filters.dateRange?.startDate
      ? new Date(filters.dateRange.startDate)
      : null;
    const endDate = filters.dateRange?.endDate
      ? new Date(filters.dateRange.endDate)
      : null;

    const matchesDate =
      (!startDate || itemDate >= startDate) &&
      (!endDate || itemDate <= endDate);
    const matchesCategory =
      filters.category === "all" ||
      item.category_id.toString() === filters.category;
    const matchesAmount =
      (filters.minAmount === 0 || item.amount >= filters.minAmount) &&
      (filters.maxAmount === 0 || item.amount <= filters.maxAmount);
    const matchesSearch =
      !filters.searchQuery ||
      item.name.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
      item.description
        .toLowerCase()
        .includes(filters.searchQuery.toLowerCase());

    return matchesDate && matchesCategory && matchesAmount && matchesSearch;
  });

  return filtered.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
};

// Validate financial data
export const validateFinancialData = (
  data: Partial<Income | Expenses>
): string[] => {
  const errors: string[] = [];

  if (!data.name?.trim()) {
    errors.push("Name is required");
  }

  if (!data.amount || data.amount <= 0) {
    errors.push("Amount must be greater than 0");
  }

  if (!data.category_id) {
    errors.push("Category is required");
  }

  if (!data.date) {
    errors.push("Date is required");
  }

  return errors;
};

// Calculate financial metrics
export const calculateFinancialMetrics = (
  incomes: Income[],
  expenses: Expenses[]
) => {
  const totalIncome = incomes.reduce((sum, i) => sum + i.amount, 0);
  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const netProfit = totalIncome - totalExpenses;
  const profitMargin = totalIncome > 0 ? (netProfit / totalIncome) * 100 : 0;

  return {
    totalIncome,
    totalExpenses,
    netProfit,
    profitMargin,
    transactionCount: incomes.length + expenses.length,
  };
};

// Get category name by ID (helper function for display)
export const getCategoryName = (
  categoryId: number,
  categories: (IncomeCategory | ExpensesCategory)[]
): string => {
  const category = categories.find((cat) => cat.id === categoryId);
  return category?.name || "Unknown Category";
};

// export const filterDataByMonth = (
//   data: (Income | Expenses)[],
//   month: string // format "2025-08"
// ): (Income | Expenses)[] => {
//   return data.filter((item) => item.date.startsWith(month));
// };
