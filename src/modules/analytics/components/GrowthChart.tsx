import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { TransactionOverTime } from "@/modules/analytics/types";
import dayjs from "dayjs";

interface GrowthChartProps {
  data: TransactionOverTime[];
}

const getDefaultGrowthData = () => {
  const data = [];
  for (let i = 6; i >= 0; i--) {
    data.push({
      date: new Date(
        dayjs().subtract(i, "day").toISOString()
      ).toLocaleDateString("id-ID", {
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
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
      <h3 className="text-white text-lg font-semibold mb-4">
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
            <XAxis dataKey="date" tick={{ fill: "#9CA3AF", fontSize: 12 }} />
            <YAxis
              tick={{ fill: "#9CA3AF", fontSize: 12 }}
              tickFormatter={(value) => `${value.toFixed(1)}%`}
            />
            <Tooltip
              content={({ active, payload, label }) => {
                if (active && payload && payload.length) {
                  const growth = payload[0].value as number;
                  return (
                    <span className="block bg-black/80 border border-white/20 rounded-lg p-3">
                      <span className="block text-white text-sm font-medium">{label}</span>
                      <span className="block text-blue-400 text-sm">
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
