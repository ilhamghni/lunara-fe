import {
  ComposedChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { motion } from "framer-motion";
import { TopProduct } from "@/modules/analytics/types";

interface ProductChartData {
  name: string;
  count: number;
  fullName: string;
}

interface ProductsChartProps {
  data: TopProduct[];
}

const getDefaultProductData = () => [
  { name: "Tidak ada data", count: 0, fullName: "Tidak ada data" },
];

export const ProductsChart = ({ data }: ProductsChartProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8 }}
      className="bg-white/90 backdrop-blur-xl border border-purple-200/50 rounded-2xl p-6 shadow-lg"
    >
      <h3 className="text-gray-900 text-lg font-semibold mb-4">
        Produk Terlaris
      </h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            layout="vertical"
            data={
              data?.length > 0
                ? data.map((item) => ({
                    name:
                      item.product_name.length > 15
                        ? item.product_name.substring(0, 15) + "..."
                        : item.product_name,
                    count: item.count,
                    fullName: item.product_name,
                  }))
                : getDefaultProductData()
            }
            margin={{
              top: 5,
              right: 10,
              bottom: 5,
              left: 5,
            }}
          >
            <CartesianGrid stroke="rgba(147, 51, 234, 0.1)" />
            <XAxis
              type="number"
              tick={{ fill: "#6B7280", fontSize: 12 }}
              tickFormatter={(value) => `${value}`}
            />
            <YAxis
              dataKey="name"
              type="category"
              tick={{ fill: "#6B7280", fontSize: 10 }}
              width={60}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const data = payload[0].payload as ProductChartData;
                  return (
                    <span className="block bg-white/95 border border-purple-200 rounded-lg p-3 shadow-lg">
                      <span className="block text-gray-900 text-sm font-medium">
                        {data.fullName}
                      </span>
                      <span className="block text-purple-600 text-sm">
                        {data.count} item terjual
                      </span>
                    </span>
                  );
                }
                return null;
              }}
            />
            <Bar dataKey="count" barSize={20} fill="#8B5CF6" />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};
