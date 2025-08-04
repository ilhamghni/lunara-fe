import { ComposedChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from "recharts";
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
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
      <h3 className="text-white text-lg font-semibold mb-4">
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
            <CartesianGrid stroke="rgba(255,255,255,0.1)" />
            <XAxis
              type="number"
              tick={{ fill: "#9CA3AF", fontSize: 12 }}
              tickFormatter={(value) => `${value}`}
            />
            <YAxis
              dataKey="name"
              type="category"
              tick={{ fill: "#9CA3AF", fontSize: 10 }}
              width={60}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const data = payload[0].payload as ProductChartData;
                  return (
                    <span className="block bg-black/80 border border-white/20 rounded-lg p-3">
                      <span className="block text-white text-sm font-medium">
                        {data.fullName}
                      </span>
                      <span className="block text-green-400 text-sm">
                        {data.count} item terjual
                      </span>
                    </span>
                  );
                }
                return null;
              }}
            />
            <Bar dataKey="count" barSize={20} fill="#10B981" />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};