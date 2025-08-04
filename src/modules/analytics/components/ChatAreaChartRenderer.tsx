import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { CustomChartData } from "../types";

interface ChatAreaChartRendererProps {
  data: CustomChartData;
  title?: string;
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

export const ChatAreaChartRenderer: React.FC<ChatAreaChartRendererProps> = ({
  data,
  title,
}) => {
  const chartData = data.data.map((item) => ({
    ...item,
    label: item.label || item.name || item.x || "Unknown",
    value: item.value || item.y || item.amount || 0,
  }));

  return (
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
      {title && (
        <h3 className="text-white text-lg font-semibold mb-4">{title}</h3>
      )}
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10B981" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#10B981" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <XAxis dataKey="label" tick={{ fill: "#9CA3AF", fontSize: 12 }} />
            <YAxis
              tick={{ fill: "#9CA3AF", fontSize: 12 }}
              tickFormatter={(value) => {
                if (typeof value === "number" && value > 1000) {
                  return value > 1000000
                    ? `${(value / 1000000).toFixed(1)}Jt`
                    : `${(value / 1000).toFixed(1)}K`;
                }
                return value;
              }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(0,0,0,0.8)",
                border: "1px solid rgba(255,255,255,0.2)",
                borderRadius: "8px",
              }}
              formatter={(value, name) => [
                typeof value === "number" && value > 1000
                  ? formatCurrency(value)
                  : value,
                name === "value" ? "Value" : name,
              ]}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#10B981"
              fillOpacity={1}
              fill="url(#colorValue)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
