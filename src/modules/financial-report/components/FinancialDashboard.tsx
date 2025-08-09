"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Percent,
  BarChart3,
  PieChartIcon,
} from "lucide-react";
import { FinancialSummary } from "../types";

import {} from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

interface FinancialDashboardProps {
  summary: FinancialSummary;
  formatCurrency: (amount: number) => string;
  loading: boolean;
}

export default function FinancialDashboard({
  summary,
  formatCurrency,
  loading,
}: FinancialDashboardProps) {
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

  const CustomTooltip: React.FC<CustomTooltipProps> = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      return (
        <div className="bg-white/95 backdrop-blur-md border border-purple-200 rounded-lg p-3 shadow-lg">
          <p className="text-gray-800 font-medium">{data.name}</p>
          <p
            className={`font-semibold ${
              data.payload.type === "income" ? "text-green-600" : "text-red-600"
            }`}
          >
            {formatCurrency(data.value)}
          </p>
          <p className="text-gray-600 text-sm">
            {data.payload.percentage.toFixed(1)}% dari total{" "}
            {data.payload.type === "income" ? "pemasukan" : "pengeluaran"}
          </p>
        </div>
      );
    }
    return null;
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {[...Array(4)].map((_, i) => (
          <Card
            key={i}
            className="bg-white/80 border-purple-200 animate-pulse shadow-lg"
          >
            <CardContent className="p-4 sm:p-6">
              <div className="h-4 bg-purple-100 rounded mb-2"></div>
              <div className="h-6 sm:h-8 bg-purple-100 rounded mb-4"></div>
              <div className="h-4 bg-purple-100 rounded w-2/3"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  const summaryCards = [
    {
      title: "Total Pemasukan",
      value: formatCurrency(summary.totalIncome),
      icon: TrendingUp,
      color: "text-green-600",
      bgColor: "from-green-50 to-emerald-100",
      borderColor: "border-green-200",
      change:
        summary.monthlyGrowth > 0
          ? `+${summary.monthlyGrowth.toFixed(1)}%`
          : `${summary.monthlyGrowth.toFixed(1)}%`,
      changeColor:
        summary.monthlyGrowth >= 0 ? "text-green-600" : "text-red-500",
    },
    {
      title: "Total Pengeluaran",
      value: formatCurrency(summary.totalExpenses),
      icon: TrendingDown,
      color: "text-red-600",
      bgColor: "from-red-50 to-rose-100",
      borderColor: "border-red-200",
      change: "Pelacakan Bulanan",
      changeColor: "text-gray-600",
    },
    {
      title: "Laba Bersih",
      value: formatCurrency(summary.netProfit),
      icon: DollarSign,
      color: summary.netProfit >= 0 ? "text-green-600" : "text-red-600",
      bgColor:
        summary.netProfit >= 0
          ? "from-green-50 to-emerald-100"
          : "from-red-50 to-rose-100",
      borderColor:
        summary.netProfit >= 0 ? "border-green-200" : "border-red-200",
      change: `${summary.profitMargin.toFixed(1)}% margin`,
      changeColor: summary.netProfit >= 0 ? "text-green-600" : "text-red-500",
    },
    {
      title: "Margin Laba",
      value: `${summary.profitMargin.toFixed(1)}%`,
      icon: Percent,
      color: summary.profitMargin >= 0 ? "text-purple-600" : "text-orange-500",
      bgColor: "from-purple-50 to-blue-100",
      borderColor: "border-purple-200",
      change: "Kinerja",
      changeColor: "text-gray-600",
    },
  ];

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Kartu Ringkasan */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {summaryCards.map((card, index) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card
              className={`bg-gradient-to-br ${card.bgColor} border ${card.borderColor} backdrop-blur-xl shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden`}
            >
              {/* Wavy Line Effects */}
              <div className="absolute inset-0 pointer-events-none">
                {/* Top Right Wave */}
                <svg
                  className="absolute top-0 right-0 w-24 h-24 opacity-20"
                  viewBox="0 0 100 100"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M100 0C90 10 80 20 70 15C60 10 50 5 40 10C30 15 20 25 10 20C5 17 0 10 0 0H100Z"
                    fill={`url(#wave-gradient-${index}-1)`}
                  />
                  <defs>
                    <linearGradient
                      id={`wave-gradient-${index}-1`}
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="rgba(139, 92, 246, 0.3)" />
                      <stop offset="100%" stopColor="rgba(139, 92, 246, 0.1)" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* Bottom Left Wave */}
                <svg
                  className="absolute bottom-0 left-0 w-20 h-20 opacity-15 transform rotate-180"
                  viewBox="0 0 80 80"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M0 80C15 60 30 40 45 45C60 50 75 60 80 55V80H0Z"
                    fill={`url(#wave-gradient-${index}-2)`}
                  />
                  <defs>
                    <linearGradient
                      id={`wave-gradient-${index}-2`}
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="rgba(99, 102, 241, 0.2)" />
                      <stop
                        offset="100%"
                        stopColor="rgba(99, 102, 241, 0.05)"
                      />
                    </linearGradient>
                  </defs>
                </svg>

                {/* Floating Circles */}
                <div className="absolute top-3 right-6 w-2 h-2 bg-purple-400/30 rounded-full"></div>
                <div className="absolute bottom-6 left-8 w-3 h-3 bg-blue-400/20 rounded-full"></div>
              </div>

              <CardContent className="p-4 sm:p-6 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-600 text-xs sm:text-sm font-medium truncate">
                      {card.title}
                    </p>
                    <p
                      className={`text-lg sm:text-2xl font-bold ${card.color} mt-1 truncate`}
                    >
                      {card.value}
                    </p>
                    <div className="flex items-center mt-2">
                      <Badge
                        variant="secondary"
                        className={`${card.changeColor} bg-transparent border-0 px-0 text-xs`}
                      >
                        {card.change}
                      </Badge>
                    </div>
                  </div>
                  <div
                    className={`p-2 sm:p-3 rounded-full bg-white/50 flex-shrink-0 ml-2`}
                  >
                    <card.icon
                      className={`w-4 h-4 sm:w-6 sm:h-6 ${card.color}`}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Grid Grafik */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-6">
        {/* Grafik Kategori Pemasukan */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="bg-white/80 border-purple-200 backdrop-blur-xl shadow-lg relative overflow-hidden">
            {/* Wave Effects */}
            <div className="absolute inset-0 pointer-events-none">
              <svg
                className="absolute top-0 right-0 w-20 h-20 opacity-15"
                viewBox="0 0 80 80"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M80 0C70 10 60 20 50 15C40 10 30 5 20 10C15 12 10 18 5 15C2 13 0 8 0 0H80Z"
                  fill="url(#income-wave-1)"
                />
                <defs>
                  <linearGradient
                    id="income-wave-1"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="rgba(34, 197, 94, 0.3)" />
                    <stop offset="100%" stopColor="rgba(34, 197, 94, 0.1)" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            <CardHeader className="pb-3 sm:pb-6 relative z-10">
              <CardTitle className="text-gray-800 flex flex-col sm:flex-row sm:items-center gap-2">
                <div className="flex items-center">
                  <PieChartIcon className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-green-600" />
                  <span className="text-sm sm:text-base">
                    Kategori Pemasukan
                  </span>
                </div>
                <Badge
                  variant="outline"
                  className="border-green-200 text-green-600 text-xs sm:text-sm w-fit bg-green-50"
                >
                  Rincian
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0 relative z-10">
              {pieChartData.incomeData.length > 0 ? (
                <div className="space-y-4 sm:space-y-6">
                  <div className="h-56 sm:h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={pieChartData.incomeData}
                          cx="50%"
                          cy="50%"
                          innerRadius={40}
                          outerRadius={window.innerWidth < 640 ? 80 : 100}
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
                    <p className="text-lg sm:text-2xl font-bold text-green-600">
                      {formatCurrency(
                        pieChartData.incomeData.reduce(
                          (sum, item) => sum + item.value,
                          0
                        )
                      )}
                    </p>
                    <p className="text-gray-600 text-xs sm:text-sm">
                      Total Pemasukan
                    </p>
                  </div>

                  {/* Legenda */}
                  <div className="space-y-2">
                    {pieChartData.incomeData.map((item, index) => (
                      <div
                        key={`income-legend-${index}`}
                        className="flex items-center justify-between space-x-3 hover:bg-purple-50 rounded-lg p-2 transition-colors"
                      >
                        <div className="flex items-center space-x-3 min-w-0 flex-1">
                          <div
                            className="w-3 h-3 rounded-full flex-shrink-0"
                            style={{ backgroundColor: item.fill }}
                          />
                          <span className="text-gray-700 text-xs sm:text-sm truncate">
                            {item.name}
                          </span>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <span className="text-gray-600 text-xs sm:text-sm block">
                            {formatCurrency(item.value)}
                          </span>
                          <span className="text-green-500 text-xs">
                            ({item.percentage.toFixed(1)}%)
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <PieChartIcon className="w-12 h-12 sm:w-16 sm:h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 text-sm">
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
          <Card className="bg-white/80 border-purple-200 backdrop-blur-xl shadow-lg relative overflow-hidden">
            {/* Wave Effects */}
            <div className="absolute inset-0 pointer-events-none">
              <svg
                className="absolute bottom-0 left-0 w-20 h-20 opacity-15 transform rotate-180"
                viewBox="0 0 80 80"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M0 80C15 60 30 40 45 45C60 50 75 60 80 55V80H0Z"
                  fill="url(#expense-wave-1)"
                />
                <defs>
                  <linearGradient
                    id="expense-wave-1"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="rgba(239, 68, 68, 0.3)" />
                    <stop offset="100%" stopColor="rgba(239, 68, 68, 0.1)" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            <CardHeader className="pb-3 sm:pb-6 relative z-10">
              <CardTitle className="text-gray-800 flex flex-col sm:flex-row sm:items-center gap-2">
                <div className="flex items-center">
                  <PieChartIcon className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-red-600" />
                  <span className="text-sm sm:text-base">
                    Kategori Pengeluaran
                  </span>
                </div>
                <Badge
                  variant="outline"
                  className="border-red-200 text-red-600 text-xs sm:text-sm w-fit bg-red-50"
                >
                  Rincian
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0 relative z-10">
              {pieChartData.expenseData.length > 0 ? (
                <div className="space-y-4 sm:space-y-6">
                  <div className="h-56 sm:h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={pieChartData.expenseData}
                          cx="50%"
                          cy="50%"
                          innerRadius={40}
                          outerRadius={window.innerWidth < 640 ? 80 : 100}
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
                    <p className="text-lg sm:text-2xl font-bold text-red-600">
                      {formatCurrency(
                        pieChartData.expenseData.reduce(
                          (sum, item) => sum + item.value,
                          0
                        )
                      )}
                    </p>
                    <p className="text-gray-600 text-xs sm:text-sm">
                      Total Pengeluaran
                    </p>
                  </div>

                  {/* Legenda */}
                  <div className="space-y-2">
                    {pieChartData.expenseData.map((item, index) => (
                      <div
                        key={`expense-legend-${index}`}
                        className="flex items-center justify-between space-x-3 hover:bg-purple-50 rounded-lg p-2 transition-colors"
                      >
                        <div className="flex items-center space-x-3 min-w-0 flex-1">
                          <div
                            className="w-3 h-3 rounded-full flex-shrink-0"
                            style={{ backgroundColor: item.fill }}
                          />
                          <span className="text-gray-700 text-xs sm:text-sm truncate">
                            {item.name}
                          </span>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <span className="text-gray-600 text-xs sm:text-sm block">
                            {formatCurrency(item.value)}
                          </span>
                          <span className="text-red-500 text-xs">
                            ({item.percentage.toFixed(1)}%)
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <PieChartIcon className="w-12 h-12 sm:w-16 sm:h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 text-sm">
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
            {/* Wave Effects */}
            <div className="absolute inset-0 pointer-events-none">
              <svg
                className="absolute top-0 right-0 w-32 h-20 opacity-15"
                viewBox="0 0 120 80"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M120 0C100 15 80 30 60 25C40 20 20 10 0 15V0H120Z"
                  fill="url(#trend-wave-1)"
                />
                <defs>
                  <linearGradient
                    id="trend-wave-1"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="rgba(99, 102, 241, 0.3)" />
                    <stop offset="100%" stopColor="rgba(99, 102, 241, 0.1)" />
                  </linearGradient>
                </defs>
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

                      <div className="space-y-2">
                        {/* Combined Income + Expenses Bar */}
                        <div className="relative h-6 sm:h-8 bg-gray-100 rounded-lg overflow-hidden">
                          {trend.income === 0 && trend.expenses === 0 ? (
                            <div className="flex items-center justify-center h-full">
                              <span className="text-gray-500 text-xs">
                                Tidak ada data
                              </span>
                            </div>
                          ) : (
                            <>
                              {/* Total available space represents 100% */}
                              <div className="flex h-full">
                                {/* Income portion */}
                                {trend.income > 0 && (
                                  <div
                                    className="bg-gradient-to-r from-green-500 to-green-600 flex items-center justify-center"
                                    style={{
                                      width: `${
                                        (trend.income /
                                          (trend.income + trend.expenses)) *
                                        100
                                      }%`,
                                    }}
                                  >
                                    <span className="text-white text-xs font-medium drop-shadow-sm">
                                      {(
                                        (trend.income /
                                          (trend.income + trend.expenses)) *
                                        100
                                      ).toFixed(0)}
                                      %
                                    </span>
                                  </div>
                                )}
                                {/* Expenses portion */}
                                {trend.expenses > 0 && (
                                  <div
                                    className="bg-gradient-to-r from-red-500 to-red-600 flex items-center justify-center"
                                    style={{
                                      width: `${
                                        (trend.expenses /
                                          (trend.income + trend.expenses)) *
                                        100
                                      }%`,
                                    }}
                                  >
                                    <span className="text-white text-xs font-medium drop-shadow-sm">
                                      {(
                                        (trend.expenses /
                                          (trend.income + trend.expenses)) *
                                        100
                                      ).toFixed(0)}
                                      %
                                    </span>
                                  </div>
                                )}
                              </div>
                            </>
                          )}
                        </div>

                        {/* Legend */}
                        <div className="flex justify-center gap-4 text-xs">
                          <div className="flex items-center gap-1">
                            <div className="w-3 h-3 bg-green-500 rounded-sm"></div>
                            <span className="text-gray-600">Pemasukan</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <div className="w-3 h-3 bg-red-500 rounded-sm"></div>
                            <span className="text-gray-600">Pengeluaran</span>
                          </div>
                        </div>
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
