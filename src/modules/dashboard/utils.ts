import dayjs from "dayjs";
import { DateRange } from "@/modules/analytics/types";

export const getLast30DaysRange = (): DateRange => {
  const endDate = dayjs().format("YYYY-MM-DD");
  const startDate = dayjs().subtract(30, "day").format("YYYY-MM-DD");
  return { start_date: startDate, end_date: endDate };
};

export const formatCurrency = (amount: number): string =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(amount);

export const getDashboardSuggestions = () => [
  "Bagaimana penjualan hari ini?",
  "Analisis tren penjualan bulan ini",
  "Berapa total pendapatan minggu lalu?",
  "Produk mana yang paling laris?",
  "Bandingkan penjualan Q1 vs Q2",
  "Prediksi penjualan bulan depan",
  "Bagaimana performa keuangan bulan ini?",
  "Analisis pengeluaran terbesar",
];
