"use client";
import { Sparkles } from "lucide-react";
import { FinancialData } from "../types";
import DailyInsightsCards from "./DailyInsightsCards";
import FinancialInsightsCards from "./FinancialInsightsCards";

interface DailyReportProps {
  financialData: FinancialData;
  showDetailedCharts: boolean;
  onToggleDetailedCharts: () => void;
}

export default function DailyReport({
  financialData,
  showDetailedCharts,
  onToggleDetailedCharts,
}: DailyReportProps) {
  return (
    <div className="rounded-2xl p-4 sm:p-6 mb-6">
      <div className="flex items-center space-x-2 sm:space-x-3 mb-4">
        <Sparkles className="w-5 h-5 text-blue-400 flex-shrink-0" />
        <h3 className="text-white font-semibold text-lg">
          Laporan Nara Hari Ini
        </h3>
      </div>

      <DailyInsightsCards insights={financialData.dailyInsights} />
      <FinancialInsightsCards />

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-2 items-center justify-center">
        <button
          onClick={onToggleDetailedCharts}
          className="px-4 py-2 bg-blue-600/20 hover:bg-blue-600/30 border border-blue-400/30 rounded-lg text-blue-300 text-sm transition-all duration-200"
        >
          {showDetailedCharts ? "Sembunyikan" : "Lihat"} Analisis Detail
        </button>
      </div>
    </div>
  );
}
