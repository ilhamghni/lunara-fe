"use client";

import { Input } from "@/components/ui/input";
import { Sparkles, TrendingUp, TrendingDown, Target, Users, DollarSign, BarChart3 } from "lucide-react";
import { 
  Bar, 
  BarChart, 
  CartesianGrid, 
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
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import React, { useState, useEffect } from "react";

export const description = "An interactive bar chart";

const chartData = [
  { date: "2024-04-01", food: 222, drink: 150 },
  { date: "2024-04-02", food: 97,  drink: 180 },
  { date: "2024-04-03", food: 167, drink: 120 },
  { date: "2024-04-04", food: 242, drink: 260 },
  { date: "2024-04-05", food: 373, drink: 290 },
  { date: "2024-04-06", food: 301, drink: 340 },
  { date: "2024-04-07", food: 245, drink: 180 },
  { date: "2024-04-08", food: 409, drink: 320 },
  { date: "2024-04-09", food: 59,  drink: 110 },
  { date: "2024-04-10", food: 261, drink: 190 },
  { date: "2024-04-11", food: 327, drink: 350 },
  { date: "2024-04-12", food: 292, drink: 210 },
  { date: "2024-04-13", food: 342, drink: 380 },
  { date: "2024-04-14", food: 137, drink: 220 },
  { date: "2024-04-15", food: 120, drink: 170 },
  { date: "2024-04-16", food: 138, drink: 190 },
  { date: "2024-04-17", food: 446, drink: 360 },
  { date: "2024-04-18", food: 364, drink: 410 },
  { date: "2024-04-19", food: 243, drink: 180 },
  { date: "2024-04-20", food: 89,  drink: 150 },
  { date: "2024-04-21", food: 137, drink: 200 },
  { date: "2024-04-22", food: 224, drink: 170 },
  { date: "2024-04-23", food: 138, drink: 230 },
  { date: "2024-04-24", food: 387, drink: 290 },
  { date: "2024-04-25", food: 215, drink: 250 },
  { date: "2024-04-26", food: 75,  drink: 130 },
  { date: "2024-04-27", food: 383, drink: 420 },
  { date: "2024-04-28", food: 122, drink: 180 },
  { date: "2024-04-29", food: 315, drink: 240 },
  { date: "2024-04-30", food: 454, drink: 380 },
  { date: "2024-05-01", food: 165, drink: 220 },
  { date: "2024-05-02", food: 293, drink: 310 },
  { date: "2024-05-03", food: 247, drink: 190 },
  { date: "2024-05-04", food: 385, drink: 420 },
  { date: "2024-05-05", food: 481, drink: 390 },
  { date: "2024-05-06", food: 498, drink: 520 },
  { date: "2024-05-07", food: 388, drink: 300 },
  { date: "2024-05-08", food: 149, drink: 210 },
  { date: "2024-05-09", food: 227, drink: 180 },
  { date: "2024-05-10", food: 293, drink: 330 },
  { date: "2024-05-11", food: 335, drink: 270 },
  { date: "2024-05-12", food: 197, drink: 240 },
  { date: "2024-05-13", food: 197, drink: 160 },
  { date: "2024-05-14", food: 448, drink: 490 },
  { date: "2024-05-15", food: 473, drink: 380 },
  { date: "2024-05-16", food: 338, drink: 400 },
  { date: "2024-05-17", food: 499, drink: 420 },
  { date: "2024-05-18", food: 315, drink: 350 },
  { date: "2024-05-19", food: 235, drink: 180 },
  { date: "2024-05-20", food: 177, drink: 230 },
  { date: "2024-05-21", food: 82,  drink: 140 },
  { date: "2024-05-22", food: 81,  drink: 120 },
  { date: "2024-05-23", food: 252, drink: 290 },
  { date: "2024-05-24", food: 294, drink: 220 },
  { date: "2024-05-25", food: 201, drink: 250 },
  { date: "2024-05-26", food: 213, drink: 170 },
  { date: "2024-05-27", food: 420, drink: 460 },
  { date: "2024-05-28", food: 233, drink: 190 },
  { date: "2024-05-29", food: 78,  drink: 130 },
  { date: "2024-05-30", food: 340, drink: 280 },
  { date: "2024-05-31", food: 178, drink: 230 },
  { date: "2024-06-01", food: 178, drink: 200 },
  { date: "2024-06-02", food: 470, drink: 410 },
  { date: "2024-06-03", food: 103, drink: 160 },
  { date: "2024-06-04", food: 439, drink: 380 },
  { date: "2024-06-05", food: 88,  drink: 140 },
  { date: "2024-06-06", food: 294, drink: 250 },
  { date: "2024-06-07", food: 323, drink: 370 },
  { date: "2024-06-08", food: 385, drink: 320 },
  { date: "2024-06-09", food: 438, drink: 480 },
  { date: "2024-06-10", food: 155, drink: 200 },
  { date: "2024-06-11", food: 92,  drink: 150 },
  { date: "2024-06-12", food: 492, drink: 420 },
  { date: "2024-06-13", food: 81,  drink: 130 },
  { date: "2024-06-14", food: 426, drink: 380 },
  { date: "2024-06-15", food: 307, drink: 350 },
  { date: "2024-06-16", food: 371, drink: 310 },
  { date: "2024-06-17", food: 475, drink: 520 },
  { date: "2024-06-18", food: 107, drink: 170 },
  { date: "2024-06-19", food: 341, drink: 290 },
  { date: "2024-06-20", food: 408, drink: 450 },
  { date: "2024-06-21", food: 169, drink: 210 },
  { date: "2024-06-22", food: 317, drink: 270 },
  { date: "2024-06-23", food: 480, drink: 530 },
  { date: "2024-06-24", food: 132, drink: 180 },
  { date: "2024-06-25", food: 141, drink: 190 },
  { date: "2024-06-26", food: 434, drink: 380 },
  { date: "2024-06-27", food: 448, drink: 490 },
  { date: "2024-06-28", food: 149, drink: 200 },
  { date: "2024-06-29", food: 103, drink: 160 },
  { date: "2024-06-30", food: 446, drink: 400 },

  
];

// Small store sales data
const dailySalesData = [
  { day: 'Mon', sales: 850000, customers: 45 },
  { day: 'Tue', sales: 920000, customers: 52 },
  { day: 'Wed', sales: 680000, customers: 38 },
  { day: 'Thu', sales: 1050000, customers: 58 },
  { day: 'Fri', sales: 1350000, customers: 72 },
  { day: 'Sat', sales: 1850000, customers: 95 },
  { day: 'Sun', sales: 1420000, customers: 78 },
];

const productCategoryData = [
  { name: 'Food', value: 40, revenue: 3200000 },
  { name: 'Beverages', value: 30, revenue: 2400000 },
  { name: 'Snacks', value: 20, revenue: 1600000 },
  { name: 'Others', value: 10, revenue: 800000 },
];

const hourlyTrafficData = [
  { hour: '08:00', customers: 12, sales: 420000 },
  { hour: '10:00', customers: 18, sales: 680000 },
  { hour: '12:00', customers: 35, sales: 1250000 },
  { hour: '14:00', customers: 28, sales: 980000 },
  { hour: '16:00', customers: 22, sales: 750000 },
  { hour: '18:00', customers: 31, sales: 1100000 },
  { hour: '20:00', customers: 15, sales: 520000 },
];

const topProductsData = [
  { name: 'Fried Rice', sold: 45, revenue: 675000 },
  { name: 'Iced Tea', sold: 68, revenue: 340000 },
  { name: 'Grilled Chicken', sold: 32, revenue: 800000 },
  { name: 'Crackers', sold: 58, revenue: 290000 },
];

const weeklyTrendData = [
  { week: 'Week 1', revenue: 5200000, target: 5000000 },
  { week: 'Week 2', revenue: 5800000, target: 5000000 },
  { week: 'Week 3', revenue: 4900000, target: 5000000 },
  { week: 'Week 4', revenue: 6200000, target: 5000000 },
];

const monthlyGrowthData = [
  { month: 'Jan', growth: 5.2 },
  { month: 'Feb', growth: 8.1 },
  { month: 'Mar', growth: -2.3 },
  { month: 'Apr', growth: 12.5 },
  { month: 'May', growth: 15.8 },
  { month: 'Jun', growth: 18.2 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

type ChartKey = "food" | "drink";

const chartConfig: Record<ChartKey, { label: string; color: string }>  = {
  food: {
    label: "Food",
    color: "#2563eb",
  },
  drink: {
    label: "Drink",
    color: "#60a5fa",
  },
} satisfies ChartConfig;

const SalesAnalytics = () => {
  const suggestions = [
    "How are today's sales performing?",
    "Which products are selling best?",
    "What time do most customers visit?",
    "Compare this week's sales vs target",
    "Analyze top product categories",
    "Predict tomorrow's sales"
  ];

  const [currentSuggestion, setCurrentSuggestion] = useState(0);
  const [nextSuggestion, setNextSuggestion] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);
  const [activeChart, setActiveChart] =
    React.useState<keyof typeof chartConfig>("food");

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

  const total = React.useMemo(
    () => ({
      food: chartData.reduce((acc, curr) => acc + curr.food, 0),
      drink: chartData.reduce((acc, curr) => acc + curr.drink, 0),
    }),
    []
  );

  return (
    <div className="pl-10 p-6 z-10 relative">
      <div className="flex flex-row justify-between items-center mb-8 space-x-4">
        <div className="">
          <h1 className="text-4xl font-bold text-white">Store Sales Analytics</h1>

          <p className="text-white/60 text-sm mt-2 ">
            Monitor your daily sales performance and get insights to optimize your store business
          </p>

          <p className="text-white mt-3">
            Ask about sales performance, best products, or customer trends - all explained by Atos AI.
          </p>
        </div>
      </div>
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
                isAnimating ? 'transform -translate-y-6 opacity-0' : 'transform translate-y-0 opacity-100'
              }`}
            >
              {suggestions[currentSuggestion]}
            </div>
            <div 
              className={`absolute top-0 left-0 text-gray-400 text-sm whitespace-nowrap transition-all duration-500 ease-in-out ${
                isAnimating ? 'transform translate-y-0 opacity-100' : 'transform translate-y-6 opacity-0'
              }`}
            >
              {suggestions[nextSuggestion]}
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col pt-5">
        <p className="pb-4 text-white text-xl">Sales Analytics Dashboard</p>
        
        {/* Key Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Today's Sales</p>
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
                <p className="text-white/60 text-sm">Average per Transaction</p>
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
                <p className="text-white/60 text-sm">Total Customers</p>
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
                <p className="text-white/60 text-sm">Items Sold</p>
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
            <h3 className="text-white text-lg font-semibold mb-4">Daily Sales This Week</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={dailySalesData}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0.1}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" tick={{ fill: '#9CA3AF', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#9CA3AF', fontSize: 12 }} tickFormatter={(value) => `${value/1000000}Jt`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '8px' }}
                    formatter={(value, name) => [name === 'sales' ? formatCurrency(Number(value)) : `${value} people`, name === 'sales' ? 'Sales' : 'Customers']}
                  />
                  <Area type="monotone" dataKey="sales" stroke="#10B981" fillOpacity={1} fill="url(#colorRevenue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Sales by Category */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <h3 className="text-white text-lg font-semibold mb-4">Sales by Category</h3>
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
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '8px' }}
                    formatter={(value, _, props) => [`${value}%`, `${props.payload.name}: ${formatCurrency(props.payload.revenue)}`]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap gap-2 mt-4">
              {productCategoryData.map((item, index) => (
                <div key={item.name} className="flex items-center">
                  <div className={`w-3 h-3 rounded-full mr-2`} style={{ backgroundColor: COLORS[index] }}></div>
                  <span className="text-white/80 text-sm">{item.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Hourly Traffic Pattern */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <h3 className="text-white text-lg font-semibold mb-4">Hourly Customer Traffic</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={hourlyTrafficData}>
                  <XAxis dataKey="hour" tick={{ fill: '#9CA3AF', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#9CA3AF', fontSize: 12 }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '8px' }}
                    formatter={(value, name) => [name === 'customers' ? `${value} people` : formatCurrency(Number(value)), name === 'customers' ? 'Customers' : 'Sales']}
                  />
                  <Bar dataKey="customers" fill="#3B82F6" name="customers" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Top Selling Products */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <h3 className="text-white text-lg font-semibold mb-4">Top Selling Products</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topProductsData} layout="horizontal">
                  <XAxis type="number" tick={{ fill: '#9CA3AF', fontSize: 12 }} />
                  <YAxis dataKey="name" type="category" tick={{ fill: '#9CA3AF', fontSize: 10 }} width={80} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '8px' }}
                    formatter={(value, name) => [name === 'sold' ? `${value} units` : formatCurrency(Number(value)), name === 'sold' ? 'Sold' : 'Revenue']}
                  />
                  <Bar dataKey="sold" fill="#10B981" name="sold" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Weekly Performance vs Target */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <h3 className="text-white text-lg font-semibold mb-4">Weekly Performance vs Target</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyTrendData}>
                  <XAxis dataKey="week" tick={{ fill: '#9CA3AF', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#9CA3AF', fontSize: 12 }} tickFormatter={(value) => `${value/1000000}Jt`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '8px' }}
                    formatter={(value, name) => [formatCurrency(Number(value)), name === 'revenue' ? 'Actual Sales' : 'Target']}
                  />
                  <Bar dataKey="target" fill="#6B7280" name="target" />
                  <Bar dataKey="revenue" fill="#10B981" name="revenue" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Monthly Growth Trend */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <h3 className="text-white text-lg font-semibold mb-4">Monthly Growth Trend</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyGrowthData}>
                  <XAxis dataKey="month" tick={{ fill: '#9CA3AF', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#9CA3AF', fontSize: 12 }} tickFormatter={(value) => `${value}%`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '8px' }}
                    formatter={(value) => [`${value}%`, 'Growth Rate']}
                  />
                  <Line type="monotone" dataKey="growth" stroke="#3B82F6" strokeWidth={3} dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Additional Store Metrics */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
            <h4 className="text-white font-semibold mb-2">Peak Hours</h4>
            <p className="text-2xl font-bold text-white">12:00 - 14:00</p>
            <p className="text-white/60 text-sm">35 customers per hour</p>
            <div className="mt-2">
              <span className="text-green-400 text-xs">Peak time for maximum stock</span>
            </div>
          </div>
          
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
            <h4 className="text-white font-semibold mb-2">Top Product</h4>
            <p className="text-2xl font-bold text-white">Iced Tea</p>
            <p className="text-white/60 text-sm">68 units sold today</p>
            <div className="mt-2">
              <span className="text-blue-400 text-xs">Profit margin: 67%</span>
            </div>
          </div>
          
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
            <h4 className="text-white font-semibold mb-2">Customer Sources</h4>
            <div className="space-y-1">
              <div className="flex justify-between">
                <span className="text-white/80 text-sm">Regular Customers</span>
                <span className="text-white text-sm">45%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/80 text-sm">Walk-in</span>
                <span className="text-white text-sm">30%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/80 text-sm">Referral</span>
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
