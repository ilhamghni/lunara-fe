export interface ChatHistoryItem {
  sender: string;
  text: string;
  timestamp?: string;
}

export interface Chat {
  id: number;
  title?: string;
  context?: string;
  user_id: string;
  chat_history: ChatHistoryItem[];
}

export interface ChatUpdateResponse {
  message?: {
    sender: string;
    text: string;
    timestamp: string;
  };
  data?: {
    message?: string;
    chat?: Chat;
  };
  chat?: Chat;
}

// Financial Data Types
export interface DailyInsights {
  cashPosition: number;
  dailyBurnRate: number;
  runway: number;
  profitMargin: number;
  revenueGrowth: number;
  alertCount: number;
}

export interface KPIData {
  revenueGrowth: number;
  netProfitMargin: number;
  cashBalance: number;
  burnRate: number;
  lastMonthRevenue: number;
  currentRevenue: number;
}

export interface RevenueData {
  month: string;
  revenue: number;
  forecast: number;
  expenses: number;
}

export interface CashFlowData {
  month: string;
  operating: number;
  investing: number;
  financing: number;
}

export interface ExpenseData {
  category: string;
  amount: number;
  percentage: number;
  trend: "up" | "down" | "stable";
}

export interface ChartData {
  revenue: RevenueData[];
  cashFlow: CashFlowData[];
  expenses: ExpenseData[];
}

export interface FinancialData {
  dailyInsights: DailyInsights;
  kpiData: KPIData;
  chartData: ChartData;
}
