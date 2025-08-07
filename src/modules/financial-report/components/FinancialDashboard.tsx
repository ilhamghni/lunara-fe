"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Percent,
  BarChart3,
} from "lucide-react";
import { FinancialSummary } from "../types";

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
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="bg-black/20 border-white/10 animate-pulse">
            <CardContent className="p-4 sm:p-6">
              <div className="h-4 bg-white/10 rounded mb-2"></div>
              <div className="h-6 sm:h-8 bg-white/10 rounded mb-4"></div>
              <div className="h-4 bg-white/10 rounded w-2/3"></div>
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
      color: "text-green-400",
      bgColor: "from-green-500/10 to-emerald-500/10",
      borderColor: "border-green-500/20",
      change:
        summary.monthlyGrowth > 0
          ? `+${summary.monthlyGrowth.toFixed(1)}%`
          : `${summary.monthlyGrowth.toFixed(1)}%`,
      changeColor:
        summary.monthlyGrowth >= 0 ? "text-green-400" : "text-red-400",
    },
    {
      title: "Total Pengeluaran",
      value: formatCurrency(summary.totalExpenses),
      icon: TrendingDown,
      color: "text-red-400",
      bgColor: "from-red-500/10 to-rose-500/10",
      borderColor: "border-red-500/20",
      change: "Pelacakan Bulanan",
      changeColor: "text-white/60",
    },
    {
      title: "Laba Bersih",
      value: formatCurrency(summary.netProfit),
      icon: DollarSign,
      color: summary.netProfit >= 0 ? "text-green-400" : "text-red-400",
      bgColor:
        summary.netProfit >= 0
          ? "from-green-500/10 to-emerald-500/10"
          : "from-red-500/10 to-rose-500/10",
      borderColor:
        summary.netProfit >= 0 ? "border-green-500/20" : "border-red-500/20",
      change: `${summary.profitMargin.toFixed(1)}% margin`,
      changeColor: summary.netProfit >= 0 ? "text-green-400" : "text-red-400",
    },
    {
      title: "Margin Laba",
      value: `${summary.profitMargin.toFixed(1)}%`,
      icon: Percent,
      color: summary.profitMargin >= 0 ? "text-blue-400" : "text-orange-400",
      bgColor: "from-blue-500/10 to-purple-500/10",
      borderColor: "border-blue-500/20",
      change: "Kinerja",
      changeColor: "text-white/60",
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
              className={`bg-gradient-to-br ${card.bgColor} border ${card.borderColor} backdrop-blur-xl`}
            >
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="text-white/70 text-xs sm:text-sm font-medium truncate">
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
                    className={`p-2 sm:p-3 rounded-full bg-black/20 flex-shrink-0 ml-2`}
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

      {/* Rincian Kategori */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Kategori Pemasukan */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="bg-black/20 border-white/10 backdrop-blur-xl">
            <CardHeader className="pb-3 sm:pb-6">
              <CardTitle className="text-white flex items-center text-sm sm:text-base">
                <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-green-400" />
                Kategori Pemasukan
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {summary.categoryBreakdown
                  .filter((cat) => cat.type === "income")
                  .sort((a, b) => b.amount - a.amount)
                  .slice(0, 5)
                  .map((category) => (
                    <div
                      key={category.category}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center space-x-3 min-w-0 flex-1">
                        <div className="w-3 h-3 rounded-full bg-green-400 flex-shrink-0"></div>
                        <span className="text-white text-xs sm:text-sm truncate">
                          {category.category}
                        </span>
                      </div>
                      <div className="text-right flex-shrink-0 ml-2">
                        <p className="text-white font-medium text-xs sm:text-sm">
                          {formatCurrency(category.amount)}
                        </p>
                        <p className="text-white/60 text-xs">
                          {category.percentage.toFixed(1)}%
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Kategori Pengeluaran */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="bg-black/20 border-white/10 backdrop-blur-xl">
            <CardHeader className="pb-3 sm:pb-6">
              <CardTitle className="text-white flex items-center text-sm sm:text-base">
                <TrendingDown className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-red-400" />
                Kategori Pengeluaran
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {summary.categoryBreakdown
                  .filter((cat) => cat.type === "expense")
                  .sort((a, b) => b.amount - a.amount)
                  .slice(0, 5)
                  .map((category) => (
                    <div
                      key={category.category}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center space-x-3 min-w-0 flex-1">
                        <div className="w-3 h-3 rounded-full bg-red-400 flex-shrink-0"></div>
                        <span className="text-white text-xs sm:text-sm truncate">
                          {category.category}
                        </span>
                      </div>
                      <div className="text-right flex-shrink-0 ml-2">
                        <p className="text-white font-medium text-xs sm:text-sm">
                          {formatCurrency(category.amount)}
                        </p>
                        <p className="text-white/60 text-xs">
                          {category.percentage.toFixed(1)}%
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Tren Bulanan */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <Card className="bg-black/20 border-white/10 backdrop-blur-xl">
          <CardHeader className="pb-3 sm:pb-6">
            <CardTitle className="text-white flex items-center text-sm sm:text-base">
              <BarChart3 className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-blue-400" />
              Tren Bulanan (6 Bulan Terakhir)
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
              {summary.monthlyTrends.map((trend) => (
                <div key={trend.month} className="text-center space-y-2">
                  <p className="text-white/70 text-xs font-medium">
                    {trend.month}
                  </p>
                  <div className="space-y-1">
                    <p className="text-green-400 text-xs sm:text-sm">
                      {formatCurrency(trend.income)}
                    </p>
                    <p className="text-red-400 text-xs sm:text-sm">
                      -{formatCurrency(trend.expenses)}
                    </p>
                    <p
                      className={`text-xs sm:text-sm font-medium ${
                        trend.profit >= 0 ? "text-blue-400" : "text-orange-400"
                      }`}
                    >
                      {formatCurrency(trend.profit)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
