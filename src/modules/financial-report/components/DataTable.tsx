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
      <Card className="bg-black/20 border-white/10">
        <CardContent className="p-6">
          <div className="flex items-center justify-center h-32">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-black/20 border-white/10">
      <CardHeader>
        <CardTitle className="text-white">
          {type === "income" ? "Income" : "Expenses"} Records ({data.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        {data.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-400">
              No {type} records found. Add some data to get started.
            </p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-white/10">
                    <TableHead className="text-gray-300">Name</TableHead>
                    <TableHead className="text-gray-300">Amount</TableHead>
                    <TableHead className="text-gray-300">Category</TableHead>
                    <TableHead className="text-gray-300">Product</TableHead>
                    <TableHead className="text-gray-300">Date</TableHead>
                    <TableHead className="text-gray-300">Description</TableHead>
                    <TableHead className="text-gray-300 text-right">
                      Actions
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
                      className="border-white/10 hover:bg-white/5 transition-colors"
                    >
                      <TableCell className="text-white font-medium">
                        {item.name}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={
                            type === "income"
                              ? "border-green-500/50 text-green-400 bg-green-500/10"
                              : "border-red-500/50 text-red-400 bg-red-500/10"
                          }
                        >
                          {formatCurrency(item.amount)}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-gray-300">
                        {getCategoryName(item.category_id, categories)}
                      </TableCell>
                      <TableCell className="text-gray-300">
                        {item.product_id ? (
                          <Badge
                            variant="secondary"
                            className="bg-blue-500/20 text-blue-300 text-xs"
                          >
                            <Package className="w-3 h-3 mr-1" />
                            {products.find((p) => p.id === item.product_id)
                              ?.name || "Unknown Product"}
                          </Badge>
                        ) : (
                          <Badge
                            variant="secondary"
                            className="bg-gray-500/20 text-gray-400 text-xs"
                          >
                            <Edit3 className="w-3 h-3 mr-1" />
                            Manual Entry
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-gray-300">
                        {formatDate(item.date)}
                      </TableCell>
                      <TableCell className="text-gray-300 max-w-[200px] truncate">
                        {item.description}
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-gray-400 hover:text-white hover:bg-white/10"
                            >
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent
                            align="end"
                            className="bg-slate-800 border-white/10"
                          >
                            <DropdownMenuItem
                              onClick={() => onEdit(item)}
                              className="text-white hover:bg-white/10 cursor-pointer"
                            >
                              <Edit className="w-4 h-4 mr-2" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => onDelete(item.id)}
                              className="text-red-400 hover:bg-red-500/10 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4 mr-2" />
                              Delete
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
              <div className="flex items-center justify-between mt-4">
                <p className="text-sm text-gray-400">
                  Showing {startIndex + 1} to{" "}
                  {Math.min(startIndex + itemsPerPage, data.length)} of{" "}
                  {data.length} entries
                </p>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      setCurrentPage((prev) => Math.max(1, prev - 1))
                    }
                    disabled={currentPage === 1}
                    className="border-white/20 text-white hover:bg-white/10"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>

                  <span className="flex items-center px-3 text-sm text-gray-300">
                    Page {currentPage} of {totalPages}
                  </span>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                    }
                    disabled={currentPage === totalPages}
                    className="border-white/20 text-white hover:bg-white/10"
                  >
                    <ChevronRight className="w-4 h-4" />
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
