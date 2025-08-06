"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  DollarSign,
  Eye,
  MoreHorizontal,
  TrendingUp,
  TrendingDown,
  Calendar,
  Search,
  Target,
  Zap,
  Clock,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { Profit } from "../types";

interface ProfitListProps {
  profits: Profit[];
  formatCurrency: (amount: number) => string;
  onMarkAsSeen: (profitId: number) => void;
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
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Filter and paginate profits
  const filteredProfits = useMemo(() => {
    return profits.filter((profit) => {
      const matchesSearch = profit.description
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const matchesType = typeFilter === "all" || profit.type === typeFilter;
      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "seen" && profit.is_seen) ||
        (statusFilter === "new" && !profit.is_seen);

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [profits, searchQuery, typeFilter, statusFilter]);

  const totalPages = Math.ceil(filteredProfits.length / itemsPerPage);
  const paginatedProfits = filteredProfits.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Calculate summary statistics
  const profitSummary = useMemo(() => {
    const totalProfit = filteredProfits.reduce(
      (sum, profit) => sum + profit.amount,
      0
    );
    const unseenCount = filteredProfits.filter((p) => !p.is_seen).length;
    const autoCount = filteredProfits.filter((p) => p.type === "auto").length;
    const manualCount = filteredProfits.filter(
      (p) => p.type === "manual"
    ).length;

    return {
      total: totalProfit,
      count: filteredProfits.length,
      unseenCount,
      autoCount,
      manualCount,
    };
  }, [filteredProfits]);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "auto":
        return <Zap className="w-4 h-4" />;
      case "manual":
        return <Target className="w-4 h-4" />;
      case "monthly":
        return <Calendar className="w-4 h-4" />;
      case "daily":
        return <Clock className="w-4 h-4" />;
      default:
        return <DollarSign className="w-4 h-4" />;
    }
  };

  const getTypeBadge = (type: string) => {
    const variants = {
      auto: "bg-blue-500/20 text-blue-300 border-blue-500/50",
      manual: "bg-purple-500/20 text-purple-300 border-purple-500/50",
      monthly: "bg-green-500/20 text-green-300 border-green-500/50",
      daily: "bg-orange-500/20 text-orange-300 border-orange-500/50",
    };

    const typeLabels = {
      auto: "Otomatis",
      manual: "Manual",
      monthly: "Bulanan",
      daily: "Harian",
    };

    return (
      <Badge
        variant="outline"
        className={`${
          variants[type as keyof typeof variants] || variants.manual
        } text-xs`}
      >
        <div className="flex items-center space-x-1">
          {getTypeIcon(type)}
          <span className="capitalize">
            {typeLabels[type as keyof typeof typeLabels] || type}
          </span>
        </div>
      </Badge>
    );
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <Card className="bg-black/20 border-white/10 animate-pulse">
          <CardContent className="p-4 sm:p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="space-y-2">
                  <div className="h-4 bg-white/10 rounded"></div>
                  <div className="h-8 bg-white/10 rounded"></div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-black/20 border-white/10 animate-pulse">
          <CardContent className="p-6">
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-16 bg-white/10 rounded"></div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-green-500/20">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="min-w-0 flex-1">
                  <p className="text-gray-400 text-xs sm:text-sm">
                    Total Keuntungan
                  </p>
                  <p className="text-lg sm:text-2xl font-bold text-green-400 truncate">
                    {formatCurrency(profitSummary.total)}
                  </p>
                </div>
                <TrendingUp className="w-6 h-6 sm:w-8 sm:h-8 text-green-400 flex-shrink-0" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border-blue-500/20">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-xs sm:text-sm">
                    Total Catatan
                  </p>
                  <p className="text-lg sm:text-2xl font-bold text-blue-400">
                    {profitSummary.count}
                  </p>
                </div>
                <DollarSign className="w-6 h-6 sm:w-8 sm:h-8 text-blue-400 flex-shrink-0" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="bg-gradient-to-br from-orange-500/10 to-yellow-500/10 border-orange-500/20">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-xs sm:text-sm">Baru</p>
                  <p className="text-lg sm:text-2xl font-bold text-orange-400">
                    {profitSummary.unseenCount}
                  </p>
                </div>
                <AlertCircle className="w-6 h-6 sm:w-8 sm:h-8 text-orange-400 flex-shrink-0" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-500/20">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-xs sm:text-sm">
                    Otomatis / Manual
                  </p>
                  <p className="text-lg sm:text-2xl font-bold text-purple-400">
                    {profitSummary.autoCount} / {profitSummary.manualCount}
                  </p>
                </div>
                <Zap className="w-6 h-6 sm:w-8 sm:h-8 text-purple-400 flex-shrink-0" />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Filters and Controls */}
      <Card className="bg-black/20 border-white/10">
        <CardContent className="p-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Cari keuntungan..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-white/5 border-white/20 text-white placeholder:text-gray-400 w-full sm:w-64 text-sm"
                />
              </div>

              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="bg-white/5 border-white/20 text-white w-full sm:w-40 text-sm">
                  <SelectValue placeholder="Tipe" />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-white/20">
                  <SelectItem
                    value="all"
                    className="text-white hover:bg-white/10 text-sm"
                  >
                    Semua Tipe
                  </SelectItem>
                  <SelectItem
                    value="auto"
                    className="text-white hover:bg-white/10 text-sm"
                  >
                    Otomatis
                  </SelectItem>
                  <SelectItem
                    value="manual"
                    className="text-white hover:bg-white/10 text-sm"
                  >
                    Manual
                  </SelectItem>
                  <SelectItem
                    value="monthly"
                    className="text-white hover:bg-white/10 text-sm"
                  >
                    Bulanan
                  </SelectItem>
                  <SelectItem
                    value="daily"
                    className="text-white hover:bg-white/10 text-sm"
                  >
                    Harian
                  </SelectItem>
                </SelectContent>
              </Select>

              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="bg-white/5 border-white/20 text-white w-full sm:w-40 text-sm">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-white/20">
                  <SelectItem
                    value="all"
                    className="text-white hover:bg-white/10 text-sm"
                  >
                    Semua Status
                  </SelectItem>
                  <SelectItem
                    value="seen"
                    className="text-white hover:bg-white/10 text-sm"
                  >
                    Sudah Dilihat
                  </SelectItem>
                  <SelectItem
                    value="new"
                    className="text-white hover:bg-white/10 text-sm"
                  >
                    Baru
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Badge
              variant="outline"
              className="border-white/20 text-white w-fit text-xs"
            >
              {filteredProfits.length} catatan ditemukan
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Profit List */}
      <Card className="bg-black/20 border-white/10">
        <CardHeader className="pb-3 sm:pb-6">
          <CardTitle className="text-white flex items-center text-sm sm:text-base">
            <DollarSign className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-green-400" />
            Catatan Keuntungan
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-3">
            <AnimatePresence>
              {paginatedProfits.length === 0 ? (
                <div className="text-center py-12">
                  <DollarSign className="w-10 h-10 sm:w-12 sm:h-12 text-gray-400 opacity-50 mx-auto mb-4" />
                  <p className="text-white/60 text-sm sm:text-base">
                    Tidak ada catatan keuntungan ditemukan
                  </p>
                  <p className="text-white/40 text-xs sm:text-sm">
                    {searchQuery ||
                    typeFilter !== "all" ||
                    statusFilter !== "all"
                      ? "Coba sesuaikan filter Anda"
                      : "Catatan keuntungan akan muncul di sini"}
                  </p>
                </div>
              ) : (
                paginatedProfits.map((profit, index) => (
                  <motion.div
                    key={profit.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Card
                      className={`bg-white/5 border-white/10 hover:bg-white/10 transition-all ${
                        !profit.is_seen ? "border-l-4 border-l-orange-500" : ""
                      }`}
                    >
                      <CardContent className="p-3 sm:p-4">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center space-x-3 mb-2">
                              <div
                                className={`p-2 rounded-lg flex-shrink-0 ${
                                  profit.amount >= 0
                                    ? "bg-green-500/20 text-green-400"
                                    : "bg-red-500/20 text-red-400"
                                }`}
                              >
                                {profit.amount >= 0 ? (
                                  <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4" />
                                ) : (
                                  <TrendingDown className="w-3 h-3 sm:w-4 sm:h-4" />
                                )}
                              </div>
                              <div>
                                <div className="flex items-center space-x-2">
                                  <h4
                                    className={`font-semibold ${
                                      profit.amount >= 0
                                        ? "text-green-400"
                                        : "text-red-400"
                                    }`}
                                  >
                                    {formatCurrency(profit.amount)}
                                  </h4>
                                  {getTypeBadge(profit.type)}
                                  {!profit.is_seen && (
                                    <Badge className="bg-orange-500/20 text-orange-300 border-orange-500/50">
                                      New
                                    </Badge>
                                  )}
                                </div>
                                <p className="text-white/80 text-sm">
                                  {profit.description}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center space-x-4 text-xs text-white/60">
                              <div className="flex items-center space-x-1">
                                <Calendar className="w-3 h-3" />
                                <span>
                                  {new Date(
                                    profit.created_at
                                  ).toLocaleDateString("id-ID", {
                                    day: "2-digit",
                                    month: "short",
                                    year: "numeric",
                                    hour: "2-digit",
                                    minute: "2-digit",
                                  })}
                                </span>
                              </div>
                              <div className="flex items-center space-x-1">
                                {profit.is_seen ? (
                                  <>
                                    <CheckCircle className="w-3 h-3 text-green-400" />
                                    <span className="text-green-400">Seen</span>
                                  </>
                                ) : (
                                  <>
                                    <AlertCircle className="w-3 h-3 text-orange-400" />
                                    <span className="text-orange-400">New</span>
                                  </>
                                )}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center space-x-2">
                            {!profit.is_seen && (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => onMarkAsSeen(profit.id)}
                                className="border-orange-500/50 text-orange-300 hover:bg-orange-500/10"
                              >
                                <Eye className="w-4 h-4 mr-1" />
                                Mark as Seen
                              </Button>
                            )}

                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="text-white hover:bg-white/10"
                                >
                                  <MoreHorizontal className="w-4 h-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent className="bg-gray-800 border-white/20">
                                <DropdownMenuItem className="text-white hover:bg-white/10">
                                  <Eye className="w-4 h-4 mr-2" />
                                  View Details
                                </DropdownMenuItem>
                                {!profit.is_seen && (
                                  <DropdownMenuItem
                                    onClick={() => onMarkAsSeen(profit.id)}
                                    className="text-white hover:bg-white/10"
                                  >
                                    <Eye className="w-4 h-4 mr-2" />
                                    Mark as Seen
                                  </DropdownMenuItem>
                                )}
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/10">
              <div className="text-white/60 text-sm">
                Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
                {Math.min(currentPage * itemsPerPage, filteredProfits.length)}{" "}
                of {filteredProfits.length} entries
              </div>
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="border-white/20 text-white hover:bg-white/10"
                >
                  Previous
                </Button>
                {[...Array(totalPages)].map((_, i) => (
                  <Button
                    key={i}
                    variant={currentPage === i + 1 ? "default" : "outline"}
                    size="sm"
                    onClick={() => setCurrentPage(i + 1)}
                    className={
                      currentPage === i + 1
                        ? "bg-blue-600 hover:bg-blue-700"
                        : "border-white/20 text-white hover:bg-white/10"
                    }
                  >
                    {i + 1}
                  </Button>
                ))}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="border-white/20 text-white hover:bg-white/10"
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
