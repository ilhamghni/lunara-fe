"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Product } from "../../product/types";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Edit,
  Trash2,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  Package,
  Edit3,
} from "lucide-react";
import { Income, Expenses, IncomeCategory, ExpensesCategory } from "../types";
import { formatDate, getCategoryName } from "../utils";

interface DataTableProps {
  data: (Income | Expenses)[];
  type: "income" | "expenses";
  categories: (IncomeCategory | ExpensesCategory)[];
  products: Product[];
  formatCurrency: (amount: number) => string;
  onEdit: (item: Income | Expenses) => void;
  onDelete: (id: number) => void;
  loading?: boolean;
}

export default function EnhancedDataTable({
  data,
  type,
  categories,
  products,
  formatCurrency,
  onEdit,
  onDelete,
  loading = false,
}: DataTableProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const totalPages = Math.ceil(data.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = data.slice(startIndex, startIndex + itemsPerPage);

  if (loading) {
    return (
      <Card className="bg-white/80 border-purple-200 shadow-lg">
        <CardContent className="p-4 sm:p-6">
          <div className="flex items-center justify-center h-32">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-white/80 border-purple-200 shadow-lg backdrop-blur-xl relative overflow-hidden">
      {/* Wavy Line Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <svg
          className="absolute top-0 right-0 w-20 h-20 opacity-10"
          viewBox="0 0 80 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M80 0C70 10 60 20 50 15C40 10 30 5 20 10C15 12 10 18 5 15C2 13 0 8 0 0H80Z"
            fill="url(#table-wave-1)"
          />
          <defs>
            <linearGradient
              id="table-wave-1"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="rgba(139, 92, 246, 0.3)" />
              <stop offset="100%" stopColor="rgba(139, 92, 246, 0.1)" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <CardHeader className="pb-3 sm:pb-6 relative z-10">
        <CardTitle className="text-gray-800 text-sm sm:text-base">
          {type === "income" ? "Catatan Pemasukan" : "Catatan Pengeluaran"} (
          {data.length})
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0 relative z-10">
        {data.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-600 text-sm">
              Tidak ada catatan{" "}
              {type === "income" ? "pemasukan" : "pengeluaran"} ditemukan.
              Tambahkan data untuk memulai.
            </p>
          </div>
        ) : (
          <>
            {/* Mobile Card View */}
            <div className="block sm:hidden space-y-3">
              {paginatedData.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-purple-50/50 rounded-lg p-4 border border-purple-200"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-gray-800 font-medium text-sm truncate">
                        {item.name}
                      </h3>
                      <p className="text-gray-500 text-xs mt-1">
                        {formatDate(item.date)}
                      </p>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-gray-500 hover:text-gray-700 hover:bg-purple-100 ml-2"
                        >
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        align="end"
                        className="bg-white border-purple-200"
                      >
                        <DropdownMenuItem
                          onClick={() => onEdit(item)}
                          className="text-gray-700 hover:bg-purple-50 cursor-pointer"
                        >
                          <Edit className="w-4 h-4 mr-2" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => onDelete(item.id)}
                          className="text-red-600 hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Hapus
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600 text-xs">Jumlah:</span>
                      <Badge
                        variant="outline"
                        className={
                          type === "income"
                            ? "border-green-200 text-green-600 bg-green-50 text-xs"
                            : "border-red-200 text-red-600 bg-red-50 text-xs"
                        }
                      >
                        {formatCurrency(item.amount)}
                      </Badge>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-gray-600 text-xs">Kategori:</span>
                      <span className="text-gray-700 text-xs">
                        {getCategoryName(item.category_id, categories)}
                      </span>
                    </div>

                    {item.product_id && (
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600 text-xs">Produk:</span>
                        <Badge
                          variant="secondary"
                          className="bg-blue-50 text-blue-600 text-xs"
                        >
                          <Package className="w-3 h-3 mr-1" />
                          {products.find((p) => p.id === item.product_id)
                            ?.name || "Produk Tidak Diketahui"}
                        </Badge>
                      </div>
                    )}

                    {item.description && (
                      <div className="mt-2">
                        <span className="text-gray-600 text-xs">
                          Deskripsi:
                        </span>
                        <p className="text-gray-700 text-xs mt-1 line-clamp-2">
                          {item.description}
                        </p>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Desktop Table View */}
            <div className="hidden sm:block overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-purple-200">
                    <TableHead className="text-gray-600 text-sm">
                      Nama
                    </TableHead>
                    <TableHead className="text-gray-600 text-sm">
                      Jumlah
                    </TableHead>
                    <TableHead className="text-gray-600 text-sm">
                      Kategori
                    </TableHead>
                    <TableHead className="text-gray-600 text-sm">
                      Produk
                    </TableHead>
                    <TableHead className="text-gray-600 text-sm">
                      Tanggal
                    </TableHead>
                    <TableHead className="text-gray-600 text-sm">
                      Deskripsi
                    </TableHead>
                    <TableHead className="text-gray-600 text-sm">
                      Kuantitas
                    </TableHead>
                    <TableHead className="text-gray-600 text-right text-sm">
                      Aksi
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedData.map((item, index) => (
                    <motion.tr
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-purple-200 hover:bg-purple-50/30 transition-colors"
                    >
                      <TableCell className="text-gray-800 font-medium text-sm">
                        {item.name}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={
                            type === "income"
                              ? "border-green-200 text-green-600 bg-green-50 text-xs"
                              : "border-red-200 text-red-600 bg-red-50 text-xs"
                          }
                        >
                          {formatCurrency(item.amount)}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-gray-700 text-sm">
                        {getCategoryName(item.category_id, categories)}
                      </TableCell>
                      <TableCell className="text-gray-700">
                        {item.product_id ? (
                          <Badge
                            variant="secondary"
                            className="bg-blue-50 text-blue-600 text-xs"
                          >
                            <Package className="w-3 h-3 mr-1" />
                            {products.find((p) => p.id === item.product_id)
                              ?.name || "Produk Tidak Diketahui"}
                          </Badge>
                        ) : (
                          <Badge
                            variant="secondary"
                            className="bg-gray-100 text-gray-600 text-xs"
                          >
                            <Edit3 className="w-3 h-3 mr-1" />
                            Input Manual
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-gray-700 text-sm">
                        {formatDate(item.date)}
                      </TableCell>
                      <TableCell className="text-gray-700 max-w-[200px] truncate text-sm">
                        {item.description}
                      </TableCell>
                       <TableCell className="text-gray-700 text-sm">
                        {item.stock ? item.stock : 0} 
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-gray-500 hover:text-gray-700 hover:bg-purple-100"
                            >
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent
                            align="end"
                            className="bg-white border-purple-200"
                          >
                            <DropdownMenuItem
                              onClick={() => onEdit(item)}
                              className="text-gray-700 hover:bg-purple-50 cursor-pointer"
                            >
                              <Edit className="w-4 h-4 mr-2" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => onDelete(item.id)}
                              className="text-red-600 hover:bg-red-50 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4 mr-2" />
                              Hapus
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </motion.tr>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6 pt-4 border-t border-purple-200">
                <div className="text-sm text-gray-600 order-2 sm:order-1">
                  Menampilkan {startIndex + 1} hingga{" "}
                  {Math.min(startIndex + itemsPerPage, data.length)} dari{" "}
                  {data.length} entri
                </div>
                <div className="flex items-center gap-2 order-1 sm:order-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      setCurrentPage((prev) => Math.max(1, prev - 1))
                    }
                    disabled={currentPage === 1}
                    className="border-purple-200 text-purple-700 hover:bg-purple-50 text-xs px-2 sm:px-3"
                  >
                    <ChevronLeft className="w-3 h-3 sm:w-4 sm:h-4" />
                  </Button>

                  <span className="flex items-center px-2 sm:px-3 text-xs sm:text-sm text-gray-600">
                    Halaman {currentPage} dari {totalPages}
                  </span>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                    }
                    disabled={currentPage === totalPages}
                    className="border-purple-200 text-purple-700 hover:bg-purple-50 text-xs px-2 sm:px-3"
                  >
                    <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
                  </Button>
                </div>
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}
