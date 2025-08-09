import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { motion } from "framer-motion";
import { CategoryBreakdown } from "@/modules/analytics/types";

interface CategoryChartData {
  name: string;
  value: number;
  count: number;
  percentage: string;
}

interface CategoryChartProps {
  data: CategoryBreakdown[];
}

const COLORS = ["#8B5CF6", "#10B981", "#F59E0B", "#EF4444", "#3B82F6"];

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

const getDefaultCategoryData = () => [
  { name: "Tidak ada data", value: 0, count: 0, percentage: "0" },
];

export const CategoryChart = ({ data }: CategoryChartProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.9 }}
      className="bg-white/90 backdrop-blur-xl border border-purple-200/50 rounded-2xl p-6 shadow-lg"
    >
      <h3 className="text-gray-900 text-lg font-semibold mb-4">
        Penjualan berdasarkan Kategori
      </h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={
                data?.length > 0
                  ? data.map((item) => ({
                      name: item.category,
                      value: item.revenue,
                      count: item.count,
                      percentage: (
                        (item.revenue /
                          data.reduce((sum, cat) => sum + cat.revenue, 0)) *
                        100
                      ).toFixed(1),
                    }))
                  : getDefaultCategoryData()
              }
              cx="50%"
              cy="50%"
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {(data?.length > 0
                ? data
                : [{ category: "Tidak ada data" }]
              )?.map((item, index) => (
                <Cell
                  key={`cell-${item.category}-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const data = payload[0].payload as CategoryChartData;
                  return (
                    <span className="block bg-white/95 border border-purple-200 rounded-lg p-3 shadow-lg">
                      <span className="block text-gray-900 text-sm font-medium">
                        {data.name}: {formatCurrency(data.value)}
                      </span>
                      <span className="block text-gray-600 text-sm">
                        {data.percentage}% dari total
                      </span>
                    </span>
                  );
                }
                return null;
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="flex flex-wrap gap-2 mt-4">
        {(data?.length > 0 ? data : [{ category: "Tidak ada data" }])?.map(
          (item, index) => (
            <motion.div
              key={item.category}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.0 + index * 0.1 }}
              className="flex items-center"
            >
              <div
                className={`w-3 h-3 rounded-full mr-2`}
                style={{ backgroundColor: COLORS[index % COLORS.length] }}
              ></div>
              <span className="text-gray-700 text-sm">{item.category}</span>
            </motion.div>
          )
        )}
      </div>
    </motion.div>
  );
};
