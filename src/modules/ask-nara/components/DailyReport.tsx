"use client";
import { useState } from "react";
import {
  Briefcase,
  AlertCircle,
  Activity,
  FileText,
  Eye,
  Paperclip,
} from "lucide-react";
import { FinancialData } from "../types";
import FlipCard from "./FlipCard";

import Image from "next/image";
import avatarImage from "@/modules/ui/assets/image/lunara.png";
import AIInsightsRecommendations from "./AIInsightsRecommendations";

interface DailyReportProps {
  financialData?: FinancialData;
  onToggleDetailedCharts: () => void;
  showDetailedCharts: boolean;
}

type ReportMode = "notification" | "report";

export default function DailyReport({
  onToggleDetailedCharts,
  showDetailedCharts,
}: DailyReportProps) {
  const [reportMode, setReportMode] = useState<ReportMode>("notification");

  const handleShowReport = () => {
    setReportMode("report");
  };

  const handleShowDetailed = () => {
    onToggleDetailedCharts(); // This will trigger the manager's detailed view

    // Auto-scroll to detailed analysis section after animation completes
    // Using requestAnimationFrame to ensure DOM is updated
    requestAnimationFrame(() => {
      setTimeout(() => {
        const detailedSection = document.querySelector(
          "[data-detailed-analysis]"
        );
        if (detailedSection) {
          // Use a more reliable scroll method
          const elementTop =
            detailedSection.getBoundingClientRect().top + window.pageYOffset;
          window.scrollTo({
            top: elementTop - 20, // Add some offset from top
            behavior: "smooth",
          });
        }
      }, 700); // Wait for animation to fully complete
    });
  };
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-all duration-300 relative overflow-hidden">
      {/* Minimalist Background Pattern */}
      <div className="absolute top-0 right-0 w-16 h-16 opacity-3">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path
            d="M0,30 Q30,10 60,30 T120,30 L120,100 L0,100 Z"
            fill="#8B5CF6"
          />
        </svg>
      </div>

      <div className="relative z-10">
        {/* Header - Always Visible */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-3">
          <div className="flex items-center space-x-2">
            <div className="w-7 h-7 rounded-lg bg-purple-500 flex items-center justify-center">
              <Paperclip className="w-4 h-4 text-white" />
            </div>
            <h3 className="text-gray-800 font-semibold text-base">
              Laporan Nara Hari Ini
            </h3>
          </div>

          {/* Mode-specific buttons */}
          {reportMode === "notification" && (
            <div className="text-xs text-gray-500">
              {new Date().toLocaleDateString("id-ID", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </div>
          )}

          {reportMode === "report" && (
            <button
              onClick={handleShowDetailed}
              className="px-3 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-white text-sm font-medium transition-colors duration-200 w-full sm:w-auto"
            >
              <Eye className="w-4 h-4 inline mr-1" />
              {showDetailedCharts ? "Sembunyikan Detail" : "Lihat Detail"}
            </button>
          )}
        </div>

        {/* Mode 1: Notification State */}
        {reportMode === "notification" && (
          <div className="text-center py-8">
            {/* Avatar/Icon */}
            <div className="mb-6">
              <div className="w-30 h-30 mx-auto bg-gradient-to-br from-purple-100 to-purple-200 rounded-full flex items-center justify-center">
                <Image src={avatarImage} alt="Avatar" className="w-32 rounded-full overflow-hidden" />
              </div>
            </div>

            {/* Notification Content */}
            <div className="space-y-4">
              <div className="space-y-2">
                <h4 className="text-lg font-semibold text-gray-800">
                  📊 Laporan Keuangan Siap!
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed max-w-md mx-auto">
                  Nara telah menyiapkan laporan keuangan harian untuk Usaha
                  Anda. Laporan mencakup analisis performa, insight AI, dan
                  rekomendasi strategis.
                </p>
              </div>

              {/* Notification Badge */}
              <div className="inline-flex items-center px-3 py-1 bg-purple-50 border border-purple-200 rounded-full text-purple-700 text-xs font-medium">
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse mr-2"></div>
                Laporan Baru Tersedia
              </div>

              {/* Action Button */}
              <div className="pt-4">
                <button
                  onClick={handleShowReport}
                  className="px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 rounded-lg text-white font-medium transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105 flex items-center space-x-2 mx-auto"
                >
                  <FileText className="w-4 h-4" />
                  <span>Lihat Laporan</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Mode 2: Report Content */}
        {reportMode === "report" && (
          <>
            {/* Financial Insights Cards - Simple Flip Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Burn Rate Flip Card */}
              <FlipCard
                frontContent={
                  <div className="text-center space-y-3">
                    <div className="text-3xl animate-bounce">💰</div>
                    <p className="text-gray-700 font-medium text-sm leading-relaxed">
                      Kas 25M, burn rate 283K/hari. Runway 88 hari tersisa!
                    </p>
                  </div>
                }
                backContent={
                  <div className="text-gray-700 text-sm space-y-3">
                    <div className="text-center">
                      <h4 className="font-semibold text-purple-600 text-base mb-2">
                        💡 Burn Rate
                      </h4>
                    </div>
                    <div className="space-y-2">
                      <p className="text-gray-600 leading-relaxed text-sm">
                        Uang yang &quot;dibakar&quot; untuk operasional bulanan
                      </p>
                      <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
                        <p className="text-purple-700 text-sm font-medium text-center">
                          Total Kas ÷ Burn Rate = Runway
                        </p>
                      </div>
                    </div>
                  </div>
                }
                className="h-48"
              />

              {/* Revenue Growth Flip Card */}
              <FlipCard
                frontContent={
                  <div className="text-center space-y-3">
                    <div className="text-3xl animate-pulse">📉</div>
                    <p className="text-gray-700 font-medium text-sm leading-relaxed">
                      Revenue turun -25% dari 2M ke 1.5M. Perlu evaluasi
                      strategi!
                    </p>
                  </div>
                }
                backContent={
                  <div className="text-gray-700 text-sm space-y-3">
                    <div className="text-center">
                      <h4 className="font-semibold text-orange-600 text-base mb-2">
                        💡 Revenue Growth
                      </h4>
                    </div>
                    <div className="space-y-2">
                      <p className="text-gray-600 leading-relaxed text-sm">
                        Persentase peningkatan penjualan vs periode sebelumnya
                      </p>
                      <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
                        <p className="text-orange-700 text-sm font-medium text-center">
                          Growth {">"}15% excellent, {"<"}0% perlu investigasi
                        </p>
                      </div>
                    </div>
                  </div>
                }
                className="h-48"
              />

              {/* Profit Margin Flip Card */}
              <FlipCard
                frontContent={
                  <div className="text-center space-y-3">
                    <div className="text-3xl animate-bounce">📊</div>
                    <p className="text-gray-700 font-medium text-sm leading-relaxed">
                      Margin profit 28% sehat! Fokus optimasi operasional untuk
                      boost!
                    </p>
                  </div>
                }
                backContent={
                  <div className="text-gray-700 text-sm space-y-3">
                    <div className="text-center">
                      <h4 className="font-semibold text-teal-600 text-base mb-2">
                        💡 Net Profit Margin
                      </h4>
                    </div>
                    <div className="space-y-2">
                      <p className="text-gray-600 leading-relaxed text-sm">
                        Keuntungan bersih dari total penjualan setelah semua
                        biaya
                      </p>
                      <div className="bg-teal-50 border border-teal-200 rounded-lg p-3">
                        <p className="text-teal-700 text-sm font-medium text-center">
                          (Net Profit ÷ Revenue) × 100%
                        </p>
                      </div>
                    </div>
                  </div>
                }
                className="h-48"
              />
            </div>

            {reportMode == "report" && (
              <div>
                <AIInsightsRecommendations/>
              </div>
            )

            }

            {/* Health Summary Section - Only in report mode */}
            {reportMode === "report" && (
              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3">
                {/* Financial Health Card */}
                <div className="bg-white border border-gray-100 rounded-lg p-3 hover:border-blue-200 transition-all duration-200 group">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <div className="w-6 h-6 rounded-md bg-blue-500 flex items-center justify-center">
                        <Briefcase className="w-3 h-3 text-white" />
                      </div>
                      <h5 className="text-gray-800 font-medium text-sm">
                        Financial Health
                      </h5>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-baseline space-x-1">
                      <p className="text-2xl font-bold text-blue-600">72</p>
                      <span className="text-gray-400 text-sm">/100</span>
                    </div>
                    <div className="flex items-center space-x-2 text-xs">
                      <span className="px-2 py-1 bg-yellow-50 text-yellow-700 rounded">
                        Grade B
                      </span>
                      <span className="text-gray-500">Moderate Risk</span>
                    </div>
                    <p className="text-orange-600 text-xs">
                      ⚠️ Perlu monitoring
                    </p>
                  </div>
                </div>

                {/* Business Alerts Card */}
                <div className="bg-white border border-gray-100 rounded-lg p-3 hover:border-amber-200 transition-all duration-200 group">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <div className="w-6 h-6 rounded-md bg-amber-500 flex items-center justify-center">
                        <AlertCircle className="w-3 h-3 text-white" />
                      </div>
                      <h5 className="text-gray-800 font-medium text-sm">
                        Business Alerts
                      </h5>
                    </div>
                    <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                  </div>
                  <div className="space-y-2">
                    <div className="space-y-1">
                      <p className="text-red-600 text-xs">
                        • Revenue decline detected
                      </p>
                      <p className="text-orange-600 text-xs">
                        • Cash runway warning
                      </p>
                    </div>
                    <p className="text-gray-500 text-xs">2 active alerts</p>
                  </div>
                </div>

                {/* AI Scenario Card */}
                <div className="bg-white border border-gray-100 rounded-lg p-3 hover:border-purple-200 transition-all duration-200 group">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <div className="w-6 h-6 rounded-md bg-purple-500 flex items-center justify-center">
                        <Activity className="w-3 h-3 text-white" />
                      </div>
                      <h5 className="text-gray-800 font-medium text-sm">
                        AI Scenario
                      </h5>
                    </div>
                    <span className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></span>
                  </div>
                  <div className="space-y-2">
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-600">Trajectory</span>
                        <span className="text-red-600">📉 Declining</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-600">Risk Level</span>
                        <span className="text-orange-600">⚠️ Moderate</span>
                      </div>
                    </div>
                    <p className="text-purple-600 text-xs">
                      AI forecasting active
                    </p>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
