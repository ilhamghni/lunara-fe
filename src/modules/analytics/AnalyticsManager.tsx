"use client";

import { Input } from "@/components/ui/input";
import { Sparkles, Send, Loader2 } from "lucide-react";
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
import { DatePicker } from "antd";
import "@ant-design/v5-patch-for-react-19";
import dayjs from "dayjs";

const { RangePicker } = DatePicker;

const getDefaultDateRange = () => {
  const endDate = dayjs().format("YYYY-MM-DD");
  const startDate = dayjs().subtract(7, "day").format("YYYY-MM-DD");
  return { start_date: startDate, end_date: endDate };
};

const getTodayDateRange = () => {
  const today = dayjs().format("YYYY-MM-DD");
  return { start_date: today, end_date: today };
};

const getAllTimeDateRange = () => {
  return {};
};

const getLastWeekDateRange = () => {
  const endDate = dayjs().format("YYYY-MM-DD");
  const startDate = dayjs().subtract(7, "day").format("YYYY-MM-DD");
  return { start_date: startDate, end_date: endDate };
};

const getLastMonthDateRange = () => {
  const endDate = dayjs().format("YYYY-MM-DD");
  const startDate = dayjs().subtract(30, "day").format("YYYY-MM-DD");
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
    <div className="md:pl-10 p-4 md:p-6 z-10 relative">
      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start mb-6 md:mb-8 space-y-6 lg:space-y-0 lg:space-x-8">
        <div className="flex-1">
          <h1 className="text-2xl md:text-4xl font-bold text-white">
            Analytics
          </h1>

          <p className="text-white/60 text-sm mt-2">
            Pantau performa penjualan Anda dan dapatkan insight untuk
            mengoptimalkan bisnis Anda.
          </p>

          <p className="text-white mt-3 text-sm md:text-base">
            Tanyakan tentang performa produk atau tren penjualan, semua
            dijelaskan oleh Atos AI.
          </p>
          <form onSubmit={handleSubmit} className="relative mt-2">
            <Sparkles className="absolute left-3 top-1/2 -translate-y-1/2 text-white w-4 h-4 md:w-5 md:h-5 z-10" />
            <Input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder=""
              className="pl-8 md:pl-10 pr-10 md:pr-12 border rounded-xl bg-gradient-to-r from-gray-800/40 to-gray-700/40 w-full text-sm md:text-base h-10 md:h-12"
              disabled={isLoading}
            />
            {!question && (
              <div className="absolute left-10 md:left-10 top-1/2 -translate-y-1/2 pointer-events-none overflow-hidden w-full pr-10 md:pr-12">
                <div className="relative h-5 md:h-6">
                  <div
                    className={`absolute top-0 left-0 text-gray-400 text-xs md:text-sm whitespace-nowrap transition-all duration-500 ease-in-out ${
                      isAnimating
                        ? "transform -translate-y-6 opacity-0"
                        : "transform translate-y-0 opacity-100"
                    }`}
                  >
                    {suggestions[currentSuggestion]}
                  </div>
                  <div
                    className={`absolute top-0 left-0 text-gray-400 text-xs md:text-sm whitespace-nowrap transition-all duration-500 ease-in-out ${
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
              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors disabled:opacity-50"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 md:w-5 md:h-5 animate-spin" />
              ) : (
                <Send className="w-4 h-4 md:w-5 md:h-5" />
              )}
            </button>
          </form>

          {error && (
            <div className="mt-6 bg-red-500/10 backdrop-blur-xl border border-red-500/20 rounded-2xl p-6">
              <p className="text-red-400">{error}</p>
            </div>
          )}

          {analyticsResponse && analyticsResponse.success && (
            <div className="mt-6 space-y-6">
              {analyticsResponse.answer && (
                <ChatAnalyticsAnswer answer={analyticsResponse.answer} />
              )}

              {analyticsResponse.key_insights &&
                analyticsResponse.key_insights.length > 0 && (
                  <ChatKeyInsights insights={analyticsResponse.key_insights} />
                )}

              {analyticsResponse.requires_chart &&
                analyticsResponse.chart_data &&
                analyticsResponse.chart_type && (
                  <ChatDynamicChart
                    chartType={analyticsResponse.chart_type}
                    data={analyticsResponse.chart_data}
                    title={analyticsResponse.chart_title}
                  />
                )}

              {analyticsResponse.message && (
                <div className="bg-blue-500/10 backdrop-blur-xl border border-blue-500/20 rounded-2xl p-6">
                  <p className="text-blue-400">{analyticsResponse.message}</p>
                </div>
              )}
            </div>
          )}
        </div>
        <div className="bg-gradient-to-br from-white/10 via-white/5 to-white/0 backdrop-blur-2xl border border-white/20 rounded-2xl p-4 md:p-6 w-full lg:min-w-[320px] lg:max-w-[360px] shadow-2xl">
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
            <h4 className="text-white font-semibold text-base md:text-lg">
              Periode Data
            </h4>
          </div>
          <div className="space-y-4">
            <div className="relative">
              <RangePicker
                value={
                  dateRange.start_date && dateRange.end_date
                    ? [dayjs(dateRange.start_date), dayjs(dateRange.end_date)]
                    : null
                }
                onChange={(dates) => {
                  if (dates && dates[0] && dates[1]) {
                    setDateRange({
                      start_date: dates[0].format("YYYY-MM-DD"),
                      end_date: dates[1].format("YYYY-MM-DD"),
                    });
                  }
                }}
                allowClear
                defaultValue={[dayjs().subtract(7, "day"), dayjs()]}
                className="w-full h-9 md:h-10 bg-white/5 border-white/20 rounded-lg text-white hover:bg-white/10 transition-all duration-200"
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.05)",
                  borderColor: "rgba(255, 255, 255, 0.2)",
                  color: "white",
                }}
              />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2 mb-3">
              <button
                onClick={() => setDateRange(getTodayDateRange())}
                className={`px-2 md:px-3 py-1.5 md:py-2 rounded-lg font-medium text-xs transition-all duration-300 transform hover:scale-105 ${
                  dateRange.start_date === dayjs().format("YYYY-MM-DD") &&
                  dateRange.end_date === dayjs().format("YYYY-MM-DD")
                    ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/25 border border-blue-400/50"
                    : "bg-white/5 text-white/80 border border-white/10 hover:bg-white/10 hover:text-white hover:border-white/20"
                }`}
              >
                Hari Ini
              </button>
              <button
                onClick={() => setDateRange(getLastWeekDateRange())}
                className={`px-2 md:px-3 py-1.5 md:py-2 rounded-lg font-medium text-xs transition-all duration-300 transform hover:scale-105 ${
                  dateRange.start_date ===
                    dayjs().subtract(7, "day").format("YYYY-MM-DD") &&
                  dateRange.end_date === dayjs().format("YYYY-MM-DD")
                    ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/25 border border-blue-400/50"
                    : "bg-white/5 text-white/80 border border-white/10 hover:bg-white/10 hover:text-white hover:border-white/20"
                }`}
              >
                7 Hari
              </button>
              <button
                onClick={() => setDateRange(getLastMonthDateRange())}
                className={`px-2 md:px-3 py-1.5 md:py-2 rounded-lg font-medium text-xs transition-all duration-300 transform hover:scale-105 ${
                  dateRange.start_date ===
                    dayjs().subtract(30, "day").format("YYYY-MM-DD") &&
                  dateRange.end_date === dayjs().format("YYYY-MM-DD")
                    ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/25 border border-blue-400/50"
                    : "bg-white/5 text-white/80 border border-white/10 hover:bg-white/10 hover:text-white hover:border-white/20"
                }`}
              >
                30 Hari
              </button>
              <button
                onClick={() => setDateRange(getAllTimeDateRange())}
                className={`px-2 md:px-3 py-1.5 md:py-2 rounded-lg font-medium text-xs transition-all duration-300 transform hover:scale-105 ${
                  !dateRange.start_date && !dateRange.end_date
                    ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/25 border border-blue-400/50"
                    : "bg-white/5 text-white/80 border border-white/10 hover:bg-white/10 hover:text-white hover:border-white/20"
                }`}
              >
                Semua
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col pt-6 md:pt-8">
        <p className="pb-4 text-white text-lg md:text-xl">Dashboard Analitik</p>

        {/* Loading and Error States */}
        {dashboardLoading && (
          <div className="flex justify-center items-center py-8">
            <Loader2 className="w-6 h-6 md:w-8 md:h-8 animate-spin text-white" />
            <span className="ml-2 text-white text-sm md:text-base">
              Loading dashboard data...
            </span>
          </div>
        )}

        {dashboardError && (
          <div className="mb-6 bg-red-500/10 backdrop-blur-xl border border-red-500/20 rounded-2xl p-4 md:p-6">
            <p className="text-red-400 text-sm md:text-base">
              {dashboardError}
            </p>
          </div>
        )}

        {/* Key Metrics Cards */}
        <MetricsCards metrics={dashboardMetrics} />

        {/* Additional Analytics Summary */}
        <SummaryCards
          categoryBreakdown={categoryBreakdown}
          topProducts={topProducts}
        />

        {/* Charts Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 md:gap-6">
          <TransactionChart data={transactionsOverTime} />
          <CategoryChart data={categoryBreakdown} />
          <ProductsChart data={topProducts} />
          <GrowthChart data={transactionsOverTime} />
        </div>
      </div>
    </div>
  );
};

export default SalesAnalytics;
