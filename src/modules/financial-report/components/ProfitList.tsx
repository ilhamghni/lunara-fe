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
  // Original implementation commented out - replaced with check-in cards
  /*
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
  }, [profits, searchQuery, typeFilter, showUnseenOnly]);

  const totalProfit = profits.reduce((sum, profit) => sum + profit.amount, 0);
  const totalPositive = profits
    .filter((p) => p.amount > 0)
    .reduce((sum, p) => sum + p.amount, 0);
  const totalNegative = profits
    .filter((p) => p.amount < 0)
    .reduce((sum, p) => sum + Math.abs(p.amount), 0);
  const unseenCount = profits.filter((p) => !p.is_seen).length;
  */

  if (loading) {
    return (
      <div className="space-y-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-white/60">Loading check-in data...</p>
        </motion.div>
      </div>
    );
  }

  // New check-in cards implementation
  const checkInData = [
    {
      id: 1,
      type: "harian",
      title: "Notifikasi harian",
      description:
        "Waduh hari ini minus Rp75.000. besok lebih hati-hati ya biar tabunganmu tetap aman.",
      amount: -75000,
      date: "Hari ini",
      bgGradient: "from-red-500/10 to-rose-500/10",
      borderColor: "border-red-500/20",
      iconColor: "text-red-400",
    },
    {
      id: 2,
      type: "mingguan",
      title: "Notifikasi mingguan",
      description:
        "Keren! Net worth kamu naik Rp500.000 minggu ini, 5% lebih dekat ke target. Kamu cuma keluar Rp89.000 buat kebutuhan pokok, mantap banget!",
      amount: 500000,
      date: "29 Des - 4 Jan",
      bgGradient: "from-green-500/10 to-emerald-500/10",
      borderColor: "border-green-500/20",
      iconColor: "text-green-400",
    },
    {
      id: 3,
      type: "bulanan",
      title: "Notifikasi bulanan",
      description:
        "Waduh, bulan ini agak berat ya. Net worth turun Rp300.000 karena ada pengeluaran mendadak. Tapi tenang, bulan depan pasti bisa bounce back!",
      amount: -300000,
      date: "Januari 2025",
      bgGradient: "from-orange-500/10 to-red-500/10",
      borderColor: "border-orange-500/20",
      iconColor: "text-orange-400",
    },
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h2 className="text-2xl font-bold text-white mb-2">
          Pahami kebiasaan kamu!
        </h2>
        <p className="text-gray-400">
          Pantau progress keuangan kamu dengan melihat notifikasi
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {checkInData.map((checkIn, index) => (
          <motion.div
            key={checkIn.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card
              className={`bg-gradient-to-br ${checkIn.bgGradient} ${checkIn.borderColor} hover:scale-105 transition-transform duration-200 cursor-pointer h-full`}
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className={`w-5 h-5 ${checkIn.iconColor}`} />
                      <span className="text-sm text-gray-400 font-medium">
                        {checkIn.date}
                      </span>
                    </div>
                    <h3 className="text-white font-semibold text-lg mb-3">
                      {checkIn.title}
                    </h3>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-gray-400 uppercase tracking-wide">
                      Progress
                    </span>
                  </div>
                </div>

                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                  {checkIn.description}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-2 h-2 rounded-full ${checkIn.iconColor.replace(
                        "text-",
                        "bg-"
                      )}`}
                    ></div>
                    <span className="text-xs text-gray-400">Progress</span>
                  </div>
                  <div className={`text-lg font-bold ${checkIn.iconColor}`}>
                    {checkIn.amount >= 0 ? "+" : ""}Rp
                    {Math.abs(checkIn.amount).toLocaleString()}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>

    /* Original implementation commented out:
    <div className="space-y-6">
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

          {/* Pagination */
  );
}
//           {totalPages > 1 && (
//             <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/10">
//               <div className="text-white/60 text-sm">
//                 Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
//                 {Math.min(currentPage * itemsPerPage, filteredProfits.length)}{" "}
//                 of {filteredProfits.length} entries
//               </div>
//               <div className="flex space-x-2">
//                 <Button
//                   variant="outline"
//                   size="sm"
//                   onClick={() => setCurrentPage(currentPage - 1)}
//                   disabled={currentPage === 1}
//                   className="border-white/20 text-white hover:bg-white/10"
//                 >
//                   Previous
//                 </Button>
//                 {[...Array(totalPages)].map((_, i) => (
//                   <Button
//                     key={i}
//                     variant={currentPage === i + 1 ? "default" : "outline"}
//                     size="sm"
//                     onClick={() => setCurrentPage(i + 1)}
//                     className={
//                       currentPage === i + 1
//                         ? "bg-blue-600 hover:bg-blue-700"
//                         : "border-white/20 text-white hover:bg-white/10"
//                     }
//                   >
//                     {i + 1}
//                   </Button>
//                 ))}
//                 <Button
//                   variant="outline"
//                   size="sm"
//                   onClick={() => setCurrentPage(currentPage + 1)}
//                   disabled={currentPage === totalPages}
//                   className="border-white/20 text-white hover:bg-white/10"
//                 >
//                   Next
//                 </Button>
//               </div>
//             </div>
//           )}
//         </CardContent>
//       </Card>
//     </div>
//     */
//   );
// }
