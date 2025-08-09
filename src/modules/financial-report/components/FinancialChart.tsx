"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  PieChart as PieChartIcon,
  BarChart3,
  TrendingUp,
  Activity,
  Target,
} from "lucide-react";
import { FinancialSummary } from "../types";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

interface FinancialChartsProps {
  summary: FinancialSummary;
  formatCurrency: (amount: number) => string;
  loading: boolean;
}

type InnerPayload = {
  fill: string;
  name: string;
  percentage: number;
  type: string;
  value: number;
};

type TooltipPayload = {
  dataKey: string;
  name: string;
  value: number;
  type?: string;
  payload: {
    cx: string;
    cy: string;
    fill: string;
    name: string;
    percentage: number;
    stroke: string;
    type: string;
    value: number;
    payload: InnerPayload;
  };
};

type CustomTooltipProps = {
  active?: boolean;
  payload?: TooltipPayload[];
};

export default function FinancialCharts({
  summary,
  formatCurrency,
  loading,
}: FinancialChartsProps) {
  // Data untuk grafik lingkaran
  const pieChartData = useMemo(() => {
    // Warna untuk pemasukan (hijau)
    const incomeColors = [
      "#10b981", // emerald
      "#3b82f6", // blue
      "#facc15", // yellow
      "#22d3ee", // cyan
      "#a3e635", // lime
    ];
    // Warna untuk pengeluaran (merah)
    const expenseColors = [
      "#ef4444", // red
      "#f97316", // orange
      "#a855f7", // purple
      "#7f1d1d", // dark red
      "#78350f", // brown
    ];

    const incomeData = summary.categoryBreakdown
      .filter((item) => item.type === "income")
      .slice(0, 5) // Ambil 5 kategori teratas
      .map((item, index) => ({
        name: item.category,
        value: item.amount,
        percentage: item.percentage,
        type: item.type,
        fill: incomeColors[index % incomeColors.length],
      }));

    const expenseData = summary.categoryBreakdown
      .filter((item) => item.type === "expense")
      .slice(0, 5) // Ambil 5 kategori teratas
      .map((item, index) => ({
        name: item.category,
        value: item.amount,
        percentage: item.percentage,
        type: item.type,
        fill: expenseColors[index % expenseColors.length],
      }));

    return { incomeData, expenseData };
  }, [summary.categoryBreakdown]);

  // Komponen tooltip kustom
  const CustomTooltip: React.FC<CustomTooltipProps> = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      return (
        <div className="bg-black/80 backdrop-blur-md border border-white/20 rounded-lg p-3">
          <p className="text-white font-medium">{data.name}</p>
          <p
            className={`font-semibold ${
              data.payload.type === "income" ? "text-green-400" : "text-red-400"
            }`}
          >
            {formatCurrency(data.value)}
          </p>
          <p className="text-white/60 text-sm">
            {data.payload.percentage.toFixed(1)}% dari total{" "}
            {data.payload.type === "income" ? "pemasukan" : "pengeluaran"}
          </p>
        </div>
      );
    }
    return null;
  };

  // Simple pie chart data for categories (keep existing for fallback)
  // const categoryChartData = useMemo(() => {
  //   const incomeData = summary.categoryBreakdown
  //     .filter((cat) => cat.type === "income")
  //     .slice(0, 5);
  //   const expenseData = summary.categoryBreakdown
  //     .filter((cat) => cat.type === "expense")
  //     .slice(0, 5);

  //   return { incomeData, expenseData };
  // }, [summary.categoryBreakdown]);

  // interface CategoryData {
  //   category: string;
  //   type: "income" | "expense";
  //   amount: number;
  //   percentage: number;
  // }

  if (loading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="bg-white/80 border-purple-200 animate-pulse">
            <CardContent className="p-4 sm:p-6">
              <div className="h-4 bg-purple-100 rounded mb-4"></div>
              <div className="h-32 sm:h-40 bg-purple-100 rounded"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Statistik Ringkasan */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
      >
        <Card className="bg-white/80 border-purple-200 shadow-lg relative overflow-hidden">
          {/* Wavy SVG Background */}
          <div className="absolute inset-0 pointer-events-none">
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 200 200"
            >
              <defs>
                <linearGradient
                  id="health-wave"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="rgba(59, 130, 246, 0.2)" />
                  <stop offset="100%" stopColor="rgba(59, 130, 246, 0.05)" />
                </linearGradient>
              </defs>
              <path
                d="M0,80 Q50,40 100,80 T200,80 L200,200 L0,200 Z"
                fill="url(#health-wave)"
              />
            </svg>
          </div>

          <CardContent className="p-3 sm:p-4 relative z-10">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-gray-600 text-xs sm:text-sm truncate">
                  Kesehatan Keuangan
                </p>
                <p className="text-sm sm:text-xl font-bold text-blue-600 truncate">
                  {summary.profitMargin > 20
                    ? "Sangat Baik"
                    : summary.profitMargin > 10
                    ? "Baik"
                    : summary.profitMargin > 0
                    ? "Cukup"
                    : "Buruk"}
                </p>
              </div>
              <Activity className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600 flex-shrink-0" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/80 border-purple-200 shadow-lg relative overflow-hidden">
          {/* Wavy SVG Background */}
          <div className="absolute inset-0 pointer-events-none">
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 200 200"
            >
              <defs>
                <linearGradient
                  id="growth-wave"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="rgba(16, 185, 129, 0.2)" />
                  <stop offset="100%" stopColor="rgba(16, 185, 129, 0.05)" />
                </linearGradient>
              </defs>
              <path
                d="M0,80 Q50,40 100,80 T200,80 L200,200 L0,200 Z"
                fill="url(#growth-wave)"
              />
            </svg>
          </div>

          <CardContent className="p-3 sm:p-4 relative z-10">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-gray-600 text-xs sm:text-sm truncate">
                  Tingkat Pertumbuhan
                </p>
                <p
                  className={`text-sm sm:text-xl font-bold truncate ${
                    summary.monthlyGrowth >= 0
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {summary.monthlyGrowth > 0 ? "+" : ""}
                  {summary.monthlyGrowth.toFixed(1)}%
                </p>
              </div>
              <TrendingUp
                className={`w-6 h-6 sm:w-8 sm:h-8 flex-shrink-0 ${
                  summary.monthlyGrowth >= 0 ? "text-green-600" : "text-red-600"
                }`}
              />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/80 border-purple-200 shadow-lg relative overflow-hidden">
          {/* Wavy SVG Background */}
          <div className="absolute inset-0 pointer-events-none">
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 200 200"
            >
              <defs>
                <linearGradient
                  id="category-wave"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="rgba(139, 92, 246, 0.2)" />
                  <stop offset="100%" stopColor="rgba(139, 92, 246, 0.05)" />
                </linearGradient>
              </defs>
              <path
                d="M0,80 Q50,40 100,80 T200,80 L200,200 L0,200 Z"
                fill="url(#category-wave)"
              />
            </svg>
          </div>

          <CardContent className="p-3 sm:p-4 relative z-10">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-gray-600 text-xs sm:text-sm truncate">
                  Kategori
                </p>
                <p className="text-sm sm:text-xl font-bold text-purple-600">
                  {summary.categoryBreakdown.length}
                </p>
              </div>
              <Target className="w-6 h-6 sm:w-8 sm:h-8 text-purple-600 flex-shrink-0" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/80 border-purple-200 shadow-lg relative overflow-hidden">
          {/* Wavy SVG Background */}
          <div className="absolute inset-0 pointer-events-none">
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 200 200"
            >
              <defs>
                <linearGradient
                  id="margin-wave"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="rgba(249, 115, 22, 0.2)" />
                  <stop offset="100%" stopColor="rgba(249, 115, 22, 0.05)" />
                </linearGradient>
              </defs>
              <path
                d="M0,80 Q50,40 100,80 T200,80 L200,200 L0,200 Z"
                fill="url(#margin-wave)"
              />
            </svg>
          </div>

          <CardContent className="p-3 sm:p-4 relative z-10">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-gray-600 text-xs sm:text-sm truncate">
                  Margin Laba
                </p>
                <p className="text-sm sm:text-xl font-bold text-orange-600">
                  {summary.profitMargin.toFixed(1)}%
                </p>
              </div>
              <BarChart3 className="w-6 h-6 sm:w-8 sm:h-8 text-orange-600 flex-shrink-0" />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Grid Grafik */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-6">
        {/* Grafik Kategori Pemasukan */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="bg-black/20 border-white/10 backdrop-blur-xl">
            <CardHeader className="pb-3 sm:pb-6">
              <CardTitle className="text-white flex flex-col sm:flex-row sm:items-center gap-2">
                <div className="flex items-center">
                  <PieChartIcon className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-green-400" />
                  <span className="text-sm sm:text-base">
                    Kategori Pemasukan
                  </span>
                </div>
                <Badge
                  variant="outline"
                  className="border-green-500/50 text-green-300 text-xs sm:text-sm w-fit"
                >
                  Rincian
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              {pieChartData.incomeData.length > 0 ? (
                <div className="space-y-4 sm:space-y-6">
                  <div className="h-48 sm:h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={pieChartData.incomeData}
                          cx="50%"
                          cy="50%"
                          innerRadius={30}
                          outerRadius={window.innerWidth < 640 ? 60 : 80}
                          paddingAngle={2}
                          dataKey="value"
                          animationBegin={0}
                          animationDuration={800}
                        >
                          {pieChartData.incomeData.map((entry, index) => (
                            <Cell
                              key={`income-cell-${index}`}
                              fill={entry.fill}
                            />
                          ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Tampilan Total Pemasukan */}
                  <div className="text-center py-2">
                    <p className="text-lg sm:text-2xl font-bold text-green-400">
                      {formatCurrency(
                        pieChartData.incomeData.reduce(
                          (sum, item) => sum + item.value,
                          0
                        )
                      )}
                    </p>
                    <p className="text-white/60 text-xs sm:text-sm">
                      Total Pemasukan
                    </p>
                  </div>

                  {/* Legenda */}
                  <div className="space-y-2">
                    {pieChartData.incomeData.map((item, index) => (
                      <div
                        key={`income-legend-${index}`}
                        className="flex items-center justify-between space-x-3 hover:bg-white/5 rounded-lg p-2 transition-colors"
                      >
                        <div className="flex items-center space-x-3 min-w-0 flex-1">
                          <div
                            className="w-3 h-3 rounded-full flex-shrink-0"
                            style={{ backgroundColor: item.fill }}
                          />
                          <span className="text-white text-xs sm:text-sm truncate">
                            {item.name}
                          </span>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <span className="text-white/80 text-xs sm:text-sm block">
                            {formatCurrency(item.value)}
                          </span>
                          <span className="text-green-400/60 text-xs">
                            ({item.percentage.toFixed(1)}%)
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <PieChartIcon className="w-12 h-12 sm:w-16 sm:h-16 text-white/20 mx-auto mb-4" />
                  <p className="text-white/60 text-sm">
                    Tidak ada data pemasukan tersedia
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Grafik Kategori Pengeluaran */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="bg-black/20 border-white/10 backdrop-blur-xl">
            <CardHeader className="pb-3 sm:pb-6">
              <CardTitle className="text-white flex flex-col sm:flex-row sm:items-center gap-2">
                <div className="flex items-center">
                  <PieChartIcon className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-red-400" />
                  <span className="text-sm sm:text-base">
                    Kategori Pengeluaran
                  </span>
                </div>
                <Badge
                  variant="outline"
                  className="border-red-500/50 text-red-300 text-xs sm:text-sm w-fit"
                >
                  Rincian
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              {pieChartData.expenseData.length > 0 ? (
                <div className="space-y-4 sm:space-y-6">
                  <div className="h-48 sm:h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={pieChartData.expenseData}
                          cx="50%"
                          cy="50%"
                          innerRadius={30}
                          outerRadius={window.innerWidth < 640 ? 60 : 80}
                          paddingAngle={2}
                          dataKey="value"
                          animationBegin={0}
                          animationDuration={800}
                        >
                          {pieChartData.expenseData.map((entry, index) => (
                            <Cell
                              key={`expense-cell-${index}`}
                              fill={entry.fill}
                            />
                          ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Tampilan Total Pengeluaran */}
                  <div className="text-center py-2">
                    <p className="text-lg sm:text-2xl font-bold text-red-400">
                      {formatCurrency(
                        pieChartData.expenseData.reduce(
                          (sum, item) => sum + item.value,
                          0
                        )
                      )}
                    </p>
                    <p className="text-white/60 text-xs sm:text-sm">
                      Total Pengeluaran
                    </p>
                  </div>

                  {/* Legenda */}
                  <div className="space-y-2">
                    {pieChartData.expenseData.map((item, index) => (
                      <div
                        key={`expense-legend-${index}`}
                        className="flex items-center justify-between space-x-3 hover:bg-white/5 rounded-lg p-2 transition-colors"
                      >
                        <div className="flex items-center space-x-3 min-w-0 flex-1">
                          <div
                            className="w-3 h-3 rounded-full flex-shrink-0"
                            style={{ backgroundColor: item.fill }}
                          />
                          <span className="text-white text-xs sm:text-sm truncate">
                            {item.name}
                          </span>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <span className="text-white/80 text-xs sm:text-sm block">
                            {formatCurrency(item.value)}
                          </span>
                          <span className="text-red-400/60 text-xs">
                            ({item.percentage.toFixed(1)}%)
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <PieChartIcon className="w-12 h-12 sm:w-16 sm:h-16 text-white/20 mx-auto mb-4" />
                  <p className="text-white/60 text-sm">
                    Tidak ada data pengeluaran tersedia
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Grafik Batang Tren Bulanan */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="xl:col-span-2"
        >
          <Card className="bg-white/80 border-purple-200 backdrop-blur-xl shadow-lg relative overflow-hidden">
            {/* Wavy SVG Background */}
            <div className="absolute inset-0 pointer-events-none">
              <svg
                className="absolute inset-0 w-full h-full"
                viewBox="0 0 400 400"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient
                    id="chart-wave-1"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="rgba(139, 92, 246, 0.3)" />
                    <stop offset="100%" stopColor="rgba(139, 92, 246, 0.1)" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,100 Q100,60 200,100 T400,100 L400,400 L0,400 Z"
                  fill="url(#chart-wave-1)"
                />
              </svg>
            </div>

            <CardHeader className="pb-3 sm:pb-6 relative z-10">
              <CardTitle className="text-gray-800 flex flex-col sm:flex-row sm:items-center gap-2">
                <div className="flex items-center">
                  <BarChart3 className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-purple-600" />
                  <span className="text-sm sm:text-base">
                    Analisis Tren Bulanan
                  </span>
                </div>
                <Badge
                  variant="outline"
                  className="border-purple-200 text-purple-600 text-xs sm:text-sm w-fit bg-purple-50"
                >
                  6 Bulan
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0 relative z-10">
              <div className="space-y-4 sm:space-y-6">
                {summary.monthlyTrends.map((trend) => {
                  const maxAmount = Math.max(
                    ...summary.monthlyTrends.map((t) =>
                      Math.max(t.income, t.expenses)
                    )
                  );

                  return (
                    <div key={trend.month} className="space-y-2">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                        <span className="text-gray-800 font-medium text-sm sm:text-base">
                          {trend.month}
                        </span>
                        <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 text-xs sm:text-sm">
                          <span className="text-green-600">
                            Pemasukan: {formatCurrency(trend.income)}
                          </span>
                          <span className="text-red-600">
                            Pengeluaran: {formatCurrency(trend.expenses)}
                          </span>
                          <span
                            className={`font-medium ${
                              trend.profit >= 0
                                ? "text-purple-600"
                                : "text-orange-500"
                            }`}
                          >
                            Laba: {formatCurrency(trend.profit)}
                          </span>
                        </div>
                      </div>

                      <div className="relative h-6 sm:h-8 bg-gray-100 rounded-lg overflow-hidden">
                        <div
                          className="absolute top-0 left-0 h-full bg-gradient-to-r from-green-500 to-green-600"
                          style={{
                            width: `${(trend.income / maxAmount) * 100}%`,
                          }}
                        />
                        <div
                          className="absolute top-0 left-0 h-full bg-gradient-to-r from-red-500 to-red-600 mt-0.5 sm:mt-1"
                          style={{
                            width: `${(trend.expenses / maxAmount) * 100}%`,
                            height: "calc(100% - 2px)",
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
