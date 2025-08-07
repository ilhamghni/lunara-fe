"use client";

import { Input } from "@/components/ui/input";
import {
  Sparkles,
  TrendingUp,
  AlertCircle,
  DollarSign,
  PieChart,
  Activity,
  Zap,
  Target,
  Briefcase,
  Loader2,
  RefreshCw,
  TrendingDown,
} from "lucide-react";
import React, { useState, useEffect } from "react";
import {
  Area,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  Line,
  ComposedChart,
  Cell,
} from "recharts";

// Import Strategic Finance Service
import strategicFinanceService, {
  StrategicFinanceKPIs,
  FinancialHealthScore,
  CashFlowAnalysis,
  StrategicInsights,
  DashboardSummary,
  StrategicFinanceService,
} from "@/services/strategicFinanceService";

// Loading component
const LoadingSpinner = ({ message = "Loading..." }: { message?: string }) => (
  <div className="flex items-center justify-center p-8">
    <Loader2 className="w-6 h-6 animate-spin text-white mr-2" />
    <span className="text-white/80">{message}</span>
  </div>
);

// Error component
const ErrorMessage = ({
  message,
  onRetry,
}: {
  message: string;
  onRetry?: () => void;
}) => (
  <div className="flex items-center justify-center p-8 bg-red-500/20 rounded-lg border border-red-500/30">
    <AlertCircle className="w-6 h-6 text-red-400 mr-2" />
    <span className="text-red-300 mr-4">{message}</span>
    {onRetry && (
      <button
        onClick={onRetry}
        className="flex items-center px-3 py-1 bg-red-500/30 hover:bg-red-500/50 rounded-md transition-colors"
      >
        <RefreshCw className="w-4 h-4 mr-1" />
        Retry
      </button>
    )}
  </div>
);

const StrategicFinance = () => {
  // State management for dummy data - no loading needed
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dashboardData, setDashboardData] = useState<DashboardSummary | null>(
    null
  );
  const [kpiData, setKpiData] = useState<StrategicFinanceKPIs | null>(null);
  const [healthScore, setHealthScore] = useState<FinancialHealthScore | null>(
    null
  );
  const [cashFlowData, setCashFlowData] = useState<CashFlowAnalysis | null>(
    null
  );
  const [strategicInsights, setStrategicInsights] =
    useState<StrategicInsights | null>(null);
  const [timePeriod, setTimePeriod] = useState<"month" | "quarter" | "year">(
    "quarter"
  );
  const [refreshing, setRefreshing] = useState(false);

  // AI Suggestions (keeping these as they're UI-related)
  const suggestions = [
    "Analisis performa keuangan keseluruhan",
    "Proyeksi cash flow 6 bulan kedepan",
    "Identifikasi area optimasi biaya",
    "Evaluasi profitabilitas per produk",
    "Analisis trend revenue dan margin",
    "Rekomendasi strategis berbasis AI",
  ];

  const [currentSuggestion, setCurrentSuggestion] = useState(0);
  const [nextSuggestion, setNextSuggestion] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);

  // Auto-rotate suggestions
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

  // Load real financial data
  const loadFinancialData = async (
    period: "month" | "quarter" | "year" = timePeriod
  ) => {
    try {
      // No loading state needed for dummy data
      setError(null);

      // Load all data in parallel for better performance
      const [
        dashboardResponse,
        kpiResponse,
        healthResponse,
        cashFlowResponse,
        insightsResponse,
      ] = await Promise.all([
        strategicFinanceService.getDashboardSummary(period),
        strategicFinanceService.getStrategicKPIs(period),
        strategicFinanceService.getFinancialHealth(period),
        strategicFinanceService.getCashFlowAnalysis(period),
        strategicFinanceService.getStrategicInsights(period),
      ]);

      // Update state with real data
      setDashboardData(dashboardResponse);

      if (kpiResponse.success && kpiResponse.kpis) {
        setKpiData(kpiResponse.kpis);
      }

      if (healthResponse.success && healthResponse.financial_health) {
        setHealthScore(healthResponse.financial_health);
      }

      if (cashFlowResponse.success && cashFlowResponse.cash_flow_analysis) {
        setCashFlowData(cashFlowResponse.cash_flow_analysis);
      }

      if (insightsResponse.success && insightsResponse.strategic_insights) {
        setStrategicInsights(insightsResponse.strategic_insights);
      }
    } catch (err) {
      console.error("Error loading financial data:", err);
      setError("Gagal memuat data keuangan. Silakan coba lagi.");
    } finally {
      setRefreshing(false);
    }
  };

  // Initial data load
  useEffect(() => {
    loadFinancialData();
  }, []);

  // Handle time period change
  const handleTimePeriodChange = (period: "month" | "quarter" | "year") => {
    setTimePeriod(period);
    loadFinancialData(period);
  };

  // Handle refresh
  const handleRefresh = () => {
    setRefreshing(true);
    loadFinancialData();
  };

  // Prepare chart data from real data
  const getRevenueChartData = () => {
    if (!cashFlowData?.monthly_trends) return [];

    return cashFlowData.monthly_trends.map((trend) => ({
      month: new Date(trend.period).toLocaleDateString("id-ID", {
        month: "short",
      }),
      revenue: trend.cash_inflows,
      forecast: trend.cash_inflows * 1.1, // Simple forecast
      expenses: trend.cash_outflows,
    }));
  };

  const getCashFlowChartData = () => {
    if (!cashFlowData?.monthly_trends) return [];

    return cashFlowData.monthly_trends.map((trend) => ({
      month: new Date(trend.period).toLocaleDateString("id-ID", {
        month: "short",
      }),
      operating: trend.net_cash_flow,
      investing: -Math.abs(trend.cash_outflows * 0.1), // Simplified
      financing: trend.cash_outflows * 0.05, // Simplified
    }));
  };

  const getProfitabilityChartData = () => {
    if (!dashboardData?.key_metrics) return [];

    // Simplified profitability data - in real implementation, this would come from API
    return [
      { category: "Pendapatan", revenue: 1000000, cogs: 300000, margin: 70 },
      { category: "Layanan", revenue: 800000, cogs: 200000, margin: 75 },
      { category: "Produk", revenue: 600000, cogs: 250000, margin: 58 },
    ];
  };

  const getExpenseChartData = () => {
    // Simplified expense data - in real implementation, this would come from detailed API
    return [
      {
        category: "Operasional",
        amount: (kpiData?.operational_metrics?.burn_rate ?? 1250000) * 0.4,
        percentage: 40,
        trend: "stable",
      },
      {
        category: "SDM",
        amount: (kpiData?.operational_metrics?.burn_rate ?? 1250000) * 0.3,
        percentage: 30,
        trend: "up",
      },
      {
        category: "Teknologi",
        amount: (kpiData?.operational_metrics?.burn_rate ?? 1250000) * 0.15,
        percentage: 15,
        trend: "stable",
      },
      {
        category: "Pemasaran",
        amount: (kpiData?.operational_metrics?.burn_rate ?? 1250000) * 0.15,
        percentage: 15,
        trend: "down",
      },
    ];
  };

  if (loading && !dashboardData) {
    return (
      <div className="relative z-10 p-6 pl-10">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white">Konsultan Keuangan</h1>
          <p className="text-white/60 text-sm mt-2">
            Penasihat Keuangan Virtual Berbasis AI untuk Keputusan Finansial
            Strategis Anda.
          </p>
        </div>
        <LoadingSpinner message="Loading strategic finance analysis..." />
      </div>
    );
  }

  if (error && !dashboardData) {
    return (
      <div className="relative z-10 p-6 pl-10">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white">Konsultan Keuangan</h1>
          <p className="text-white/60 text-sm mt-2">
            Penasihat Keuangan Virtual Berbasis AI untuk Keputusan Finansial
            Strategis Anda.
          </p>
        </div>
        <ErrorMessage message={error} onRetry={handleRefresh} />
      </div>
    );
  }

  return (
    <div className="relative z-10 p-6 pl-10">
      {/* Header Section */}
      <div className="mb-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold text-white">
              Konsultan Keuangan
            </h1>
            <p className="text-white/60 text-sm mt-2">
              Penasihat Keuangan Virtual Berbasis AI untuk Keputusan Finansial
              Strategis Anda.
            </p>
            <p className="text-white mt-3">
              Dapatkan analisis keuangan tingkat eksekutif, peramalan prediktif,
              dan rekomendasi yang dapat ditindaklanjuti yang didukung oleh Nara
              AI.
            </p>
          </div>

          {/* Time Period Selector & Refresh */}
          <div className="flex items-center space-x-4">
            <select
              value={timePeriod}
              onChange={(e) =>
                handleTimePeriodChange(
                  e.target.value as "month" | "quarter" | "year"
                )
              }
              className="bg-gray-800/40 border border-white/10 rounded-xl px-4 py-2 text-white text-sm"
            >
              <option value="month">Current Month</option>
              <option value="quarter">Current Quarter</option>
              <option value="year">Current Year</option>
            </select>

            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="flex items-center px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl transition-colors disabled:opacity-50"
            >
              <RefreshCw
                className={`w-4 h-4 mr-2 ${refreshing ? "animate-spin" : ""}`}
              />
              <span className="text-white text-sm">Refresh</span>
            </button>
          </div>
        </div>

        {/* AI Search Input */}
        <div className="relative mt-4">
          <Sparkles className="absolute left-3 top-1/2 -translate-y-1/2 text-white w-5 h-5 z-10" />
          <Input
            placeholder=""
            className="pl-10 border rounded-xl bg-gradient-to-r from-gray-800/40 to-gray-700/40 w-full"
          />
          <div className="absolute left-10 top-1/2 -translate-y-1/2 pointer-events-none overflow-hidden w-full pr-12">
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
        </div>
      </div>

      {/* Fun Financial Insights Cards - Individual Cards with Flip */}
      <div className="flex flex-col pt-5">
        <p className="pb-2 text-white text-xl">Informasi Keuangan Kamu</p>
        <p className="pb-6 text-white/70 text-sm">
          Hover kartu untuk informasi detail! 💡
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          {/* Burn Rate Card - Story Style */}
          <div className="group h-48 [perspective:1000px]">
            <div className="relative h-full w-full [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] transition-transform duration-500">
              {/* Front */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-100/80 to-blue-200/60 backdrop-blur-xl border border-white/20 rounded-3xl p-5 [backface-visibility:hidden] cursor-pointer shadow-lg hover:shadow-blue-500/20 transition-shadow duration-300 overflow-hidden">
                <p className="text-white font-semibold text-lg leading-relaxed break-words hyphens-auto">
                  Uang kas 25 juta, pengeluaran harian 283 ribu. Kalau
                  terus-terusan begini, tiga bulan lagi kita bisa pindah ke
                  kasur angin dan makan indomie 🥹. Bukan akhir dunia kok, cuma
                  butuh strategi baru aja!
                </p>
              </div>
              {/* Back */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-200/90 to-blue-300/70 backdrop-blur-xl border border-white/20 rounded-3xl p-4 [backface-visibility:hidden] [transform:rotateY(180deg)] cursor-pointer shadow-lg">
                <div className="text-gray-700 text-xs h-full flex flex-col">
                  <h4 className="font-bold mb-2 text-blue-800">
                    💡 Apa itu Burn Rate & Cash Runway?
                  </h4>
                  <div className="flex-1">
                    <p className="mb-2">
                      <span className="font-semibold">Burn Rate</span> = uang
                      yang kamu &quot;bakar&quot; (habiskan) setiap bulan untuk
                      operasional - gaji, sewa, listrik, marketing, dll.
                    </p>
                    <p className="mb-2">
                      <span className="font-semibold">Cash Runway</span> =
                      berapa lama uang kas kamu bisa bertahan dengan tingkat
                      pembakaran saat ini.
                    </p>
                    <p className="text-xs text-blue-700">
                      Rumus: Total Kas ÷ Burn Rate Bulanan = Runway dalam bulan
                    </p>
                  </div>
                  <button
                    onClick={() =>
                      document
                        .getElementById("cash-flow-chart")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="text-blue-700 underline text-xs mt-2 text-left hover:text-blue-900"
                  >
                    → Lihat detail analisis kas
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Profit Card - Story Style */}
          <div className="group h-48 [perspective:1000px]">
            <div className="relative h-full w-full [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] transition-transform duration-500">
              {/* Front */}
              <div className="absolute inset-0 bg-gradient-to-br from-green-100/80 to-emerald-200/60 backdrop-blur-xl border border-white/20 rounded-3xl p-5 [backface-visibility:hidden] cursor-pointer shadow-lg hover:shadow-green-500/20 transition-shadow duration-300 overflow-hidden">
                <p className="text-white font-semibold text-lg leading-relaxed break-words hyphens-auto">
                  Berdasarkan tren, kita perlu menambah stok Rinse karena lagi
                  naik daun, dan mengurangi stok Mie Enak yang performanya lagi
                  menurun. Dengan begitu, kita bisa mengalihkan modal ke produk
                  yang lebih menguntungkan.
                </p>
              </div>
              {/* Back */}
              <div className="absolute inset-0 bg-gradient-to-br from-green-200/90 to-emerald-300/70 backdrop-blur-xl border border-white/20 rounded-3xl p-4 [backface-visibility:hidden] [transform:rotateY(180deg)] cursor-pointer shadow-lg">
                <div className="text-gray-700 text-xs h-full flex flex-col">
                  <h4 className="font-bold mb-2 text-green-800">
                    💡 Apa itu Net Profit Margin?
                  </h4>
                  <div className="flex-1">
                    <p className="mb-2">
                      <span className="font-semibold">Net Profit Margin</span> =
                      persentase keuntungan bersih dari total penjualan setelah
                      dikurangi semua biaya (COGS, operasional, pajak, dll).
                    </p>
                    <p className="mb-2">
                      Contoh: Revenue Rp 100, setelah semua biaya tersisa Rp 29
                      = margin 29%
                    </p>
                    <p className="text-xs text-green-700">
                      Rumus: (Net Profit ÷ Total Revenue) × 100%
                    </p>
                  </div>
                  <button
                    onClick={() =>
                      document
                        .getElementById("profitability-chart")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="text-green-700 underline text-xs mt-2 text-left hover:text-green-900"
                  >
                    → Lihat breakdown profitabilitas
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Revenue Growth Card - Story Style */}
          <div className="group h-48 [perspective:1000px]">
            <div className="relative h-full w-full [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] transition-transform duration-500">
              {/* Front - Show different scenarios based on growth rate */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange-100/80 to-red-200/60 backdrop-blur-xl border border-white/20 rounded-3xl p-5 [backface-visibility:hidden] cursor-pointer shadow-lg hover:shadow-orange-500/20 transition-shadow duration-300 overflow-hidden">
                <p className="text-white font-semibold text-lg leading-relaxed break-words hyphens-auto">
                  Bulan lalu pendapatan 2 juta, sekarang cuma 1,5 juta. Waduh,
                  ini bukan kabar baik! Ayo kita coba evaluasi lagi! 😰
                </p>
              </div>
              {/* Back */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange-200/90 to-red-300/70 backdrop-blur-xl border border-white/20 rounded-3xl p-4 [backface-visibility:hidden] [transform:rotateY(180deg)] cursor-pointer shadow-lg">
                <div className="text-gray-700 text-xs h-full flex flex-col">
                  <h4 className="font-bold mb-2 text-orange-800">
                    💡 Apa itu Revenue Growth & Sales Momentum?
                  </h4>
                  <div className="flex-1">
                    <p className="mb-2">
                      <span className="font-semibold">Revenue Growth</span> =
                      persentase peningkatan/penurunan penjualan dibanding
                      periode sebelumnya.
                    </p>
                    <p className="mb-2">
                      <span className="font-semibold">Sales Momentum</span> =
                      tren atau arah pergerakan penjualan - naik, turun, atau
                      stagnan.
                    </p>
                    <p className="text-xs text-orange-700">
                      Growth {">"}15% = excellent, 0-15% = steady, {"<"}0% =
                      declining dan perlu investigasi
                    </p>
                  </div>
                  <button
                    onClick={() =>
                      document
                        .getElementById("revenue-chart")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="text-orange-700 underline text-xs mt-2 text-left hover:text-orange-900"
                  >
                    → Lihat trend revenue
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Executive Financial Summary - Dummy Data */}
      <div className="flex flex-col pt-5">
        <p className="pb-4 text-white text-xl">Ringkasan Keuangan Eksekutif</p>
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl p-6 hover:bg-white/10 transition-all duration-300">
          <div className="space-y-4">
            {strategicInsights?.executive_summary ? (
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="text-white font-semibold text-sm">
                    AI Executive Summary
                  </h4>
                  <p className="text-white/80 text-sm mt-1">
                    {strategicInsights.executive_summary}
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="text-white font-semibold text-sm">
                    Financial Performance
                  </h4>
                  <p className="text-white/80 text-sm mt-1">
                    {dashboardData?.success
                      ? `Current revenue growth: ${StrategicFinanceService.formatPercentage(
                          dashboardData.key_metrics.revenue_growth
                        )}. 
                         Profit margin: ${StrategicFinanceService.formatPercentage(
                           dashboardData.key_metrics.profit_margin
                         )}. 
                         Cash runway: ${
                           dashboardData.key_metrics.cash_runway
                         } months.`
                      : "Loading financial performance data..."}
                  </p>
                </div>
              </div>
            )}

            {healthScore && (
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="text-white font-semibold text-sm">
                    Financial Health Score
                  </h4>
                  <p className="text-white/80 text-sm mt-1">
                    Overall health score:{" "}
                    {StrategicFinanceService.formatPercentage(
                      healthScore.overall_score,
                      0
                    )}{" "}
                    (Grade: {healthScore.health_grade}). Risk level:{" "}
                    {healthScore.risk_level}.
                    {healthScore.health_indicators.length > 0 &&
                      healthScore.health_indicators[0].description}
                  </p>
                </div>
              </div>
            )}

            {strategicInsights?.key_findings &&
              strategicInsights.key_findings.length > 0 && (
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-amber-400 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="text-white font-semibold text-sm">
                      Key Insights
                    </h4>
                    <p className="text-white/80 text-sm mt-1">
                      {strategicInsights.key_findings[0].finding}
                    </p>
                  </div>
                </div>
              )}

            {strategicInsights?.recommendations &&
              strategicInsights.recommendations.length > 0 && (
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="text-white font-semibold text-sm">
                      Strategic Recommendation
                    </h4>
                    <p className="text-white/80 text-sm mt-1">
                      {strategicInsights.recommendations[0].recommendation}
                    </p>
                  </div>
                </div>
              )}
          </div>
        </div>
      </div>

      {/* Key Performance Indicators Dashboard - Real Data */}
      <div className="flex flex-col pt-5">
        <p className="pb-4 text-white text-xl">
          Key Performance Indicators (AI-Analyzed)
        </p>

        {/* KPI Cards with Real Data */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Revenue Growth</p>
                <p className="text-white text-2xl font-bold">
                  {kpiData?.revenue_growth?.growth_rate
                    ? StrategicFinanceService.formatPercentage(
                        kpiData.revenue_growth.growth_rate
                      )
                    : dashboardData?.key_metrics?.revenue_growth
                    ? StrategicFinanceService.formatPercentage(
                        dashboardData.key_metrics.revenue_growth
                      )
                    : "Loading..."}
                </p>
                <div className="flex items-center mt-1">
                  {kpiData?.revenue_growth?.growth_trend === "up" ? (
                    <TrendingUp className="w-4 h-4 text-green-400 mr-1" />
                  ) : kpiData?.revenue_growth?.growth_trend === "down" ? (
                    <TrendingDown className="w-4 h-4 text-red-400 mr-1" />
                  ) : (
                    <Activity className="w-4 h-4 text-blue-400 mr-1" />
                  )}
                  <span
                    className={`text-sm ${
                      kpiData?.revenue_growth?.growth_trend === "up"
                        ? "text-green-400"
                        : kpiData?.revenue_growth?.growth_trend === "down"
                        ? "text-red-400"
                        : "text-blue-400"
                    }`}
                  >
                    {kpiData?.revenue_growth?.predicted_next_period
                      ? `Predicted: ${StrategicFinanceService.formatCurrency(
                          kpiData.revenue_growth.predicted_next_period
                        )}`
                      : "AI Analysis"}
                  </span>
                </div>
              </div>
              <Activity className="w-8 h-8 text-blue-400" />
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Net Profit Margin</p>
                <p className="text-white text-2xl font-bold">
                  {kpiData?.profit_margins?.net_margin
                    ? StrategicFinanceService.formatPercentage(
                        kpiData.profit_margins.net_margin
                      )
                    : dashboardData?.key_metrics?.profit_margin
                    ? StrategicFinanceService.formatPercentage(
                        dashboardData.key_metrics.profit_margin
                      )
                    : "Loading..."}
                </p>
                <div className="flex items-center mt-1">
                  <span className="text-green-400 text-xs">
                    {kpiData?.profit_margins
                      ? `Gross: ${StrategicFinanceService.formatPercentage(
                          kpiData.profit_margins.gross_margin
                        )} | Op: ${StrategicFinanceService.formatPercentage(
                          kpiData.profit_margins.operating_margin
                        )}`
                      : "AI Analysis"}
                  </span>
                </div>
              </div>
              <PieChart className="w-8 h-8 text-green-400" />
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Cash Position</p>
                <p className="text-white text-2xl font-bold">
                  {kpiData?.cash_position?.current_cash_balance
                    ? StrategicFinanceService.formatCurrency(
                        kpiData.cash_position.current_cash_balance
                      )
                    : "Loading..."}
                </p>
                <div className="flex items-center mt-1">
                  <span className="text-blue-400 text-sm">
                    {kpiData?.cash_position?.cash_runway_months
                      ? `${kpiData.cash_position.cash_runway_months} months runway`
                      : dashboardData?.key_metrics?.cash_runway
                      ? `${dashboardData.key_metrics.cash_runway} months runway`
                      : "Calculating..."}
                  </span>
                </div>
              </div>
              <DollarSign className="w-8 h-8 text-blue-400" />
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Burn Rate</p>
                <p className="text-white text-2xl font-bold">
                  {kpiData?.operational_metrics?.burn_rate
                    ? StrategicFinanceService.formatCurrency(
                        kpiData.operational_metrics.burn_rate
                      )
                    : dashboardData?.key_metrics?.burn_rate
                    ? StrategicFinanceService.formatCurrency(
                        dashboardData.key_metrics.burn_rate
                      )
                    : "Loading..."}
                </p>
                <div className="flex items-center mt-1">
                  <span className="text-green-400 text-sm">
                    {kpiData?.operational_metrics?.expense_efficiency
                      ? `Efficiency: ${kpiData.operational_metrics.expense_efficiency.toFixed(
                          2
                        )}x`
                      : "AI Analysis"}
                  </span>
                </div>
              </div>
              <Target className="w-8 h-8 text-purple-400" />
            </div>
          </div>
        </div>

        {/* Interactive Financial Charts with Real Data */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Revenue vs Forecast with Real Data */}
          <div
            id="revenue-chart"
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6"
          >
            <h3 className="text-white text-lg font-semibold mb-2">
              Revenue Performance vs AI Forecast
            </h3>
            <p className="text-white/60 text-sm mb-4">
              {kpiData?.revenue_growth?.growth_rate
                ? `Current growth rate: ${StrategicFinanceService.formatPercentage(
                    kpiData.revenue_growth.growth_rate
                  )}`
                : "AI-powered revenue analysis and forecasting"}
            </p>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={getRevenueChartData()}>
                  <defs>
                    <linearGradient
                      id="colorRevenue"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.8} />
                      <stop
                        offset="95%"
                        stopColor="#10B981"
                        stopOpacity={0.1}
                      />
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="month"
                    tick={{ fill: "#9CA3AF", fontSize: 12 }}
                  />
                  <YAxis
                    tick={{ fill: "#9CA3AF", fontSize: 12 }}
                    tickFormatter={(value) =>
                      StrategicFinanceService.formatNumber(value)
                    }
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(0,0,0,0.8)",
                      border: "1px solid rgba(255,255,255,0.2)",
                      borderRadius: "8px",
                    }}
                    formatter={(value, name) => [
                      StrategicFinanceService.formatCurrency(Number(value)),
                      name === "revenue"
                        ? "Actual Revenue"
                        : name === "forecast"
                        ? "AI Forecast"
                        : "Expenses",
                    ]}
                  />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="#10B981"
                    fillOpacity={1}
                    fill="url(#colorRevenue)"
                  />
                  <Line
                    type="monotone"
                    dataKey="forecast"
                    stroke="#F59E0B"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                  />
                  <Bar dataKey="expenses" fill="#EF4444" opacity={0.3} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Cash Flow Analysis with Real Data */}
          <div
            id="cash-flow-chart"
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6"
          >
            <h3 className="text-white text-lg font-semibold mb-2">
              Cash Flow Analysis
            </h3>
            <p className="text-white/60 text-sm mb-4">
              {kpiData?.cash_position?.cash_flow_trend
                ? `Cash flow trend: ${kpiData.cash_position.cash_flow_trend}`
                : "Real-time cash flow monitoring and analysis"}
            </p>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={getCashFlowChartData()}>
                  <XAxis
                    dataKey="month"
                    tick={{ fill: "#9CA3AF", fontSize: 12 }}
                  />
                  <YAxis
                    tick={{ fill: "#9CA3AF", fontSize: 12 }}
                    tickFormatter={(value) =>
                      StrategicFinanceService.formatNumber(value)
                    }
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(0,0,0,0.8)",
                      border: "1px solid rgba(255,255,255,0.2)",
                      borderRadius: "8px",
                    }}
                    formatter={(value, name) => [
                      StrategicFinanceService.formatCurrency(Number(value)),
                      name === "operating"
                        ? "Operating"
                        : name === "investing"
                        ? "Investing"
                        : "Financing",
                    ]}
                  />
                  <Bar dataKey="operating" fill="#10B981" name="operating" />
                  <Bar dataKey="investing" fill="#3B82F6" name="investing" />
                  <Bar dataKey="financing" fill="#8B5CF6" name="financing" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Profitability by Category with Real Data */}
          <div
            id="profitability-chart"
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6"
          >
            <h3 className="text-white text-lg font-semibold mb-2">
              Profitability Analysis by Category
            </h3>
            <p className="text-white/60 text-sm mb-4">
              {kpiData?.profit_margins?.margin_healthy
                ? "Healthy profit margins maintained across categories"
                : "AI-powered profitability analysis"}
            </p>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={getProfitabilityChartData()}>
                  <XAxis
                    dataKey="category"
                    tick={{ fill: "#9CA3AF", fontSize: 12 }}
                  />
                  <YAxis
                    tick={{ fill: "#9CA3AF", fontSize: 12 }}
                    tickFormatter={(value) =>
                      StrategicFinanceService.formatNumber(value)
                    }
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(0,0,0,0.8)",
                      border: "1px solid rgba(255,255,255,0.2)",
                      borderRadius: "8px",
                    }}
                    formatter={(value, name) => [
                      name === "margin"
                        ? `${value}%`
                        : StrategicFinanceService.formatCurrency(Number(value)),
                      name === "revenue"
                        ? "Revenue"
                        : name === "cogs"
                        ? "COGS"
                        : "Margin %",
                    ]}
                  />
                  <Bar dataKey="revenue" fill="#3B82F6" name="revenue" />
                  <Bar dataKey="cogs" fill="#EF4444" name="cogs" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Expense Breakdown Analysis with Real Data */}
          <div
            id="expense-chart"
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6"
          >
            <h3 className="text-white text-lg font-semibold mb-2">
              Peluang Optimasi Biaya
            </h3>
            <p className="text-white/60 text-sm mb-4">
              {kpiData?.operational_metrics?.expense_efficiency
                ? `Expense efficiency ratio: ${kpiData.operational_metrics.expense_efficiency.toFixed(
                    2
                  )}x`
                : "AI identifies cost optimization opportunities"}
            </p>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={getExpenseChartData()} layout="vertical">
                  <XAxis
                    type="number"
                    tick={{ fill: "#9CA3AF", fontSize: 12 }}
                    tickFormatter={(value) =>
                      StrategicFinanceService.formatNumber(value)
                    }
                  />
                  <YAxis
                    dataKey="category"
                    type="category"
                    tick={{ fill: "#9CA3AF", fontSize: 10 }}
                    width={80}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(0,0,0,0.8)",
                      border: "1px solid rgba(255,255,255,0.2)",
                      borderRadius: "8px",
                    }}
                    formatter={(value) => [
                      StrategicFinanceService.formatCurrency(Number(value)),
                      "Amount",
                    ]}
                  />
                  <Bar dataKey="amount">
                    {getExpenseChartData().map((entry, idx) => (
                      <Cell
                        key={`cell-${idx}`}
                        fill={
                          entry.trend === "up"
                            ? "#EF4444"
                            : entry.trend === "down"
                            ? "#10B981"
                            : "#6B7280"
                        }
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* AI-Driven Insights and Recommendations - Real Data */}
        <div className="mt-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
          <h3 className="text-white text-lg font-semibold mb-4">
            AI-Generated Strategic Recommendations
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Key Findings from AI */}
            <div className="space-y-4">
              <h4 className="text-white font-medium flex items-center">
                <Zap className="w-5 h-5 text-yellow-400 mr-2" />
                {strategicInsights?.key_findings
                  ? "AI Key Findings"
                  : "Financial Trends Detected"}
              </h4>
              <div className="space-y-3">
                {strategicInsights?.key_findings
                  ?.slice(0, 3)
                  .map((finding, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <p className="text-white/90 text-sm font-medium">
                          {finding.category}
                        </p>
                        <p className="text-white/70 text-xs">
                          {finding.finding}
                        </p>
                      </div>
                    </div>
                  )) || (
                  <>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <p className="text-white/90 text-sm font-medium">
                          Revenue Performance
                        </p>
                        <p className="text-white/70 text-xs">
                          {kpiData?.revenue_growth?.growth_rate
                            ? `Growth rate of ${StrategicFinanceService.formatPercentage(
                                kpiData.revenue_growth.growth_rate
                              )} with ${
                                kpiData.revenue_growth.growth_trend
                              }ward trend`
                            : "Analyzing revenue performance trends..."}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <p className="text-white/90 text-sm font-medium">
                          Cash Flow Health
                        </p>
                        <p className="text-white/70 text-xs">
                          {kpiData?.cash_position?.cash_runway_months
                            ? `${kpiData.cash_position.cash_runway_months} months of cash runway with ${kpiData.cash_position.cash_flow_trend} trend`
                            : "Monitoring cash flow patterns..."}
                        </p>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Strategic Actions from AI */}
            <div className="space-y-4">
              <h4 className="text-white font-medium flex items-center">
                <Target className="w-5 h-5 text-green-400 mr-2" />
                {strategicInsights?.action_items
                  ? "AI Recommended Actions"
                  : "Strategic Priorities"}
              </h4>
              <div className="space-y-3">
                {strategicInsights?.action_items
                  ?.slice(0, 3)
                  .map((action, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <p className="text-white/90 text-sm font-medium">
                          {action.action}
                        </p>
                        <p className="text-white/70 text-xs">
                          Prioritas:{" "}
                          {action.priority === "high"
                            ? "tinggi"
                            : action.priority === "medium"
                            ? "sedang"
                            : "rendah"}{" "}
                          | Jangka waktu:{" "}
                          {action.timeframe === "immediate"
                            ? "segera"
                            : action.timeframe === "short-term"
                            ? "jangka pendek"
                            : "jangka panjang"}
                        </p>
                      </div>
                    </div>
                  )) || (
                  <>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <p className="text-white/90 text-sm font-medium">
                          Optimize Cash Flow
                        </p>
                        <p className="text-white/70 text-xs">
                          {kpiData?.cash_position?.liquidity_alert
                            ? "URGENT: Address cash flow concerns immediately"
                            : "Monitor cash position and maintain healthy runway"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <p className="text-white/90 text-sm font-medium">
                          Enhance Profitability
                        </p>
                        <p className="text-white/70 text-xs">
                          {kpiData?.profit_margins?.margin_healthy
                            ? "Maintain current healthy profit margins"
                            : "Focus on improving profit margin efficiency"}
                        </p>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Health Score Summary - Dummy Data */}
        <div
          id="health-summary"
          className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
            <div className="flex items-center mb-2">
              <Briefcase className="w-5 h-5 text-blue-400 mr-2" />
              <h4 className="text-white font-semibold">
                Financial Health Score
              </h4>
            </div>
            <p className="text-2xl font-bold text-white">
              {healthScore?.overall_score
                ? `${healthScore.overall_score.toFixed(0)}/100`
                : dashboardData?.health_score?.overall_score
                ? `${dashboardData.health_score.overall_score}/100`
                : "Calculating..."}
            </p>
            <p className="text-white/60 text-sm">
              Grade:{" "}
              {healthScore?.health_grade ||
                dashboardData?.health_score?.health_grade ||
                "N/A"}{" "}
              • Risk:{" "}
              {healthScore?.risk_level ||
                dashboardData?.health_score?.risk_level ||
                "Analyzing..."}
            </p>
            <div className="mt-2 flex items-center">
              <span className="text-green-400 text-xs">
                {healthScore?.health_indicators?.[0]?.status ||
                  "AI-powered assessment"}
              </span>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
            <div className="flex items-center mb-2">
              <AlertCircle className="w-5 h-5 text-amber-400 mr-2" />
              <h4 className="text-white font-semibold">Business Alerts</h4>
            </div>
            <div className="space-y-1">
              {dashboardData?.alerts && dashboardData.alerts.length > 0 ? (
                dashboardData.alerts.slice(0, 2).map((alert, index) => (
                  <p key={index} className="text-white/80 text-xs">
                    {alert}
                  </p>
                ))
              ) : kpiData?.cash_position?.liquidity_alert ? (
                <p className="text-red-400 text-xs">
                  Cash flow attention required
                </p>
              ) : (
                <p className="text-green-400 text-xs">No critical alerts</p>
              )}
            </div>
            <p className="text-white/60 text-xs mt-2">
              {dashboardData?.alerts?.length || 0} active alerts
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
            <div className="flex items-center mb-2">
              <Activity className="w-5 h-5 text-purple-400 mr-2" />
              <h4 className="text-white font-semibold">AI Scenario Planning</h4>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between">
                <span className="text-white/80 text-xs">
                  Current Trajectory
                </span>
                <span className="text-green-400 text-xs">
                  {kpiData?.revenue_growth?.predicted_next_period
                    ? StrategicFinanceService.formatNumber(
                        kpiData.revenue_growth.predicted_next_period
                      )
                    : "Positive"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/80 text-xs">Risk Assessment</span>
                <span
                  className={`text-xs ${
                    healthScore?.risk_level === "low"
                      ? "text-green-400"
                      : healthScore?.risk_level === "moderate"
                      ? "text-yellow-400"
                      : healthScore?.risk_level === "high"
                      ? "text-red-400"
                      : "text-blue-400"
                  }`}
                >
                  {healthScore?.risk_level || "Analyzing..."}
                </span>
              </div>
            </div>
            <p className="text-white/60 text-xs mt-2">
              AI-powered forecasting active
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StrategicFinance;
