"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Bell, Target, Zap, MoveUp } from "lucide-react";
import { toast } from "sonner";

// Components
import DashboardCard from "./components/DashboardCard";
import SearchBar from "./components/SearchBar";
import NotificationPanel from "./components/NotificationPanel";
import { DashboardTransactionChart } from "@/modules/dashboard/components/DashboardTransactionChart";

// APIs
import {
  getDashboardTransactions,
  getDashboardFinancialSummary,
} from "./api/dashboard.api";
import {
  getAllProfits,
  updateProfitAsSeen,
} from "@/modules/financial-report/api/profit.api";

// Types & Utils
import { DashboardState } from "./types";
import { getLast30DaysRange, formatCurrency } from "./utils";

export default function DashboardManager() {
  const router = useRouter();
  const [dashboardState, setDashboardState] = useState<DashboardState>({
    transactionData: [],
    financialSummary: { totalIncome: 0, totalExpenses: 0, netProfit: 0 },
    unreadProfits: [],
    loading: true,
    error: null,
  });

  const fetchDashboardData = useCallback(async () => {
    try {
      setDashboardState((prev) => ({ ...prev, loading: true, error: null }));

      const [transactions, financialSummary, profits] = await Promise.all([
        getDashboardTransactions(getLast30DaysRange()),
        getDashboardFinancialSummary(),
        getAllProfits(),
      ]);

      // Filter unread profits
      const unreadProfits = profits.filter((profit) => !profit.is_seen);

      setDashboardState((prev) => ({
        ...prev,
        transactionData: transactions,
        financialSummary,
        unreadProfits,
        loading: false,
      }));
    } catch (error) {
      console.error("Failed to load dashboard data:", error);
      setDashboardState((prev) => ({
        ...prev,
        error:
          error instanceof Error
            ? error.message
            : "Failed to load dashboard data",
        loading: false,
      }));
    }
  }, []);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  const handleMarkProfitAsSeen = async (profitId: number) => {
    try {
      await updateProfitAsSeen(profitId);

      // Update local state
      setDashboardState((prev) => ({
        ...prev,
        unreadProfits: prev.unreadProfits.filter(
          (profit) => profit.id !== profitId
        ),
      }));

      toast.success("Profit notification marked as seen");
    } catch (error) {
      toast.error("Failed to update profit notification");
      console.error("Error updating profit:", error);
    }
  };

  const handleViewAllProfits = () => {
    router.push("/financial-report?tab=profit");
  };

  const { transactionData, financialSummary, unreadProfits, loading, error } =
    dashboardState;

  return (
    <div className="pl-10">
      <div className="p-4 flex flex-col space-y-4 w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-row items-center justify-between"
        >
          <div className="flex flex-row items-center space-x-4">
            <h1 className="text-4xl font-bold text-white">Dashboard</h1>
          </div>

          {/* Notification Bell */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative cursor-pointer">
                <Bell className="cursor-pointer" />
                {unreadProfits.length > 0 && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center"
                  >
                    <span className="text-white text-xs font-bold">
                      {unreadProfits.length > 9 ? "9+" : unreadProfits.length}
                    </span>
                  </motion.div>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="p-0 border-0 bg-transparent shadow-none"
            >
              <NotificationPanel
                profits={unreadProfits}
                onMarkAsSeen={handleMarkProfitAsSeen}
                onViewAll={handleViewAllProfits}
                formatCurrency={formatCurrency}
              />
            </DropdownMenuContent>
          </DropdownMenu>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <SearchBar />
        </motion.div>

        {/* Dashboard Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-y-10 gap-x-10 items-stretch"
        >
          {/* Analytics Card */}
          <DashboardCard
            title="Analytics"
            description="Revenue trend over the last 30 days"
            href="/analytics"
          >
            {loading ? (
              <div className="h-40 flex items-center justify-center">
                <p className="text-white/60 text-sm">Loading chart data...</p>
              </div>
            ) : error ? (
              <div className="h-40 flex items-center justify-center">
                <p className="text-red-400 text-sm">Error: {error}</p>
              </div>
            ) : (
              <DashboardTransactionChart data={transactionData} />
            )}
          </DashboardCard>

          {/* Strategic Finance Card */}
          <DashboardCard
            title="Strategic Finance"
            description="AI-powered financial insights and strategic recommendations"
            href="/strategic-finance"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Key Trends */}
              <div className="space-y-3">
                <h4 className="text-white font-medium flex items-center text-sm">
                  <Zap className="w-4 h-4 text-yellow-400 mr-2" />
                  Key Trends
                </h4>
                <div className="space-y-2">
                  <div className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-green-400 rounded-full mt-1.5 flex-shrink-0"></div>
                    <div>
                      <p className="text-white/90 text-xs font-medium">
                        Revenue Acceleration
                      </p>
                      <p className="text-white/70 text-xs">
                        18.5% growth month-over-month
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5 flex-shrink-0"></div>
                    <div>
                      <p className="text-white/90 text-xs font-medium">
                        Margin Expansion
                      </p>
                      <p className="text-white/70 text-xs">
                        Operating margin improved 3.2%
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recommended Actions */}
              <div className="space-y-3">
                <h4 className="text-white font-medium flex items-center text-sm">
                  <Target className="w-4 h-4 text-green-400 mr-2" />
                  Recommended Actions
                </h4>
                <div className="space-y-2">
                  <div className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-green-400 rounded-full mt-1.5 flex-shrink-0"></div>
                    <div>
                      <p className="text-white/90 text-xs font-medium">
                        Scale High-Margin Services
                      </p>
                      <p className="text-white/70 text-xs">
                        Focus on Service A (70.3% margin)
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5 flex-shrink-0"></div>
                    <div>
                      <p className="text-white/90 text-xs font-medium">
                        Optimize Personnel Costs
                      </p>
                      <p className="text-white/70 text-xs">
                        Consider automation opportunities
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </DashboardCard>

          {/* Financial Report Card */}
          <DashboardCard
            title="Income and Expenses"
            description="Your Revenue and Expenses in a glance"
            href="/financial-report"
          >
            <div className="flex flex-col space-y-4">
              <div className="flex flex-col space-y-1">
                <p className="text-white/60 text-sm">Net</p>
                <div className="flex flex-row items-center">
                  <MoveUp
                    className={
                      financialSummary.netProfit >= 0
                        ? "text-green-500"
                        : "text-red-500"
                    }
                  />
                  <p
                    className={`text-3xl ${
                      financialSummary.netProfit >= 0
                        ? "text-green-500"
                        : "text-red-500"
                    }`}
                  >
                    {formatCurrency(financialSummary.netProfit)}
                  </p>
                </div>
              </div>

              <div className="flex flex-row space-x-4">
                <div className="flex flex-col space-y-1">
                  <p className="text-white/60 text-sm">Income</p>
                  <p className="text-2xl">
                    {formatCurrency(financialSummary.totalIncome)}
                  </p>
                </div>
                <div className="flex flex-col space-y-1">
                  <p className="text-white/60 text-sm">Expense</p>
                  <p className="text-2xl">
                    {formatCurrency(financialSummary.totalExpenses)}
                  </p>
                </div>
              </div>
            </div>
          </DashboardCard>

          {/* FinSense Chat Card */}
          <DashboardCard
            title="FinSense Chat and tools"
            description="Ask Atos anything about finance and your business"
            href="/ask-atos"
          >
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl shadow-2xl p-6 hover:from-blue-400 hover:to-blue-500 transition-all duration-300">
              <p className="text-white">
                Hi, it&apos;s Atos 👋 I&apos;m your go-to for easy financial
                insights and stress-free decisions.
              </p>
            </div>
            <div className="flex flex-row space-x-4">
              <div className="bg-slate-700/80 backdrop-blur-2xl border border-slate-600/50 rounded-2xl shadow-2xl p-6 hover:bg-slate-600/80 transition-all duration-300 flex-1">
                <div className="flex flex-col">
                  <p className="text-white font-semibold">FinChoice</p>
                  <p className="text-white/80 text-sm">
                    Smart guide for financial decisions
                  </p>
                </div>
              </div>
            </div>
          </DashboardCard>
        </motion.div>
      </div>
    </div>
  );
}
