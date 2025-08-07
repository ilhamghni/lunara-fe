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
      <DialogContent className="max-w-2xl bg-gray-900 border-white/20 text-white mx-4">
        <DialogHeader>
          <DialogTitle className="text-lg sm:text-2xl font-bold flex items-center">
            <Download className="w-5 h-5 sm:w-6 sm:h-6 mr-2 text-blue-400" />
            Ekspor Laporan Keuangan
            <Badge
              variant="outline"
              className="ml-2 border-blue-500/50 text-blue-300 text-xs"
            >
              Opsi Ekspor
            </Badge>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Export Format */}
          <Card className="bg-black/20 border-white/10">
            <CardContent className="p-4 space-y-4">
              <h3 className="text-base sm:text-lg font-semibold text-white flex items-center">
                <FileText className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-blue-400" />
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
                          ? "border-blue-500 bg-blue-500/10"
                          : "border-white/20 hover:border-white/40"
                      }`}
                      onClick={() =>
                        setExportFormat(format.value as ExportFormat)
                      }
                    >
                      <div className="text-center">
                        <format.icon className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-2 text-white" />
                        <h4 className="font-medium text-white text-sm">
                          {format.label}
                        </h4>
                        <p className="text-xs text-white/60">{format.desc}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Export Type */}
          <Card className="bg-black/20 border-white/10">
            <CardContent className="p-4 space-y-4">
              <h3 className="text-lg font-semibold text-white flex items-center">
                <Filter className="w-5 h-5 mr-2 text-purple-400" />
                Export Type
              </h3>

              <Select
                value={exportType}
                onValueChange={(value) => setExportType(value as ExportType)}
              >
                <SelectTrigger className="bg-white/5 border-white/20 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-white/20">
                  <SelectItem
                    value="summary"
                    className="text-white hover:bg-white/10"
                  >
                    Summary Only
                  </SelectItem>
                  <SelectItem
                    value="detailed"
                    className="text-white hover:bg-white/10"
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
                    { key: "summary", label: "Financial Summary" },
                    { key: "income", label: "Income Records" },
                    { key: "expenses", label: "Expense Records" },
                    { key: "profit", label: "Profit Records" },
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
              className="border-white/20 text-white hover:bg-white/10"
            >
              Cancel
            </Button>
            <Button
              onClick={handleExport}
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700"
            >
              {loading ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Exporting...
                </div>
              ) : (
                <div className="flex items-center">
                  <Download className="w-4 h-4 mr-2" />
                  Export Report
                </div>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
