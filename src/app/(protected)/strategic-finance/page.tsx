"use client";

import { Input } from "@/components/ui/input";
import {
  Sparkles,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  DollarSign,
  PieChart,
  BarChart3,
  Activity,
  Zap,
  Target,
  Users,
  Briefcase,
} from "lucide-react";
import React, { useState, useEffect } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  LineChart,
  Line,
  ComposedChart,
  Cell,
} from "recharts";

// Financial data for AI-powered CFO dashboard
const kpiData = {
  revenueGrowth: { current: 18.5, trend: "up", prediction: 22.3 },
  profitMargin: { gross: 65.2, operating: 28.4, net: 15.8 },
  cashPosition: { balance: 2450000, quickRatio: 1.85, alert: false },
  burnRate: { monthly: -150000, sustainability: 16.3 },
  debtEquity: { ratio: 0.35, risk: "low" },
  cac: 245,
  ltv: 3420,
  ratio: 13.96,
};

const revenueData = [
  { month: "Jan", revenue: 850000, forecast: 820000, expenses: 680000 },
  { month: "Feb", revenue: 920000, forecast: 890000, expenses: 720000 },
  { month: "Mar", revenue: 1050000, forecast: 980000, expenses: 780000 },
  { month: "Apr", revenue: 1150000, forecast: 1100000, expenses: 850000 },
  { month: "May", revenue: 1280000, forecast: 1200000, expenses: 920000 },
  { month: "Jun", revenue: 1420000, forecast: 1350000, expenses: 980000 },
];

const cashFlowData = [
  { month: "Jan", operating: 185000, investing: -45000, financing: 25000 },
  { month: "Feb", operating: 220000, investing: -35000, financing: 0 },
  { month: "Mar", operating: 285000, investing: -55000, financing: -20000 },
  { month: "Apr", operating: 325000, investing: -25000, financing: 15000 },
  { month: "May", operating: 385000, investing: -65000, financing: -30000 },
  { month: "Jun", revenue: 450000, investing: -40000, financing: 0 },
];

const profitabilityData = [
  { category: "Product A", revenue: 580000, cogs: 220000, margin: 62.1 },
  { category: "Product B", revenue: 420000, cogs: 180000, margin: 57.1 },
  { category: "Service A", revenue: 320000, cogs: 95000, margin: 70.3 },
  { category: "Service B", revenue: 180000, cogs: 72000, margin: 60.0 },
];

const expenseData = [
  { category: "Personnel", amount: 1250000, percentage: 45.2, trend: "up" },
  { category: "Technology", amount: 380000, percentage: 13.7, trend: "stable" },
  { category: "Marketing", amount: 420000, percentage: 15.2, trend: "up" },
  { category: "Operations", amount: 320000, percentage: 11.6, trend: "down" },
  {
    category: "Office & Admin",
    amount: 280000,
    percentage: 10.1,
    trend: "stable",
  },
  { category: "Other", amount: 120000, percentage: 4.3, trend: "stable" },
];

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

const StrategicFinance = () => {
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
    <div className="relative z-10 p-6 pl-10">
      <div className="">
        <h1 className="text-4xl font-bold text-white">Strategic Finance</h1>

        <p className="text-white/60 text-sm mt-2 ">
          Your AI-Powered Fractional CFO for Strategic Financial Decisions.
        </p>

        <p className="text-white mt-3">
          Get executive-level financial analysis, predictive forecasting, and
          actionable recommendations powered by Atos AI.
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

      {/* Executive Financial Summary */}
      <div className="flex flex-col pt-5">
        <p className="pb-4 text-white text-xl">Executive Financial Summary</p>
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl p-6 hover:bg-white/10 transition-all duration-300">
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h4 className="text-white font-semibold text-sm">
                  Strong Financial Performance
                </h4>
                <p className="text-white/80 text-sm mt-1">
                  Your company demonstrates robust financial health with{" "}
                  {formatCurrency(7670000)} in total revenue this semester,
                  achieving an impressive 18.5% growth rate. Operating margins
                  remain healthy at 28.4%, indicating efficient cost management
                  and strong pricing power.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h4 className="text-white font-semibold text-sm">
                  Cash Position & Liquidity
                </h4>
                <p className="text-white/80 text-sm mt-1">
                  Current cash balance of{" "}
                  {formatCurrency(kpiData.cashPosition.balance)} provides solid
                  liquidity coverage. Quick ratio of{" "}
                  {kpiData.cashPosition.quickRatio} exceeds industry benchmarks,
                  ensuring operational flexibility and growth investment
                  capacity.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-amber-400 rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h4 className="text-white font-semibold text-sm">
                  Key Growth Opportunities
                </h4>
                <p className="text-white/80 text-sm mt-1">
                  AI analysis identifies Product A and Service A as high-margin
                  performers (62.1% and 70.3% respectively). Personnel costs
                  represent 45.2% of expenses - consider automation investments
                  to optimize this ratio while maintaining growth trajectory.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h4 className="text-white font-semibold text-sm">
                  Strategic Recommendation
                </h4>
                <p className="text-white/80 text-sm mt-1">
                  With excellent CAC:LTV ratio of 1:{kpiData.ratio.toFixed(1)}{" "}
                  and low debt-to-equity of {kpiData.debtEquity.ratio}, you are
                  well-positioned for strategic expansion. Focus on scaling
                  high-margin services while maintaining current operational
                  efficiency.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Performance Indicators Dashboard */}
      <div className="flex flex-col pt-5">
        <p className="pb-4 text-white text-xl">
          Key Performance Indicators (AI-Analyzed)
        </p>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Revenue Growth</p>
                <p className="text-white text-2xl font-bold">
                  {kpiData.revenueGrowth.current}%
                </p>
                <div className="flex items-center mt-1">
                  <TrendingUp className="w-4 h-4 text-green-400 mr-1" />
                  <span className="text-green-400 text-sm">
                    AI Predicts: {kpiData.revenueGrowth.prediction}%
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
                  {kpiData.profitMargin.net}%
                </p>
                <div className="flex items-center mt-1">
                  <span className="text-green-400 text-xs">
                    Gross: {kpiData.profitMargin.gross}% | Op:{" "}
                    {kpiData.profitMargin.operating}%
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
                  {formatCurrency(kpiData.cashPosition.balance)}
                </p>
                <div className="flex items-center mt-1">
                  <span className="text-blue-400 text-sm">
                    Quick Ratio: {kpiData.cashPosition.quickRatio}
                  </span>
                </div>
              </div>
              <DollarSign className="w-8 h-8 text-blue-400" />
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">CAC : LTV Ratio</p>
                <p className="text-white text-2xl font-bold">
                  1:{kpiData.ratio.toFixed(1)}
                </p>
                <div className="flex items-center mt-1">
                  <TrendingUp className="w-4 h-4 text-green-400 mr-1" />
                  <span className="text-green-400 text-sm">
                    Excellent Efficiency
                  </span>
                </div>
              </div>
              <Target className="w-8 h-8 text-purple-400" />
            </div>
          </div>
        </div>

        {/* Interactive Financial Statements */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Revenue vs Forecast with AI Analysis */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <h3 className="text-white text-lg font-semibold mb-2">
              Revenue Performance vs AI Forecast
            </h3>
            <p className="text-white/60 text-sm mb-4">
              AI identifies 8.2% outperformance against predictions
            </p>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={revenueData}>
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
                    tickFormatter={(value) => `${value / 1000000}M`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(0,0,0,0.8)",
                      border: "1px solid rgba(255,255,255,0.2)",
                      borderRadius: "8px",
                    }}
                    formatter={(value, name) => [
                      formatCurrency(Number(value)),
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

          {/* Cash Flow Analysis */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <h3 className="text-white text-lg font-semibold mb-2">
              Cash Flow Analysis
            </h3>
            <p className="text-white/60 text-sm mb-4">
              Operating cash flow shows strong positive trend
            </p>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={cashFlowData}>
                  <XAxis
                    dataKey="month"
                    tick={{ fill: "#9CA3AF", fontSize: 12 }}
                  />
                  <YAxis
                    tick={{ fill: "#9CA3AF", fontSize: 12 }}
                    tickFormatter={(value) => `${value / 1000}K`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(0,0,0,0.8)",
                      border: "1px solid rgba(255,255,255,0.2)",
                      borderRadius: "8px",
                    }}
                    formatter={(value, name) => [
                      formatCurrency(Number(value)),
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

          {/* Profitability by Category */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <h3 className="text-white text-lg font-semibold mb-2">
              Profitability Analysis by Category
            </h3>
            <p className="text-white/60 text-sm mb-4">
              Service A shows highest margin at 70.3%
            </p>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={profitabilityData}>
                  <XAxis
                    dataKey="category"
                    tick={{ fill: "#9CA3AF", fontSize: 12 }}
                  />
                  <YAxis
                    tick={{ fill: "#9CA3AF", fontSize: 12 }}
                    tickFormatter={(value) => `${value / 1000}K`}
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
                        : formatCurrency(Number(value)),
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

          {/* Expense Breakdown Analysis */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <h3 className="text-white text-lg font-semibold mb-2">
              Cost Optimization Opportunities
            </h3>
            <p className="text-white/60 text-sm mb-4">
              AI identifies personnel costs as optimization priority
            </p>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={expenseData} layout="vertical">
                  <XAxis
                    type="number"
                    tick={{ fill: "#9CA3AF", fontSize: 12 }}
                    tickFormatter={(value) => `${value / 1000000}M`}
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
                      formatCurrency(Number(value)),
                      "Amount",
                    ]}
                  />
                  <Bar dataKey="amount">
                    {expenseData.map((entry, idx) => (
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

        {/* AI-Driven Insights and Recommendations */}
        <div className="mt-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
          <h3 className="text-white text-lg font-semibold mb-4">
            AI-Generated Strategic Recommendations
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Trend Analysis */}
            <div className="space-y-4">
              <h4 className="text-white font-medium flex items-center">
                <Zap className="w-5 h-5 text-yellow-400 mr-2" />
                Key Trends Detected
              </h4>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <p className="text-white/90 text-sm font-medium">
                      Revenue Acceleration
                    </p>
                    <p className="text-white/70 text-xs">
                      18.5% growth with consistent month-over-month improvement
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <p className="text-white/90 text-sm font-medium">
                      Margin Expansion
                    </p>
                    <p className="text-white/70 text-xs">
                      Operating margin improved 3.2% vs previous quarter
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-amber-400 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <p className="text-white/90 text-sm font-medium">
                      Cash Flow Strength
                    </p>
                    <p className="text-white/70 text-xs">
                      Operating cash flow outpaces net income by 15%
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Strategic Actions */}
            <div className="space-y-4">
              <h4 className="text-white font-medium flex items-center">
                <Target className="w-5 h-5 text-green-400 mr-2" />
                Recommended Actions
              </h4>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <p className="text-white/90 text-sm font-medium">
                      Scale High-Margin Services
                    </p>
                    <p className="text-white/70 text-xs">
                      Focus investment on Service A (70.3% margin)
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <p className="text-white/90 text-sm font-medium">
                      Optimize Personnel Costs
                    </p>
                    <p className="text-white/70 text-xs">
                      Consider automation to reduce 45.2% personnel expense
                      ratio
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <p className="text-white/90 text-sm font-medium">
                      Strategic Expansion
                    </p>
                    <p className="text-white/70 text-xs">
                      Strong financial position supports geographic expansion
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Predictive Analytics & What-If Scenarios */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
            <div className="flex items-center mb-2">
              <Briefcase className="w-5 h-5 text-blue-400 mr-2" />
              <h4 className="text-white font-semibold">Burn Rate Analysis</h4>
            </div>
            <p className="text-2xl font-bold text-white">
              {formatCurrency(kpiData.burnRate.monthly)}
            </p>
            <p className="text-white/60 text-sm">
              Monthly • {kpiData.burnRate.sustainability} months runway
            </p>
            <div className="mt-2 flex items-center">
              <span className="text-green-400 text-xs">
                Sustainable at current growth rate
              </span>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
            <div className="flex items-center mb-2">
              <AlertCircle className="w-5 h-5 text-amber-400 mr-2" />
              <h4 className="text-white font-semibold">Debt-to-Equity Ratio</h4>
            </div>
            <p className="text-2xl font-bold text-white">
              {kpiData.debtEquity.ratio}
            </p>
            <p className="text-white/60 text-sm">
              Low financial risk • Industry avg: 0.8
            </p>
            <div className="mt-2 flex items-center">
              <span className="text-green-400 text-xs">
                Excellent leverage position
              </span>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
            <div className="flex items-center mb-2">
              <Activity className="w-5 h-5 text-purple-400 mr-2" />
              <h4 className="text-white font-semibold">AI Scenario Planning</h4>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between">
                <span className="text-white/80 text-xs">10% Revenue ↑</span>
                <span className="text-green-400 text-xs">
                  +{formatCurrency(152000)} profit
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/80 text-xs">5% Cost ↓</span>
                <span className="text-green-400 text-xs">
                  +{formatCurrency(138000)} margin
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/80 text-xs">New Market Entry</span>
                <span className="text-blue-400 text-xs">
                  +{formatCurrency(280000)} potential
                </span>
              </div>
              <p className="text-white/60 text-xs mt-2">
                Click to explore detailed scenarios
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StrategicFinance;
