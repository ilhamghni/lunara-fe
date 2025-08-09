"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Calendar,
  Search,
  Eye,
  EyeOff,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Profit } from "../types";

interface ProfitListProps {
  profits: Profit[];
  formatCurrency: (amount: number) => string;
  onMarkAsSeen: (profitId: number) => void;
  loading: boolean;
}

// Wavy SVG Component
const WavyPattern = () => (
  <svg
    className="absolute inset-0 w-full h-full opacity-10"
    viewBox="0 0 100 100"
    preserveAspectRatio="none"
  >
    <path
      d="M0,20 Q25,10 50,20 T100,20 L100,100 L0,100 Z"
      fill="url(#gradient)"
    />
    <defs>
      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.3" />
        <stop offset="100%" stopColor="#A855F7" stopOpacity="0.1" />
      </linearGradient>
    </defs>
  </svg>
);

// Individual Profit Card Component
interface ProfitCardProps {
  profit: Profit;
  formatCurrency: (amount: number) => string;
  onMarkAsSeen: (profitId: number) => void;
}

const ProfitCard = ({
  profit,
  formatCurrency,
  onMarkAsSeen,
}: ProfitCardProps) => {
  const isPositive = profit.amount >= 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      className="relative"
    >
      <Card className="group relative overflow-hidden bg-white/80 backdrop-blur-sm border border-purple-100 shadow-lg hover:shadow-xl transition-all duration-300 hover:border-purple-200">
        <WavyPattern />
        <CardContent className="relative p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div
                className={`p-2 rounded-full ${
                  isPositive ? "bg-green-100" : "bg-red-100"
                }`}
              >
                {isPositive ? (
                  <TrendingUp className="w-4 h-4 text-green-600" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-red-600" />
                )}
              </div>
              <div>
                <p className="text-sm text-gray-500 capitalize">
                  {profit.type}
                </p>
                <p className="text-xs text-gray-400 flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {new Date(profit.created_at).toLocaleDateString()}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {!profit.is_seen && (
                <Badge className="bg-orange-100 text-orange-700 border-orange-200 text-xs">
                  Baru
                </Badge>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onMarkAsSeen(profit.id)}
                className="h-8 w-8 p-0 hover:bg-purple-50"
              >
                {profit.is_seen ? (
                  <Eye className="w-4 h-4 text-gray-400" />
                ) : (
                  <EyeOff className="w-4 h-4 text-purple-600" />
                )}
              </Button>
            </div>
          </div>

          <div className="mb-4">
            <p className="text-gray-700 text-sm font-medium leading-relaxed">
              {profit.description}
            </p>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div
                className={`w-2 h-2 rounded-full ${
                  isPositive ? "bg-green-500" : "bg-red-500"
                }`}
              />
              <span className="text-xs text-gray-500">
                {isPositive ? "Keuntungan" : "Kerugian"}
              </span>
            </div>
            <div
              className={`text-lg font-bold ${
                isPositive ? "text-green-600" : "text-red-600"
              }`}
            >
              {isPositive ? "+" : ""}
              {formatCurrency(profit.amount)}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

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
  const itemsPerPage = 9;

  // Calculate summary data
  const profitSummary = useMemo(() => {
    const totalProfit = profits.reduce((sum, profit) => sum + profit.amount, 0);
    const totalPositive = profits
      .filter((p) => p.amount > 0)
      .reduce((sum, p) => sum + p.amount, 0);
    const totalNegative = profits
      .filter((p) => p.amount < 0)
      .reduce((sum, p) => sum + Math.abs(p.amount), 0);
    const unseenCount = profits.filter((p) => !p.is_seen).length;

    return {
      totalProfit,
      totalPositive,
      totalNegative,
      unseenCount,
    };
  }, [profits]);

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
  const currentProfits = filteredProfits.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  if (loading) {
    return (
      <div className="space-y-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat data keuntungan...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Analisis Keuntungan & Kerugian
        </h2>
        <p className="text-gray-600">
          Pantau performa keuangan Anda dan identifikasi tren keuntungan
        </p>
      </motion.div>

      {/* Summary Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        <Card className="relative overflow-hidden bg-white/80 backdrop-blur-sm border border-purple-100 shadow-lg hover:shadow-xl transition-all duration-300">
          <WavyPattern />
          <CardContent className="relative p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Profit Bersih</p>
                <p
                  className={`text-xl font-bold ${
                    profitSummary.totalProfit >= 0
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {formatCurrency(profitSummary.totalProfit)}
                </p>
              </div>
              <div className="p-2 bg-purple-100 rounded-full">
                <DollarSign className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden bg-white/80 backdrop-blur-sm border border-green-100 shadow-lg hover:shadow-xl transition-all duration-300">
          <WavyPattern />
          <CardContent className="relative p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Pendapatan</p>
                <p className="text-xl font-bold text-green-600">
                  {formatCurrency(profitSummary.totalPositive)}
                </p>
              </div>
              <div className="p-2 bg-green-100 rounded-full">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* <Card className="relative overflow-hidden bg-white/80 backdrop-blur-sm border border-red-100 shadow-lg hover:shadow-xl transition-all duration-300">
          <WavyPattern />
          <CardContent className="relative p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Kerugian</p>
                <p className="text-xl font-bold text-red-600">
                  {formatCurrency(profitSummary.totalNegative)}
                </p>
              </div>
              <div className="p-2 bg-red-100 rounded-full">
                <TrendingDown className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card> */}

        <Card className="relative overflow-hidden bg-white/80 backdrop-blur-sm border border-orange-100 shadow-lg hover:shadow-xl transition-all duration-300">
          <WavyPattern />
          <CardContent className="relative p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Belum Dilihat</p>
                <p className="text-xl font-bold text-orange-600">
                  {profitSummary.unseenCount}
                </p>
              </div>
              <div className="p-2 bg-orange-100 rounded-full">
                <AlertCircle className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Filters */}
      {/* <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="relative overflow-hidden bg-white/80 backdrop-blur-sm border border-purple-100 shadow-lg">
          <WavyPattern />
          <CardContent className="relative p-6">
            <div className="flex flex-col sm:flex-row gap-4 mb-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Cari deskripsi keuntungan..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-white/50 border-gray-200 text-gray-700 placeholder:text-gray-400 focus:border-purple-300"
                />
              </div>

              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="bg-white/50 border-gray-200 text-gray-700 w-full sm:w-40">
                  <SelectValue placeholder="Tipe" />
                </SelectTrigger>
                <SelectContent className="bg-white border-gray-200">
                  <SelectItem
                    value="all"
                    className="text-gray-700 hover:bg-purple-50"
                  >
                    Semua Tipe
                  </SelectItem>
                  <SelectItem
                    value="auto"
                    className="text-gray-700 hover:bg-purple-50"
                  >
                    Otomatis
                  </SelectItem>
                  <SelectItem
                    value="manual"
                    className="text-gray-700 hover:bg-purple-50"
                  >
                    Manual
                  </SelectItem>
                  <SelectItem
                    value="monthly"
                    className="text-gray-700 hover:bg-purple-50"
                  >
                    Bulanan
                  </SelectItem>
                  <SelectItem
                    value="daily"
                    className="text-gray-700 hover:bg-purple-50"
                  >
                    Harian
                  </SelectItem>
                </SelectContent>
              </Select>

              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="bg-white/50 border-gray-200 text-gray-700 w-full sm:w-40">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent className="bg-white border-gray-200">
                  <SelectItem
                    value="all"
                    className="text-gray-700 hover:bg-purple-50"
                  >
                    Semua Status
                  </SelectItem>
                  <SelectItem
                    value="seen"
                    className="text-gray-700 hover:bg-purple-50"
                  >
                    Sudah Dilihat
                  </SelectItem>
                  <SelectItem
                    value="new"
                    className="text-gray-700 hover:bg-purple-50"
                  >
                    Baru
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Badge
              variant="outline"
              className="border-purple-200 text-purple-700 w-fit"
            >
              {filteredProfits.length} catatan ditemukan
            </Badge>
          </CardContent>
        </Card>
      </motion.div> */}

      {/* Profit Cards Grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        {filteredProfits.length === 0 ? (
          <Card className="relative overflow-hidden bg-white/80 backdrop-blur-sm border border-gray-200 shadow-lg">
            <WavyPattern />
            <CardContent className="relative p-12 text-center">
              <TrendingUp className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-gray-700 font-semibold mb-2 text-lg">
                Tidak Ada Data Keuntungan
              </h3>
              <p className="text-gray-500">
                {searchQuery || typeFilter !== "all" || statusFilter !== "all"
                  ? "Coba sesuaikan filter untuk melihat lebih banyak hasil."
                  : "Data keuntungan akan muncul di sini setelah transaksi diproses."}
              </p>
            </CardContent>
          </Card>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {currentProfits.map((profit, index) => (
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

            {/* Pagination */}
            {totalPages > 1 && (
              <Card className="relative overflow-hidden bg-white/80 backdrop-blur-sm border border-purple-100 shadow-lg mt-6">
                <WavyPattern />
                <CardContent className="relative p-4">
                  <div className="flex items-center justify-between">
                    <div className="text-gray-600 text-sm">
                      Menampilkan {(currentPage - 1) * itemsPerPage + 1} sampai{" "}
                      {Math.min(
                        currentPage * itemsPerPage,
                        filteredProfits.length
                      )}{" "}
                      dari {filteredProfits.length} entri
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentPage(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="border-purple-200 text-purple-700 hover:bg-purple-50"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        Sebelumnya
                      </Button>

                      <div className="flex space-x-1">
                        {[...Array(Math.min(totalPages, 5))].map((_, i) => {
                          const pageNum = i + 1;
                          return (
                            <Button
                              key={pageNum}
                              variant={
                                currentPage === pageNum ? "default" : "outline"
                              }
                              size="sm"
                              onClick={() => setCurrentPage(pageNum)}
                              className={
                                currentPage === pageNum
                                  ? "bg-purple-600 hover:bg-purple-700 text-white"
                                  : "border-purple-200 text-purple-700 hover:bg-purple-50"
                              }
                            >
                              {pageNum}
                            </Button>
                          );
                        })}
                      </div>

                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentPage(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className="border-purple-200 text-purple-700 hover:bg-purple-50"
                      >
                        Selanjutnya
                        <ChevronRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </>
        )}
      </motion.div>
    </div>
  );
}
