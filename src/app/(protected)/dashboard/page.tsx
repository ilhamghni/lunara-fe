"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sparkles, Inbox, MoveUp, Target, Zap } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

// Generate dummy sales data for the last 30 days
const generateSalesData = () => {
  const data: ChartDataItem[] = []; // [line 19] Beri tipe array
  const now = new Date();

for (let i = 29; i >= 0; i--) {
  const date = new Date(now);
  date.setDate(date.getDate() - i);

  // Generate realistic sales data with some trends
  const baseValue = 50000;
  const trend = Math.sin(i * 0.3) * 20000; // Creates ups and downs
  const randomVariation = (Math.random() - 0.5) * 15000;
  const value = Math.max(10000, baseValue + trend + randomVariation);

  data.push({
    date: date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    }),
    fullDate: date.toISOString().split("T")[0],
    revenue: Math.round(value),
    previousRevenue: i === 29 ? value : data[data.length - 1]?.revenue || value,
    growth: 0, // Tambahkan ini
    isGrowing: true, // Tambahkan ini
  });
}

  // Calculate growth for each day
  return data.map((item, index) => ({
    ...item,
    growth: index === 0 ? 0 : item.revenue - data[index - 1].revenue,
    isGrowing: index === 0 ? true : item.revenue >= data[index - 1].revenue,
  }));
};

const salesData = generateSalesData();

interface ChartDataItem {
  date: string;
  fullDate: string;
  revenue: number;
  growth: number;
  isGrowing: boolean;
  previousRevenue: number;
}

interface SalesChartProps {
  data: ChartDataItem[];
}

const SalesChart = ({ data }: SalesChartProps) => {
  // Determine overall trend for the area color
  const totalGrowth = data[data.length - 1]?.revenue - data[0]?.revenue;
  const isOverallGrowing = totalGrowth >= 0;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="w-full h-40">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 10, right: 10, left: 10, bottom: 0 }}
        >
          <defs>
            <linearGradient id="growthGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.1} />
            </linearGradient>
            <linearGradient id="declineGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#EF4444" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#EF4444" stopOpacity={0.1} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="date"
            tick={{ fontSize: 10, fill: "#9CA3AF" }}
            axisLine={{ stroke: "#374151" }}
            tickLine={{ stroke: "#374151" }}
            interval="preserveStartEnd"
          />
          <YAxis
            tick={{ fontSize: 10, fill: "#9CA3AF" }}
            axisLine={{ stroke: "#374151" }}
            tickLine={{ stroke: "#374151" }}
            tickFormatter={(value) => `${Math.round(value / 1000)}K`}
            width={40}
          />
          <Tooltip
            content={({ active, payload, label }) => {
              if (active && payload && payload.length) {
                const data = payload[0].payload;
                return (
                  <div className="bg-black/80 backdrop-blur-sm border border-white/20 rounded-lg p-3 text-white">
                    <p className="text-sm font-medium">{label}</p>
                    <p className="text-lg font-bold">
                      {formatCurrency(data.revenue)}
                    </p>
                    <p
                      className={`text-sm ${
                        data.growth >= 0 ? "text-green-400" : "text-red-400"
                      }`}
                    >
                      {data.growth >= 0 ? "+" : ""}
                      {formatCurrency(data.growth)} vs yesterday
                    </p>
                  </div>
                );
              }
              return null;
            }}
          />
          <Area
            type="monotone"
            dataKey="revenue"
            stroke={isOverallGrowing ? "#3B82F6" : "#EF4444"}
            strokeWidth={2}
            fill={`url(#${isOverallGrowing ? "growth" : "decline"}Gradient)`}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

const Dashboard = () => {
  const suggestions = [
    "Bagaimana penjualan hari ini?",
    "Analisis trend penjualan bulan ini",
    "Berapa total revenue minggu lalu?",
    "Produk mana yang paling laris?",
    "Bandingkan penjualan Q1 vs Q2",
    "Prediksi penjualan bulan depan",
  ];

  const [currentSuggestion, setCurrentSuggestion] = useState(0);
  const [nextSuggestion, setNextSuggestion] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);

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

  return (
    <div className="pl-10">
      <div className="p-4 flex flex-col space-y-4 w-full">
        <div className="flex flex-row items-center justify-between ">
          <div className="flex flex-row items-center space-x-4">
            <h1 className="text-4xl font-bold text-white">Dashboard</h1>
          </div>
          <Button variant="ghost" className="cursor-pointer">
            <Inbox className="cursor-pointer" />
          </Button>
        </div>

        <div>
          <p className="text-xl text-white font-semibold tracking-wide">
            Quick sales insights? Ask Atos now.
          </p>
          <div className="relative mt-2">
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-10 gap-x-10 items-stretch">
          <Link href="/sales-analytics">
            <div className="bg-black/20 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl p-6 hover:bg-black/30 transition-all duration-300 h-full">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-full flex flex-col space-y-4">
                  <h3 className="text-white font-semibold text-xl">
                    Sales Analytics
                  </h3>
                  <p className="text-white/60 text-sm">
                    Revenue trend over the last 30 days
                  </p>
                  <SalesChart data={salesData} />
                </div>
              </div>
            </div>
          </Link>

          <Link href="/strategic-finance">
            <div className="bg-black/20 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl p-6 hover:bg-black/30 transition-all duration-300 h-full">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-full flex flex-col space-y-4">
                  <h3 className="text-white font-semibold text-xl">
                    Strategic Finance
                  </h3>
                  <p className="text-white/60 text-sm">
                    AI-powered financial insights and strategic recommendations
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Key Trends */}
                    <div className="space-y-3">
                      <h4 className="text-white font-medium flex items-center text-sm">
                        <Zap className="w-4 h-4 text-yellow-400 mr-2" />
                        Key Trends
                      </h4>
                      <div className="space-y-2">
                        <div className="flex items-start space-x-2">
                          <div className="w-1.5 h-1.5 bg-green-400 rounded-full mt-1.5 flex-shrink-0"></div>
                          <div>
                            <p className="text-white/90 text-xs font-medium">
                              Revenue Acceleration
                            </p>
                            <p className="text-white/70 text-xs">
                              18.5% growth month-over-month
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start space-x-2">
                          <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5 flex-shrink-0"></div>
                          <div>
                            <p className="text-white/90 text-xs font-medium">
                              Margin Expansion
                            </p>
                            <p className="text-white/70 text-xs">
                              Operating margin improved 3.2%
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Recommended Actions */}
                    <div className="space-y-3">
                      <h4 className="text-white font-medium flex items-center text-sm">
                        <Target className="w-4 h-4 text-green-400 mr-2" />
                        Recommended Actions
                      </h4>
                      <div className="space-y-2">
                        <div className="flex items-start space-x-2">
                          <div className="w-1.5 h-1.5 bg-green-400 rounded-full mt-1.5 flex-shrink-0"></div>
                          <div>
                            <p className="text-white/90 text-xs font-medium">
                              Scale High-Margin Services
                            </p>
                            <p className="text-white/70 text-xs">
                              Focus on Service A (70.3% margin)
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start space-x-2">
                          <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5 flex-shrink-0"></div>
                          <div>
                            <p className="text-white/90 text-xs font-medium">
                              Optimize Personnel Costs
                            </p>
                            <p className="text-white/70 text-xs">
                              Consider automation opportunities
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Link>

          <Link href="/financial-report">
            <div className="bg-black/20 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl p-6 hover:bg-black/30 transition-all duration-300 h-full">
              <div className="flex items-center space-x-3 mb-3">
                <div className="flex flex-col space-y-4">
                  <h3 className="text-white font-semibold text-xl pb-4">
                    Income and Expenses
                  </h3>
                  <p className="text-white/60 text-sm">
                    Your Revenue and Expenses in a glance
                  </p>
                  <div className="flex flex-col space-y-4">
                    <div className="flex flex-col space-y-1">
                      <p className="text-white/60 text-sm">Nett</p>
                      <div className="flex flex-row items-center">
                        <MoveUp className="text-green-500" />
                        <p className="text-green-500 text-3xl"> Rp400.000,00</p>
                      </div>
                    </div>

                    <div className="flex flex-row space-x-4">
                      <div className="flex flex-col space-y-1">
                        <p className="text-white/60 text-sm">Income</p>
                        <p className="text-2xl"> Rp400.000,00</p>
                      </div>
                      <div className="flex flex-col space-y-1">
                        <p className="text-white/60 text-sm">Expense</p>
                        <p className="text-2xl"> Rp400.000,00</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Link>

          <Link href="/ask-atos">
            <div className="bg-black/20 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl p-6 hover:bg-black/30 transition-all duration-300 h-full">
              <div className="flex items-center space-x-3 mb-3">
                <div className="flex flex-col space-y-4">
                  <h3 className="text-white font-semibold text-xl pb-4">
                    FinSense Chat and tools
                  </h3>
                  <p className="text-white/60 text-sm">
                    Ask Atos anything about finance and your business
                  </p>
                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl shadow-2xl p-6 hover:from-blue-400 hover:to-blue-500 transition-all duration-300">
                    <p className="text-white">
                      Hi, it&apos;s Atos 👋 I&apos;m your go-to for easy financial
                      insights and stress-free decisions.
                    </p>
                  </div>
                  <div className="flex flex-row space-x-4">
                    <div className="bg-slate-700/80 backdrop-blur-2xl border border-slate-600/50 rounded-2xl shadow-2xl p-6 hover:bg-slate-600/80 transition-all duration-300 flex-1">
                      <div className="flex flex-col">
                        <p className="text-white font-semibold">FinChoice</p>
                        <p className="text-white/80 text-sm">
                          Smart guide for financial decisions
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
