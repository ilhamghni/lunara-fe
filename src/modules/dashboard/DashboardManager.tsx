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
import { Bell, Target, Zap, MoveUp, TrendingUp, CheckCircle, Plus, Lightbulb, Circle } from "lucide-react";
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

  // Monthly income target progress
  const monthlyTarget = 15000000; // Rp 15,000,000
  const currentIncome = financialSummary.totalIncome || 8500000; // Current or fallback Rp 8,500,000
  const progressPercentage = Math.min(
    (currentIncome / monthlyTarget) * 100,
    100
  );
  const remainingAmount = monthlyTarget - currentIncome;
  const daysLeft =
    new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate() -
    new Date().getDate();

  // Activities state management
  const [activities, setActivities] = useState([
    { id: 1, title: "Tambah stok Rinse 50 unit", completed: true, category: "inventory" },
    { id: 2, title: "Kurangi stok Mie Enak 30 unit", completed: false, category: "inventory" },
    { id: 3, title: "Update harga jual Kopi Susu naik 5%", completed: false, category: "pricing" },
    { id: 4, title: "Bayar supplier Rinse Rp2.500.000", completed: true, category: "payment" },
    { id: 5, title: "Restock produk Teh Botol 100 unit", completed: false, category: "inventory" },
    { id: 6, title: "Analisis penjualan Mie Enak bulan ini", completed: false, category: "analytics" }
  ]);

  const [suggestions, setSuggestions] = useState([
    { id: 7, title: "Naikkan stok Rinse jadi 200 unit", category: "inventory", priority: "tinggi", reason: "Penjualan Rinse naik 35% bulan ini, stok sering habis" },
    { id: 8, title: "Turunkan order Mie Enak jadi 50 unit", category: "inventory", priority: "tinggi", reason: "Mie Enak slow moving, masih ada 120 unit di gudang" },
    { id: 9, title: "Promo bundling Rinse + Kopi Susu", category: "promotion", priority: "sedang", reason: "Dua produk ini laris, bisa cross-sell" },
    { id: 10, title: "Cari supplier Mie Enak yang lebih murah", category: "procurement", priority: "sedang", reason: "Margin Mie Enak tipis, perlu supplier alternatif" },
    { id: 11, title: "Discontinue varian Mie Enak pedas", category: "inventory", priority: "rendah", reason: "Varian pedas hanya terjual 5 unit/bulan" },
    { id: 12, title: "Tambah display Rinse di area kasir", category: "merchandising", priority: "sedang", reason: "Impulse buying bisa naik dengan display yang baik" }
  ]);

  const toggleActivity = (id: number) => {
    setActivities(prev => prev.map(activity => 
      activity.id === id ? { ...activity, completed: !activity.completed } : activity
    ));
    toast.success("Aktivitas diupdate!");
  };

  const addActivityFromSuggestion = (suggestion: typeof suggestions[0]) => {
    const newActivity = {
      id: Date.now(),
      title: suggestion.title,
      completed: false,
      category: suggestion.category
    };
    setActivities(prev => [...prev, newActivity]);
    setSuggestions(prev => prev.filter(s => s.id !== suggestion.id));
    toast.success("Aktivitas ditambahkan ke daftar!");
  };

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

        {/* Monthly Target Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-r from-slate-800/50 to-slate-700/50 backdrop-blur-xl border border-slate-600/30 rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-500/20 rounded-lg">
                <TrendingUp className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-lg">
                  Target Bulanan
                </h3>
                <p className="text-gray-400 text-sm">
                  Progress pendapatan bulan ini
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-white">
                {formatCurrency(currentIncome)}
              </p>
              <p className="text-gray-400 text-sm">
                dari {formatCurrency(monthlyTarget)}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {/* Progress Bar */}
            <div className="relative">
              <div className="w-full bg-slate-700/50 rounded-full h-3 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercentage}%` }}
                  transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                  className={`h-full rounded-full bg-gradient-to-r ${
                    progressPercentage >= 100
                      ? "from-green-500 to-emerald-500"
                      : progressPercentage >= 75
                      ? "from-blue-500 to-cyan-500"
                      : progressPercentage >= 50
                      ? "from-yellow-500 to-orange-500"
                      : "from-red-500 to-rose-500"
                  } shadow-lg`}
                >
                  <div className="h-full bg-gradient-to-r from-white/20 to-transparent rounded-full"></div>
                </motion.div>
              </div>
            </div>

            {/* Statistics Row */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="text-center">
                  <p
                    className={`text-lg font-bold ${
                      progressPercentage >= 100
                        ? "text-green-400"
                        : progressPercentage >= 75
                        ? "text-blue-400"
                        : progressPercentage >= 50
                        ? "text-yellow-400"
                        : "text-red-400"
                    }`}
                  >
                    {progressPercentage.toFixed(1)}%
                  </p>
                  <p className="text-xs text-gray-400">Tercapai</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-gray-300">
                    {remainingAmount > 0
                      ? formatCurrency(remainingAmount)
                      : "Selesai!"}
                  </p>
                  <p className="text-xs text-gray-400">
                    {remainingAmount > 0 ? "Tersisa" : "Target tercapai"}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-gray-300">{daysLeft}</p>
                  <p className="text-xs text-gray-400">Hari lagi</p>
                </div>
              </div>

              {/* Motivational Badge */}
              <div
                className={`px-3 py-1 rounded-full text-xs font-medium ${
                  progressPercentage >= 100
                    ? "bg-green-500/20 text-green-400"
                    : progressPercentage >= 75
                    ? "bg-blue-500/20 text-blue-400"
                    : progressPercentage >= 50
                    ? "bg-yellow-500/20 text-yellow-400"
                    : "bg-red-500/20 text-red-400"
                }`}
              >
                {progressPercentage >= 100
                  ? "🎉 Target Tercapai!"
                  : progressPercentage >= 75
                  ? "💪 Hampir Sampai!"
                  : progressPercentage >= 50
                  ? "🚀 Setengah Jalan!"
                  : "⚡ Semangat Terus!"}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Activities Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Activities Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-r from-slate-800/50 to-slate-700/50 backdrop-blur-xl border border-slate-600/30 rounded-lg p-4"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <div className="p-1.5 bg-green-500/20 rounded-md">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                </div>
                <div>
                  <h3 className="text-white font-medium text-base">Aktivitas Keuangan</h3>
                  <p className="text-gray-400 text-xs">Daftar aktivitas dan progress kamu</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-400">
                  {activities.filter(a => a.completed).length}/{activities.length}
                </p>
                <p className="text-xs text-gray-500">Selesai</p>
              </div>
            </div>

            <div className="space-y-2 max-h-40 overflow-y-auto">
              {activities.map((activity, index) => (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + (index * 0.05) }}
                  className="flex items-center space-x-2 p-2 rounded-md bg-slate-700/30 hover:bg-slate-600/30 transition-colors cursor-pointer"
                  onClick={() => toggleActivity(activity.id)}
                >
                  <button className="flex-shrink-0">
                    {activity.completed ? (
                      <CheckCircle className="w-4 h-4 text-green-400" />
                    ) : (
                      <Circle className="w-4 h-4 text-gray-400 hover:text-green-400 transition-colors" />
                    )}
                  </button>
                  <div className="flex-1 min-w-0">
                    <p className={`text-xs font-medium transition-colors ${
                      activity.completed ? 'text-gray-400 line-through' : 'text-white'
                    }`}>
                      {activity.title}
                    </p>
                    <p className="text-xs text-gray-500 capitalize">{activity.category}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Activity Suggestions Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-r from-slate-800/50 to-slate-700/50 backdrop-blur-xl border border-slate-600/30 rounded-lg p-4"
          >
            <div className="flex items-center space-x-2 mb-2">
              <div className="p-1.5 bg-yellow-500/20 rounded-md">
                <Lightbulb className="w-4 h-4 text-yellow-400" />
              </div>
              <div>
                <h3 className="text-white font-medium text-base">Saran Aktivitas</h3>
              </div>
            </div>
            <p className="text-gray-400 text-xs mb-3">
              Aktivitas diperbarui berdasarkan kondisi keuangan terbaru
            </p>

            <div className="space-y-2 max-h-48 overflow-y-auto">
              {suggestions.slice(0, 3).map((suggestion, index) => (
                <motion.div
                  key={suggestion.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + (index * 0.05) }}
                  className="p-3 rounded-md bg-slate-700/30 hover:bg-slate-600/30 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <p className="text-white font-medium text-xs truncate">{suggestion.title}</p>
                        <span className={`px-1.5 py-0.5 rounded-full text-xs font-medium flex-shrink-0 ${
                          suggestion.priority === 'tinggi' 
                            ? 'bg-red-500/20 text-red-400' 
                            : suggestion.priority === 'sedang'
                            ? 'bg-yellow-500/20 text-yellow-400'
                            : 'bg-green-500/20 text-green-400'
                        }`}>
                          {suggestion.priority}
                        </span>
                      </div>
                      <p className="text-xs text-gray-400 mb-1 line-clamp-1">{suggestion.reason}</p>
                      <p className="text-xs text-gray-500 capitalize">{suggestion.category}</p>
                    </div>
                    <button
                      onClick={() => addActivityFromSuggestion(suggestion)}
                      className="flex-shrink-0 p-1.5 ml-2 rounded-md bg-blue-500/20 hover:bg-blue-500/30 transition-colors group"
                      title="Tambah ke aktivitas"
                    >
                      <Plus className="w-3 h-3 text-blue-400 group-hover:text-blue-300" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>

            {suggestions.length === 0 && (
              <div className="text-center py-4">
                <Lightbulb className="w-6 h-6 text-gray-400 mx-auto mb-1 opacity-50" />
                <p className="text-gray-400 text-xs">Tidak ada saran aktivitas saat ini</p>
              </div>
            )}
          </motion.div>
        </div>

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
