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
import {
  Bell,
  MoveUp,
  TrendingUp,
  CheckCircle,
  Plus,
  Lightbulb,
  Circle,
  Zap,
} from "lucide-react";
import { toast } from "sonner";

// Components
import DashboardCard from "./components/DashboardCard";
import BackgroundPattern from "./components/BackgroundPattern";
// import SearchBar from "./components/SearchBar";
import NotificationPanel from "./components/NotificationPanel";
import { DashboardTransactionChart } from "@/modules/dashboard/components/DashboardTransactionChart";

// APIs
import { getDashboardTransactions } from "./api/dashboard.api";
import {
  getAllProfits,
  updateProfitAsSeen,
} from "@/modules/financial-report/api/profit.api";

// Types & Utils
import { DashboardState } from "./types";
import {
  getLast30DaysRange,
  formatCurrency,
  getRecentProducts,
  getFinancialSummary,
  getMonthlyTarget,
  getRecentConversations,
} from "./utils";

export default function DashboardManager() {
  const router = useRouter();
  const [dashboardState, setDashboardState] = useState<DashboardState>({
    transactionData: [],
    financialSummary: { totalIncome: 0, totalExpenses: 0, netProfit: 0 },
    unreadProfits: [],
    recentProducts: [],
    recentConversations: [],
    monthlyTarget: 15000000,
    loading: true,
    error: null,
  });

  const fetchDashboardData = useCallback(async () => {
    try {
      setDashboardState((prev) => ({ ...prev, loading: true, error: null }));

      const [
        transactions,
        financialSummary,
        profits,
        recentProducts,
        monthlyTarget,
        recentConversations,
      ] = await Promise.all([
        getDashboardTransactions(getLast30DaysRange()),
        getFinancialSummary(), // Use our new function instead of getDashboardFinancialSummary
        getAllProfits(),
        getRecentProducts(4),
        getMonthlyTarget(),
        getRecentConversations(2),
      ]);

      // Filter unread profits
      const unreadProfits = profits.filter((profit) => !profit.is_seen);

      setDashboardState((prev) => ({
        ...prev,
        transactionData: transactions,
        financialSummary,
        unreadProfits,
        recentProducts,
        recentConversations,
        monthlyTarget,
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

  const {
    transactionData,
    financialSummary,
    unreadProfits,
    recentProducts,
    recentConversations,
    monthlyTarget,
    loading,
    error,
  } = dashboardState;

  // Monthly income target progress
  const currentIncome = financialSummary.totalIncome; // Use real income data
  const progressPercentage = Math.min(
    (currentIncome / monthlyTarget) * 100,
    100
  );
  const daysLeft =
    new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate() -
    new Date().getDate();

  // Activities state management
  const [activities, setActivities] = useState([
    {
      id: 1,
      title: "Tambah stok Rinse 50 unit",
      completed: true,
      category: "inventory",
    },
    {
      id: 2,
      title: "Kurangi stok Mie Enak 30 unit",
      completed: false,
      category: "inventory",
    },
    {
      id: 3,
      title: "Update harga jual Kopi Susu naik 5%",
      completed: false,
      category: "pricing",
    },
    {
      id: 4,
      title: "Bayar supplier Rinse Rp2.500.000",
      completed: true,
      category: "payment",
    },
    {
      id: 5,
      title: "Restock produk Teh Botol 100 unit",
      completed: false,
      category: "inventory",
    },
    {
      id: 6,
      title: "Analisis penjualan Mie Enak bulan ini",
      completed: false,
      category: "analytics",
    },
  ]);

  const [suggestions, setSuggestions] = useState([
    {
      id: 7,
      title: "Naikkan stok Rinse jadi 200 unit",
      category: "inventory",
      priority: "tinggi",
      reason: "Penjualan Rinse naik 35% bulan ini, stok sering habis",
    },
    {
      id: 8,
      title: "Turunkan order Mie Enak jadi 50 unit",
      category: "inventory",
      priority: "tinggi",
      reason: "Mie Enak slow moving, masih ada 120 unit di gudang",
    },
    {
      id: 9,
      title: "Promo bundling Rinse + Kopi Susu",
      category: "promotion",
      priority: "sedang",
      reason: "Dua produk ini laris, bisa cross-sell",
    },
    {
      id: 10,
      title: "Cari supplier Mie Enak yang lebih murah",
      category: "procurement",
      priority: "sedang",
      reason: "Margin Mie Enak tipis, perlu supplier alternatif",
    },
    {
      id: 11,
      title: "Discontinue varian Mie Enak pedas",
      category: "inventory",
      priority: "rendah",
      reason: "Varian pedas hanya terjual 5 unit/bulan",
    },
    {
      id: 12,
      title: "Tambah display Rinse di area kasir",
      category: "merchandising",
      priority: "sedang",
      reason: "Impulse buying bisa naik dengan display yang baik",
    },
  ]);

  const toggleActivity = (id: number) => {
    setActivities((prev) =>
      prev.map((activity) =>
        activity.id === id
          ? { ...activity, completed: !activity.completed }
          : activity
      )
    );
    toast.success("Aktivitas diupdate!");
  };

  const addActivityFromSuggestion = (suggestion: (typeof suggestions)[0]) => {
    const newActivity = {
      id: Date.now(),
      title: suggestion.title,
      completed: false,
      category: suggestion.category,
    };
    setActivities((prev) => [...prev, newActivity]);
    setSuggestions((prev) => prev.filter((s) => s.id !== suggestion.id));
    toast.success("Aktivitas ditambahkan ke daftar!");
  };

  return (
    <div className="md:pl-10 min-h-screen bg-gradient-to-br from-slate-50 via-purple-50/30 to-indigo-50/20 relative">
      <BackgroundPattern />
      <div className="p-6 flex flex-col space-y-8 w-full relative z-10">
        {/* Background Pattern */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-purple-200/20 to-indigo-200/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-32 left-16 w-80 h-80 bg-gradient-to-tr from-pink-200/15 to-purple-200/15 rounded-full blur-3xl"></div>
        </div>
        {/* Enhanced Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-row items-center justify-between relative z-10"
        >
          <div className="flex flex-row items-center space-x-4">
            <div className="relative">
              <h1 className="text-5xl font-bold bg-gradient-to-r from-gray-900 via-purple-900 to-indigo-900 bg-clip-text text-transparent">
                Dashboard
              </h1>
              <div className="absolute -bottom-1 left-0 w-24 h-1 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full"></div>
            </div>
          </div>

          {/* Enhanced Notification Bell */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  variant="ghost"
                  className="relative cursor-pointer bg-white/80 backdrop-blur-sm border border-purple-200/30 rounded-xl shadow-lg hover:bg-white/90 hover:shadow-xl transition-all duration-300 p-3"
                >
                  <Bell className="cursor-pointer w-5 h-5 text-purple-700" />
                  {unreadProfits.length > 0 && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg"
                    >
                      <span className="text-white text-xs font-bold">
                        {unreadProfits.length > 9 ? "9+" : unreadProfits.length}
                      </span>
                    </motion.div>
                  )}
                </Button>
              </motion.div>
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

        {/* First Row - Quick Access + Target/Activities */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Quick Access Menu - Left Column */}
          {/* <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-4 bg-white/90 backdrop-blur-xl border-2 border-purple-200 rounded-xl p-4 shadow-[0_2px_10px_rgba(0,0,0,0.1)]"
          >
            <div className="flex items-center space-x-2 mb-4">
              <div className="p-1.5 bg-purple-500/20 rounded-md">
                <Zap className="w-4 h-4 text-purple-600" />
              </div>
              <div>
                <h3 className="text-gray-900 font-medium text-base">
                  Akses Cepat
                </h3>
                <p className="text-gray-600 text-xs">
                  Navigasi ke halaman utama
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2">
              {[
                {
                  title: "Analitik",
                  description: "Lihat laporan dan tren",
                  href: "/analytics",
                  icon: BarChart3,
                  colorClass: "blue",
                },

                {
                  title: "Produk",
                  description: "Manajemen produk & layanan",
                  href: "/product",
                  icon: Package,
                  colorClass: "purple",
                },
                {
                  title: "Laporan Keuangan",
                  description: "Input & analisa transaksi",
                  href: "/financial-report",
                  icon: TrendingUp,
                  colorClass: "emerald",
                },
                {
                  title: "Tanya Nara",
                  description: "Chat dengan AI Konsultan Keuangan",
                  href: "/ask-nara",
                  icon: MessageCircle,
                  colorClass: "green",
                },
                {
                  title: "Info Usaha",
                  description: "Kelola profil usaha",
                  href: "/business-info",
                  icon: Building2,
                  colorClass: "orange",
                },
              ].map((item, index) => {
                const getColorClasses = (color: string) => {
                  switch (color) {
                    case "blue":
                      return {
                        hover: "hover:bg-blue-50 hover:border-blue-200",
                        icon: "text-blue-600",
                        iconBg: "bg-blue-500/10 group-hover:bg-blue-500/20",
                      };
                    case "green":
                      return {
                        hover: "hover:bg-green-50 hover:border-green-200",
                        icon: "text-green-600",
                        iconBg: "bg-green-500/10 group-hover:bg-green-500/20",
                      };
                    case "orange":
                      return {
                        hover: "hover:bg-orange-50 hover:border-orange-200",
                        icon: "text-orange-600",
                        iconBg: "bg-orange-500/10 group-hover:bg-orange-500/20",
                      };
                    case "purple":
                      return {
                        hover: "hover:bg-purple-50 hover:border-purple-200",
                        icon: "text-purple-600",
                        iconBg: "bg-purple-500/10 group-hover:bg-purple-500/20",
                      };
                    case "emerald":
                      return {
                        hover: "hover:bg-emerald-50 hover:border-emerald-200",
                        icon: "text-emerald-600",
                        iconBg:
                          "bg-emerald-500/10 group-hover:bg-emerald-500/20",
                      };
                    default:
                      return {
                        hover: "hover:bg-gray-50 hover:border-gray-200",
                        icon: "text-gray-600",
                        iconBg: "bg-gray-500/10 group-hover:bg-gray-500/20",
                      };
                  }
                };

                const colors = getColorClasses(item.colorClass);

                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + index * 0.05 }}
                    onClick={() => router.push(item.href)}
                    className={`flex items-center space-x-3 p-3 rounded-lg cursor-pointer transition-all duration-200 ${colors.hover} border border-transparent group`}
                  >
                    <div
                      className={`p-2 ${colors.iconBg} rounded-md transition-colors`}
                    >
                      <item.icon className={`w-4 h-4 ${colors.icon}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-gray-900 font-medium text-sm truncate">
                        {item.title}
                      </p>
                      <p className="text-gray-600 text-xs truncate">
                        {item.description}
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-colors" />
                  </motion.div>
                );
              })}
            </div>
          </motion.div> */}

          {/* Right Column - Target & Activities */}
          <div className="lg:col-span-12 space-y-4">
            {/* Enhanced Monthly Target Progress */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-[#a855f7] via-[#8b5cf6] to-[#7c3aed] backdrop-blur-xl border border-white/20 rounded-3xl p-6 relative overflow-hidden shadow-[0_8px_32px_rgba(168,85,247,0.3)]"
            >
              {/* Wavy Line Effects for Target Bulanan */}
              <div className="absolute inset-0 pointer-events-none">
                {/* Top Right Wave */}
                <svg
                  className="absolute top-0 right-0 w-32 h-32 opacity-30"
                  viewBox="0 0 100 100"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M100 0C90 10 80 20 70 15C60 10 50 5 40 10C30 15 20 25 10 20C5 17 0 10 0 0H100Z"
                    fill="url(#target-wave-gradient-1)"
                  />
                  <path
                    d="M100 10C85 25 75 35 60 30C45 25 35 15 20 20C10 23 5 30 0 25V0H100V10Z"
                    fill="url(#target-wave-gradient-2)"
                  />
                  <defs>
                    <linearGradient
                      id="target-wave-gradient-1"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="rgba(255,255,255,0.4)" />
                      <stop offset="100%" stopColor="rgba(255,255,255,0.1)" />
                    </linearGradient>
                    <linearGradient
                      id="target-wave-gradient-2"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="rgba(255,255,255,0.3)" />
                      <stop offset="100%" stopColor="rgba(255,255,255,0.05)" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* Bottom Left Wave */}
                <svg
                  className="absolute bottom-0 left-0 w-36 h-36 opacity-25 transform rotate-180"
                  viewBox="0 0 120 120"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M0 120C15 100 30 80 45 85C60 90 75 100 90 95C105 90 115 80 120 85V120H0Z"
                    fill="url(#target-wave-gradient-3)"
                  />
                  <defs>
                    <linearGradient
                      id="target-wave-gradient-3"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="rgba(138, 43, 226, 0.4)" />
                      <stop offset="100%" stopColor="rgba(138, 43, 226, 0.1)" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* Floating Elements */}
                <div className="absolute top-3 right-6 w-3 h-3 bg-white/25 rounded-full blur-sm animate-pulse"></div>
                <div className="absolute top-8 right-12 w-2 h-2 bg-white/20 rounded-full blur-sm"></div>
                <div className="absolute bottom-6 left-8 w-4 h-4 bg-indigo-300/25 rounded-full blur-sm animate-pulse"></div>

                {/* Decorative Lines */}
                <div className="absolute top-1/4 right-0 w-16 h-px bg-gradient-to-l from-white/35 to-transparent"></div>
                <div className="absolute bottom-1/4 left-0 w-20 h-px bg-gradient-to-r from-indigo-300/35 to-transparent"></div>
              </div>

              <div className="flex items-center space-x-3 mb-3 relative z-10">
                <div className="p-2 bg-white/20 rounded-lg">
                  <TrendingUp className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-semibold text-base">
                    Target Bulanan
                  </h3>
                  <p className="text-purple-100 text-xs">Progress bulan ini</p>
                </div>
              </div>

              <div className="space-y-3 relative z-10">
                <div className="text-center">
                  <p className="text-xl font-bold text-white">
                    {formatCurrency(currentIncome)}
                  </p>
                  <p className="text-purple-100 text-xs">
                    dari {formatCurrency(monthlyTarget)}
                  </p>
                </div>

                {/* Progress Bar */}
                <div className="relative">
                  <div className="w-full bg-white/20 rounded-full h-2 overflow-hidden">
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

                {/* Compact Statistics */}
                <div className="flex items-center justify-between text-xs">
                  <div className="text-center">
                    <p
                      className={`font-bold ${
                        progressPercentage >= 100
                          ? "text-green-300"
                          : progressPercentage >= 75
                          ? "text-blue-300"
                          : progressPercentage >= 50
                          ? "text-yellow-300"
                          : "text-red-300"
                      }`}
                    >
                      {progressPercentage.toFixed(1)}%
                    </p>
                    <p className="text-purple-200">Tercapai</p>
                  </div>
                  <div className="text-center">
                    <p className="font-bold text-white">{daysLeft}</p>
                    <p className="text-purple-200">Hari lagi</p>
                  </div>
                  <div
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      progressPercentage >= 100
                        ? "bg-green-500/20 text-green-300"
                        : progressPercentage >= 75
                        ? "bg-blue-500/20 text-blue-300"
                        : progressPercentage >= 50
                        ? "bg-yellow-500/20 text-yellow-300"
                        : "bg-red-500/20 text-red-300"
                    }`}
                  >
                    {progressPercentage >= 100
                      ? "🎉 Tercapai!"
                      : progressPercentage >= 75
                      ? "💪 Hampir!"
                      : progressPercentage >= 50
                      ? "🚀 Setengah!"
                      : "⚡ Semangat!"}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Activities and Suggestions Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
              {/* Enhanced Activities Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white/95 backdrop-blur-xl border border-purple-200/40 rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.08)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <div className="p-1.5 bg-green-500/20 rounded-md">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <h3 className="text-gray-900 font-medium text-base">
                        Aktivitas Keuangan
                      </h3>
                      <p className="text-gray-600 text-xs">Progress kamu</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">
                      {activities.filter((a) => a.completed).length}/
                      {activities.length}
                    </p>
                    <p className="text-xs text-gray-500">Selesai</p>
                  </div>
                </div>

                <div className="space-y-2 max-h-32 overflow-y-auto">
                  {activities.slice(0, 4).map((activity, index) => (
                    <motion.div
                      key={activity.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + index * 0.05 }}
                      className="flex items-center space-x-2 p-2 rounded-md bg-purple-50/50 hover:bg-purple-100/50 transition-colors cursor-pointer"
                      onClick={() => toggleActivity(activity.id)}
                    >
                      <button className="flex-shrink-0">
                        {activity.completed ? (
                          <CheckCircle className="w-3 h-3 text-green-600" />
                        ) : (
                          <Circle className="w-3 h-3 text-gray-500 hover:text-green-600 transition-colors" />
                        )}
                      </button>
                      <div className="flex-1 min-w-0">
                        <p
                          className={`text-xs font-medium transition-colors truncate ${
                            activity.completed
                              ? "text-gray-500 line-through"
                              : "text-gray-900"
                          }`}
                        >
                          {activity.title}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Enhanced Activity Suggestions Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-white/95 backdrop-blur-xl border border-purple-200/40 rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.08)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] transition-all duration-300"
              >
                <div className="flex items-center space-x-2 mb-3">
                  <div className="p-1.5 bg-yellow-500/20 rounded-md">
                    <Lightbulb className="w-4 h-4 text-yellow-600" />
                  </div>
                  <div>
                    <h3 className="text-gray-900 font-medium text-base">
                      Saran Aktivitas
                    </h3>
                    <p className="text-gray-600 text-xs">
                      Berdasarkan kondisi terbaru
                    </p>
                  </div>
                </div>

                <div className="space-y-2 max-h-32 overflow-y-auto">
                  {suggestions.slice(0, 3).map((suggestion, index) => (
                    <motion.div
                      key={suggestion.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + index * 0.05 }}
                      className="p-2 rounded-md bg-purple-50/50 hover:bg-purple-100/50 transition-colors"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2 mb-1">
                            <p className="text-gray-900 font-medium text-xs truncate">
                              {suggestion.title}
                            </p>
                            <span
                              className={`px-1 py-0.5 rounded-full text-xs font-medium flex-shrink-0 ${
                                suggestion.priority === "tinggi"
                                  ? "bg-red-500/20 text-red-600"
                                  : suggestion.priority === "sedang"
                                  ? "bg-yellow-500/20 text-yellow-600"
                                  : "bg-green-500/20 text-green-600"
                              }`}
                            >
                              {suggestion.priority}
                            </span>
                          </div>
                          <p className="text-xs text-gray-600 truncate">
                            {suggestion.reason}
                          </p>
                        </div>
                        <button
                          onClick={() => addActivityFromSuggestion(suggestion)}
                          className="flex-shrink-0 p-1 ml-2 rounded-md bg-blue-500/20 hover:bg-blue-500/30 transition-colors group"
                          title="Tambah ke aktivitas"
                        >
                          <Plus className="w-3 h-3 text-blue-600 group-hover:text-blue-700" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {suggestions.length === 0 && (
                  <div className="text-center py-4">
                    <Lightbulb className="w-6 h-6 text-gray-600 mx-auto mb-1 opacity-50" />
                    <p className="text-gray-600 text-xs">
                      Tidak ada saran aktivitas saat ini
                    </p>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </div>

        {/* Enhanced Main Dashboard Cards Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-6"
        >
          {/* Section Header with Improved Styling */}
          <div className="flex items-center space-x-3 mb-6">
            <motion.div
              className="p-2.5 bg-gradient-to-br from-purple-500/20 to-indigo-500/20 backdrop-blur-sm rounded-xl border border-purple-400/20"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <Zap className="w-5 h-5 text-purple-600" />
            </motion.div>
            <div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-900 via-purple-800 to-indigo-900 bg-clip-text text-transparent">
                Akses Cepat
              </h2>
              <p className="text-gray-600 text-sm mt-1">
                Navigasi cepat ke fitur utama dashboard
              </p>
            </div>
          </div>

          {/* Enhanced Cards Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch"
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

            {/* Financial Report Card */}
            <DashboardCard
              title="Pendapatan dan Pengeluaran"
              description="Ringkasan keuangan real-time dari data transaksi Anda"
              href="/financial-report"
            >
              {loading ? (
                <div className="h-40 flex items-center justify-center">
                  <p className="text-white/60 text-sm">
                    Memuat data keuangan...
                  </p>
                </div>
              ) : error ? (
                <div className="h-40 flex items-center justify-center">
                  <p className="text-red-400 text-sm">Error: {error}</p>
                </div>
              ) : (
                <div className="flex flex-col space-y-4">
                  <div className="flex flex-col space-y-1">
                    <p className="text-white/60 text-sm">Net Profit</p>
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
                      <p className="text-white/60 text-sm">Total Pendapatan</p>
                      <p className="text-2xl text-green-400">
                        {formatCurrency(financialSummary.totalIncome)}
                      </p>
                    </div>
                    <div className="flex flex-col space-y-1">
                      <p className="text-white/60 text-sm">Total Pengeluaran</p>
                      <p className="text-2xl text-red-400">
                        {formatCurrency(financialSummary.totalExpenses)}
                      </p>
                    </div>
                  </div>

                  {/* Additional insights */}
                  <div className="pt-2 border-t border-slate-600/30">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-400">Rasio Profit:</span>
                      <span
                        className={`font-medium ${
                          financialSummary.netProfit >= 0
                            ? "text-green-400"
                            : "text-red-400"
                        }`}
                      >
                        {financialSummary.totalIncome > 0
                          ? `${(
                              (financialSummary.netProfit /
                                financialSummary.totalIncome) *
                              100
                            ).toFixed(1)}%`
                          : "0%"}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </DashboardCard>

            {/* Product Card */}
            <DashboardCard
              title="Produk Saya"
              description="Lihat Produk dan Layanan Anda"
              href="/product"
            >
              {loading ? (
                <div className="h-40 flex items-center justify-center">
                  <p className="text-white/60 text-sm">Memuat produk...</p>
                </div>
              ) : error ? (
                <div className="h-40 flex items-center justify-center">
                  <p className="text-red-400 text-sm">Error: {error}</p>
                </div>
              ) : recentProducts.length > 0 ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-white font-medium text-sm">
                      Produk Terbaru
                    </h4>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => router.push("/product")}
                      className="text-blue-400 hover:text-blue-300 text-xs"
                    >
                      Lihat Semua
                    </Button>
                  </div>
                  <div className="grid grid-cols-1 gap-2 max-h-48 overflow-y-auto">
                    {recentProducts.map((product, index) => (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-3 rounded-lg bg-slate-700/50 hover:bg-slate-600/50 transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center space-x-2">
                              <p className="text-white font-medium text-sm truncate">
                                {product.name}
                              </p>
                              <span
                                className={`px-2 py-0.5 rounded-full text-xs font-medium flex-shrink-0 ${
                                  product.is_service
                                    ? "bg-blue-500/20 text-blue-400"
                                    : "bg-green-500/20 text-green-400"
                                }`}
                              >
                                {product.is_service ? "Layanan" : "Produk"}
                              </span>
                            </div>
                            <div className="flex items-center justify-between mt-1">
                              <p className="text-white/70 text-xs">
                                Harga: {formatCurrency(product.price)}
                              </p>
                              <p className="text-white/50 text-xs">
                                Margin:{" "}
                                {formatCurrency(product.price - product.cost)}
                              </p>
                            </div>
                            <p className="text-gray-400 text-xs mt-1">
                              Dibuat:{" "}
                              {new Date(product.created_at).toLocaleDateString(
                                "id-ID"
                              )}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="h-40 flex flex-col items-center justify-center space-y-2">
                  <div className="p-3 bg-slate-700/50 rounded-lg">
                    <Plus className="w-6 h-6 text-gray-400" />
                  </div>
                  <p className="text-gray-400 text-sm text-center">
                    Belum ada produk
                  </p>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => router.push("/product")}
                    className="text-blue-400 hover:text-blue-300 text-xs"
                  >
                    Tambah Produk Pertama
                  </Button>
                </div>
              )}
            </DashboardCard>

            {/* Tanya Nara Chat Card */}
            <DashboardCard
              title="Tanya Nara"
              description="Percakapan terbaru dengan asisten AI Anda"
              href="/ask-nara"
            >
              {loading ? (
                <div className="h-40 flex items-center justify-center">
                  <p className="text-white/60 text-sm">Memuat percakapan...</p>
                </div>
              ) : error ? (
                <div className="h-40 flex items-center justify-center">
                  <p className="text-red-400 text-sm">Error: {error}</p>
                </div>
              ) : recentConversations.length > 0 ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-white font-medium text-sm">
                      Percakapan Terbaru
                    </h4>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => router.push("/ask-nara")}
                      className="text-blue-400 hover:text-blue-300 text-xs"
                    >
                      Lihat Semua
                    </Button>
                  </div>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {recentConversations.map((conversation, index) => {
                      const lastMessage =
                        conversation.chat_history[
                          conversation.chat_history.length - 1
                        ];
                      const firstUserMessage = conversation.chat_history.find(
                        (msg) => msg.sender === "user"
                      );

                      return (
                        <motion.div
                          key={conversation.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          onClick={() =>
                            router.push(`/ask-nara/chat?id=${conversation.id}`)
                          }
                          className="p-3 rounded-lg bg-slate-700/50 hover:bg-slate-600/50 transition-colors cursor-pointer"
                        >
                          <div className="space-y-2">
                            <div className="flex items-start justify-between">
                              <div className="flex-1 min-w-0">
                                <p className="text-white font-medium text-sm truncate">
                                  {conversation.title ||
                                    (firstUserMessage
                                      ? firstUserMessage.text
                                      : "Percakapan Baru")}
                                </p>
                                <p className="text-gray-400 text-xs truncate mt-1">
                                  {lastMessage.sender === "user"
                                    ? "Anda: "
                                    : "Nara: "}
                                  {lastMessage.text}
                                </p>
                              </div>
                              <div className="flex flex-col items-end ml-2">
                                <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-blue-500/20 text-blue-400">
                                  {conversation.chat_history.length} pesan
                                </span>
                                {lastMessage.timestamp && (
                                  <p className="text-gray-500 text-xs mt-1">
                                    {new Date(
                                      lastMessage.timestamp
                                    ).toLocaleDateString("id-ID", {
                                      day: "2-digit",
                                      month: "short",
                                    })}
                                  </p>
                                )}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl shadow-2xl p-6 hover:from-blue-400 hover:to-blue-500 transition-all duration-300">
                    <p className="text-white">
                      Hai, saya Nara 👋 Saya siap membantu Anda dengan insight
                      keuangan yang mudah dan keputusan tanpa stress.
                    </p>
                  </div>
                  <div className="flex flex-col items-center space-y-2">
                    <p className="text-gray-400 text-sm text-center">
                      Belum ada percakapan
                    </p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => router.push("/ask-nara")}
                      className="text-blue-400 hover:text-blue-300 text-xs"
                    >
                      Mulai Chat dengan Nara
                    </Button>
                  </div>
                </div>
              )}
            </DashboardCard>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
