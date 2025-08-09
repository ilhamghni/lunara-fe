export interface Income {
  id: number;
  name: string;
  amount: number;
  description: string;
  date: string;
  stock?: number;
  category_id: number;
  product_id?: number;
  category?: IncomeCategory;
}

export interface IncomeCategory {
  id: number;
  name: string;
}

export interface Expenses {
  id: number;
  name: string;
  amount: number;
  description: string;
  date: string;
  stock?: number;
  category_id: number;
  product_id?: number;
  category?: ExpensesCategory;
}

export interface ExpensesCategory {
  id: number;
  name: string;
}

export interface Profit {
  id: number;
  amount: number;
  description: string;
  type: "manual" | "auto" | "monthly" | "daily" | "weekly";
  is_seen: boolean;
  user_id: string;
  created_at: string;
  deleted_at: string | null;
}

export interface FinancialSummary {
  totalIncome: number;
  totalExpenses: number;
  netProfit: number;
  profitMargin: number;
  monthlyGrowth: number;
  categoryBreakdown: CategoryBreakdown[];
  monthlyTrends: MonthlyTrend[];
}

export interface CategoryBreakdown {
  category: string;
  amount: number;
  percentage: number;
  type: "income" | "expense";
}

export interface MonthlyTrend {
  month: string;
  income: number;
  expenses: number;
  profit: number;
}

export interface DateFilter {
  startDate: string;
  endDate: string;
}

export interface FinancialFilters {
  dateRange: DateFilter | null;
  category: string;
  minAmount: number;
  maxAmount: number;
  searchQuery: string;
}

export interface ProfitCreateInput {
  amount: number;
  description: string;
  type: "monthly" | "daily" | "weekly" | "manual" | "auto";
}

export interface ProfitUpdateTypeInput {
  type: "manual" | "auto" | "monthly" | "daily" | "weekly";
}
