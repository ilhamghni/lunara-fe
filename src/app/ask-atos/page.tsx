import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  MessageSquare,
  TrendingUp,
  Calculator,
  PieChart,
  Send,
  Sparkles,
} from "lucide-react";

const AskAtos = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-gradient-to-tr from-blue-800/10 via-transparent to-indigo-800/10"></div>
      <div className="absolute top-40 left-40 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-indigo-500/5 rounded-full blur-3xl"></div>

      <div className="relative z-10 p-6">
        {/* Header */}
        <div className="flex flex-row justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white">FinSense Chat</h1>

            <p className="text-white/60 text-sm mt-1">
              Your advanced AI financial partner: Offering smart tools and a
              second brain to amplify your insights
            </p>
          </div>

          <div className="flex space-x-3">
            <Button
              variant="ghost"
              className="bg-white/10 backdrop-blur-xl border border-white/20 text-white hover:bg-white/20 transition-all duration-200"
            >
              Tools Library
            </Button>
            <Button
              variant="ghost"
              className="bg-white/10 backdrop-blur-xl border border-white/20 text-white hover:bg-white/20 transition-all duration-200"
            >
              Chat History
            </Button>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto">
          {/* Welcome Section */}
          <div className="text-center mb-12">
            <h2 className="text-5xl font-bold text-white mb-4">
              Hi, its Atos <span className="text-4xl">👋</span>
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Im your go-to for easy financial insights and stress-free
              decisions.
            </p>
          </div>

          {/* Feature Cards */}
          <div className="flex flex-row justify-center space-x-6 mb-12">
            {/* FinChoice Card 1 */}
            <div className="bg-black/20 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl p-6 hover:bg-black/30 transition-all duration-300 w-64">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-10 h-10 bg-red-500/20 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-red-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold">FinChoice</h3>
                  <p className="text-white/60 text-sm">
                    Smart guide for financial decisions
                  </p>
                </div>
              </div>
            </div>

            {/* FinChoice Card 2 */}
            <div className="bg-black/20 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl p-6 hover:bg-black/30 transition-all duration-300 w-64">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-10 h-10 bg-yellow-500/20 rounded-xl flex items-center justify-center">
                  <PieChart className="w-5 h-5 text-yellow-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold">FinChoice</h3>
                  <p className="text-white/60 text-sm">
                    Smart guide for financial decisions
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Chats Section */}
          <div className="mb-8">
            <h3 className="text-white/80 text-lg font-medium mb-4">
              Recent Chats
            </h3>
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl p-6 hover:bg-white/10 transition-all duration-300">
              <div className="text-white/40 text-center py-8">
                <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No recent conversations yet</p>
                <p className="text-sm mt-1">
                  Start a new chat to see your history here
                </p>
              </div>
            </div>
          </div>

          {/* Chat Input */}
          <div className="bg-black/20 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl p-6">
            <div className="relative">
              <div className="flex items-center space-x-3 mb-4">
                <Sparkles className="w-5 h-5 text-blue-400" />
                <span className="text-white/80 font-medium">
                  Ask Atos anything about finance
                </span>
              </div>

              <div className="relative">
                <Input
                  placeholder="How can I improve my investment portfolio?"
                  className="bg-white/5 backdrop-blur border border-white/20 rounded-xl text-white placeholder:text-white/50 pr-12 py-4 text-lg focus:border-blue-400/50 focus:bg-white/10 transition-all duration-200"
                />
                <Button
                  size="sm"
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white border-0 rounded-lg"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="bg-white/5 hover:bg-white/10 text-white/70 border border-white/10 rounded-full text-xs"
                >
                  Portfolio Analysis
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="bg-white/5 hover:bg-white/10 text-white/70 border border-white/10 rounded-full text-xs"
                >
                  Budget Planning
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="bg-white/5 hover:bg-white/10 text-white/70 border border-white/10 rounded-full text-xs"
                >
                  Investment Tips
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="bg-white/5 hover:bg-white/10 text-white/70 border border-white/10 rounded-full text-xs"
                >
                  Risk Assessment
                </Button>
              </div>
            </div>
          </div>

          {/* Additional Tools Section */}
          <div className="mt-12 grid grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-white/8 to-white/4 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl p-6 hover:from-white/12 hover:to-white/6 transition-all duration-300">
              <div className="flex items-center space-x-3 mb-3">
                <Calculator className="w-6 h-6 text-green-400" />
                <h4 className="text-white font-semibold">Calculator Tools</h4>
              </div>
              <p className="text-white/60 text-sm">
                Advanced financial calculators for loans, investments, and
                returns
              </p>
            </div>

            <div className="bg-gradient-to-br from-white/8 to-white/4 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl p-6 hover:from-white/12 hover:to-white/6 transition-all duration-300">
              <div className="flex items-center space-x-3 mb-3">
                <PieChart className="w-6 h-6 text-blue-400" />
                <h4 className="text-white font-semibold">Market Analysis</h4>
              </div>
              <p className="text-white/60 text-sm">
                Real-time market data and trend analysis for informed decisions
              </p>
            </div>

            <div className="bg-gradient-to-br from-white/8 to-white/4 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl p-6 hover:from-white/12 hover:to-white/6 transition-all duration-300">
              <div className="flex items-center space-x-3 mb-3">
                <TrendingUp className="w-6 h-6 text-purple-400" />
                <h4 className="text-white font-semibold">Smart Insights</h4>
              </div>
              <p className="text-white/60 text-sm">
                AI-powered recommendations tailored to your financial goals
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AskAtos;
