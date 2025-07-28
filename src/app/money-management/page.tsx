"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Ellipsis,
  Plus,
  TrendingDown,
  TrendingUp,
  Calendar,
} from "lucide-react";

// Types
interface Transaction {
  id: number;
  tanggal: string;
  kategori: string;
  deskripsi: string;
  jumlah: number;
}

interface Expense extends Transaction {
  metodePembayaran: string;
}

interface Income extends Transaction {
  pelanggan: string;
}

interface ExpenseData {
  [period: string]: Expense[];
}

interface IncomeData {
  [period: string]: Income[];
}

interface FormData {
  tanggal: string;
  kategori: string;
  deskripsi: string;
  jumlah: string;
  metodePembayaran: string;
  pelanggan: string;
}

type TabType = "pengeluaran" | "pemasukan";

type ExpenseCategory =
  | "Operasional"
  | "Utilitas"
  | "Produksi"
  | "Marketing"
  | "Administrasi";
type IncomeCategory = "Penjualan Produk" | "Jasa" | "Investasi" | "Lainnya";
type PaymentMethod = "Cash" | "Transfer Bank" | "Kartu Kredit" | "E-Wallet";

const ExpenseIncomeTracker: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>("pengeluaran");
  const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);

  // Sample data for expenses grouped by time period
  const [expenses] = useState<ExpenseData>({
    "Januari 2025": [
      {
        id: 1,
        tanggal: "2025-01-15",
        kategori: "Operasional",
        deskripsi: "Pembelian alat tulis kantor",
        jumlah: 350000,
        metodePembayaran: "Transfer Bank",
      },
      {
        id: 2,
        tanggal: "2025-01-20",
        kategori: "Utilitas",
        deskripsi: "Biaya listrik bulan Januari",
        jumlah: 1200000,
        metodePembayaran: "Cash",
      },
    ],
    "Februari 2025": [
      {
        id: 3,
        tanggal: "2025-02-05",
        kategori: "Produksi",
        deskripsi: "Pembelian bahan baku",
        jumlah: 2500000,
        metodePembayaran: "Transfer Bank",
      },
      {
        id: 4,
        tanggal: "2025-02-12",
        kategori: "Marketing",
        deskripsi: "Iklan Facebook Ads",
        jumlah: 800000,
        metodePembayaran: "Kartu Kredit",
      },
    ],
  });

  // Sample data for income grouped by time period
  const [income] = useState<IncomeData>({
    "Januari 2025": [
      {
        id: 1,
        tanggal: "2025-01-16",
        kategori: "Penjualan Produk",
        deskripsi: "Penjualan produk A",
        jumlah: 5000000,
        pelanggan: "PT. ABC",
      },
      {
        id: 2,
        tanggal: "2025-01-25",
        kategori: "Jasa",
        deskripsi: "Konsultasi bisnis",
        jumlah: 3000000,
        pelanggan: "CV. XYZ",
      },
    ],
    "Februari 2025": [
      {
        id: 3,
        tanggal: "2025-02-08",
        kategori: "Penjualan Produk",
        deskripsi: "Penjualan produk B",
        jumlah: 7500000,
        pelanggan: "PT. DEF",
      },
      {
        id: 4,
        tanggal: "2025-02-18",
        kategori: "Investasi",
        deskripsi: "Return investasi saham",
        jumlah: 2000000,
        pelanggan: "Bank Mandiri",
      },
    ],
  });

  const [formData, setFormData] = useState<FormData>({
    tanggal: "",
    kategori: "",
    deskripsi: "",
    jumlah: "",
    metodePembayaran: "",
    pelanggan: "",
  });

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const calculateTotalByPeriod = (data: ExpenseData | IncomeData): number => {
    return Object.values(data)
      .flat()
      .reduce((total, item) => total + item.jumlah, 0);
  };

  const calculatePeriodTotal = (periodData: Expense[] | Income[]): number => {
    return periodData.reduce((total, item) => total + item.jumlah, 0);
  };

  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement> | React.MouseEvent<HTMLButtonElement>
  ): void => {
    e.preventDefault();
    // Logic to add new entry would go here
    setFormData({
      tanggal: "",
      kategori: "",
      deskripsi: "",
      jumlah: "",
      metodePembayaran: "",
      pelanggan: "",
    });
    setIsDialogOpen(false);
  };

  const currentData: ExpenseData | IncomeData =
    activeTab === "pengeluaran" ? expenses : income;
  const totalAmount: number = calculateTotalByPeriod(currentData);

  return (
    <div className="pl-10 p-6 z-10 relative">
      <div className="flex flex-row justify-between items-center mb-8 space-x-4 border-b border-white/10 pb-4">
        <div>
          <h1 className="text-4xl font-bold text-white">
            {activeTab === "pengeluaran" ? "Pengeluaran" : "Pemasukan"} &
            Laporan Keuangan
          </h1>
          <p className="text-white/60 text-sm mt-2">
            Kelola dan pantau {activeTab} bisnis Anda dengan kategorisasi
            berdasarkan periode waktu.
          </p>
          <p className="text-white mt-3">
            Data terorganisir berdasarkan bulan untuk analisis yang lebih mudah
            dan akurat.
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/60 text-sm">Total Pemasukan</p>
              <p className="text-2xl font-bold text-green-400">
                {formatCurrency(calculateTotalByPeriod(income))}
              </p>
            </div>
            <TrendingUp className="h-8 w-8 text-green-400" />
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/60 text-sm">Total Pengeluaran</p>
              <p className="text-2xl font-bold text-red-400">
                {formatCurrency(calculateTotalByPeriod(expenses))}
              </p>
            </div>
            <TrendingDown className="h-8 w-8 text-red-400" />
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/60 text-sm">Laba Bersih</p>
              <p
                className={`text-2xl font-bold ${
                  calculateTotalByPeriod(income) -
                    calculateTotalByPeriod(expenses) >=
                  0
                    ? "text-green-400"
                    : "text-red-400"
                }`}
              >
                {formatCurrency(
                  calculateTotalByPeriod(income) -
                    calculateTotalByPeriod(expenses)
                )}
              </p>
            </div>
            <Calendar className="h-8 w-8 text-blue-400" />
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-1 bg-white/10 backdrop-blur-xl border border-white/20 rounded-lg p-1 mb-6 w-fit">
        <button
          onClick={() => setActiveTab("pengeluaran")}
          className={`px-6 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
            activeTab === "pengeluaran"
              ? "bg-white text-gray-900"
              : "text-white hover:bg-white/10"
          }`}
        >
          Pengeluaran
        </button>
        <button
          onClick={() => setActiveTab("pemasukan")}
          className={`px-6 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
            activeTab === "pemasukan"
              ? "bg-white text-gray-900"
              : "text-white hover:bg-white/10"
          }`}
        >
          Pemasukan
        </button>
      </div>

      {/* Add Entry Dialog */}
      {isDialogOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-gray-900 border border-white/20 rounded-lg p-6 w-full max-w-md mx-4 text-white">
            <div className="mb-4">
              <h3 className="text-lg font-semibold">
                Tambah{" "}
                {activeTab === "pengeluaran" ? "Pengeluaran" : "Pemasukan"} Baru
              </h3>
              <p className="text-white/60 text-sm mt-1">
                Isi form di bawah untuk menambah {activeTab} baru.
              </p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Tanggal
                  </label>
                  <input
                    type="date"
                    value={formData.tanggal}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setFormData({ ...formData, tanggal: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-md text-white"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Kategori
                  </label>
                  <select
                    value={formData.kategori}
                    onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                      setFormData({ ...formData, kategori: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-md text-white"
                    required
                  >
                    <option value="">Pilih kategori</option>
                    {activeTab === "pengeluaran" ? (
                      <>
                        <option value="Operasional">Operasional</option>
                        <option value="Utilitas">Utilitas</option>
                        <option value="Produksi">Produksi</option>
                        <option value="Marketing">Marketing</option>
                        <option value="Administrasi">Administrasi</option>
                      </>
                    ) : (
                      <>
                        <option value="Penjualan Produk">
                          Penjualan Produk
                        </option>
                        <option value="Jasa">Jasa</option>
                        <option value="Investasi">Investasi</option>
                        <option value="Lainnya">Lainnya</option>
                      </>
                    )}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Deskripsi
                </label>
                <textarea
                  placeholder="Masukkan deskripsi detail..."
                  value={formData.deskripsi}
                  onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                    setFormData({ ...formData, deskripsi: e.target.value })
                  }
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-md text-white h-20 resize-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Jumlah (IDR)
                  </label>
                  <input
                    type="number"
                    placeholder="0"
                    value={formData.jumlah}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setFormData({ ...formData, jumlah: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-md text-white"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    {activeTab === "pengeluaran"
                      ? "Metode Pembayaran"
                      : "Pelanggan"}
                  </label>
                  {activeTab === "pengeluaran" ? (
                    <select
                      value={formData.metodePembayaran}
                      onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                        setFormData({
                          ...formData,
                          metodePembayaran: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-md text-white"
                      required
                    >
                      <option value="">Pilih metode</option>
                      <option value="Cash">Cash</option>
                      <option value="Transfer Bank">Transfer Bank</option>
                      <option value="Kartu Kredit">Kartu Kredit</option>
                      <option value="E-Wallet">E-Wallet</option>
                    </select>
                  ) : (
                    <input
                      placeholder="Nama pelanggan/klien"
                      value={formData.pelanggan}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setFormData({ ...formData, pelanggan: e.target.value })
                      }
                      className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-md text-white"
                      required
                    />
                  )}
                </div>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsDialogOpen(false)}
                  className="flex-1 px-4 py-2 border border-white/20 text-white rounded-md hover:bg-white/10 transition-all duration-200"
                >
                  Batal
                </button>
                <button
                  onClick={handleSubmit}
                  className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-all duration-200"
                >
                  Simpan
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Data Tables Grouped by Time Period */}
      <div className="flex flex-col space-y-14">
        {Object.entries(currentData).map(
          ([period, periodData]: [string, Expense[] | Income[]]) => (
            <div key={period} className="flex flex-col space-y-4">
              <div className="flex flex-row justify-between">
                <div>
                  <p className="text-2xl font-semibold text-white">{period}</p>
                  <p className="text-white/60 text-sm mt-1">
                    Total:{" "}
                    <span
                      className={`font-semibold ${
                        activeTab === "pengeluaran"
                          ? "text-red-400"
                          : "text-green-400"
                      }`}
                    >
                      {formatCurrency(calculatePeriodTotal(periodData))}
                    </span>
                  </p>
                </div>
                <Button
                  onClick={() => setIsDialogOpen(true)}
                  className="bg-white/10 backdrop-blur-xl border border-white/20 text-white hover:bg-white/20 hover:text-gray-300 transition-all duration-200"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Tambah{" "}
                  {activeTab === "pengeluaran" ? "Pengeluaran" : "Pemasukan"}
                </Button>
              </div>

              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-lg overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-white/10">
                        <th className="text-left p-4 text-white font-medium">
                          Tanggal
                        </th>
                        <th className="text-left p-4 text-white font-medium">
                          Kategori
                        </th>
                        <th className="text-left p-4 text-white font-medium">
                          Deskripsi
                        </th>
                        <th className="text-left p-4 text-white font-medium">
                          Jumlah
                        </th>
                        <th className="text-left p-4 text-white font-medium">
                          {activeTab === "pengeluaran"
                            ? "Metode Pembayaran"
                            : "Pelanggan"}
                        </th>
                        <th className="text-left p-4 text-white font-medium"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {periodData.map((item: Expense | Income) => (
                        <tr
                          key={item.id}
                          className="border-b border-white/5 hover:bg-white/5"
                        >
                          <td className="p-4 text-white">{item.tanggal}</td>
                          <td className="p-4 text-white">
                            <span className="px-2 py-1 rounded-full text-xs bg-blue-500/20 text-blue-300">
                              {item.kategori}
                            </span>
                          </td>
                          <td className="p-4 text-white">{item.deskripsi}</td>
                          <td
                            className={`p-4 font-semibold ${
                              activeTab === "pengeluaran"
                                ? "text-red-400"
                                : "text-green-400"
                            }`}
                          >
                            {formatCurrency(item.jumlah)}
                          </td>
                          <td className="p-4 text-white">
                            {activeTab === "pengeluaran"
                              ? (item as Expense).metodePembayaran
                              : (item as Income).pelanggan}
                          </td>
                          <td className="p-4">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button
                                  variant="ghost"
                                  className="text-white hover:bg-white/10"
                                >
                                  <Ellipsis className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent
                                align="start"
                                className="bg-gray-800 border-white/20"
                              >
                                <DropdownMenuGroup>
                                  <DropdownMenuItem className="text-white hover:bg-white/10">
                                    Edit
                                  </DropdownMenuItem>
                                  <DropdownMenuItem className="text-red-400 hover:bg-red-500/10">
                                    Delete
                                  </DropdownMenuItem>
                                </DropdownMenuGroup>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default ExpenseIncomeTracker;
