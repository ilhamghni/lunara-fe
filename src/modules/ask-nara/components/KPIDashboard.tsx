"use client";
import {
  Activity,
  PieChart,
  DollarSign,
  Target,
  TrendingDown,
} from "lucide-react";
import { KPIData, DailyInsights } from "../types";
import { formatCurrency, formatPercentage } from "../utils";

interface KPIDashboardProps {
  kpiData: KPIData;
  dailyInsights: DailyInsights;
}

export default function KPIDashboard({
  kpiData,
  dailyInsights,
}: KPIDashboardProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
      <div className="bg-gradient-to-br from-white to-gray-50 border border-gray-200 rounded-xl p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-sm">Revenue Growth</p>
            <p className="text-gray-800 text-2xl font-bold">
              {formatPercentage(dailyInsights.revenueGrowth)}
            </p>
            <div className="flex items-center mt-1">
              <TrendingDown className="w-4 h-4 text-red-500 mr-1" />
              <span className="text-red-500 text-sm">Perlu Perhatian</span>
            </div>
          </div>
          <Activity className="w-8 h-8 text-blue-500" />
        </div>
      </div>

      <div className="bg-gradient-to-br from-white to-gray-50 border border-gray-200 rounded-xl p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-sm">Net Profit Margin</p>
            <p className="text-gray-800 text-2xl font-bold">
              {dailyInsights.profitMargin}%
            </p>
            <div className="flex items-center mt-1">
              <span className="text-green-500 text-sm">Sehat</span>
            </div>
          </div>
          <PieChart className="w-8 h-8 text-green-500" />
        </div>
      </div>

      <div className="bg-gradient-to-br from-white to-gray-50 border border-gray-200 rounded-xl p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-sm">Cash Position</p>
            <p className="text-gray-800 text-2xl font-bold">
              {formatCurrency(kpiData.cashBalance)}
            </p>
            <div className="flex items-center mt-1">
              <span className="text-blue-500 text-sm">
                {dailyInsights.runway} hari runway
              </span>
            </div>
          </div>
          <DollarSign className="w-8 h-8 text-blue-500" />
        </div>
      </div>

      <div className="bg-gradient-to-br from-white to-gray-50 border border-gray-200 rounded-xl p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-sm">Burn Rate</p>
            <p className="text-gray-800 text-2xl font-bold">
              {formatCurrency(kpiData.burnRate)}
            </p>
            <div className="flex items-center mt-1">
              <span className="text-orange-500 text-sm">Per bulan</span>
            </div>
          </div>
          <Target className="w-8 h-8 text-purple-500" />
        </div>
      </div>
    </div>
  );
}
