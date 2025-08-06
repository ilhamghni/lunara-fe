"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Bell, Target, Zap, MoveUp } from "lucide-react";
import { toast } from "sonner";

// Components
import DashboardCard from "./components/DashboardCard";
import SearchBar from "./components/SearchBar";
import NotificationPanel from "./components/NotificationPanel";
import { DashboardTransactionChart } from "@/modules/dashboard/components/DashboardTransactionChart";

// APIs
import {
  getDashboardTransactions,
  getDashboardFinancialSummary,
} from "./api/dashboard.api";
import {
  getAllProfits,
  updateProfitAsSeen,
} from "@/modules/financial-report/api/profit.api";

// Types & Utils
import { DashboardState } from "./types";
import { getLast30DaysRange, formatCurrency } from "./utils";

export default function DashboardManager() {
  const router = useRouter();
  const [dashboardState, setDashboardState] = useState<DashboardState>({
    transactionData: [],
    financialSummary: { totalIncome: 0, totalExpenses: 0, netProfit: 0 },
    unreadProfits: [],
    loading: true,
    error: null,
  });

  const fetchDashboardData = useCallback(async () => {
    try {
      setDashboardState((prev) => ({ ...prev, loading: true, error: null }));

      const [transactions, financialSummary, profits] = await Promise.all([
        getDashboardTransactions(getLast30DaysRange()),
        getDashboardFinancialSummary(),
        getAllProfits(),
      ]);

      // Filter unread profits
      const unreadProfits = profits.filter((profit) => !profit.is_seen);

      setDashboardState((prev) => ({
        ...prev,
        transactionData: transactions,
        financialSummary,
        unreadProfits,
        loading: false,
      }));
    } catch (error) {
      console.error("Failed to load dashboard data:", error);
      setDashboardState((prev) => ({
        ...prev,
        error:
          error instanceof Error
            ? error.message
            : "Gagal memuat data dashboard",
        loading: false,
      }));
    }
  }, []);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  const handleMarkProfitAsSeen = async (profitId: number) => {
    try {
      await updateProfitAsSeen(profitId);

      // Update local state
      setDashboardState((prev) => ({
        ...prev,
        unreadProfits: prev.unreadProfits.filter(
          (profit) => profit.id !== profitId
        ),
      }));

      toast.success("Notifikasi keuntungan ditandai sudah dilihat");
    } catch (error) {
      toast.error("Gagal memperbarui notifikasi keuntungan");
      console.error("Error updating profit:", error);
    }
  };

  const handleViewAllProfits = () => {
    router.push("/financial-report?tab=profit");
  };

  const { transactionData, financialSummary, unreadProfits, loading, error } =
    dashboardState;

  return (
    <div className="md:pl-10">
      <div className="p-4 flex flex-col space-y-4 w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-row items-center justify-between"
        >
          <div className="flex flex-row items-center space-x-4">
            <h1 className="text-4xl font-bold text-white">Dashboard</h1>
          </div>

          {/* Notification Bell */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative cursor-pointer">
                <Bell className="cursor-pointer" />
                {unreadProfits.length > 0 && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center"
                  >
                    <span className="text-white text-xs font-bold">
                      {unreadProfits.length > 9 ? "9+" : unreadProfits.length}
                    </span>
                  </motion.div>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="p-0 border-0 bg-transparent shadow-none"
            >
              <NotificationPanel
                profits={unreadProfits}
                onMarkAsSeen={handleMarkProfitAsSeen}
                onViewAll={handleViewAllProfits}
                formatCurrency={formatCurrency}
              />
            </DropdownMenuContent>
          </DropdownMenu>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <SearchBar />
        </motion.div>

        {/* Dashboard Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-y-10 gap-x-10 items-stretch"
        >
          {/* Analytics Card */}
          <DashboardCard
            title="Analitik"
            description="Tren pendapatan dalam 30 hari terakhir"
            href="/analytics"
          >
            {loading ? (
              <div className="h-40 flex items-center justify-center">
                <p className="text-white/60 text-sm">Memuat data grafik...</p>
              </div>
            ) : error ? (
              <div className="h-40 flex items-center justify-center">
                <p className="text-red-400 text-sm">Error: {error}</p>
              </div>
            ) : (
              <DashboardTransactionChart data={transactionData} />
            )}
          </DashboardCard>

          {/* Strategic Finance Card */}
          <DashboardCard
            title="Keuangan Strategis"
            description="Insight keuangan berbasis AI dan rekomendasi strategis"
            href="/strategic-finance"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Key Trends */}
              <div className="space-y-3">
                <h4 className="text-white font-medium flex items-center text-sm">
                  <Zap className="w-4 h-4 text-yellow-400 mr-2" />
                  Tren Utama
                </h4>
                <div className="space-y-2">
                  <div className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-green-400 rounded-full mt-1.5 flex-shrink-0"></div>
                    <div>
                      <p className="text-white/90 text-xs font-medium">
                        Akselerasi Pendapatan
                      </p>
                      <p className="text-white/70 text-xs">
                        Pertumbuhan 18.5% bulan ke bulan
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5 flex-shrink-0"></div>
                    <div>
                      <p className="text-white/90 text-xs font-medium">
                        Ekspansi Margin
                      </p>
                      <p className="text-white/70 text-xs">
                        Margin operasional meningkat 3.2%
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recommended Actions */}
              <div className="space-y-3">
                <h4 className="text-white font-medium flex items-center text-sm">
                  <Target className="w-4 h-4 text-green-400 mr-2" />
                  Rekomendasi Tindakan
                </h4>
                <div className="space-y-2">
                  <div className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-green-400 rounded-full mt-1.5 flex-shrink-0"></div>
                    <div>
                      <p className="text-white/90 text-xs font-medium">
                        Kembangkan Layanan Margin Tinggi
                      </p>
                      <p className="text-white/70 text-xs">
                        Fokus pada Layanan A (margin 70.3%)
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5 flex-shrink-0"></div>
                    <div>
                      <p className="text-white/90 text-xs font-medium">
                        Optimalisasi Biaya Personel
                      </p>
                      <p className="text-white/70 text-xs">
                        Pertimbangkan peluang otomatisasi
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </DashboardCard>

          {/* Financial Report Card */}
          <DashboardCard
            title="Pendapatan dan Pengeluaran"
            description="Ringkasan pendapatan dan pengeluaran Anda"
            href="/financial-report"
          >
            <div className="flex flex-col space-y-4">
              <div className="flex flex-col space-y-1">
                <p className="text-white/60 text-sm">Net</p>
                <div className="flex flex-row items-center">
                  <MoveUp
                    className={
                      financialSummary.netProfit >= 0
                        ? "text-green-500"
                        : "text-red-500"
                    }
                  />
                  <p
                    className={`text-3xl ${
                      financialSummary.netProfit >= 0
                        ? "text-green-500"
                        : "text-red-500"
                    }`}
                  >
                    {formatCurrency(financialSummary.netProfit)}
                  </p>
                </div>
              </div>

              <div className="flex flex-row space-x-4">
                <div className="flex flex-col space-y-1">
                  <p className="text-white/60 text-sm">Pendapatan</p>
                  <p className="text-2xl">
                    {formatCurrency(financialSummary.totalIncome)}
                  </p>
                </div>
                <div className="flex flex-col space-y-1">
                  <p className="text-white/60 text-sm">Pengeluaran</p>
                  <p className="text-2xl">
                    {formatCurrency(financialSummary.totalExpenses)}
                  </p>
                </div>
              </div>
            </div>
          </DashboardCard>

          {/* Tanya Nara Chat Card */}
          <DashboardCard
            title="Tanya Nara"
            description="Tanya Nara tentang keuangan dan bisnis Anda"
            href="/ask-nara"
          >
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl shadow-2xl p-6 hover:from-blue-400 hover:to-blue-500 transition-all duration-300">
              <p className="text-white">
                Hai, saya Nara 👋 Saya siap membantu Anda dengan insight
                keuangan yang mudah dan keputusan tanpa stress.
              </p>
            </div>
            <div className="flex flex-row space-x-4">
              <div className="bg-slate-700/80 backdrop-blur-2xl border border-slate-600/50 rounded-2xl shadow-2xl p-6 hover:bg-slate-600/80 transition-all duration-300 flex-1">
                <div className="flex flex-col">
                  <p className="text-white font-semibold">FinChoice</p>
                  <p className="text-white/80 text-sm">
                    Panduan cerdas untuk keputusan keuangan
                  </p>
                </div>
              </div>
            </div>
          </DashboardCard>
        </motion.div>
      </div>
    </div>
  );
}
