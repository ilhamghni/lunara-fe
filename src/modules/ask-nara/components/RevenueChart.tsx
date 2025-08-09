"use client";
import {
  ResponsiveContainer,
  ComposedChart,
  Area,
  Line,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { RevenueData } from "../types";
import { formatCurrency, formatNumber } from "../utils";

interface RevenueChartProps {
  data: RevenueData[];
}

export default function RevenueChart({ data }: RevenueChartProps) {
  return (
    <div className="bg-gradient-to-br from-white to-gray-50 border border-gray-200 rounded-xl p-4 shadow-sm">
      <h4 className="text-gray-800 text-lg font-semibold mb-2">
        Tren Revenue vs Forecast
      </h4>
      <p className="text-gray-600 text-sm mb-4">
        Analisis performa revenue dengan prediksi AI
      </p>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data}>
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10B981" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#10B981" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <XAxis dataKey="month" tick={{ fill: "#9CA3AF", fontSize: 12 }} />
            <YAxis
              tick={{ fill: "#9CA3AF", fontSize: 12 }}
              tickFormatter={(value) => formatNumber(value)}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(0,0,0,0.8)",
                border: "1px solid rgba(255,255,255,0.2)",
                borderRadius: "8px",
              }}
              formatter={(value: number | string, name: string) => [
                formatCurrency(Number(value)),
                name === "revenue"
                  ? "Actual Revenue"
                  : name === "forecast"
                  ? "AI Forecast"
                  : "Expenses",
              ]}
            />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#10B981"
              fillOpacity={1}
              fill="url(#colorRevenue)"
            />
            <Line
              type="monotone"
              dataKey="forecast"
              stroke="#F59E0B"
              strokeWidth={2}
              strokeDasharray="5 5"
            />
            <Bar dataKey="expenses" fill="#EF4444" opacity={0.3} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
