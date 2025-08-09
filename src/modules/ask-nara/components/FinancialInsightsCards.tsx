"use client";
import FlipCard from "./FlipCard";

export default function FinancialInsightsCards() {
  const burnRateCard = {
    front: (
      <div className="text-center space-y-3">
        <div className="text-3xl animate-bounce">💰</div>
        <p className="text-gray-700 font-medium text-xs leading-relaxed">
          Kas 25M, burn rate 283K/hari. Runway 88 hari tersisa! 😅
        </p>
      </div>
    ),
    back: (
      <div className="text-gray-700 text-xs space-y-2">
        <div className="text-center">
          <h4 className="font-bold text-purple-600 text-sm mb-2">
            💡 Burn Rate
          </h4>
        </div>
        <div className="space-y-1">
          <p className="text-gray-600 leading-relaxed text-xs">
            Uang yang &quot;dibakar&quot; untuk operasional bulanan
          </p>
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-2">
            <p className="text-purple-700 text-xs font-medium text-center">
              Total Kas ÷ Burn Rate = Runway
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
        <p className="text-gray-700 font-medium text-xs leading-relaxed">
          Revenue turun -25% dari 2M ke 1.5M. Perlu evaluasi strategi! 😰
        </p>
      </div>
    ),
    back: (
      <div className="text-gray-700 text-xs space-y-2">
        <div className="text-center">
          <h4 className="font-bold text-orange-600 text-sm mb-2">
            💡 Revenue Growth
          </h4>
        </div>
        <div className="space-y-1">
          <p className="text-gray-600 leading-relaxed text-xs">
            Persentase peningkatan penjualan vs periode sebelumnya
          </p>
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-2">
            <p className="text-orange-700 text-xs font-medium text-center">
              Growth {">"}15% excellent, {"<"}0% perlu investigasi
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
        <p className="text-gray-700 font-medium text-xs leading-relaxed">
          Margin profit 28% sehat! Fokus optimasi operasional untuk boost! 💪
        </p>
      </div>
    ),
    back: (
      <div className="text-gray-700 text-xs space-y-2">
        <div className="text-center">
          <h4 className="font-bold text-teal-600 text-sm mb-2">
            💡 Net Profit Margin
          </h4>
        </div>
        <div className="space-y-1">
          <p className="text-gray-600 leading-relaxed text-xs">
            Keuntungan bersih dari total penjualan setelah semua biaya
          </p>
          <div className="bg-teal-50 border border-teal-200 rounded-lg p-2">
            <p className="text-teal-700 text-xs font-medium text-center">
              (Net Profit ÷ Revenue) × 100%
            </p>
          </div>
        </div>
      </div>
    ),
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      <FlipCard
        frontContent={burnRateCard.front}
        backContent={burnRateCard.back}
        className="h-40"
      />
      <FlipCard
        frontContent={revenueCard.front}
        backContent={revenueCard.back}
        className="h-40"
      />
      <FlipCard
        frontContent={profitCard.front}
        backContent={profitCard.back}
        className="h-40"
      />
    </div>
  );
}
