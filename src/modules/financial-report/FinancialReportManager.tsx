"use client";

import React, { useEffect, useState, useCallback, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  BarChart3,
  Download,
  Filter,
  // RefreshCw,
  Plus,
  Banknote,
} from "lucide-react";

// API imports
import {
  getAllIncomes,
  createIncome,
  updateIncome,
  deleteIncome,
  getAllIncomeCategories,
} from "./api/income.api";
import {
  getAllExpenses,
  createExpenses,
  updateExpenses,
  deleteExpenses,
  getAllExpensesCategories,
} from "./api/expense.api";
import { getAllProfits, updateProfitAsSeen } from "./api/profit.api";

// Component imports
import FinancialDashboard from "./components/FinancialDashboard";
import EnhancedDataTable from "./components/DataTable";
import AdvancedFilters from "./components/AdvancedFilter";
import AddEditDialog from "./components/AddEditDialog";
import ProfitList from "./components/ProfitList";
import CategoryManagement from "./components/CategoryManagement";
import ExportDialog from "./components/ExportDialog";

// Types & Utils
import { getAllProducts } from "../product/api/product.api";
import {
  Income,
  Expenses,
  IncomeCategory,
  ExpensesCategory,
  Profit,
  FinancialSummary,
  FinancialFilters,
} from "./types";
import { Product } from "../product/types";
import {
  formatCurrency,
  generateMonthlyTrends,
  generateCategoryBreakdown,
  applyFiltersToData,
  calculateMonthlyGrowth,
} from "./utils";

const FinancialReportManager: React.FC = () => {
  const searchParams = useSearchParams();
  const initialTab =
    (searchParams.get("tab") as
      | "dashboard"
      | "income"
      | "expenses"
      | "profit") || "dashboard";

  // State Management
  const [activeTab, setActiveTab] = useState<
    "dashboard" | "income" | "expenses" | "profit" | "analytics"
  >(initialTab);
  const [incomes, setIncomes] = useState<Income[]>([]);
  const [expenses, setExpenses] = useState<Expenses[]>([]);
  const [profits, setProfits] = useState<Profit[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [incomeCategories, setIncomeCategories] = useState<IncomeCategory[]>(
    []
  );
  const [expensesCategories, setExpensesCategories] = useState<
    ExpensesCategory[]
  >([]);
  const [loading, setLoading] = useState(false);
  // const [refreshing, setRefreshing] = useState(false);

  // Dialog states
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Income | Expenses | null>(
    null
  );
  const [showExportDialog, setShowExportDialog] = useState(false);
  const [showCategoryManagement, setShowCategoryManagement] = useState(false);

  const [showFilters, setShowFilters] = useState(false);

  // const [activeMonth, setActiveMonth] = useState<string>(() => {
  //   const now = new Date();
  //   return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
  //     2,
  //     "0"
  //   )}`;
  // });

  // Filter states
  const [filters, setFilters] = useState<FinancialFilters>({
    dateRange: null,
    category: "all",
    minAmount: 0,
    maxAmount: 0,
    searchQuery: "",
  });

  // Calculate financial summary using utils
  const financialSummary = useMemo((): FinancialSummary => {
    const filteredIncomes = applyFiltersToData(incomes, filters);
    const filteredExpenses = applyFiltersToData(expenses, filters);

    const totalIncome = filteredIncomes.reduce((sum, i) => sum + i.amount, 0);
    const totalExpenses = filteredExpenses.reduce(
      (sum, e) => sum + e.amount,
      0
    );
    const netProfit = totalIncome - totalExpenses;
    const profitMargin = totalIncome > 0 ? (netProfit / totalIncome) * 100 : 0;

    const categoryBreakdown = generateCategoryBreakdown(
      filteredIncomes,
      filteredExpenses,
      incomeCategories,
      expensesCategories
    );

    const monthlyTrends = generateMonthlyTrends(
      filteredIncomes,
      filteredExpenses,
      6
    );

    return {
      totalIncome,
      totalExpenses,
      netProfit,
      profitMargin,
      monthlyGrowth: calculateMonthlyGrowth(monthlyTrends),
      categoryBreakdown,
      monthlyTrends,
    };
  }, [incomes, expenses, filters, incomeCategories, expensesCategories]);

  // Fetch all data
  const fetchAll = useCallback(async () => {
    setLoading(true);
    try {
      const [inc, exp, prof, prod, incCat, expCat] = await Promise.all([
        getAllIncomes(),
        getAllExpenses(),
        getAllProfits(),
        getAllProducts(),
        getAllIncomeCategories(),
        getAllExpensesCategories(),
      ]);

      setIncomes(inc);
      setExpenses(exp);
      setProfits(prof);
      setProducts(prod.products || []);
      setIncomeCategories(incCat);
      setExpensesCategories(expCat);
    } catch (error) {
      toast.error("Gagal mengambil data");
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  }, []);

    const fetchIncomeCategoriesAndExpensesCategories = useCallback(async () => {
    setLoading(false);
    try {
      const [incCat, expCat] = await Promise.all([
        getAllIncomeCategories(),
        getAllExpensesCategories(),
      ]);

      setIncomeCategories(incCat);
      setExpensesCategories(expCat);
    } catch (error) {
      toast.error("Gagal mengambil data");
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  // Refresh data
  // const handleRefresh = async () => {
  //   setRefreshing(true);
  //   await fetchAll();
  //   setRefreshing(false);
  //   toast.success("Data refreshed successfully");
  // };

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  // Update tab when URL changes
  useEffect(() => {
    const tabParam = searchParams.get("tab") as
      | "dashboard"
      | "income"
      | "expenses"
      | "profit"
      | "analytics";
    if (
      tabParam &&
      ["dashboard", "income", "expenses", "profit", "analytics"].includes(
        tabParam
      )
    ) {
      setActiveTab(tabParam);
    }
  }, [searchParams]);

  // CRUD handlers - sesuaikan dengan API backend
  const handleSave = async (data: {
    name: string;
    amount: number;
    description: string;
    date: string;
    stock?: number;
    category_id: number;
    product_id?: number;
  }) => {
    try {
      setLoading(true);
      if (editingItem) {
        if (activeTab === "income") {
          await updateIncome(editingItem.id, data);
          toast.success("Pemasukan berhasil diperbarui");
        } else {
          await updateExpenses(editingItem.id, data);
          toast.success("Pengeluaran berhasil diperbarui");
        }
      } else {
        if (activeTab === "income") {
          await createIncome(data);
          toast.success("Pemasukan berhasil dibuat");
        } else {
          await createExpenses(data);
          toast.success("Pengeluaran berhasil dibuat");
        }
      }
      await fetchAll();
      setIsDialogOpen(false);
      setEditingItem(null);
    } catch (error) {
      toast.error(
        `Failed to ${editingItem ? "update" : "create"} ${activeTab}`
      );
      console.error("Error saving data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      setLoading(true);
      if (activeTab === "income") {
        await deleteIncome(id);
        toast.success("Pemasukan berhasil dihapus");
      } else {
        await deleteExpenses(id);
        toast.success("Pengeluaran berhasil dihapus");
      }
      await fetchAll();
    } catch (error) {
      toast.error(
        `Gagal menghapus ${
          activeTab === "income" ? "pemasukan" : "pengeluaran"
        }`
      );
      console.error("Error deleting data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item: Income | Expenses) => {
    setEditingItem(item);
    setIsDialogOpen(true);
  };

  const handleAdd = () => {
    setEditingItem(null);
    setIsDialogOpen(true);
  };

  const handleMarkProfitAsSeen = async (profitId: number) => {
    try {
      await updateProfitAsSeen(profitId);
      setProfits((prevProfits) =>
        prevProfits.map((profit) =>
          profit.id === profitId ? { ...profit, is_seen: true } : profit
        )
      );
      toast.success("Laba ditandai telah dilihat");
    } catch (error) {
      toast.error("Gagal memperbarui status laba");
      console.error("Error updating profit:", error);
    }
  };

  // const changeMonth = (offset: number) => {
  //   const [year, month] = activeMonth.split("-").map(Number);
  //   const newDate = new Date(year, month - 1 + offset);
  //   const newMonth = `${newDate.getFullYear()}-${String(
  //     newDate.getMonth() + 1
  //   ).padStart(2, "0")}`;
  //   setActiveMonth(newMonth);
  // };

  // const formatMonthName = (month: string): string => {
  //   const date = new Date(`${month}-01`);
  //   return date.toLocaleString("id-ID", { month: "long", year: "numeric" });
  // };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-purple-50 to-purple-100 p-3 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4"
        >
          {/* Header */}
          <div className="flex items-center space-x-3">
            <motion.div
              className="p-2.5 bg-gradient-to-br from-purple-500/20 to-indigo-500/20 backdrop-blur-sm rounded-xl border border-purple-400/20"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <Banknote color="indigo" />
            </motion.div>
            <div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-900 via-purple-800 to-indigo-900 bg-clip-text text-transparent">
                Laporan Keuangan
              </h2>
              <p className="text-gray-600 text-sm mt-1">
                Halaman untuk mengelola laporan keuangan kamu
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
            {/* <Button
              onClick={handleRefresh}
              disabled={refreshing}
              variant="outline"
              className="border-purple-200 text-purple-700 hover:bg-purple-50 bg-white text-sm"
            >
              <RefreshCw
                className={`w-4 h-4 mr-2 ${refreshing ? "animate-spin" : ""}`}
              />
              Refresh
            </Button> */}

            <Button
              onClick={() => setShowExportDialog(true)}
              className="bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 text-sm border-0"
            >
              <Download className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Unduh</span>
              <span className="sm:hidden">Unduh</span>
            </Button>

            <Button
              onClick={() => setShowCategoryManagement(true)}
              variant="outline"
              className="border-white/30 text-purple-700 hover:bg-purple-50/80 bg-white/90 backdrop-blur-sm font-semibold shadow-lg hover:shadow-xl transition-all duration-300 text-sm"
            >
              <Filter className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Kategori</span>
              <span className="sm:hidden">Kategori</span>
            </Button>

            <Button
              onClick={() => setShowFilters((prev) => !prev)}
              variant="outline"
              className="border-white/30 text-purple-700 hover:bg-purple-50/80 bg-white/90 backdrop-blur-sm font-semibold shadow-lg hover:shadow-xl transition-all duration-300 text-sm"
            >
              <Filter className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">
                {showFilters ? "Sembunyikan Filter" : "Tampilkan Filter"}
              </span>
              <span className="sm:hidden">Filter</span>
            </Button>
          </div>
        </motion.div>

        {/* Advanced Filters */}
        {showFilters && (
          <AdvancedFilters
            filters={filters}
            onFiltersChange={setFilters}
            incomeCategories={incomeCategories}
            expensesCategories={expensesCategories}
          />
        )}

        {/* Main Tabs */}
        <Tabs
          value={activeTab}
          onValueChange={(value) =>
            setActiveTab(
              value as
                | "dashboard"
                | "income"
                | "expenses"
                | "profit"
                | "analytics"
            )
          }
          className="w-full"
        >
          {/* Desktop Tabs */}
          <TabsList className="hidden sm:grid w-full grid-cols-4 bg-gradient-to-r from-white/90 via-white/80 to-white/90 backdrop-blur-xl border border-white/30 shadow-2xl h-16 p-2 rounded-2xl relative overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 via-violet-600/5 to-purple-600/10 animate-pulse" />

            {/* Wavy Pattern */}
            <svg
              className="absolute inset-0 w-full h-full opacity-5"
              viewBox="0 0 400 100"
            >
              <path
                d="M0,50 Q100,20 200,50 T400,50 L400,100 L0,100 Z"
                fill="url(#tabsGradient)"
              />
              <defs>
                <linearGradient
                  id="tabsGradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#8B5CF6" />
                  <stop offset="50%" stopColor="#A855F7" />
                  <stop offset="100%" stopColor="#8B5CF6" />
                </linearGradient>
              </defs>
            </svg>

            <TabsTrigger
              value="dashboard"
              className="relative z-10 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-indigo-600 data-[state=active]:text-white data-[state=active]:shadow-xl data-[state=active]:shadow-blue-500/25 text-gray-700 hover:text-blue-700 hover:bg-blue-50/80 transition-all duration-300 text-sm font-semibold h-full rounded-xl flex items-center justify-center border border-transparent data-[state=active]:border-white/20 backdrop-blur-sm"
            >
              <BarChart3 className="w-4 h-4 mr-2" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger
              value="income"
              className="relative z-10 data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-600 data-[state=active]:to-emerald-600 data-[state=active]:text-white data-[state=active]:shadow-xl data-[state=active]:shadow-green-500/25 text-gray-700 hover:text-green-700 hover:bg-green-50/80 transition-all duration-300 text-sm font-semibold h-full rounded-xl flex items-center justify-center border border-transparent data-[state=active]:border-white/20 backdrop-blur-sm"
            >
              <TrendingUp className="w-4 h-4 mr-2" />
              Pemasukan
            </TabsTrigger>
            <TabsTrigger
              value="expenses"
              className="relative z-10 data-[state=active]:bg-gradient-to-r data-[state=active]:from-red-600 data-[state=active]:to-rose-600 data-[state=active]:text-white data-[state=active]:shadow-xl data-[state=active]:shadow-red-500/25 text-gray-700 hover:text-red-700 hover:bg-red-50/80 transition-all duration-300 text-sm font-semibold h-full rounded-xl flex items-center justify-center border border-transparent data-[state=active]:border-white/20 backdrop-blur-sm"
            >
              <TrendingDown className="w-4 h-4 mr-2" />
              Pengeluaran
            </TabsTrigger>
            <TabsTrigger
              value="profit"
              className="relative z-10 data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-violet-600 data-[state=active]:text-white data-[state=active]:shadow-xl data-[state=active]:shadow-purple-500/25 text-gray-700 hover:text-purple-700 hover:bg-purple-50/80 transition-all duration-300 text-sm font-semibold h-full rounded-xl flex items-center justify-center border border-transparent data-[state=active]:border-white/20 backdrop-blur-sm"
            >
              <DollarSign className="w-4 h-4 mr-2" />
              Laba
            </TabsTrigger>
          </TabsList>

          {/* Mobile Tabs - Enhanced Purple Theme */}
          <div className="sm:hidden space-y-3">
            {/* Primary Tabs */}
            <div className="grid grid-cols-2 gap-2">
              <motion.button
                onClick={() => setActiveTab("dashboard")}
                className={`flex items-center justify-center p-3 rounded-2xl border transition-all duration-300 backdrop-blur-sm ${
                  activeTab === "dashboard"
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 border-blue-500/50 text-white shadow-xl shadow-blue-500/25 scale-105"
                    : "bg-white/80 border-white/30 text-gray-700 hover:bg-blue-50/80 hover:text-blue-700 hover:border-blue-300/50"
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <BarChart3 className="w-4 h-4 mr-1" />
                <span className="text-xs font-semibold">Dashboard</span>
              </motion.button>
              <motion.button
                onClick={() => setActiveTab("income")}
                className={`flex items-center justify-center p-3 rounded-2xl border transition-all duration-300 backdrop-blur-sm ${
                  activeTab === "income"
                    ? "bg-gradient-to-r from-green-600 to-emerald-600 border-green-500/50 text-white shadow-xl shadow-green-500/25 scale-105"
                    : "bg-white/80 border-white/30 text-gray-700 hover:bg-green-50/80 hover:text-green-700 hover:border-green-300/50"
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <TrendingUp className="w-4 h-4 mr-1" />
                <span className="text-xs font-semibold">Masuk</span>
              </motion.button>
              <motion.button
                onClick={() => setActiveTab("expenses")}
                className={`flex items-center justify-center p-3 rounded-2xl border transition-all duration-300 backdrop-blur-sm ${
                  activeTab === "expenses"
                    ? "bg-gradient-to-r from-red-600 to-rose-600 border-red-500/50 text-white shadow-xl shadow-red-500/25 scale-105"
                    : "bg-white/80 border-white/30 text-gray-700 hover:bg-red-50/80 hover:text-red-700 hover:border-red-300/50"
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <TrendingDown className="w-4 h-4 mr-1" />
                <span className="text-xs font-semibold">Keluar</span>
              </motion.button>

              <motion.button
                onClick={() => setActiveTab("profit")}
                className={`flex items-center justify-center p-3 rounded-2xl border transition-all duration-300 backdrop-blur-sm ${
                  activeTab === "profit"
                    ? "bg-gradient-to-r from-purple-600 to-violet-600 border-purple-500/50 text-white shadow-xl shadow-purple-500/25 scale-105"
                    : "bg-white/80 border-white/30 text-gray-700 hover:bg-purple-50/80 hover:text-purple-700 hover:border-purple-300/50"
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <DollarSign className="w-4 h-4 mr-1" />
                <span className="text-xs font-semibold">Laba</span>
              </motion.button>
            </div>
          </div>

          <div className="mt-4 sm:mt-6">
            <AnimatePresence mode="wait">
              <TabsContent key="dashboard" value="dashboard" className="mt-0">
                <FinancialDashboard
                  summary={financialSummary}
                  formatCurrency={formatCurrency}
                  loading={loading}
                />
              </TabsContent>

              <TabsContent key="income" value="income" className="mt-0">
                <div className="space-y-4 sm:space-y-6">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                    <h2 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
                      Manajemen Pemasukan
                    </h2>

                    {/* <button onClick={() => changeMonth(-1)}>←</button>
                    <span>{formatMonthName(activeMonth)}</span>
                    <button onClick={() => changeMonth(1)}>→</button> */}
                    <Button
                      onClick={handleAdd}
                      className="bg-green-600 hover:bg-green-700 text-sm sm:text-base w-full sm:w-auto shadow-lg"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Tambah Pemasukan
                    </Button>
                  </div>

                  <EnhancedDataTable
                    data={applyFiltersToData(incomes, filters)}
                    type="income"
                    categories={incomeCategories}
                    products={products}
                    formatCurrency={formatCurrency}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    loading={loading}
                  />
                </div>
              </TabsContent>

              <TabsContent key="expenses" value="expenses" className="mt-0">
                <div className="space-y-4 sm:space-y-6">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                    <h2 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
                      Manajemen Pengeluaran
                    </h2>
                    <Button
                      onClick={handleAdd}
                      className="bg-red-600 hover:bg-red-700 text-sm sm:text-base w-full sm:w-auto shadow-lg"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Tambah Pengeluaran
                    </Button>
                  </div>

                  <EnhancedDataTable
                    data={applyFiltersToData(expenses, filters)}
                    type="expenses"
                    categories={expensesCategories}
                    products={products}
                    formatCurrency={formatCurrency}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    loading={loading}
                  />
                </div>
              </TabsContent>

              <TabsContent key="profit" value="profit" className="mt-0">
                <ProfitList
                  profits={profits}
                  formatCurrency={formatCurrency}
                  onMarkAsSeen={handleMarkProfitAsSeen}
                  loading={loading}
                />
              </TabsContent>
            </AnimatePresence>
          </div>
        </Tabs>

        {/* Dialogs */}
        {(activeTab === "income" || activeTab === "expenses") && (
          <AddEditDialog
            isOpen={isDialogOpen}
            onClose={() => {
              setIsDialogOpen(false);
              setEditingItem(null);
            }}
            onSave={handleSave}
            activeTab={activeTab}
            editingItem={editingItem}
            incomeCategories={incomeCategories}
            expensesCategories={expensesCategories}
            products={products.filter((p) => !p.deleted_at)}
            loading={loading}
            fetchAll={fetchIncomeCategoriesAndExpensesCategories}
          />
        )}

        <ExportDialog
          isOpen={showExportDialog}
          onClose={() => setShowExportDialog(false)}
          data={{ incomes, expenses, profits }}
          summary={financialSummary}
          formatCurrency={formatCurrency}
        />

        <CategoryManagement
          isOpen={showCategoryManagement}
          onClose={() => setShowCategoryManagement(false)}
          incomeCategories={incomeCategories}
          expensesCategories={expensesCategories}
          onRefresh={fetchAll}
        />
      </div>
    </div>
  );
};

export default FinancialReportManager;
