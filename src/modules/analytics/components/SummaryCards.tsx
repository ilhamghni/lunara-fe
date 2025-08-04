import { CategoryBreakdown, TopProduct } from "@/modules/analytics/types";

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

export const SummaryCards = ({ categoryBreakdown, topProducts }: SummaryCardsProps) => {
  return (
    <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
        <h4 className="text-white font-semibold mb-2">Kategori Teratas</h4>
        <p className="text-2xl font-bold text-white">
          {categoryBreakdown?.length > 0
            ? categoryBreakdown[0].category
            : "Tidak ada data"}
        </p>
        <p className="text-white/60 text-sm">
          {categoryBreakdown?.length > 0
            ? `${formatCurrency(categoryBreakdown[0].revenue)} total`
            : "Belum ada transaksi"}
        </p>
        <div className="mt-2">
          <span className="text-green-400 text-xs">
            Kategori dengan pendapatan tertinggi
          </span>
        </div>
      </div>

      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4">
        <h4 className="text-white font-semibold mb-2">Produk Teratas</h4>
        <p className="text-2xl font-bold text-white">
          {topProducts?.length > 0
            ? topProducts[0].product_name
            : "Tidak ada data"}
        </p>
        <p className="text-white/60 text-sm">
          {topProducts?.length > 0
            ? `${formatCurrency(topProducts[0].revenue)} total`
            : "Belum ada transaksi"}
        </p>
        <div className="mt-2">
          <span className="text-blue-400 text-xs">
            Produk dengan penjualan tertinggi
          </span>
        </div>
      </div>
    </div>
  );
};