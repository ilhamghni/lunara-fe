"use client";
import { Activity } from "lucide-react";
import { motion, Variants } from "framer-motion";
import { FinancialData } from "../types";
import KPIDashboard from "./KPIDashboard";
import RevenueChart from "./RevenueChart";
import CashFlowChart from "./CashFlowChart";
import ExpenseAnalysisChart from "./ExpenseAnalysisChart";
import AIInsightsRecommendations from "./AIInsightsRecommendations";

interface DetailedAnalysisProps {
  financialData?: FinancialData;
  onClose: () => void;
  itemVariants: Variants;
}

export default function DetailedAnalysis({
  financialData,
  onClose,
  itemVariants,
}: DetailedAnalysisProps) {
  // Dummy data for now
  const dummyKPIData = {
    revenueGrowth: -25,
    netProfitMargin: 28,
    cashBalance: 25000000,
    burnRate: 283000,
    lastMonthRevenue: 2000000,
    currentRevenue: 1500000,
  };

  const dummyDailyInsights = {
    cashPosition: 25000000,
    dailyBurnRate: 283000,
    runway: 88,
    profitMargin: 28,
    revenueGrowth: -25,
    alertCount: 3,
  };

  const dummyChartData = {
    revenue: [
      { month: "Jan", revenue: 2000000, forecast: 2200000, expenses: 1500000 },
      { month: "Feb", revenue: 1800000, forecast: 2000000, expenses: 1600000 },
      { month: "Mar", revenue: 1500000, forecast: 1800000, expenses: 1800000 },
    ],
    cashFlow: [
      {
        month: "Jan",
        operating: 500000,
        investing: -200000,
        financing: 100000,
      },
      { month: "Feb", operating: 200000, investing: -150000, financing: 0 },
      {
        month: "Mar",
        operating: -300000,
        investing: -100000,
        financing: 50000,
      },
    ],
    expenses: [
      {
        category: "Operasional",
        amount: 8000000,
        percentage: 44,
        trend: "up" as const,
      },
      {
        category: "Marketing",
        amount: 3000000,
        percentage: 17,
        trend: "stable" as const,
      },
      {
        category: "Gaji",
        amount: 7000000,
        percentage: 39,
        trend: "down" as const,
      },
    ],
  };

  return (
    <motion.div
      variants={itemVariants}
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.5 }}
      className="mt-6"
    >
      {/* Charts Section */}
      <div className="bg-white/90 backdrop-blur-xl border border-purple-200/50 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 p-6 relative overflow-hidden">
        {/* Card Background Pattern */}
        <div className="absolute top-0 right-0 w-32 h-32 opacity-5">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <path
              d="M0,30 Q30,10 60,30 T120,30 L120,100 L0,100 Z"
              fill="#8B5CF6"
            />
          </svg>
        </div>

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-gray-800 font-bold text-xl">
                Analisis Keuangan Detail
              </h3>
            </div>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-purple-50 hover:bg-purple-100 border border-purple-200 rounded-xl text-purple-700 text-sm transition-all duration-200 font-medium"
            >
              Tutup
            </button>
          </div>

          <KPIDashboard
            kpiData={dummyKPIData}
            dailyInsights={dummyDailyInsights}
          />

          {/* Interactive Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <RevenueChart data={dummyChartData.revenue} />
            <CashFlowChart data={dummyChartData.cashFlow} />
          </div>

          <ExpenseAnalysisChart data={dummyChartData.expenses} />
          <AIInsightsRecommendations />
        </div>
      </div>
    </motion.div>
  );
}
