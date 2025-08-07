"use client";
import {
  DollarSign,
  Target,
  TrendingUp,
  TrendingDown,
  PieChart,
} from "lucide-react";
import { DailyInsights } from "../types";
import { formatCurrency, formatPercentage } from "../utils";

interface DailyInsightsCardsProps {
  insights: DailyInsights;
}

export default function DailyInsightsCards({
  insights,
}: DailyInsightsCardsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {/* Cash Position */}
      <div className="bg-white/5 backdrop-blur border border-white/20 rounded-xl p-4">
        <div className="flex items-center justify-between mb-2">
          <DollarSign className="w-5 h-5 text-green-400" />
          <span className="text-xs text-white/60">Kas</span>
        </div>
        <p className="text-white text-lg font-bold">
          {formatCurrency(insights.cashPosition)}
        </p>
        <p className="text-white/60 text-xs">{insights.runway} hari tersisa</p>
      </div>

      {/* Burn Rate */}
      <div className="bg-white/5 backdrop-blur border border-white/20 rounded-xl p-4">
        <div className="flex items-center justify-between mb-2">
          <Target className="w-5 h-5 text-red-400" />
          <span className="text-xs text-white/60">Burn Rate</span>
        </div>
        <p className="text-white text-lg font-bold">
          {formatCurrency(insights.dailyBurnRate)}/hari
        </p>
        <p className="text-red-400 text-xs">Perlu optimasi</p>
      </div>

      {/* Revenue Growth */}
      <div className="bg-white/5 backdrop-blur border border-white/20 rounded-xl p-4">
        <div className="flex items-center justify-between mb-2">
          {insights.revenueGrowth >= 0 ? (
            <TrendingUp className="w-5 h-5 text-green-400" />
          ) : (
            <TrendingDown className="w-5 h-5 text-red-400" />
          )}
          <span className="text-xs text-white/60">Pertumbuhan</span>
        </div>
        <p className="text-white text-lg font-bold">
          {formatPercentage(insights.revenueGrowth)}
        </p>
        <p className="text-red-400 text-xs">vs bulan lalu</p>
      </div>

      {/* Profit Margin */}
      <div className="bg-white/5 backdrop-blur border border-white/20 rounded-xl p-4">
        <div className="flex items-center justify-between mb-2">
          <PieChart className="w-5 h-5 text-blue-400" />
          <span className="text-xs text-white/60">Margin</span>
        </div>
        <p className="text-white text-lg font-bold">{insights.profitMargin}%</p>
        <p className="text-green-400 text-xs">Sehat</p>
      </div>
    </div>
  );
}
