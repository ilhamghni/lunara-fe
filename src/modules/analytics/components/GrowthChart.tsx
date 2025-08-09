import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { motion } from "framer-motion";
import { TransactionOverTime } from "@/modules/analytics/types";

interface GrowthChartProps {
  data: TransactionOverTime[];
}

const getDefaultGrowthData = () => {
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
      growth: 0,
    });
  }
  return data;
};

export const GrowthChart = ({ data }: GrowthChartProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.0 }}
      className="bg-white/90 backdrop-blur-xl border border-purple-200/50 rounded-2xl p-6 shadow-lg"
    >
      <h3 className="text-gray-900 text-lg font-semibold mb-4">
        Tren Pertumbuhan
      </h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={
              data?.length > 0
                ? data.map((item, index, array) => {
                    const prevItem = array[index - 1];
                    const growth =
                      prevItem && prevItem.revenue > 0
                        ? ((item.revenue - prevItem.revenue) /
                            prevItem.revenue) *
                          100
                        : 0;
                    return {
                      date: new Date(item.date).toLocaleDateString("id-ID", {
                        month: "short",
                        day: "numeric",
                      }),
                      growth: growth,
                    };
                  })
                : getDefaultGrowthData()
            }
          >
            <XAxis dataKey="date" tick={{ fill: "#6B7280", fontSize: 12 }} />
            <YAxis
              tick={{ fill: "#6B7280", fontSize: 12 }}
              tickFormatter={(value) => `${value.toFixed(1)}%`}
            />
            <Tooltip
              content={({ active, payload, label }) => {
                if (active && payload && payload.length) {
                  const growth = payload[0].value as number;
                  return (
                    <span className="block bg-white/95 border border-purple-200 rounded-lg p-3 shadow-lg">
                      <span className="block text-gray-900 text-sm font-medium">
                        {label}
                      </span>
                      <span className="block text-purple-600 text-sm">
                        Tingkat Pertumbuhan: {growth.toFixed(1)}%
                      </span>
                    </span>
                  );
                }
                return null;
              }}
            />
            <Line
              type="monotone"
              dataKey="growth"
              stroke="#8B5CF6"
              strokeWidth={3}
              dot={{ fill: "#8B5CF6", strokeWidth: 2, r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};
