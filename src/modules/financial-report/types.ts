export interface Income {
  id: number;
  name: string;
  amount: number;
  description: string;
  date: string;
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
  type: "manual" | "auto" | "monthly" | "daily";
  is_seen: boolean;
  user_id: string;
  created_at: string;
  deleted_at: string | null;
}

export interface ProfitCreateInput {
  amount: number;
  description: string;
  type: "manual" | "auto";
}

export interface ProfitUpdateTypeInput {
  type: "manual" | "auto";
}