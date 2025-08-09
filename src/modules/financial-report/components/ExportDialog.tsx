"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Download, FileText, Filter, FileSpreadsheet } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Income, Expenses, Profit, FinancialSummary } from "../types";

interface ExportDialogProps {
  isOpen: boolean;
  onClose: () => void;
  data: {
    incomes: Income[];
    expenses: Expenses[];
    profits: Profit[];
  };
  summary: FinancialSummary;
  formatCurrency: (amount: number) => string;
}

type ExportFormat = "csv" | "pdf" | "json";
type ExportType = "summary" | "detailed" | "custom";

// Simplified export data structures
interface ExportSummary {
  totalIncome: number;
  totalExpenses: number;
  netProfit: number;
  profitMargin: number;
  monthlyGrowth: number;
  generatedAt: string;
  [key: string]: unknown;
}

interface ExportIncome {
  id: number;
  name: string;
  amount: number;
  description: string;
  date: string;
  category: string;
  [key: string]: unknown;
}

interface ExportExpense {
  id: number;
  name: string;
  amount: number;
  description: string;
  date: string;
  category: string;
  [key: string]: unknown;
}

interface ExportProfit {
  id: number;
  amount: number;
  description: string;
  type: string;
  created_at: string;
  [key: string]: unknown;
}

interface ExportData {
  summary?: ExportSummary;
  incomes?: ExportIncome[];
  expenses?: ExportExpense[];
  profits?: ExportProfit[];
}

export default function ExportDialog({
  isOpen,
  onClose,
  data,
  summary,
  formatCurrency,
}: ExportDialogProps) {
  const [exportFormat, setExportFormat] = useState<ExportFormat>("csv");
  const [exportType, setExportType] = useState<ExportType>("summary");
  const [selectedSections, setSelectedSections] = useState({
    income: true,
    expenses: true,
    profit: true,
    summary: true,
    charts: false,
  });
  const [loading, setLoading] = useState(false);

  const handleSectionChange = (section: string, checked: boolean) => {
    setSelectedSections((prev) => ({
      ...prev,
      [section]: checked,
    }));
  };

  const generateCSV = (exportData: Record<string, unknown>[]) => {
    if (exportData.length === 0) return "";

    const headers = Object.keys(exportData[0]).join(",");
    const rows = exportData
      .map((row) =>
        Object.values(row)
          .map((value) =>
            typeof value === "string" && value.includes(",")
              ? `"${value}"`
              : value
          )
          .join(",")
      )
      .join("\n");

    return `${headers}\n${rows}`;
  };

  const generateJSON = (exportData: unknown) => {
    return JSON.stringify(exportData, null, 2);
  };

  const downloadFile = (
    content: string,
    filename: string,
    mimeType: string
  ) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleExport = async () => {
    try {
      setLoading(true);

      const timestamp = new Date().toISOString().split("T")[0];
      const exportData: ExportData = {};
      let filename = `financial-report-${timestamp}`;

      // Prepare data based on selected sections
      if (selectedSections.summary) {
        exportData.summary = {
          totalIncome: summary.totalIncome,
          totalExpenses: summary.totalExpenses,
          netProfit: summary.netProfit,
          profitMargin: summary.profitMargin,
          monthlyGrowth: summary.monthlyGrowth,
          generatedAt: new Date().toISOString(),
        };
      }

      if (selectedSections.income) {
        exportData.incomes = data.incomes.map(
          (income): ExportIncome => ({
            id: income.id,
            name: income.name,
            amount: income.amount,
            description: income.description,
            date: income.date,
            category: income.category?.name || "Unknown",
          })
        );
      }

      if (selectedSections.expenses) {
        exportData.expenses = data.expenses.map(
          (expense): ExportExpense => ({
            id: expense.id,
            name: expense.name,
            amount: expense.amount,
            description: expense.description,
            date: expense.date,
            category: expense.category?.name || "Unknown",
          })
        );
      }

      if (selectedSections.profit) {
        exportData.profits = data.profits.map(
          (profit): ExportProfit => ({
            id: profit.id,
            amount: profit.amount,
            description: profit.description,
            type: profit.type,
            created_at: profit.created_at,
          })
        );
      }

      // Export based on format
      let content: string;
      let mimeType: string;

      switch (exportFormat) {
        case "csv":
          if (exportType === "summary" && exportData.summary) {
            content = generateCSV([exportData.summary]);
            filename += "-summary.csv";
          } else if (exportType === "detailed") {
            // Combine all data into one CSV
            const allData: Array<
              ExportIncome | ExportExpense | (ExportProfit & { type: string })
            > = [
              ...(exportData.incomes || []).map((item) => ({
                ...item,
                type: "income",
              })),
              ...(exportData.expenses || []).map((item) => ({
                ...item,
                type: "expense",
              })),
              ...(exportData.profits || []).map((item) => ({
                ...item,
                type: "profit",
              })),
            ];
            content = generateCSV(
              allData as unknown as Record<string, unknown>[]
            );
            filename += "-detailed.csv";
          } else {
            // Custom export - create separate files
            if (selectedSections.income && exportData.incomes) {
              const incomeCSV = generateCSV(exportData.incomes);
              downloadFile(incomeCSV, `${filename}-income.csv`, "text/csv");
            }
            if (selectedSections.expenses && exportData.expenses) {
              const expenseCSV = generateCSV(exportData.expenses);
              downloadFile(expenseCSV, `${filename}-expenses.csv`, "text/csv");
            }
            if (selectedSections.profit && exportData.profits) {
              const profitCSV = generateCSV(exportData.profits);
              downloadFile(profitCSV, `${filename}-profits.csv`, "text/csv");
            }
            toast.success("File berhasil diekspor!");
            onClose();
            return;
          }
          mimeType = "text/csv";
          break;

        case "json":
          content = generateJSON(exportData);
          filename += ".json";
          mimeType = "application/json";
          break;

        case "pdf":
          // For PDF, we'll create a simple text-based report
          content = `FINANCIAL REPORT\nGenerated: ${new Date().toLocaleString()}\n\n`;

          if (exportData.summary) {
            content += `SUMMARY\n`;
            content += `Total Income: ${formatCurrency(
              exportData.summary.totalIncome
            )}\n`;
            content += `Total Expenses: ${formatCurrency(
              exportData.summary.totalExpenses
            )}\n`;
            content += `Net Profit: ${formatCurrency(
              exportData.summary.netProfit
            )}\n`;
            content += `Profit Margin: ${exportData.summary.profitMargin.toFixed(
              2
            )}%\n`;
            content += `Monthly Growth: ${exportData.summary.monthlyGrowth.toFixed(
              2
            )}%\n\n`;
          }

          if (exportData.incomes) {
            content += `INCOME RECORDS (${exportData.incomes.length})\n`;
            exportData.incomes.forEach((income, index) => {
              content += `${index + 1}. ${income.name} - ${formatCurrency(
                income.amount
              )} (${income.date})\n`;
            });
            content += "\n";
          }

          if (exportData.expenses) {
            content += `EXPENSE RECORDS (${exportData.expenses.length})\n`;
            exportData.expenses.forEach((expense, index) => {
              content += `${index + 1}. ${expense.name} - ${formatCurrency(
                expense.amount
              )} (${expense.date})\n`;
            });
            content += "\n";
          }

          filename += ".txt"; // We'll use .txt instead of .pdf for simplicity
          mimeType = "text/plain";
          break;

        default:
          throw new Error("Unsupported export format");
      }

      downloadFile(content, filename, mimeType);
      toast.success("Laporan berhasil diekspor!");
      onClose();
    } catch (error) {
      toast.error("Gagal mengekspor laporan");
      console.error("Export error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl bg-gradient-to-br from-gray-900/95 via-purple-900/90 to-gray-900/95 backdrop-blur-xl border border-white/20 text-white mx-4 shadow-2xl">
        {/* Animated Background */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {/* Floating Particles */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-purple-400/40 rounded-full"
              animate={{
                y: [0, -30, 0],
                x: [0, Math.random() * 40 - 20, 0],
                opacity: [0.2, 0.8, 0.2],
              }}
              transition={{
                duration: 4 + i * 0.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
            />
          ))}

          {/* Wavy Gradients */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-transparent to-blue-600/20"
            animate={{
              background: [
                "linear-gradient(45deg, rgba(139, 92, 246, 0.2), transparent, rgba(59, 130, 246, 0.2))",
                "linear-gradient(45deg, rgba(59, 130, 246, 0.2), transparent, rgba(139, 92, 246, 0.2))",
                "linear-gradient(45deg, rgba(139, 92, 246, 0.2), transparent, rgba(59, 130, 246, 0.2))",
              ],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>

        <DialogHeader className="relative z-10">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="flex items-center justify-center"
          >
            <motion.div
              className="p-3 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg"
              whileHover={{ scale: 1.05, rotate: 5 }}
              transition={{ duration: 0.2 }}
            >
              <Download className="w-6 h-6 text-white" />
            </motion.div>
          </motion.div>

          <DialogTitle className="text-2xl font-bold text-center">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.3 }}
            >
              Ekspor Laporan Keuangan
            </motion.span>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.3 }}
              className="flex justify-center mt-2"
            >
              <Badge
                variant="outline"
                className="border-blue-400/50 text-blue-300 bg-blue-500/20 text-sm"
              >
                Opsi Ekspor
              </Badge>
            </motion.div>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 relative z-10">
          {/* Export Format */}
          <Card className="bg-black/20 border-white/10 backdrop-blur-sm">
            <CardContent className="p-4 space-y-4">
              <h3 className="text-base sm:text-lg font-semibold text-white flex items-center">
                <FileText className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-purple-400" />
                Format Ekspor
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  {
                    value: "csv",
                    label: "CSV",
                    icon: FileSpreadsheet,
                    desc: "Kompatibel Excel",
                  },
                  {
                    value: "json",
                    label: "JSON",
                    icon: FileText,
                    desc: "Data terstruktur",
                  },
                  {
                    value: "pdf",
                    label: "PDF",
                    icon: FileText,
                    desc: "Laporan cetak",
                  },
                ].map((format) => (
                  <motion.div
                    key={format.value}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div
                      className={`p-3 rounded-lg border cursor-pointer transition-all ${
                        exportFormat === format.value
                          ? "border-purple-500/50 bg-purple-500/20 shadow-lg"
                          : "border-white/20 hover:border-purple-400/50 hover:bg-white/5"
                      }`}
                      onClick={() =>
                        setExportFormat(format.value as ExportFormat)
                      }
                    >
                      <div className="text-center">
                        <format.icon className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-2 text-purple-400" />
                        <h4 className="font-medium text-white text-sm">
                          {format.label}
                        </h4>
                        <p className="text-xs text-gray-300">{format.desc}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Export Type */}
          <Card className="bg-gradient-to-br from-purple-600/20 via-transparent to-blue-600/20 border-purple-200">
            <CardContent className="p-4 space-y-4 items-center justify-center mx-auto">
              <h3 className="text-lg font-semibold text-white flex items-center justify-center">
                <Filter className="w-5 h-5 mr-2 text-white" />
                Format Download
              </h3>

              <Select
                value={exportType}
                onValueChange={(value) => setExportType(value as ExportType)}
                
              >
                <SelectTrigger className="bg-white border-purple-200 text-gray-800">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-white border-purple-200">
                  <SelectItem
                    value="summary"
                    className="text-gray-800 hover:bg-purple-50"
                  >
                    Summary Only
                  </SelectItem>
                  <SelectItem
                    value="detailed"
                    className="text-gray-800 hover:bg-purple-50"
                  >
                    All Data (Combined)
                  </SelectItem>
                  <SelectItem
                    value="custom"
                    className="text-white hover:bg-white/10"
                  >
                    Custom Selection
                  </SelectItem>
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          {/* Custom Sections */}
          {exportType === "custom" && (
            <Card className="bg-black/20 border-white/10">
              <CardContent className="p-4 space-y-4">
                <h3 className="text-lg font-semibold text-white">
                  Select Sections
                </h3>

                <div className="space-y-3">
                  {[
                    { key: "summary", label: "Ringkasan Keuangan" },
                    { key: "income", label: "Catatan Pemasukan" },
                    { key: "expenses", label: "Catatan Pengeluaran" },
                    { key: "profit", label: "Catatan Laba" },
                  ].map(({ key, label }) => (
                    <label key={key} className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={
                          selectedSections[key as keyof typeof selectedSections]
                        }
                        onChange={(e) =>
                          handleSectionChange(key, e.target.checked)
                        }
                        className="rounded border-white/20 bg-white/5"
                      />
                      <span className="text-white">{label}</span>
                    </label>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Action Buttons */}
          <div className="flex justify-end space-x-3 pt-4 border-t border-white/10">
            <Button
              variant="outline"
              onClick={onClose}
              disabled={loading}
              className="bg-white/10 border-white/30 text-white hover:bg-white/20 transition-all duration-300"
            >
              Batal
            </Button>
            <Button
              onClick={handleExport}
              disabled={loading}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold shadow-lg transition-all duration-300"
            >
              {loading ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Mengekspor...
                </div>
              ) : (
                <div className="flex items-center">
                  <Download className="w-4 h-4 mr-2" />
                  Ekspor Laporan
                </div>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
