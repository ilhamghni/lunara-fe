"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  Filter,
  TrendingUp,
  Eye,
  Banknote,
} from "lucide-react";
import { useState, useMemo } from "react";
import { Profit } from "../types";
import ProfitCard from "./ProfitCard";

interface ProfitListProps {
  profits: Profit[];
  formatCurrency: (amount: number) => string;
  onMarkAsSeen: (id: number) => void;
  loading: boolean;
}

export default function ProfitList({
  profits,
  formatCurrency,
  onMarkAsSeen,
  loading,
}: ProfitListProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [showUnseenOnly, setShowUnseenOnly] = useState(false);

  const filteredProfits = useMemo(() => {
    return profits.filter((profit) => {
      const matchesSearch = profit.description
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const matchesType = typeFilter === "all" || profit.type === typeFilter;
      const matchesUnseen = !showUnseenOnly || !profit.is_seen;

      return matchesSearch && matchesType && matchesUnseen;
    });
  }, [profits, searchQuery, typeFilter, showUnseenOnly]);

  const totalProfit = profits.reduce((sum, profit) => sum + profit.amount, 0);
  const totalPositive = profits
    .filter((p) => p.amount > 0)
    .reduce((sum, p) => sum + p.amount, 0);
  const totalNegative = profits
    .filter((p) => p.amount < 0)
    .reduce((sum, p) => sum + Math.abs(p.amount), 0);
  const unseenCount = profits.filter((p) => !p.is_seen).length;

  if (loading) {
    return (
      <div className="space-y-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-white/60">Loading profit data...</p>
        </motion.div>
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
                <p className="text-gray-400 text-sm">Net Profit</p>
                <p
                  className={`text-xl font-bold ${
                    totalProfit >= 0 ? "text-green-400" : "text-red-400"
                  }`}
                >
                  {formatCurrency(totalProfit)}
                </p>
              </div>
              <TrendingUp className="w-8 h-8 text-blue-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-green-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Total Gains</p>
                <p className="text-xl font-bold text-green-400">
                  {formatCurrency(totalPositive)}
                </p>
              </div>
              <Banknote className="w-8 h-8 text-green-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-red-500/10 to-rose-500/10 border-red-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Total Losses</p>
                <p className="text-xl font-bold text-red-400">
                  {formatCurrency(totalNegative)}
                </p>
              </div>
              <TrendingUp className="w-8 h-8 text-red-400 rotate-180" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-500/10 to-yellow-500/10 border-orange-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Unseen</p>
                <p className="text-xl font-bold text-orange-400">
                  {unseenCount}
                </p>
              </div>
              <Eye className="w-8 h-8 text-orange-400" />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col sm:flex-row gap-4"
      >
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Search profit descriptions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-white/5 border-white/20 text-white placeholder:text-gray-400"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="text-gray-400 w-4 h-4" />
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="bg-white/5 border border-white/20 rounded-md px-3 py-2 text-white text-sm"
          >
            <option value="all" className="bg-slate-800">
              All Types
            </option>
            <option value="manual" className="bg-slate-800">
              Manual
            </option>
            <option value="auto" className="bg-slate-800">
              Auto
            </option>
            <option value="monthly" className="bg-slate-800">
              Monthly
            </option>
            <option value="daily" className="bg-slate-800">
              Daily
            </option>
          </select>

          <Button
            variant={showUnseenOnly ? "default" : "outline"}
            size="sm"
            onClick={() => setShowUnseenOnly(!showUnseenOnly)}
            className={
              showUnseenOnly
                ? "bg-blue-600 hover:bg-blue-700 text-white"
                : "border-white/20 text-white hover:bg-white/10 bg-transparent"
            }
          >
            <Eye className="w-4 h-4 mr-2" />
            Unseen Only
            {unseenCount > 0 && (
              <Badge
                variant="secondary"
                className="ml-2 bg-orange-500/20 text-orange-300"
              >
                {unseenCount}
              </Badge>
            )}
          </Button>
        </div>
      </motion.div>

      {/* Profit List */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {filteredProfits.length === 0 ? (
          <Card className="bg-white/5 border-white/10">
            <CardContent className="p-12 text-center">
              <TrendingUp className="w-12 h-12 text-gray-400 mx-auto mb-4 opacity-50" />
              <h3 className="text-white font-semibold mb-2">
                No Profit Data Found
              </h3>
              <p className="text-gray-400">
                {searchQuery || typeFilter !== "all" || showUnseenOnly
                  ? "Try adjusting your filters to see more results."
                  : "Profit data will appear here once transactions are processed."}
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <AnimatePresence mode="popLayout">
              {filteredProfits.map((profit, index) => (
                <motion.div
                  key={profit.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <ProfitCard
                    profit={profit}
                    formatCurrency={formatCurrency}
                    onMarkAsSeen={onMarkAsSeen}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </motion.div>
    </div>
  );
}
