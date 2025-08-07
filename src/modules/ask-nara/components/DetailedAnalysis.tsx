"use client";
import { Activity } from "lucide-react";
import { motion, Variants } from "framer-motion";
import { FinancialData } from "../types";
import KPIDashboard from "./KPIDashboard";
import RevenueChart from "./RevenueChart";
import CashFlowChart from "./CashFlowChart";
import ExpenseAnalysisChart from "./ExpenseAnalysisChart";
import AIInsightsRecommendations from "./AIInsightsRecommendations";
import HealthScoreSummary from "./HealthScoreSummary";

interface DetailedAnalysisProps {
  financialData: FinancialData;
  onClose: () => void;
  itemVariants: Variants;
}

export default function DetailedAnalysis({
  financialData,
  onClose,
  itemVariants,
}: DetailedAnalysisProps) {
  return (
    <motion.div
      variants={itemVariants}
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.5 }}
      className="mt-8"
    >
      {/* Charts Section */}
      <div className="bg-black/20 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <Activity className="w-6 h-6 text-blue-400" />
            <h3 className="text-white font-semibold text-xl">
              Analisis Keuangan Detail
            </h3>
          </div>
          <button
            onClick={onClose}
            className="px-3 py-1 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg text-white/70 text-sm transition-all duration-200"
          >
            Tutup
          </button>
        </div>

        <KPIDashboard
          kpiData={financialData.kpiData}
          dailyInsights={financialData.dailyInsights}
        />

        {/* Interactive Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <RevenueChart data={financialData.chartData.revenue} />
          <CashFlowChart data={financialData.chartData.cashFlow} />
        </div>

        <ExpenseAnalysisChart data={financialData.chartData.expenses} />
        <AIInsightsRecommendations />
        <HealthScoreSummary />
      </div>
    </motion.div>
  );
}
