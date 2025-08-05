import { TrendingUp, Target, Users, DollarSign, BarChart3 } from "lucide-react";
import { DashboardMetrics } from "@/modules/analytics/types";

interface MetricsCardsProps {
  metrics: DashboardMetrics | null;
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

export const MetricsCards = ({ metrics }: MetricsCardsProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white/60 text-sm">Total Penjualan</p>
            <p className="text-white text-2xl font-bold">
              {metrics
                ? formatCurrency(metrics.total_revenue)
                : "Rp 0"}
            </p>
            <div className="flex items-center mt-1">
              {metrics && metrics.revenue_growth >= 0 ? (
                <TrendingUp className="w-4 h-4 text-green-400 mr-1" />
              ) : (
                <TrendingUp className="w-4 h-4 text-red-400 mr-1 rotate-180" />
              )}
              <span
                className={`text-sm ${
                  metrics && metrics.revenue_growth >= 0
                    ? "text-green-400"
                    : "text-red-400"
                }`}
              >
                {metrics
                  ? `${
                      metrics.revenue_growth >= 0 ? "+" : ""
                    }${metrics.revenue_growth.toFixed(1)}%`
                  : "0%"}
              </span>
            </div>
          </div>
          <DollarSign className="w-8 h-8 text-blue-400" />
        </div>
      </div>

      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white/60 text-sm">Rata-rata per Transaksi</p>
            <p className="text-white text-2xl font-bold">
              {metrics
                ? formatCurrency(metrics.average_per_transaction)
                : "Rp 0"}
            </p>
            <div className="flex items-center mt-1">
              <Target className="w-4 h-4 text-green-400 mr-1" />
              <span className="text-green-400 text-sm">
                Avg Transaction
              </span>
            </div>
          </div>
          <Target className="w-8 h-8 text-green-400" />
        </div>
      </div>

      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white/60 text-sm">Total Transaksi</p>
            <p className="text-white text-2xl font-bold">
              {metrics
                ? metrics.total_transactions.toLocaleString()
                : "0"}
            </p>
            <div className="flex items-center mt-1">
              {metrics &&
              metrics.transaction_growth >= 0 ? (
                <TrendingUp className="w-4 h-4 text-green-400 mr-1" />
              ) : (
                <TrendingUp className="w-4 h-4 text-red-400 mr-1 rotate-180" />
              )}
              <span
                className={`text-sm ${
                  metrics &&
                  metrics.transaction_growth >= 0
                    ? "text-green-400"
                    : "text-red-400"
                }`}
              >
                {metrics
                  ? `${
                      metrics.transaction_growth >= 0 ? "+" : ""
                    }${metrics.transaction_growth.toFixed(1)}%`
                  : "0%"}
              </span>
            </div>
          </div>
          <Users className="w-8 h-8 text-purple-400" />
        </div>
      </div>

      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white/60 text-sm">Barang Terjual</p>
            <p className="text-white text-2xl font-bold">
              {metrics
                ? metrics.items_sold.toLocaleString()
                : "0"}
            </p>
            <div className="flex items-center mt-1">
              <TrendingUp className="w-4 h-4 text-green-400 mr-1" />
              <span className="text-green-400 text-sm">Items Sold</span>
            </div>
          </div>
          <BarChart3 className="w-8 h-8 text-yellow-400" />
        </div>
      </div>
    </div>
  );
};