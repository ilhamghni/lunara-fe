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
