"use client";
import { Zap } from "lucide-react";

export default function AIInsightsRecommendations() {
  return (
    <div className="bg-white/5 backdrop-blur border border-white/10 rounded-xl p-4">
      <h4 className="text-white text-lg font-semibold mb-4 flex items-center">
        <Zap className="w-5 h-5 text-yellow-400 mr-2" />
        Rekomendasi Strategis AI
      </h4>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Key Findings */}
        <div className="space-y-4">
          <h5 className="text-white font-medium">Temuan Kunci</h5>
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-red-400 rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <p className="text-white/90 text-sm font-medium">
                  Revenue Decline
                </p>
                <p className="text-white/70 text-xs">
                  Penurunan revenue 25% dari bulan lalu memerlukan investigasi
                  mendalam
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <p className="text-white/90 text-sm font-medium">
                  Cash Flow Alert
                </p>
                <p className="text-white/70 text-xs">
                  Burn rate tinggi dengan runway 88 hari, butuh optimasi segera
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <p className="text-white/90 text-sm font-medium">
                  Profit Margin
                </p>
                <p className="text-white/70 text-xs">
                  Margin 29% masih sehat, fokus pada peningkatan volume
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Items */}
        <div className="space-y-4">
          <h5 className="text-white font-medium">Aksi Prioritas</h5>
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-red-400 rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <p className="text-white/90 text-sm font-medium">
                  Investigasi Revenue Drop
                </p>
                <p className="text-white/70 text-xs">
                  Prioritas: Tinggi | Timeframe: Segera (1-2 minggu)
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <p className="text-white/90 text-sm font-medium">
                  Optimasi Burn Rate
                </p>
                <p className="text-white/70 text-xs">
                  Prioritas: Tinggi | Timeframe: Jangka pendek (1 bulan)
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <p className="text-white/90 text-sm font-medium">
                  Diversifikasi Revenue
                </p>
                <p className="text-white/70 text-xs">
                  Prioritas: Sedang | Timeframe: Jangka panjang (3-6 bulan)
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
