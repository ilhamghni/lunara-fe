import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { TransactionOverTime } from "@/modules/analytics/types";
import dayjs from "dayjs";

interface DashboardTransactionChartProps {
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
  for (let i = 29; i >= 0; i--) {
    data.push({
      date: new Date(
        dayjs().subtract(i, "day").toISOString()
      ).toLocaleDateString("id-ID", {
        month: "short",
        day: "numeric",
      }),
      revenue: 0,
      transactions: 0,
    });
  }
  return data;
};

export const DashboardTransactionChart = ({ data }: DashboardTransactionChartProps) => {
  return (
    <div className="h-40">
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
          margin={{ top: 10, right: 10, left: 10, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10B981" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#10B981" stopOpacity={0.1} />
            </linearGradient>
          </defs>
          <XAxis 
            dataKey="date" 
            tick={{ fill: "#9CA3AF", fontSize: 10 }}
            axisLine={{ stroke: "#374151" }}
            tickLine={{ stroke: "#374151" }}
            interval="preserveStartEnd"
          />
          <YAxis
            tick={{ fill: "#9CA3AF", fontSize: 10 }}
            axisLine={{ stroke: "#374151" }}
            tickLine={{ stroke: "#374151" }}
            tickFormatter={(value) => `${Math.round(value / 1000)}K`}
            width={40}
          />
          <Tooltip
            content={({ active, payload, label }) => {
              if (active && payload && payload.length) {
                return (
                  <span className="block bg-black/80 border border-white/20 rounded-lg p-3">
                    <span className="block text-white text-sm font-medium">{label}</span>
                    <span className="block text-green-400 text-sm">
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
            stroke="#10B981"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#colorRevenue)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};