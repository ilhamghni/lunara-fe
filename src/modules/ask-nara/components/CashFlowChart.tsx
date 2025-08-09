"use client";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { CashFlowData } from "../types";
import { formatCurrency, formatNumber } from "../utils";

interface CashFlowChartProps {
  data: CashFlowData[];
}

export default function CashFlowChart({ data }: CashFlowChartProps) {
  return (
    <div className="bg-gradient-to-br from-white to-gray-50 border border-gray-200 rounded-xl p-4 shadow-sm">
      <h4 className="text-gray-800 text-lg font-semibold mb-2">
        Analisis Cash Flow
      </h4>
      <p className="text-gray-600 text-sm mb-4">
        Monitoring real-time cash flow dan analisis
      </p>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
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
                name === "operating"
                  ? "Operating"
                  : name === "investing"
                  ? "Investing"
                  : "Financing",
              ]}
            />
            <Bar dataKey="operating" fill="#10B981" name="operating" />
            <Bar dataKey="investing" fill="#3B82F6" name="investing" />
            <Bar dataKey="financing" fill="#8B5CF6" name="financing" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
