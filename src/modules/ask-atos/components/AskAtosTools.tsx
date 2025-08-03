import { Calculator, PieChart, TrendingUp } from "lucide-react";

export default function AskAtosTools() {
  return (
    <div className="mt-12 grid grid-cols-3 gap-6">
      <div className="bg-gradient-to-br from-white/8 to-white/4 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl p-6 hover:from-white/12 hover:to-white/6 transition-all duration-300">
        <div className="flex items-center space-x-3 mb-3">
          <Calculator className="w-6 h-6 text-green-400" />
          <h4 className="text-white font-semibold">Calculator Tools</h4>
        </div>
        <p className="text-white/60 text-sm">
          Advanced financial calculators for loans, investments, and returns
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
  );
}
