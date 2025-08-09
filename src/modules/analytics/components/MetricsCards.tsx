import { TrendingUp, Target, Users, DollarSign, BarChart3 } from "lucide-react";
import { motion } from "framer-motion";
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
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white/90 backdrop-blur-xl border border-purple-200/50 rounded-xl p-4 shadow-lg"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-sm">Total Penjualan</p>
            <p className="text-gray-900 text-2xl font-bold">
              {metrics ? formatCurrency(metrics.total_revenue) : "Rp 0"}
            </p>
            <div className="flex items-center mt-1">
              {metrics && metrics.revenue_growth >= 0 ? (
                <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
              ) : (
                <TrendingUp className="w-4 h-4 text-red-500 mr-1 rotate-180" />
              )}
              <span
                className={`text-sm ${
                  metrics && metrics.revenue_growth >= 0
                    ? "text-green-500"
                    : "text-red-500"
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
          <div className="p-3 bg-blue-500/10 rounded-lg">
            <DollarSign className="w-8 h-8 text-blue-600" />
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white/90 backdrop-blur-xl border border-purple-200/50 rounded-xl p-4 shadow-lg"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-sm">Rata-rata per Transaksi</p>
            <p className="text-gray-900 text-2xl font-bold">
              {metrics
                ? formatCurrency(metrics.average_per_transaction)
                : "Rp 0"}
            </p>
            <div className="flex items-center mt-1">
              <Target className="w-4 h-4 text-green-500 mr-1" />
              <span className="text-green-500 text-sm">Avg Transaction</span>
            </div>
          </div>
          <div className="p-3 bg-green-500/10 rounded-lg">
            <Target className="w-8 h-8 text-green-600" />
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white/90 backdrop-blur-xl border border-purple-200/50 rounded-xl p-4 shadow-lg"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-sm">Total Transaksi</p>
            <p className="text-gray-900 text-2xl font-bold">
              {metrics ? metrics.total_transactions.toLocaleString() : "0"}
            </p>
            <div className="flex items-center mt-1">
              {metrics && metrics.transaction_growth >= 0 ? (
                <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
              ) : (
                <TrendingUp className="w-4 h-4 text-red-500 mr-1 rotate-180" />
              )}
              <span
                className={`text-sm ${
                  metrics && metrics.transaction_growth >= 0
                    ? "text-green-500"
                    : "text-red-500"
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
          <div className="p-3 bg-purple-500/10 rounded-lg">
            <Users className="w-8 h-8 text-purple-600" />
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white/90 backdrop-blur-xl border border-purple-200/50 rounded-xl p-4 shadow-lg"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-sm">Barang Terjual</p>
            <p className="text-gray-900 text-2xl font-bold">
              {metrics ? metrics.items_sold.toLocaleString() : "0"}
            </p>
            <div className="flex items-center mt-1">
              <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
              <span className="text-green-500 text-sm">Items Sold</span>
            </div>
          </div>
          <div className="p-3 bg-yellow-500/10 rounded-lg">
            <BarChart3 className="w-8 h-8 text-yellow-600" />
          </div>
        </div>
      </motion.div>
    </div>
  );
};
