"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  Calendar,
  Search,
  Filter,
  X,
  CalendarDays,
  // DollarSign,
  Tag,
} from "lucide-react";
import { FinancialFilters, IncomeCategory, ExpensesCategory } from "../types";
import { cn } from "@/lib/utils";

interface AdvancedFiltersProps {
  filters: FinancialFilters;
  onFiltersChange: (filters: FinancialFilters) => void;
  incomeCategories: IncomeCategory[];
  expensesCategories: ExpensesCategory[];
}

export default function AdvancedFilters({
  filters,
  onFiltersChange,
  incomeCategories,
  expensesCategories,
}: AdvancedFiltersProps) {
  const updateFilter = <K extends keyof FinancialFilters>(
    key: K,
    value: FinancialFilters[K]
  ) => {
    onFiltersChange({
      ...filters,
      [key]: value,
    });
  };

  const [activePreset, setActivePreset] = useState<string | null>(null);

  const resetFilters = () => {
    onFiltersChange({
      dateRange: null,
      category: "all",
      minAmount: 0,
      maxAmount: 0,
      searchQuery: "",
    });

    setActivePreset(null);
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (filters.category !== "all") count++;
    if (filters.minAmount > 0) count++;
    if (filters.maxAmount > 0) count++;
    if (filters.searchQuery) count++;
    return count;
  };

  const allCategories = [
    ...incomeCategories.map((cat) => ({ ...cat, type: "income" as const })),
    ...expensesCategories.map((cat) => ({ ...cat, type: "expense" as const })),
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-6"
    >
      <Card className="bg-white/90 border-purple-200 backdrop-blur-xl shadow-lg">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" />
              <h3 className="text-base sm:text-lg font-semibold text-gray-800">
                Filter Lanjutan
              </h3>
              {getActiveFiltersCount() > 0 && (
                <Badge
                  variant="secondary"
                  className="bg-purple-100 text-purple-700 text-xs"
                >
                  {getActiveFiltersCount()} aktif
                </Badge>
              )}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={resetFilters}
              className="border-purple-200 text-gray-800 hover:bg-purple-50 bg-transparent text-xs sm:text-sm"
            >
              <X className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
              Reset
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Search */}
            <div className="space-y-2 sm:col-span-2 lg:col-span-1">
              <Label className="text-gray-700 flex items-center text-xs sm:text-sm font-medium">
                <Search className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                Pencarian
              </Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-3 h-3 sm:w-4 sm:h-4" />
                <Input
                  placeholder="Cari transaksi..."
                  value={filters.searchQuery}
                  onChange={(e) => updateFilter("searchQuery", e.target.value)}
                  className="pl-8 sm:pl-10 bg-white/5 border-white/20 text-white placeholder:text-gray-400 focus:border-blue-400/50 focus:ring-1 focus:ring-blue-400/20 text-xs sm:text-sm"
                />
              </div>
            </div>

            {/* Date Range */}
            <div className="space-y-2 sm:col-span-2 lg:col-span-1">
              <Label className="text-white/90 flex items-center text-xs sm:text-sm font-medium">
                <CalendarDays className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                Rentang Tanggal
              </Label>
              <div className="grid grid-cols-2 gap-2">
                <Input
                  type="date"
                  value={filters.dateRange?.startDate ?? ""}
                  onChange={(e) =>
                    updateFilter("dateRange", {
                      ...(filters.dateRange || { startDate: "", endDate: "" }),
                      startDate: e.target.value,
                    })
                  }
                  className="bg-white/5 border-white/20 text-white focus:border-blue-400/50 focus:ring-1 focus:ring-blue-400/20 text-xs sm:text-sm"
                />
                <Input
                  type="date"
                  value={filters.dateRange?.endDate ?? ""}
                  onChange={(e) =>
                    updateFilter("dateRange", {
                      ...(filters.dateRange || { startDate: "", endDate: "" }),
                      endDate: e.target.value,
                    })
                  }
                  className="bg-white border-purple-200 text-gray-800 focus:border-purple-400 focus:ring-1 focus:ring-purple-400/20 text-xs sm:text-sm"
                />
              </div>
            </div>

            {/* Category */}
            <div className="space-y-2">
              <Label className="text-gray-700 flex items-center text-sm font-medium">
                <Tag className="w-4 h-4 mr-2" />
                Kategori
              </Label>
              <Select
                value={filters.category}
                onValueChange={(value) => updateFilter("category", value)}
              >
                <SelectTrigger className="bg-white border-purple-200 text-gray-800 focus:border-purple-400 focus:ring-1 focus:ring-purple-400/20">
                  <SelectValue placeholder="Semua Kategori" />
                </SelectTrigger>
                <SelectContent className="bg-white border-purple-200">
                  <SelectItem
                    key="all"
                    value="all"
                    className="text-gray-800 hover:bg-purple-50"
                  >
                    Semua Kategori
                  </SelectItem>
                  {allCategories.map((category) => (
                    <SelectItem
                      key={`${category.type}-${category.id}`}
                      value={category.id.toString()}
                      className="text-gray-800 hover:bg-purple-50"
                    >
                      <div className="flex items-center space-x-2">
                        <Badge
                          variant="outline"
                          className={`text-xs ${
                            category.type === "income"
                              ? "border-green-200 text-green-700 bg-green-50"
                              : "border-red-200 text-red-700 bg-red-50"
                          }`}
                        >
                          {category.type === "income"
                            ? "Pemasukan"
                            : "Pengeluaran"}
                        </Badge>
                        <span>{category.name}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Amount Range */}
            {/* <div className="space-y-2">
              <Label className="text-white/90 flex items-center text-sm font-medium">
                <DollarSign className="w-4 h-4 mr-2" />
                Amount Range
              </Label>
              <div className="grid grid-cols-2 gap-2">
                <Input
                  type="number"
                  placeholder="Min"
                  value={filters.minAmount || ""}
                  onChange={(e) =>
                    updateFilter("minAmount", parseFloat(e.target.value) || 0)
                  }
                  className="bg-white/5 border-white/20 text-white placeholder:text-gray-400 focus:border-blue-400/50 focus:ring-1 focus:ring-blue-400/20"
                />
                <Input
                  type="number"
                  placeholder="Max"
                  value={filters.maxAmount || ""}
                  onChange={(e) =>
                    updateFilter("maxAmount", parseFloat(e.target.value) || 0)
                  }
                  className="bg-white/5 border-white/20 text-white placeholder:text-gray-400 focus:border-blue-400/50 focus:ring-1 focus:ring-blue-400/20"
                />
              </div>
            </div> */}
          </div>

          {/* Quick Filters */}
          <div className="mt-6 pt-4 border-t border-purple-200">
            <div className="flex items-center space-x-2 mb-3">
              <Calendar className="w-4 h-4 text-purple-600" />
              <span className="text-gray-700 text-sm font-medium">
                Filter Cepat Tanggal:
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                {
                  label: "Hari Ini",
                  startDate: new Date().toISOString().split("T")[0],
                  endDate: new Date().toISOString().split("T")[0],
                },
                {
                  label: "Minggu Ini",
                  startDate: new Date(
                    new Date().setDate(
                      new Date().getDate() - new Date().getDay()
                    )
                  )
                    .toISOString()
                    .split("T")[0],
                  endDate: new Date().toISOString().split("T")[0],
                },
                {
                  label: "Bulan Ini",
                  startDate: new Date(
                    new Date().getFullYear(),
                    new Date().getMonth(),
                    1
                  )
                    .toISOString()
                    .split("T")[0],
                  endDate: new Date().toISOString().split("T")[0],
                },
                {
                  label: "Bulan Lalu",
                  startDate: new Date(
                    new Date().getFullYear(),
                    new Date().getMonth() - 1,
                    1
                  )
                    .toISOString()
                    .split("T")[0],
                  endDate: new Date(
                    new Date().getFullYear(),
                    new Date().getMonth(),
                    0
                  )
                    .toISOString()
                    .split("T")[0],
                },
                {
                  label: "Tahun Ini",
                  startDate: new Date(new Date().getFullYear(), 0, 1)
                    .toISOString()
                    .split("T")[0],
                  endDate: new Date().toISOString().split("T")[0],
                },
              ].map((preset, index) => (
                <Button
                  key={`date-preset-${index}`}
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    updateFilter("dateRange", {
                      startDate: preset.startDate,
                      endDate: preset.endDate,
                    });
                    setActivePreset(preset.label);
                  }}
                  className={cn(
                    "border-purple-200 text-gray-700 hover:bg-purple-50 text-xs bg-white hover:border-purple-400 transition-all duration-200",
                    activePreset === preset.label &&
                      "bg-purple-50 border-purple-400 text-purple-700"
                  )}
                >
                  {preset.label}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
