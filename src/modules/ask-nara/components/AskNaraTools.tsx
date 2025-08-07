import { Calculator, PieChart, TrendingUp } from "lucide-react";

export default function AskAtosTools() {
  return (
    <div className="mt-8 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 px-2 sm:px-0">
      <div className="bg-gradient-to-br from-white/8 to-white/4 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl p-4 sm:p-6 hover:from-white/12 hover:to-white/6 transition-all duration-300">
        <div className="flex items-center space-x-3 mb-3">
          <Calculator className="w-5 h-5 sm:w-6 sm:h-6 text-green-400 flex-shrink-0" />
          <h4 className="text-white font-semibold text-sm sm:text-base">
            Alat Kalkulator
          </h4>
        </div>
        <p className="text-white/60 text-xs sm:text-sm">
          Kalkulator keuangan canggih untuk pinjaman, investasi, dan
          pengembalian
        </p>
      </div>
      <div className="bg-gradient-to-br from-white/8 to-white/4 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl p-4 sm:p-6 hover:from-white/12 hover:to-white/6 transition-all duration-300">
        <div className="flex items-center space-x-3 mb-3">
          <PieChart className="w-5 h-5 sm:w-6 sm:h-6 text-blue-400 flex-shrink-0" />
          <h4 className="text-white font-semibold text-sm sm:text-base">
            Analisis Pasar
          </h4>
        </div>
        <p className="text-white/60 text-xs sm:text-sm">
          Data pasar real-time dan analisis tren untuk keputusan yang tepat
        </p>
      </div>
      <div className="bg-gradient-to-br from-white/8 to-white/4 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl p-4 sm:p-6 hover:from-white/12 hover:to-white/6 transition-all duration-300 sm:col-span-2 lg:col-span-1">
        <div className="flex items-center space-x-3 mb-3">
          <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-purple-400 flex-shrink-0" />
          <h4 className="text-white font-semibold text-sm sm:text-base">
            Wawasan Cerdas
          </h4>
        </div>
        <p className="text-white/60 text-xs sm:text-sm">
          Rekomendasi bertenaga AI yang disesuaikan dengan tujuan keuangan Anda
        </p>
      </div>
    </div>
  );
}
