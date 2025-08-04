"use client";

import { Input } from "@/components/ui/input";
import {
  Sparkles,
  TrendingUp,
  Target,
  Users,
  DollarSign,
  BarChart3,
  Send,
  Loader2,
} from "lucide-react";
import {
  Bar,
  BarChart,
  XAxis,
  AreaChart,
  Area,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";
import React, { useState, useEffect } from "react";
import { analyticsChat } from "@/modules/analytics/api/analyticsChat.api";
import { AnalyticsChatRes } from "@/modules/analytics/types";
import { ChatDynamicChart } from "@/modules/analytics/components/ChatDynamicChart";
import { ChatAnalyticsAnswer } from "@/modules/analytics/components/ChatAnalyticsAnswer";
import { ChatKeyInsights } from "@/modules/analytics/components/ChatKeyInsights";

export const description = "An interactive bar chart";

// Small store sales data
const dailySalesData = [
  { day: "Mon", sales: 850000, customers: 45 },
  { day: "Tue", sales: 920000, customers: 52 },
  { day: "Wed", sales: 680000, customers: 38 },
  { day: "Thu", sales: 1050000, customers: 58 },
  { day: "Fri", sales: 1350000, customers: 72 },
  { day: "Sat", sales: 1850000, customers: 95 },
  { day: "Sun", sales: 1420000, customers: 78 },
];

const productCategoryData = [
  { name: "Food", value: 40, revenue: 3200000 },
  { name: "Beverages", value: 30, revenue: 2400000 },
  { name: "Snacks", value: 20, revenue: 1600000 },
  { name: "Others", value: 10, revenue: 800000 },
];

const hourlyTrafficData = [
  { hour: "08:00", customers: 12, sales: 420000 },
  { hour: "10:00", customers: 18, sales: 680000 },
  { hour: "12:00", customers: 35, sales: 1250000 },
  { hour: "14:00", customers: 28, sales: 980000 },
  { hour: "16:00", customers: 22, sales: 750000 },
  { hour: "18:00", customers: 31, sales: 1100000 },
  { hour: "20:00", customers: 15, sales: 520000 },
];

const topProductsData = [
  { name: "Fried Rice", sold: 45, revenue: 675000 },
  { name: "Iced Tea", sold: 68, revenue: 340000 },
  { name: "Grilled Chicken", sold: 32, revenue: 800000 },
  { name: "Crackers", sold: 58, revenue: 290000 },
];

const weeklyTrendData = [
  { week: "Week 1", revenue: 5200000, target: 5000000 },
  { week: "Week 2", revenue: 5800000, target: 5000000 },
  { week: "Week 3", revenue: 4900000, target: 5000000 },
  { week: "Week 4", revenue: 6200000, target: 5000000 },
];

const monthlyGrowthData = [
  { month: "Jan", growth: 5.2 },
  { month: "Feb", growth: 8.1 },
  { month: "Mar", growth: -2.3 },
  { month: "Apr", growth: 12.5 },
  { month: "May", growth: 15.8 },
  { month: "Jun", growth: 18.2 },
];

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884D8"];

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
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
    <div className="pl-10 p-6 z-10 relative">
      <div className="flex flex-row justify-between items-center mb-8 space-x-4">
        <div className="">
          <h1 className="text-4xl font-bold text-white">Analytics</h1>

          <p className="text-white/60 text-sm mt-2 ">
            Pantau performa penjualan Anda dan dapatkan insight untuk
            mengoptimalkan bisnis Anda.
          </p>

          <p className="text-white mt-3">
            Tanyakan tentang performa produk atau tren penjualan, semua
            dijelaskan oleh Atos AI.
          </p>
        </div>
      </div>
      <form onSubmit={handleSubmit} className="relative mt-2">
        <Sparkles className="absolute left-3 top-1/2 -translate-y-1/2 text-white w-5 h-5 z-10" />
        <Input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder=""
          className="pl-10 pr-12 border rounded-xl bg-gradient-to-r from-gray-800/40 to-gray-700/40 w-full"
          disabled={isLoading}
        />
        {!question && (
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
        )}
        <button
          type="submit"
          disabled={isLoading || !question.trim()}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors disabled:opacity-50"
        >
          {isLoading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <Send className="w-5 h-5" />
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

          {/* Display message for guidance or educational responses */}
          {analyticsResponse.message && (
            <div className="bg-blue-500/10 backdrop-blur-xl border border-blue-500/20 rounded-2xl p-6">
              <p className="text-blue-400">{analyticsResponse.message}</p>
            </div>
          )}
        </div>
      )}

      <div className="flex flex-col pt-8">
        <p className="pb-4 text-white text-xl">Analytics Dashboard</p>

        {/* Key Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Penjualan Hari Ini</p>
                <p className="text-white text-2xl font-bold">Rp 1,850,000</p>
                <div className="flex items-center mt-1">
                  <TrendingUp className="w-4 h-4 text-green-400 mr-1" />
                  <span className="text-green-400 text-sm">+12.5%</span>
                </div>
              </div>
              <DollarSign className="w-8 h-8 text-blue-400" />
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Rata-rata per Transaksi</p>
                <p className="text-white text-2xl font-bold">Rp 19,500</p>
                <div className="flex items-center mt-1">
                  <TrendingUp className="w-4 h-4 text-green-400 mr-1" />
                  <span className="text-green-400 text-sm">+5.8%</span>
                </div>
              </div>
              <Target className="w-8 h-8 text-green-400" />
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Total Pelanggan</p>
                <p className="text-white text-2xl font-bold">95</p>
                <div className="flex items-center mt-1">
                  <TrendingUp className="w-4 h-4 text-green-400 mr-1" />
                  <span className="text-green-400 text-sm">+18.7%</span>
                </div>
              </div>
              <Users className="w-8 h-8 text-purple-400" />
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Barang Terjual</p>
                <p className="text-white text-2xl font-bold">203</p>
                <div className="flex items-center mt-1">
                  <TrendingUp className="w-4 h-4 text-green-400 mr-1" />
                  <span className="text-green-400 text-sm">+15.3%</span>
                </div>
              </div>
              <BarChart3 className="w-8 h-8 text-yellow-400" />
            </div>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Daily Sales Performance */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <h3 className="text-white text-lg font-semibold mb-4">
              Penjualan Harian Minggu Ini
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={dailySalesData}>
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
                    dataKey="day"
                    tick={{ fill: "#9CA3AF", fontSize: 12 }}
                  />
                  <YAxis
                    tick={{ fill: "#9CA3AF", fontSize: 12 }}
                    tickFormatter={(value) => `${value / 1000000}Jt`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(0,0,0,0.8)",
                      border: "1px solid rgba(255,255,255,0.2)",
                      borderRadius: "8px",
                    }}
                    formatter={(value, name) => [
                      name === "sales"
                        ? formatCurrency(Number(value))
                        : `${value} orang`,
                      name === "sales" ? "Penjualan" : "Pelanggan",
                    ]}
                  />
                  <Area
                    type="monotone"
                    dataKey="sales"
                    stroke="#10B981"
                    fillOpacity={1}
                    fill="url(#colorRevenue)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Sales by Category */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <h3 className="text-white text-lg font-semibold mb-4">
              Penjualan berdasarkan Kategori
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={productCategoryData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {productCategoryData.map((_, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(0,0,0,0.8)",
                      border: "1px solid rgba(255,255,255,0.2)",
                      borderRadius: "8px",
                    }}
                    formatter={(value, _, props) => [
                      `${value}%`,
                      `${props.payload.name}: ${formatCurrency(
                        props.payload.revenue
                      )}`,
                    ]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap gap-2 mt-4">
              {productCategoryData.map((item, index) => (
                <div key={item.name} className="flex items-center">
                  <div
                    className={`w-3 h-3 rounded-full mr-2`}
                    style={{ backgroundColor: COLORS[index] }}
                  ></div>
                  <span className="text-white/80 text-sm">{item.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Hourly Traffic Pattern */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <h3 className="text-white text-lg font-semibold mb-4">
              Lalu Lintas Pelanggan per Jam
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={hourlyTrafficData}>
                  <XAxis
                    dataKey="hour"
                    tick={{ fill: "#9CA3AF", fontSize: 12 }}
                  />
                  <YAxis tick={{ fill: "#9CA3AF", fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(0,0,0,0.8)",
                      border: "1px solid rgba(255,255,255,0.2)",
                      borderRadius: "8px",
                    }}
                    formatter={(value, name) => [
                      name === "customers"
                        ? `${value} orang`
                        : formatCurrency(Number(value)),
                      name === "customers" ? "Pelanggan" : "Penjualan",
                    ]}
                  />
                  <Bar dataKey="customers" fill="#3B82F6" name="customers" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Top Selling Products */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <h3 className="text-white text-lg font-semibold mb-4">
              Produk Terlaris
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topProductsData} layout="horizontal">
                  <XAxis
                    type="number"
                    tick={{ fill: "#9CA3AF", fontSize: 12 }}
                  />
                  <YAxis
                    dataKey="name"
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
                    formatter={(value, name) => [
                      name === "sold"
                        ? `${value} unit`
                        : formatCurrency(Number(value)),
                      name === "sold" ? "Terjual" : "Pendapatan",
                    ]}
                  />
                  <Bar dataKey="sold" fill="#10B981" name="sold" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Weekly Performance vs Target */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <h3 className="text-white text-lg font-semibold mb-4">
              Performa Mingguan vs Target
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyTrendData}>
                  <XAxis
                    dataKey="week"
                    tick={{ fill: "#9CA3AF", fontSize: 12 }}
                  />
                  <YAxis
                    tick={{ fill: "#9CA3AF", fontSize: 12 }}
                    tickFormatter={(value) => `${value / 1000000}Jt`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(0,0,0,0.8)",
                      border: "1px solid rgba(255,255,255,0.2)",
                      borderRadius: "8px",
                    }}
                    formatter={(value, name) => [
                      formatCurrency(Number(value)),
                      name === "revenue" ? "Penjualan Aktual" : "Target",
                    ]}
                  />
                  <Bar dataKey="target" fill="#6B7280" name="target" />
                  <Bar dataKey="revenue" fill="#10B981" name="revenue" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Monthly Growth Trend */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <h3 className="text-white text-lg font-semibold mb-4">
              Tren Pertumbuhan Bulanan
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyGrowthData}>
                  <XAxis
                    dataKey="month"
                    tick={{ fill: "#9CA3AF", fontSize: 12 }}
                  />
                  <YAxis
                    tick={{ fill: "#9CA3AF", fontSize: 12 }}
                    tickFormatter={(value) => `${value}%`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(0,0,0,0.8)",
                      border: "1px solid rgba(255,255,255,0.2)",
                      borderRadius: "8px",
                    }}
                    formatter={(value) => [`${value}%`, "Tingkat Pertumbuhan"]}
                  />
                  <Line
                    type="monotone"
                    dataKey="growth"
                    stroke="#3B82F6"
                    strokeWidth={3}
                    dot={{ fill: "#3B82F6", strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Additional Store Metrics */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
            <h4 className="text-white font-semibold mb-2">Jam Sibuk</h4>
            <p className="text-2xl font-bold text-white">12:00 - 14:00</p>
            <p className="text-white/60 text-sm">35 pelanggan per jam</p>
            <div className="mt-2">
              <span className="text-green-400 text-xs">
                Waktu sibuk untuk stok maksimal
              </span>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
            <h4 className="text-white font-semibold mb-2">Produk Teratas</h4>
            <p className="text-2xl font-bold text-white">Es Teh</p>
            <p className="text-white/60 text-sm">68 unit terjual hari ini</p>
            <div className="mt-2">
              <span className="text-blue-400 text-xs">
                Margin keuntungan: 67%
              </span>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
            <h4 className="text-white font-semibold mb-2">Sumber Pelanggan</h4>
            <div className="space-y-1">
              <div className="flex justify-between">
                <span className="text-white/80 text-sm">Pelanggan Tetap</span>
                <span className="text-white text-sm">45%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/80 text-sm">Walk-in</span>
                <span className="text-white text-sm">30%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/80 text-sm">Rujukan</span>
                <span className="text-white text-sm">15%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/80 text-sm">Online</span>
                <span className="text-white text-sm">10%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesAnalytics;
