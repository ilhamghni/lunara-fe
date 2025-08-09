import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { motion } from "framer-motion";
import { TransactionOverTime } from "@/modules/analytics/types";

interface TransactionChartProps {
  data: TransactionOverTime[];
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

const getDefaultTransactionData = () => {
  const data = [];
  const today = new Date();
  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    data.push({
      date: date.toLocaleDateString("id-ID", {
        month: "short",
        day: "numeric",
      }),
      revenue: 0,
      transactions: 0,
    });
  }
  return data;
};

export const TransactionChart = ({ data }: TransactionChartProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7 }}
      className="bg-white/90 backdrop-blur-xl border border-purple-200/50 rounded-2xl p-6 shadow-lg"
    >
      <h3 className="text-gray-900 text-lg font-semibold mb-4">
        Penjualan Terhadap Waktu
      </h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={
              data?.length > 0
                ? data.map((item) => ({
                    date: new Date(item.date).toLocaleDateString("id-ID", {
                      month: "short",
                      day: "numeric",
                    }),
                    revenue: item.revenue,
                    transactions: item.transactions,
                  }))
                : getDefaultTransactionData()
            }
          >
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <XAxis dataKey="date" tick={{ fill: "#6B7280", fontSize: 12 }} />
            <YAxis
              tick={{ fill: "#6B7280", fontSize: 12 }}
              tickFormatter={(value) => `${(value / 1000000).toFixed(1)}Jt`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(255,255,255,0.95)",
                border: "1px solid rgba(147, 51, 234, 0.2)",
                borderRadius: "8px",
                boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
              }}
              content={({ active, payload, label }) => {
                if (active && payload && payload.length) {
                  return (
                    <span className="block bg-white/95 border border-purple-200 rounded-lg p-3 shadow-lg">
                      <span className="block text-gray-900 text-sm font-medium">
                        {label}
                      </span>
                      <span className="block text-purple-600 text-sm">
                        Penjualan: {formatCurrency(payload[0].value as number)}
                      </span>
                    </span>
                  );
                }
                return null;
              }}
            />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#8B5CF6"
              fillOpacity={1}
              fill="url(#colorRevenue)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};
