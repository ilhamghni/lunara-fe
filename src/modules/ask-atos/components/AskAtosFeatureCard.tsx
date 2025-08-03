import { TrendingUp } from "lucide-react";

export default function AskAtosFeatureCard() {
  return (
    <div className="flex flex-row justify-center space-x-6 mb-12">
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
    </div>
  );
}
