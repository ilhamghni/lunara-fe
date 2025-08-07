"use client";
import FlipCard from "./FlipCard";

export default function FinancialInsightsCards() {
  const burnRateCard = {
    front: (
      <div className="text-center space-y-3">
        <div className="text-3xl animate-bounce">💰</div>
        <p className="text-white font-medium text-sm leading-relaxed">
          Uang kas 25 juta, pengeluaran harian 283 ribu. Kalau terus begini, 3
          bulan lagi kita bisa pindah ke kasur angin! 😅
        </p>
      </div>
    ),
    back: (
      <div className="text-white/90 text-xs space-y-3">
        <div className="text-center">
          <h4 className="font-bold text-cyan-300 text-sm flex items-center justify-center gap-1 mb-3">
            💡 Burn Rate & Runway
          </h4>
        </div>
        <div className="space-y-2">
          <p className="text-white/80 leading-relaxed">
            <span className="font-semibold text-cyan-200">Burn Rate</span> =
            uang yang &quot;dibakar&quot; setiap bulan untuk operasional.
          </p>
          <div className="bg-cyan-500/10 border border-cyan-400/20 rounded-lg p-2 backdrop-blur-sm">
            <p className="text-cyan-200 text-xs font-medium text-center">
              📊 Rumus: Total Kas ÷ Burn Rate = Runway
            </p>
          </div>
        </div>
      </div>
    ),
  };

  const revenueCard = {
    front: (
      <div className="text-center space-y-3">
        <div className="text-3xl animate-pulse">📉</div>
        <p className="text-white font-medium text-sm leading-relaxed">
          Bulan lalu pendapatan 2 juta, sekarang cuma 1.5 juta. Waduh, bukan
          kabar baik! Yuk evaluasi strategi! 😰
        </p>
      </div>
    ),
    back: (
      <div className="text-white/90 text-xs space-y-3">
        <div className="text-center">
          <h4 className="font-bold text-orange-300 text-sm flex items-center justify-center gap-1 mb-3">
            💡 Revenue Growth
          </h4>
        </div>
        <div className="space-y-2">
          <p className="text-white/80 leading-relaxed">
            <span className="font-semibold text-orange-200">
              Revenue Growth
            </span>{" "}
            = persentase peningkatan penjualan vs periode sebelumnya.
          </p>
          <div className="bg-orange-500/10 border border-orange-400/20 rounded-lg p-2 backdrop-blur-sm">
            <p className="text-orange-200 text-xs font-medium text-center">
              📈 Growth {">"}15% = excellent, {"<"}0% = butuh investigasi
            </p>
          </div>
        </div>
      </div>
    ),
  };

  const profitCard = {
    front: (
      <div className="text-center space-y-3">
        <div className="text-3xl animate-bounce">📊</div>
        <p className="text-white font-medium text-sm leading-relaxed">
          Margin profit 29% lumayan sehat! Saatnya fokus ke optimasi operasional
          untuk boost lebih tinggi! 💪
        </p>
      </div>
    ),
    back: (
      <div className="text-white/90 text-xs space-y-3">
        <div className="text-center">
          <h4 className="font-bold text-teal-300 text-sm flex items-center justify-center gap-1 mb-3">
            💡 Net Profit Margin
          </h4>
        </div>
        <div className="space-y-2">
          <p className="text-white/80 leading-relaxed">
            <span className="font-semibold text-teal-200">
              Net Profit Margin
            </span>{" "}
            = keuntungan bersih dari total penjualan setelah semua biaya.
          </p>
          <div className="bg-teal-500/10 border border-teal-400/20 rounded-lg p-2 backdrop-blur-sm">
            <p className="text-teal-200 text-xs font-medium text-center">
              💹 Rumus: (Net Profit ÷ Revenue) × 100%
            </p>
          </div>
        </div>
      </div>
    ),
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <FlipCard
        frontContent={burnRateCard.front}
        backContent={burnRateCard.back}
      />
      <FlipCard
        frontContent={revenueCard.front}
        backContent={revenueCard.back}
      />
      <FlipCard frontContent={profitCard.front} backContent={profitCard.back} />
    </div>
  );
}
