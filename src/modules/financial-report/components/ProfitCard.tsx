"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  TrendingUp,
  TrendingDown,
  Calendar,
  Eye,
  DollarSign,
} from "lucide-react";
import { Profit } from "../types";

interface ProfitCardProps {
  profit: Profit;
  formatCurrency: (amount: number) => string;
  onMarkAsSeen?: (id: number) => void;
}

export default function ProfitCard({
  profit,
  formatCurrency,
  onMarkAsSeen,
}: ProfitCardProps) {
  const isPositive = profit.amount >= 0;
  const typeColors = {
    manual: "bg-blue-50 text-blue-700 border-blue-200",
    auto: "bg-green-50 text-green-700 border-green-200",
    monthly: "bg-purple-50 text-purple-700 border-purple-200",
    daily: "bg-orange-50 text-orange-700 border-orange-200",
    weekly: "bg-yellow-50 text-yellow-700 border-yellow-200",
  };

  const typeLabels = {
    manual: "Manual",
    auto: "Otomatis",
    monthly: "Bulanan",
    daily: "Harian",
    weekly: "Mingguan",
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      whileHover={{ scale: 1.02 }}
    >
      <Card
        className={`bg-white/90 backdrop-blur-xl border ${
          isPositive
            ? "border-green-200 shadow-green-100/50"
            : "border-red-200 shadow-red-100/50"
        } transition-all duration-300 hover:shadow-lg relative overflow-hidden`}
      >
        {/* Wavy background pattern */}
        <div className="absolute inset-0 pointer-events-none">
          <svg
            className="absolute top-0 right-0 w-20 h-20 opacity-5"
            viewBox="0 0 60 60"
          >
            <path
              d="M0,25 Q15,15 30,25 T60,25 L60,60 L0,60 Z"
              fill={isPositive ? "#10B981" : "#EF4444"}
            />
          </svg>
        </div>
        <CardHeader className="pb-3 relative z-10">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-2 text-gray-800">
              <div
                className={`p-2 rounded-full ${
                  isPositive
                    ? "bg-green-50 border border-green-200"
                    : "bg-red-50 border border-red-200"
                }`}
              >
                <DollarSign
                  className={`w-3 h-3 sm:w-4 sm:h-4 ${
                    isPositive ? "text-green-600" : "text-red-600"
                  }`}
                />
              </div>
              <span className="text-sm sm:text-lg font-semibold">
                {isPositive ? "Laba" : "Rugi"}
              </span>
            </CardTitle>

            <div className="flex items-center space-x-2">
              <Badge
                variant="outline"
                className={`${typeColors[profit.type]} text-xs`}
              >
                {typeLabels[profit.type]}
              </Badge>
              {!profit.is_seen && (
                <div className="w-2 h-2 bg-purple-600 rounded-full animate-pulse" />
              )}
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4 relative z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              {isPositive ? (
                <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
              ) : (
                <TrendingDown className="w-4 h-4 sm:w-5 sm:h-5 text-red-600" />
              )}
              <span
                className={`text-lg sm:text-2xl font-bold ${
                  isPositive ? "text-green-600" : "text-red-600"
                }`}
              >
                {formatCurrency(Math.abs(profit.amount))}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-gray-600 text-xs sm:text-sm line-clamp-2">
              {profit.description}
            </p>

            <div className="flex items-center justify-between text-xs text-gray-500">
              <div className="flex items-center space-x-1">
                <Calendar className="w-3 h-3" />
                <span className="text-xs">{formatDate(profit.created_at)}</span>
              </div>

              {!profit.is_seen && onMarkAsSeen && (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => onMarkAsSeen(profit.id)}
                  className="text-purple-600 hover:text-purple-700 hover:bg-purple-50 h-6 px-2 text-xs"
                >
                  <Eye className="w-3 h-3 mr-1" />
                  <span className="hidden sm:inline">Tandai Sudah Dilihat</span>
                  <span className="sm:hidden">Lihat</span>
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
