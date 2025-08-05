"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  PieChart,
  BarChart3,
  TrendingUp,
  Activity,
  Calendar,
  Target,
} from "lucide-react";
import { FinancialSummary } from "../types";

interface FinancialChartsProps {
  summary: FinancialSummary;
  formatCurrency: (amount: number) => string;
  loading: boolean;
}

export default function FinancialCharts({
  summary,
  formatCurrency,
  loading,
}: FinancialChartsProps) {
  // Simple pie chart data for categories
  const categoryChartData = useMemo(() => {
    const incomeData = summary.categoryBreakdown
      .filter((cat) => cat.type === "income")
      .slice(0, 5);
    const expenseData = summary.categoryBreakdown
      .filter((cat) => cat.type === "expense")
      .slice(0, 5);

    return { incomeData, expenseData };
  }, [summary.categoryBreakdown]);

  // Generate simple pie chart visualization
  interface CategoryData {
    category: string;
    type: "income" | "expense";
    amount: number;
    percentage: number;
  }

  const generateSimplePieChart = (data: CategoryData[], type: "income" | "expense") => {
    let cumulativePercentage = 0;
    const colors = {
      income: ["#10b981", "#34d399", "#6ee7b7", "#a7f3d0", "#d1fae5"],
      expense: ["#ef4444", "#f87171", "#fca5a5", "#fecaca", "#fee2e2"],
    };

    return (
      <div className="flex items-center justify-center">
        <div className="relative">
          <svg width="200" height="200" className="transform -rotate-90">
            <circle
              cx="100"
              cy="100"
              r="80"
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="20"
            />
            {data.map((item, index) => {
              const percentage = item.percentage;
              const strokeDasharray = `${percentage * 5.03} 502.65`;
              const strokeDashoffset = -(cumulativePercentage * 5.03);
              const color = colors[type][index % colors[type].length];

              cumulativePercentage += percentage;

              return (
                <circle
                  key={item.category}
                  cx="100"
                  cy="100"
                  r="80"
                  fill="none"
                  stroke={color}
                  strokeWidth="20"
                  strokeDasharray={strokeDasharray}
                  strokeDashoffset={strokeDashoffset}
                  className="transition-all duration-1000 ease-out"
                />
              );
            })}
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <p className="text-2xl font-bold text-white">
                {formatCurrency(
                  data.reduce((sum, item) => sum + item.amount, 0)
                )}
              </p>
              <p className="text-white/60 text-sm capitalize">{type}</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="bg-black/20 border-white/10 animate-pulse">
            <CardContent className="p-6">
              <div className="h-4 bg-white/10 rounded mb-4"></div>
              <div className="h-40 bg-white/10 rounded"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Summary Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-4"
      >
        <Card className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 border-blue-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Financial Health</p>
                <p className="text-xl font-bold text-blue-400">
                  {summary.profitMargin > 20
                    ? "Excellent"
                    : summary.profitMargin > 10
                    ? "Good"
                    : summary.profitMargin > 0
                    ? "Fair"
                    : "Poor"}
                </p>
              </div>
              <Activity className="w-8 h-8 text-blue-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-green-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Growth Rate</p>
                <p
                  className={`text-xl font-bold ${
                    summary.monthlyGrowth >= 0
                      ? "text-green-400"
                      : "text-red-400"
                  }`}
                >
                  {summary.monthlyGrowth > 0 ? "+" : ""}
                  {summary.monthlyGrowth.toFixed(1)}%
                </p>
              </div>
              <TrendingUp
                className={`w-8 h-8 ${
                  summary.monthlyGrowth >= 0 ? "text-green-400" : "text-red-400"
                }`}
              />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Categories</p>
                <p className="text-xl font-bold text-purple-400">
                  {summary.categoryBreakdown.length}
                </p>
              </div>
              <Target className="w-8 h-8 text-purple-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-500/10 to-yellow-500/10 border-orange-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Data Points</p>
                <p className="text-xl font-bold text-orange-400">
                  {summary.monthlyTrends.length}
                </p>
              </div>
              <Calendar className="w-8 h-8 text-orange-400" />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Income Categories Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="bg-black/20 border-white/10 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <PieChart className="w-5 h-5 mr-2 text-green-400" />
                Income Categories
                <Badge
                  variant="outline"
                  className="ml-2 border-green-500/50 text-green-300"
                >
                  Breakdown
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {categoryChartData.incomeData.length > 0 ? (
                <div className="space-y-6">
                  {generateSimplePieChart(
                    categoryChartData.incomeData,
                    "income"
                  )}
                  <div className="space-y-2">
                    {categoryChartData.incomeData.map((item, index) => (
                      <div
                        key={item.category}
                        className="flex items-center space-x-3"
                      >
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{
                            backgroundColor: [
                              "#10b981",
                              "#34d399",
                              "#6ee7b7",
                              "#a7f3d0",
                              "#d1fae5",
                            ][index % 5],
                          }}
                        />
                        <span className="text-white text-sm flex-1">
                          {item.category}
                        </span>
                        <span className="text-white/80 text-sm">
                          {item.percentage.toFixed(1)}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-white/60">No income data available</p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Expense Categories Chart */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="bg-black/20 border-white/10 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <PieChart className="w-5 h-5 mr-2 text-red-400" />
                Expense Categories
                <Badge
                  variant="outline"
                  className="ml-2 border-red-500/50 text-red-300"
                >
                  Breakdown
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {categoryChartData.expenseData.length > 0 ? (
                <div className="space-y-6">
                  {generateSimplePieChart(
                    categoryChartData.expenseData,
                    "expense"
                  )}
                  <div className="space-y-2">
                    {categoryChartData.expenseData.map((item, index) => (
                      <div
                        key={item.category}
                        className="flex items-center space-x-3"
                      >
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{
                            backgroundColor: [
                              "#ef4444",
                              "#f87171",
                              "#fca5a5",
                              "#fecaca",
                              "#fee2e2",
                            ][index % 5],
                          }}
                        />
                        <span className="text-white text-sm flex-1">
                          {item.category}
                        </span>
                        <span className="text-white/80 text-sm">
                          {item.percentage.toFixed(1)}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-white/60">No expense data available</p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Monthly Trends Bar Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2"
        >
          <Card className="bg-black/20 border-white/10 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <BarChart3 className="w-5 h-5 mr-2 text-blue-400" />
                Monthly Trends Analysis
                <Badge
                  variant="outline"
                  className="ml-2 border-blue-500/50 text-blue-300"
                >
                  6 Months
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {summary.monthlyTrends.map((trend) => {
                  const maxAmount = Math.max(
                    ...summary.monthlyTrends.map((t) =>
                      Math.max(t.income, t.expenses)
                    )
                  );

                  return (
                    <div key={trend.month} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-white font-medium">
                          {trend.month}
                        </span>
                        <div className="flex space-x-4 text-sm">
                          <span className="text-green-400">
                            Income: {formatCurrency(trend.income)}
                          </span>
                          <span className="text-red-400">
                            Expenses: {formatCurrency(trend.expenses)}
                          </span>
                          <span
                            className={`font-medium ${
                              trend.profit >= 0
                                ? "text-blue-400"
                                : "text-orange-400"
                            }`}
                          >
                            Profit: {formatCurrency(trend.profit)}
                          </span>
                        </div>
                      </div>

                      <div className="relative h-8 bg-white/5 rounded-lg overflow-hidden">
                        <div
                          className="absolute top-0 left-0 h-full bg-green-500 opacity-70"
                          style={{
                            width: `${(trend.income / maxAmount) * 100}%`,
                          }}
                        />
                        <div
                          className="absolute top-0 left-0 h-full bg-red-500 opacity-70 mt-1"
                          style={{
                            width: `${(trend.expenses / maxAmount) * 100}%`,
                            height: "calc(100% - 4px)",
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
