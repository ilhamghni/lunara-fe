import { TransactionOverTime } from "@/modules/analytics/types";
import { Profit } from "@/modules/financial-report/types";
import { Product } from "@/modules/product/types";
import { Chat } from "@/modules/ask-nara/types";

export interface DashboardState {
  transactionData: TransactionOverTime[];
  financialSummary: FinancialSummary;
  unreadProfits: Profit[];
  recentProducts: Product[];
  recentConversations: Chat[];
  monthlyTarget: number;
  loading: boolean;
  error: string | null;
}

export interface FinancialSummary {
  totalIncome: number;
  totalExpenses: number;
  netProfit: number;
}

export interface DashboardCardProps {
  title: string;
  description?: string;
  href: string;
  children: React.ReactNode;
}

export interface NotificationPanelProps {
  profits: Profit[];
  onMarkAsSeen: (id: number) => void;
  onViewAll: () => void;
  formatCurrency: (amount: number) => string;
}

export interface TransactionItem {
  amount: number;
}
