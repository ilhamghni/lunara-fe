"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { motion } from "framer-motion";
import {
  Sparkles,
  Send,
  Loader2,
  Calendar as CalendarIcon,
  Filter,
  TrendingUp,
  BarChart3,
  ChartArea,
} from "lucide-react";
import React, { useState, useEffect } from "react";
import { analyticsChat } from "@/modules/analytics/api/analyticsChat.api";
import {
  getDashboardMetrics,
  getTransactionsOverTime,
  getCategoryBreakdown,
  getTopProducts,
} from "@/modules/analytics/api/analyticsDashboard.api";
import {
  AnalyticsChatRes,
  DashboardMetrics,
  TransactionOverTime,
  CategoryBreakdown,
  TopProduct,
  DateRange,
} from "@/modules/analytics/types";
import { ChatDynamicChart } from "@/modules/analytics/components/ChatDynamicChart";
import { ChatAnalyticsAnswer } from "@/modules/analytics/components/ChatAnalyticsAnswer";
import { ChatKeyInsights } from "@/modules/analytics/components/ChatKeyInsights";
import { MetricsCards } from "@/modules/analytics/components/MetricsCards";
import { SummaryCards } from "@/modules/analytics/components/SummaryCards";
import { TransactionChart } from "@/modules/analytics/components/TransactionChart";
import { CategoryChart } from "@/modules/analytics/components/CategoryChart";
import { ProductsChart } from "@/modules/analytics/components/ProductsChart";
import { GrowthChart } from "@/modules/analytics/components/GrowthChart";

const getDefaultDateRange = () => {
  const endDate = new Date().toISOString().split("T")[0];
  const startDate = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
    .toISOString()
    .split("T")[0];
  return { start_date: startDate, end_date: endDate };
};

const getTodayDateRange = () => {
  const today = new Date().toISOString().split("T")[0];
  return { start_date: today, end_date: today };
};

const getAllTimeDateRange = () => {
  return {};
};

const getLastWeekDateRange = () => {
  const endDate = new Date().toISOString().split("T")[0];
  const startDate = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
    .toISOString()
    .split("T")[0];
  return { start_date: startDate, end_date: endDate };
};

const getLastMonthDateRange = () => {
  const endDate = new Date().toISOString().split("T")[0];
  const startDate = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
    .toISOString()
    .split("T")[0];
  return { start_date: startDate, end_date: endDate };
};

const SalesAnalytics = () => {
  const suggestions = [
    "Bagaimana performa penjualan hari ini?",
    "Produk mana yang paling laris?",
    "Jam berapa pelanggan paling banyak datang?",
    "Bandingkan penjualan minggu ini vs target",
    "Analisis kategori produk teratas",
    "Prediksi penjualan besok",
  ];

  const [currentSuggestion, setCurrentSuggestion] = useState(0);
  const [nextSuggestion, setNextSuggestion] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);
  const [question, setQuestion] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [analyticsResponse, setAnalyticsResponse] =
    useState<AnalyticsChatRes | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [dashboardMetrics, setDashboardMetrics] =
    useState<DashboardMetrics | null>(null);
  const [transactionsOverTime, setTransactionsOverTime] = useState<
    TransactionOverTime[]
  >([]);
  const [categoryBreakdown, setCategoryBreakdown] = useState<
    CategoryBreakdown[]
  >([]);
  const [topProducts, setTopProducts] = useState<TopProduct[]>([]);
  const [dashboardLoading, setDashboardLoading] = useState(false);
  const [dashboardError, setDashboardError] = useState<string | null>(null);
  const [dateRange, setDateRange] = useState<DateRange>(getDefaultDateRange());

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentSuggestion(nextSuggestion);
        setNextSuggestion((prev) => (prev + 1) % suggestions.length);
        setIsAnimating(false);
      }, 500);
    }, 3000);

    return () => clearInterval(interval);
  }, [suggestions.length, nextSuggestion]);

  const loadDashboardData = async (range: DateRange) => {
    setDashboardLoading(true);
    setDashboardError(null);

    try {
      const [metrics, transactions, categories, products] = await Promise.all([
        getDashboardMetrics(range),
        getTransactionsOverTime(range, "day"),
        getCategoryBreakdown(range),
        getTopProducts(range, 10),
      ]);

      setDashboardMetrics(metrics);
      setTransactionsOverTime(transactions);
      setCategoryBreakdown(categories);
      setTopProducts(products);
    } catch (err) {
      console.error("Failed to load dashboard data:", err);
      setDashboardError(
        err instanceof Error ? err.message : "Failed to load dashboard data"
      );
    } finally {
      setDashboardLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData(dateRange);
  }, [dateRange]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || isLoading) return;

    setIsLoading(true);
    setError(null);
    setAnalyticsResponse(null);

    try {
      const response = await analyticsChat({ question });
      setAnalyticsResponse(response);
    } catch (err) {
      setError("Gagal mendapatkan respons analytics. Silakan coba lagi.");
      console.error("Analytics API error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e as React.FormEvent);
    }
  };

  return (
    <div className="md:pl-10">
      <div className="p-4 flex flex-col space-y-6 w-full">
        {/* Header */}
        <div className="flex items-center space-x-3">
          <motion.div
            className="p-2.5 bg-gradient-to-br from-purple-500/20 to-indigo-500/20 backdrop-blur-sm rounded-xl border border-purple-400/20"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            <ChartArea color="indigo" />
          </motion.div>
          <div>
            <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-900 via-purple-800 to-indigo-900 bg-clip-text text-transparent">
              Analisis Usaha
            </h2>
            <p className="text-gray-600 text-sm mt-1">
              Halaman dimana kamu bisa mendapatkan insight mendalam tentang
              usahamu
            </p>
          </div>
        </div>

        {/* Analytics Input Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/90 backdrop-blur-xl border border-purple-200/50 rounded-xl p-6 shadow-lg"
        >
          <div className="flex flex-col space-y-6">
            {/* Header and Filter in same row */}
            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start space-y-4 lg:space-y-0 lg:space-x-8">
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-purple-500/10 rounded-lg">
                  <BarChart3 className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <h2 className="text-gray-900 font-semibold text-lg">
                    AI Analytics Assistant
                  </h2>
                  <p className="text-gray-600 text-sm">
                    Tanyakan tentang performa usaha dan dapatkan insight
                    mendalam
                  </p>
                </div>
              </div>

              {/* Date Range Filter Popup */}
              <div className="lg:min-w-[280px]">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full justify-start text-left font-normal border-purple-200 hover:border-purple-400 hover:bg-purple-50"
                    >
                      <Filter className="mr-2 h-4 w-4 text-purple-500" />
                      <CalendarIcon className="mr-2 h-4 w-4 text-purple-500" />
                      {dateRange.start_date && dateRange.end_date
                        ? `${dateRange.start_date} - ${dateRange.end_date}`
                        : dateRange.start_date === dateRange.end_date &&
                          dateRange.start_date
                        ? "Hari Ini"
                        : !dateRange.start_date && !dateRange.end_date
                        ? "Semua Waktu"
                        : "Pilih Periode"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-80 p-4" align="end">
                    <div className="space-y-4">
                      <div className="flex items-center space-x-2">
                        <CalendarIcon className="w-4 h-4 text-purple-500" />
                        <h4 className="text-gray-900 font-medium text-sm">
                          Filter Periode Data
                        </h4>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <Button
                          variant={
                            dateRange.start_date ===
                              new Date().toISOString().split("T")[0] &&
                            dateRange.end_date ===
                              new Date().toISOString().split("T")[0]
                              ? "default"
                              : "outline"
                          }
                          onClick={() => setDateRange(getTodayDateRange())}
                          className="text-xs"
                          size="sm"
                        >
                          Hari Ini
                        </Button>
                        <Button
                          variant={
                            dateRange.start_date ===
                              new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
                                .toISOString()
                                .split("T")[0] &&
                            dateRange.end_date ===
                              new Date().toISOString().split("T")[0]
                              ? "default"
                              : "outline"
                          }
                          onClick={() => setDateRange(getLastWeekDateRange())}
                          className="text-xs"
                          size="sm"
                        >
                          7 Hari
                        </Button>
                        <Button
                          variant={
                            dateRange.start_date ===
                              new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
                                .toISOString()
                                .split("T")[0] &&
                            dateRange.end_date ===
                              new Date().toISOString().split("T")[0]
                              ? "default"
                              : "outline"
                          }
                          onClick={() => setDateRange(getLastMonthDateRange())}
                          className="text-xs"
                          size="sm"
                        >
                          30 Hari
                        </Button>
                        <Button
                          variant={
                            !dateRange.start_date && !dateRange.end_date
                              ? "default"
                              : "outline"
                          }
                          onClick={() => setDateRange(getAllTimeDateRange())}
                          className="text-xs"
                          size="sm"
                        >
                          Semua
                        </Button>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">
                          Custom Range:
                        </label>
                        <div className="flex space-x-2">
                          <input
                            type="date"
                            value={dateRange.start_date || ""}
                            onChange={(e) =>
                              setDateRange({
                                ...dateRange,
                                start_date: e.target.value,
                              })
                            }
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                          />
                          <input
                            type="date"
                            value={dateRange.end_date || ""}
                            onChange={(e) =>
                              setDateRange({
                                ...dateRange,
                                end_date: e.target.value,
                              })
                            }
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                          />
                        </div>
                      </div>
                    </div>
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            {/* Input Form - Full Width */}
            <form onSubmit={handleSubmit} className="relative">
              <Sparkles className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-500 w-5 h-5 z-10" />
              <Input
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder=""
                className="pl-12 pr-12 border rounded-xl bg-gray-50/50 w-full text-base h-12 border-purple-200/50 focus:border-purple-400 focus:ring-purple-400/20"
                disabled={isLoading}
              />
              {!question && (
                <div className="absolute left-12 top-1/2 -translate-y-1/2 pointer-events-none overflow-hidden w-full pr-12">
                  <div className="relative h-6">
                    <div
                      className={`absolute top-0 left-0 text-gray-400 text-sm whitespace-nowrap transition-all duration-500 ease-in-out ${
                        isAnimating
                          ? "transform -translate-y-6 opacity-0"
                          : "transform translate-y-0 opacity-100"
                      }`}
                    >
                      {suggestions[currentSuggestion]}
                    </div>
                    <div
                      className={`absolute top-0 left-0 text-gray-400 text-sm whitespace-nowrap transition-all duration-500 ease-in-out ${
                        isAnimating
                          ? "transform translate-y-0 opacity-100"
                          : "transform translate-y-6 opacity-0"
                      }`}
                    >
                      {suggestions[nextSuggestion]}
                    </div>
                  </div>
                </div>
              )}
              <button
                type="submit"
                disabled={isLoading || !question.trim()}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-purple-500 hover:text-purple-700 transition-colors disabled:opacity-50"
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Send className="w-5 h-5" />
                )}
              </button>
            </form>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-red-50 border border-red-200 rounded-xl p-4"
              >
                <p className="text-red-600">{error}</p>
              </motion.div>
            )}

            {analyticsResponse && analyticsResponse.success && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="space-y-4"
              >
                {/* Chat Answer and Key Insights - Side by side layout */}
                {(analyticsResponse.answer ||
                  (analyticsResponse.key_insights &&
                    analyticsResponse.key_insights.length > 0)) && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {analyticsResponse.answer && (
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2, duration: 0.4 }}
                      >
                        <ChatAnalyticsAnswer
                          answer={analyticsResponse.answer}
                        />
                      </motion.div>
                    )}

                    {analyticsResponse.key_insights &&
                      analyticsResponse.key_insights.length > 0 && (
                        <motion.div
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.3, duration: 0.4 }}
                        >
                          <ChatKeyInsights
                            insights={analyticsResponse.key_insights}
                          />
                        </motion.div>
                      )}
                  </div>
                )}

                {analyticsResponse.requires_chart &&
                  analyticsResponse.chart_data &&
                  analyticsResponse.chart_type && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4, duration: 0.4 }}
                    >
                      <ChatDynamicChart
                        chartType={analyticsResponse.chart_type}
                        data={analyticsResponse.chart_data}
                        title={analyticsResponse.chart_title}
                      />
                    </motion.div>
                  )}

                {analyticsResponse.message && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.4 }}
                    className="bg-blue-50 border border-blue-200 rounded-xl p-4"
                  >
                    <p className="text-blue-600">{analyticsResponse.message}</p>
                  </motion.div>
                )}
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Analytics Dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center space-x-2 mb-6">
            <div className="p-2 bg-blue-500/10 rounded-lg">
              <TrendingUp className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h2 className="text-gray-900 font-semibold text-xl">
                Dashboard Analisis
              </h2>
              <p className="text-gray-600 text-sm">
                Insight mendalam performa usaha Anda
              </p>
            </div>
          </div>

          {/* Loading and Error States */}
          {dashboardLoading && (
            <div className="flex justify-center items-center py-12 bg-white/90 backdrop-blur-xl border border-purple-200/50 rounded-xl">
              <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
              <span className="ml-3 text-gray-600">
                Memuat data analytics...
              </span>
            </div>
          )}

          {dashboardError && (
            <div className="mb-6 bg-red-50 border border-red-200 rounded-xl p-6">
              <p className="text-red-600">{dashboardError}</p>
            </div>
          )}

          {!dashboardLoading && !dashboardError && (
            <div className="space-y-6">
              {/* Key Metrics Cards */}
              <MetricsCards metrics={dashboardMetrics} />

              {/* Additional Analytics Summary */}
              <SummaryCards
                categoryBreakdown={categoryBreakdown}
                topProducts={topProducts}
              />

              {/* Charts Grid */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                <TransactionChart data={transactionsOverTime} />
                <CategoryChart data={categoryBreakdown} />
                <ProductsChart data={topProducts} />
                <GrowthChart data={transactionsOverTime} />
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default SalesAnalytics;
