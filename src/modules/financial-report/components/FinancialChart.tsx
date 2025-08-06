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
  Calendar,
  Target,
} from "lucide-react";
import { FinancialSummary } from "../types";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";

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
  // Data untuk PieChart
  const pieChartData = useMemo(() => {
    // Warna untuk income (hijau)
    const incomeColors = [
      "#10b981", // emerald
      "#3b82f6", // blue
      "#facc15", // yellow
      "#22d3ee", // cyan
      "#a3e635", // lime
    ];
    // Warna untuk expense (merah)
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

  // Custom Tooltip component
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
            {data.payload.percentage.toFixed(1)}% of total {data.payload.type}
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

        {/* <Card className="bg-gradient-to-br from-orange-500/10 to-yellow-500/10 border-orange-500/20">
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
        </Card> */}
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
                <PieChartIcon className="w-5 h-5 mr-2 text-green-400" />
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
              {pieChartData.incomeData.length > 0 ? (
                <div className="space-y-6">
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={pieChartData.incomeData}
                          cx="50%"
                          cy="50%"
                          innerRadius={40}
                          outerRadius={80}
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

                  {/* Total Income Display */}
                  <div className="text-center py-2">
                    <p className="text-2xl font-bold text-green-400">
                      {formatCurrency(
                        pieChartData.incomeData.reduce(
                          (sum, item) => sum + item.value,
                          0
                        )
                      )}
                    </p>
                    <p className="text-white/60 text-sm">Total Income</p>
                  </div>

                  {/* Legend */}
                  <div className="space-y-2">
                    {pieChartData.incomeData.map((item, index) => (
                      <div
                        key={`income-legend-${index}`}
                        className="flex items-center justify-between space-x-3 hover:bg-white/5 rounded-lg p-2 transition-colors"
                      >
                        <div className="flex items-center space-x-3">
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: item.fill }}
                          />
                          <span className="text-white text-sm">
                            {item.name}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="text-white/80 text-sm">
                            {formatCurrency(item.value)}
                          </span>
                          <span className="text-green-400/60 text-xs ml-2">
                            ({item.percentage.toFixed(1)}%)
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <PieChartIcon className="w-16 h-16 text-white/20 mx-auto mb-4" />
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
                <PieChartIcon className="w-5 h-5 mr-2 text-red-400" />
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
              {pieChartData.expenseData.length > 0 ? (
                <div className="space-y-6">
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={pieChartData.expenseData}
                          cx="50%"
                          cy="50%"
                          innerRadius={40}
                          outerRadius={80}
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

                  {/* Total Expense Display */}
                  <div className="text-center py-2">
                    <p className="text-2xl font-bold text-red-400">
                      {formatCurrency(
                        pieChartData.expenseData.reduce(
                          (sum, item) => sum + item.value,
                          0
                        )
                      )}
                    </p>
                    <p className="text-white/60 text-sm">Total Expenses</p>
                  </div>

                  {/* Legend */}
                  <div className="space-y-2">
                    {pieChartData.expenseData.map((item, index) => (
                      <div
                        key={`expense-legend-${index}`}
                        className="flex items-center justify-between space-x-3 hover:bg-white/5 rounded-lg p-2 transition-colors"
                      >
                        <div className="flex items-center space-x-3">
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: item.fill }}
                          />
                          <span className="text-white text-sm">
                            {item.name}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="text-white/80 text-sm">
                            {formatCurrency(item.value)}
                          </span>
                          <span className="text-red-400/60 text-xs ml-2">
                            ({item.percentage.toFixed(1)}%)
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <PieChartIcon className="w-16 h-16 text-white/20 mx-auto mb-4" />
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
