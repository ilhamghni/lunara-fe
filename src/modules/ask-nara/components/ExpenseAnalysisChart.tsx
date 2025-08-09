"use client";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from "recharts";
import { ExpenseData } from "../types";
import { formatCurrency, formatNumber } from "../utils";

interface ExpenseAnalysisChartProps {
  data: ExpenseData[];
}

export default function ExpenseAnalysisChart({
  data,
}: ExpenseAnalysisChartProps) {
  return (
    <div className="bg-gradient-to-br from-white to-gray-50 border border-gray-200 rounded-xl p-4 mb-6 shadow-sm">
      <h4 className="text-gray-800 text-lg font-semibold mb-2">
        Breakdown Pengeluaran & Optimasi
      </h4>
      <p className="text-gray-600 text-sm mb-4">
        AI mengidentifikasi peluang optimasi biaya
      </p>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical">
            <XAxis
              type="number"
              tick={{ fill: "#9CA3AF", fontSize: 12 }}
              tickFormatter={(value) => formatNumber(value)}
            />
            <YAxis
              dataKey="category"
              type="category"
              tick={{ fill: "#9CA3AF", fontSize: 10 }}
              width={80}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(0,0,0,0.8)",
                border: "1px solid rgba(255,255,255,0.2)",
                borderRadius: "8px",
              }}
              formatter={(value: number | string) => [
                formatCurrency(Number(value)),
                "Amount",
              ]}
            />
            <Bar dataKey="amount">
              {data.map((entry, idx) => (
                <Cell
                  key={`cell-${idx}`}
                  fill={
                    entry.trend === "up"
                      ? "#EF4444"
                      : entry.trend === "down"
                      ? "#10B981"
                      : "#6B7280"
                  }
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
