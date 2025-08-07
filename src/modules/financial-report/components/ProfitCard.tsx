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
    manual: "bg-blue-500/20 text-blue-300 border-blue-500/50 text-white",
    auto: "bg-green-500/20 text-green-300 border-green-500/50 text-white",
    monthly: "bg-purple-500/20 text-purple-300 border-purple-500/50 text-white",
    daily: "bg-orange-500/20 text-orange-300 border-orange-500/50 text-white",
    weekly: "bg-yellow-500/20 text-yellow-300 border-yellow-500/50 text-white",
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
        className={`bg-gradient-to-br ${
          isPositive
            ? "from-green-500/10 to-emerald-500/10 border-green-500/20"
            : "from-red-500/10 to-rose-500/10 border-red-500/20"
        } backdrop-blur-xl transition-all duration-300 hover:shadow-lg`}
      >
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-2 text-white">
              <div
                className={`p-2 rounded-full ${
                  isPositive ? "bg-green-500/20" : "bg-red-500/20"
                }`}
              >
                <DollarSign
                  className={`w-3 h-3 sm:w-4 sm:h-4 ${
                    isPositive ? "text-green-400" : "text-red-400"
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
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
              )}
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              {isPositive ? (
                <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-green-400" />
              ) : (
                <TrendingDown className="w-4 h-4 sm:w-5 sm:h-5 text-red-400" />
              )}
              <span
                className={`text-lg sm:text-2xl font-bold ${
                  isPositive ? "text-green-400" : "text-red-400"
                }`}
              >
                {formatCurrency(Math.abs(profit.amount))}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-gray-300 text-xs sm:text-sm line-clamp-2">
              {profit.description}
            </p>

            <div className="flex items-center justify-between text-xs text-gray-400">
              <div className="flex items-center space-x-1">
                <Calendar className="w-3 h-3" />
                <span className="text-xs">{formatDate(profit.created_at)}</span>
              </div>

              {!profit.is_seen && onMarkAsSeen && (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => onMarkAsSeen(profit.id)}
                  className="text-blue-400 hover:text-blue-300 hover:bg-blue-400/10 h-6 px-2 text-xs"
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
