import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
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

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884D8"];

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
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
      <h3 className="text-white text-lg font-semibold mb-4">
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
                          data.reduce(
                            (sum, cat) => sum + cat.revenue,
                            0
                          )) *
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
                    <span className="block bg-white/95 border border-black/10 rounded-lg p-3 shadow-lg">
                      <span className="block text-black text-sm font-medium">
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
        {(data?.length > 0
          ? data
          : [{ category: "Tidak ada data" }]
        )?.map((item, index) => (
          <div key={item.category} className="flex items-center">
            <div
              className={`w-3 h-3 rounded-full mr-2`}
              style={{ backgroundColor: COLORS[index % COLORS.length] }}
            ></div>
            <span className="text-white/80 text-sm">{item.category}</span>
          </div>
        ))}
      </div>
    </div>
  );
};