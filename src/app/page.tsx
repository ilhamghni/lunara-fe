"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

import { useAuth } from "@/modules/auth/context/AuthContext";
import { User, LogOut, LayoutDashboard } from "lucide-react";

import {
  Sparkles,
  TrendingUp,
  Brain,
  MessageCircle,
  Shield,
  Eye,
  CheckCircle,
  BarChart3,
  Menu,
  X,
  Target,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import Image from "next/image";
import logo from "@/modules/ui/assets/chrematos_logo.png";

// Types
interface ChartDataItem {
  day: string;
  revenue: number;
  growth: number;
  isGrowing: boolean;
}

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  gradient: string;
}

// Components
const SalesChart: React.FC<{ data: ChartDataItem[] }> = ({ data }) => {
  // Determine overall trend for the area color
  const totalGrowth = data[data.length - 1]?.revenue - data[0]?.revenue;
  const isOverallGrowing = totalGrowth >= 0;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="w-full h-32">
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
            dataKey="day"
            tick={{ fontSize: 10, fill: "#9CA3AF" }}
            axisLine={{ stroke: "#374151" }}
            tickLine={{ stroke: "#374151" }}
            interval="preserveStartEnd"
          />
          <YAxis
            tick={{ fontSize: 10, fill: "#9CA3AF" }}
            axisLine={{ stroke: "#374151" }}
            tickLine={{ stroke: "#374151" }}
            tickFormatter={(value) => `$${Math.round(value / 1000)}K`}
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

const FeatureCard: React.FC<FeatureCardProps> = ({
  icon,
  title,
  description,
  gradient,
}) => {
  return (
    <div className="bg-black/20 backdrop-blur-2xl border border-white/10 rounded-2xl p-8 hover:bg-black/30 transition-all duration-300 transform hover:-translate-y-2">
      <div
        className={`w-12 h-12 bg-gradient-to-r ${gradient} rounded-xl flex items-center justify-center mb-6`}
      >
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-white mb-3">{title}</h3>
      <p className="text-white/70">{description}</p>
    </div>
  );
};

const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-black/30" : "bg-black/20"
      } backdrop-blur-2xl border-b border-white/10`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">C</span>
            </div>
            <span className="text-white font-bold text-xl">Chrematos</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#features"
              className="text-white/80 hover:text-white transition-colors"
            >
              Features
            </a>
            <a
              href="#analytics"
              className="text-white/80 hover:text-white transition-colors"
            >
              Analytics
            </a>
            <a
              href="#ai"
              className="text-white/80 hover:text-white transition-colors"
            >
              AI Assistant
            </a>
            {user ? (
              <>
                <Link
                  href="/dashboard"
                  className="flex items-center px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white transition"
                >
                  <LayoutDashboard className="w-4 h-4 mr-1" />
                  Dashboard
                </Link>
                <span className="flex items-center space-x-2 text-white/80 px-2">
                  <User className="w-5 h-5" />
                  <span className="hidden sm:inline">{user.email}</span>
                </span>
                <button
                  onClick={logout}
                  className="flex items-center px-3 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white transition ml-2"
                >
                  <LogOut className="w-4 h-4 mr-1" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/auth/register"
                  className="px-4 py-2 rounded-xl bg-gray-200 hover:bg-gray-300 text-gray-800 transition"
                >
                  Coba Sekarang
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-black/40 backdrop-blur-2xl border-t border-white/10 py-4">
            <div className="flex flex-col space-y-4 px-4">
              <a
                href="#features"
                className="text-white/80 hover:text-white transition-colors"
              >
                Features
              </a>
              <a
                href="#analytics"
                className="text-white/80 hover:text-white transition-colors"
              >
                Analytics
              </a>
              <a
                href="#ai"
                className="text-white/80 hover:text-white transition-colors"
              >
                AI Assistant
              </a>
              {user ? (
                <>
                  <Link
                    href="/dashboard"
                    className="flex items-center px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white transition"
                  >
                    <LayoutDashboard className="w-4 h-4 mr-1" />
                    Dashboard
                  </Link>
                  <span className="flex items-center space-x-2 text-white/80 px-2">
                    <User className="w-5 h-5" />
                    <span>{user.email}</span>
                  </span>
                  <button
                    onClick={logout}
                    className="flex items-center px-3 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white transition mt-2"
                  >
                    <LogOut className="w-4 h-4 mr-1" />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/auth/login"
                    className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white transition"
                  >
                    Login
                  </Link>
                  <Link
                    href="/auth/register"
                    className="px-4 py-2 rounded-xl bg-gray-200 hover:bg-gray-300 text-gray-800 transition"
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

const HeroSection: React.FC = () => {
  const chartData: ChartDataItem[] = [
    { day: "Mon", revenue: 12000, growth: 0, isGrowing: true },
    { day: "Tue", revenue: 18000, growth: 6000, isGrowing: true },
    { day: "Wed", revenue: 9500, growth: -8500, isGrowing: false },
    { day: "Thu", revenue: 22000, growth: 12500, isGrowing: true },
    { day: "Fri", revenue: 16000, growth: -6000, isGrowing: false },
    { day: "Sat", revenue: 29000, growth: 13000, isGrowing: true },
    { day: "Sun", revenue: 24000, growth: -5000, isGrowing: false },
  ];

  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight">
                Automate Your{" "}
                <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
                  Business Finance
                </span>{" "}
                with AI
              </h1>
              <p className="text-xl text-white/70">
                Chrematos revolutionizes business finance management with
                automated recording, intelligent analytics, and AI-powered
                insights to drive your business forward.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/dashboard"
                className="bg-gradient-to-r from-blue-500 to-blue-600 backdrop-blur-2xl text-white px-8 py-4 rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all text-lg font-semibold"
              >
                Start Free Trial
              </Link>
              <Link
                href="/dashboard"
                className="bg-black/20 backdrop-blur-2xl border border-white/10 text-white px-8 py-4 rounded-xl hover:bg-black/30 transition-all text-lg font-semibold"
              >
                Watch Demo
              </Link>
            </div>

            <div className="flex items-center space-x-6 text-white/60">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                <span>No Credit Card Required</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                <span>14-Day Free Trial</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-black/20 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 transform hover:scale-105 transition-transform duration-300">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-white font-semibold text-lg">
                    Revenue Analytics
                  </h3>
                  <div className="text-green-400 text-sm">+23.5%</div>
                </div>

                <SalesChart data={chartData} />

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-black/20 backdrop-blur-2xl border border-white/10 rounded-xl p-4">
                    <div className="text-white/60 text-sm">Total Revenue</div>
                    <div className="text-white text-xl font-bold">$127,450</div>
                  </div>
                  <div className="bg-black/20 backdrop-blur-2xl border border-white/10 rounded-xl p-4">
                    <div className="text-white/60 text-sm">Growth Rate</div>
                    <div className="text-green-400 text-xl font-bold">
                      +23.5%
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating AI Badge */}
            <div className="absolute -top-4 -right-4 bg-black/20 backdrop-blur-2xl border border-white/10 rounded-full p-3">
              <div className="relative">
                <div className="absolute inset-0 bg-blue-500 rounded-full animate-ping opacity-30"></div>
                <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">AI </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: <CheckCircle className="w-6 h-6 text-white" />,
      title: "Automated Recording",
      description:
        "Automatically capture and categorize all your business transactions in real-time without manual input.",
      gradient: "from-green-500 to-green-600",
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-white" />,
      title: "Smart Analytics",
      description:
        "Interactive charts and reports that transform your financial data into actionable business insights.",
      gradient: "from-blue-500 to-blue-600",
    },
    {
      icon: <Brain className="w-6 h-6 text-white" />,
      title: "AI Business Advisor",
      description:
        "Get intelligent recommendations and financial advice tailored to your business performance and goals.",
      gradient: "from-purple-500 to-purple-600",
    },
    {
      icon: <MessageCircle className="w-6 h-6 text-white" />,
      title: "Smart Chatbot",
      description:
        "24/7 AI-powered business assistant to answer questions and provide instant financial insights.",
      gradient: "from-orange-500 to-orange-600",
    },
    {
      icon: <Eye className="w-6 h-6 text-white" />,
      title: "Real-time Monitoring",
      description:
        "Monitor your business performance in real-time with instant alerts and notifications.",
      gradient: "from-red-500 to-red-600",
    },
    // {
    //   icon: <Shield className="w-6 h-6 text-white" />,
    //   title: "Secure & Compliant",
    //   description: "Bank-level security with full compliance to financial regulations and data protection standards.",
    //   gradient: "from-teal-500 to-teal-600"
    // }
    {
      icon: <Target className="w-6 h-6 text-white" />,
      title: "AI Strategy Planner",
      description:
        "Receive strategic business action plans powered by AI based on your financial performance and goals.",
      gradient: "from-pink-500 to-pink-600",
    },
  ];

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl font-bold text-white">Powerful Features</h2>
          <p className="text-xl text-white/70">
            Everything you need to manage your business finances efficiently
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              gradient={feature.gradient}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const CTASection: React.FC = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <div className="bg-black/20 backdrop-blur-2xl border border-white/10 rounded-3xl p-12 space-y-8">
          <h2 className="text-4xl font-bold text-white">
            Ready to Transform Your Business Finance?
          </h2>
          <p className="text-xl text-white/70">
            Join thousands of businesses already using Chrematos to automate
            their financial management and make smarter decisions with
            AI-powered insights.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/dashboard"
              className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-8 py-4 rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all text-lg font-semibold"
            >
              Start Your Free Trial
            </Link>
            <Link
              href="/dashboard"
              className="bg-black/20 backdrop-blur-2xl border border-white/10 text-white px-8 py-4 rounded-xl hover:bg-black/30 transition-all text-lg font-semibold"
            >
              Schedule Demo
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-black/20 backdrop-blur-2xl border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">C</span>
            </div>
            <span className="text-white font-bold text-xl">Chrematos</span>
          </Link>
          <div className="flex items-center space-x-8">
            <Link
              href="#"
              className="text-white/60 hover:text-white transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="#"
              className="text-white/60 hover:text-white transition-colors"
            >
              Terms
            </Link>
            <Link
              href="#"
              className="text-white/60 hover:text-white transition-colors"
            >
              Support
            </Link>
            <Link
              href="#"
              className="text-white/60 hover:text-white transition-colors"
            >
              Contact
            </Link>
          </div>
          <div className="text-white/60 text-sm">
            © 2024 Chrematos. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

// Main Landing Page Component
const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700">
      <Navigation />
      <HeroSection />
      <FeaturesSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default LandingPage;
