import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { CustomChartData } from "../types";

interface ChatLineChartRendererProps {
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

export const ChatLineChartRenderer: React.FC<ChatLineChartRendererProps> = ({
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
          <LineChart data={chartData}>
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
            <Line
              type="monotone"
              dataKey="value"
              stroke="#3B82F6"
              strokeWidth={3}
              dot={{ fill: "#3B82F6", strokeWidth: 2, r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
