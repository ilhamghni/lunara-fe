import { CategoryBreakdown, TopProduct } from "@/modules/analytics/types";
import { motion } from "framer-motion";

interface SummaryCardsProps {
  categoryBreakdown: CategoryBreakdown[];
  topProducts: TopProduct[];
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

export const SummaryCards = ({
  categoryBreakdown,
  topProducts,
}: SummaryCardsProps) => {
  return (
    <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white/90 backdrop-blur-xl border border-purple-200/50 rounded-xl p-4 shadow-lg"
      >
        <h4 className="text-gray-900 font-semibold mb-2">Kategori Teratas</h4>
        <p className="text-2xl font-bold text-gray-900">
          {categoryBreakdown?.length > 0
            ? categoryBreakdown[0].category
            : "Tidak ada data"}
        </p>
        <p className="text-gray-600 text-sm">
          {categoryBreakdown?.length > 0
            ? `${formatCurrency(categoryBreakdown[0].revenue)} total`
            : "Belum ada transaksi"}
        </p>
        <div className="mt-2">
          <span className="text-green-600 text-xs bg-green-50 px-2 py-1 rounded-md">
            Kategori dengan pendapatan tertinggi
          </span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-white/90 backdrop-blur-xl border border-purple-200/50 rounded-xl p-4 shadow-lg"
      >
        <h4 className="text-gray-900 font-semibold mb-2">Produk Teratas</h4>
        <p className="text-2xl font-bold text-gray-900">
          {topProducts?.length > 0
            ? topProducts[0].product_name
            : "Tidak ada data"}
        </p>
        <p className="text-gray-600 text-sm">
          {topProducts?.length > 0
            ? `${formatCurrency(topProducts[0].revenue)} total`
            : "Belum ada transaksi"}
        </p>
        <div className="mt-2">
          <span className="text-blue-600 text-xs bg-blue-50 px-2 py-1 rounded-md">
            Produk dengan penjualan tertinggi
          </span>
        </div>
      </motion.div>
    </div>
  );
};
