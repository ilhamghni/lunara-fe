"use client";

import React, { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import {
  getAllIncomes,
  createIncome,
  updateIncome,
  deleteIncome,
  createIncomeCategory,
  updateIncomeCategory,
  deleteIncomeCategory,
  getAllIncomeCategories,
} from "./api/income.api";
import {
  getAllExpenses,
  createExpenses,
  updateExpenses,
  deleteExpenses,
  createExpensesCategory,
  updateExpensesCategory,
  deleteExpensesCategory,
  getAllExpensesCategories,
} from "./api/expense.api";
import { getAllProfits, updateProfitAsSeen } from "./api/profit.api";
import { getAllProducts } from "../product/api/product.api";
import {
  Income,
  Expenses,
  IncomeCategory,
  ExpensesCategory,
  Profit,
} from "./types";
import { Product } from "../product/types";
import SummaryCard from "./components/SummaryCard";
import DataTable from "./components/DataTable";
import AddEditDialog from "./components/AddEditDialog";
import ProfitList from "./components/ProfitList";
import { toast } from "sonner";
import CategoryFormDialog from "./components/CategoryFormDialog";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

const FinancialReportManager: React.FC = () => {
  const searchParams = useSearchParams();
  const initialTab =
    (searchParams.get("tab") as "income" | "expenses" | "profit") || "income";

  const [activeTab, setActiveTab] = useState<"income" | "expenses" | "profit">(
    initialTab
  );
  const [incomes, setIncomes] = useState<Income[]>([]);
  const [expenses, setExpenses] = useState<Expenses[]>([]);
  const [profits, setProfits] = useState<Profit[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [incomeCategories, setIncomeCategories] = useState<IncomeCategory[]>(
    []
  );
  const [expensesCategories, setExpensesCategories] = useState<
    ExpensesCategory[]
  >([]);
  const [loading, setLoading] = useState(false);

  // Dialog states
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Income | Expenses | null>(
    null
  );

  // Update tab based on URL parameter
  useEffect(() => {
    const tabParam = searchParams.get("tab") as
      | "income"
      | "expenses"
      | "profit";
    if (tabParam && ["income", "expenses", "profit"].includes(tabParam)) {
      setActiveTab(tabParam);
    }
  }, [searchParams]);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    try {
      const [inc, exp, prof, prod, incCat, expCat] = await Promise.all([
        getAllIncomes(),
        getAllExpenses(),
        getAllProfits(),
        getAllProducts(),
        getAllIncomeCategories(),
        getAllExpensesCategories(),
      ]);
      setIncomes(inc);
      setExpenses(exp);
      setProfits(prof);
      setProducts(prod.products || []);
      setIncomeCategories(incCat);
      setExpensesCategories(expCat);
    } catch (error) {
      toast.error("Failed to fetch data");
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const formatCurrency = (amount: number): string =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);

  const totalIncome = incomes.reduce((sum, i) => sum + i.amount, 0);
  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const totalProfit = profits.reduce((sum, p) => sum + p.amount, 0);

  // Handle mark profit as seen
  const handleMarkProfitAsSeen = async (profitId: number) => {
    try {
      await updateProfitAsSeen(profitId);
      setProfits((prevProfits) =>
        prevProfits.map((profit) =>
          profit.id === profitId ? { ...profit, is_seen: true } : profit
        )
      );
      toast.success("Profit marked as seen");
    } catch (error) {
      toast.error("Failed to update profit status");
      console.error("Error updating profit:", error);
    }
  };

  // Handle create/update operations
  const handleSave = async (data: Partial<Income | Expenses>) => {
    try {
      setLoading(true);

      if (editingItem) {
        if (activeTab === "income") {
          await updateIncome(editingItem.id, data as Partial<Income>);
          toast.success("Income updated successfully");
        } else {
          await updateExpenses(editingItem.id, data as Partial<Expenses>);
          toast.success("Expense updated successfully");
        }
      } else {
        if (activeTab === "income") {
          await createIncome(data as Partial<Income>);
          toast.success("Income created successfully");
        } else {
          await createExpenses(data as Partial<Expenses>);
          toast.success("Expense created successfully");
        }
      }

      await fetchAll();
      setIsDialogOpen(false);
      setEditingItem(null);
    } catch (error) {
      toast.error(
        `Failed to ${editingItem ? "update" : "create"} ${activeTab}`
      );
      console.error("Error saving data:", error);
    } finally {
      setLoading(false);
    }
  };

  // Handle delete operation
  const handleDelete = async (id: number) => {
    try {
      setLoading(true);

      if (activeTab === "income") {
        await deleteIncome(id);
        toast.success("Income deleted successfully");
      } else {
        await deleteExpenses(id);
        toast.success("Expense deleted successfully");
      }

      await fetchAll();
    } catch (error) {
      toast.error(`Failed to delete ${activeTab}`);
      console.error("Error deleting data:", error);
    } finally {
      setLoading(false);
    }
  };

  // Handle edit
  const handleEdit = (item: Income | Expenses) => {
    setEditingItem(item);
    setIsDialogOpen(true);
  };

  // Handle add new
  const handleAdd = () => {
    setEditingItem(null);
    setIsDialogOpen(true);
  };

  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState<
    IncomeCategory | ExpensesCategory | null
  >(null);
  const [categoryName, setCategoryName] = useState("");
  const [categoryType, setCategoryType] = useState<"income" | "expenses">(
    "income"
  );

  // Handler CRUD Category
  const handleCategorySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editingCategory) {
        if (categoryType === "income") {
          await updateIncomeCategory(editingCategory.id, {
            name: categoryName,
          });
          toast.success("Income category updated successfully");
        } else {
          await updateExpensesCategory(editingCategory.id, {
            name: categoryName,
          });
          toast.success("Expense category updated successfully");
        }
      } else {
        if (categoryType === "income") {
          await createIncomeCategory({ name: categoryName });
          toast.success("Income category created successfully");
        } else {
          await createExpensesCategory({ name: categoryName });
          toast.success("Expense category created successfully");
        }
      }
      setShowCategoryModal(false);
      setEditingCategory(null);
      setCategoryName("");
      fetchAll();
    } catch {
      toast.error("Failed to save category");
    } finally {
      setLoading(false);
    }
  };

  const handleEditCategory = (
    cat: IncomeCategory | ExpensesCategory,
    type: "income" | "expenses"
  ) => {
    setEditingCategory(cat);
    setCategoryName(cat.name);
    setCategoryType(type);
    setShowCategoryModal(true);
  };

  const handleDeleteCategory = async (
    id: number,
    type: "income" | "expenses"
  ) => {
    setLoading(true);
    try {
      if (type === "income") {
        await deleteIncomeCategory(id);
        toast.success("Income category deleted successfully");
      } else {
        await deleteExpensesCategory(id);
        toast.success("Expense category deleted successfully");
      }
      fetchAll();
    } catch {
      toast.error("Failed to delete category");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 ml-16">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold text-white">Financial Report</h1>
        <p className="text-white/60 mt-2">
          Manage your income, expenses, and track profit dynamically.
        </p>
      </motion.div>

      {/* Summary Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
      >
        <SummaryCard
          label="Total Income"
          value={formatCurrency(totalIncome)}
          icon="up"
          color="text-green-400"
        />
        <SummaryCard
          label="Total Expenses"
          value={formatCurrency(totalExpenses)}
          icon="down"
          color="text-red-400"
        />
        <SummaryCard
          label="Net Profit"
          value={formatCurrency(totalIncome - totalExpenses)}
          icon="calendar"
          color={
            totalIncome - totalExpenses >= 0 ? "text-green-400" : "text-red-400"
          }
        />
        <SummaryCard
          label="Calculated Profit"
          value={formatCurrency(totalProfit)}
          icon="up"
          color={totalProfit >= 0 ? "text-green-400" : "text-red-400"}
        />
      </motion.div>

      {/* Category Management - Only show for income/expenses tabs */}
      <AnimatePresence>
        {(activeTab === "income" || activeTab === "expenses") && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8"
          >
            {/* Income Categories */}
            <div className="bg-white/5 rounded-lg p-4">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-bold text-white">
                  Income Categories
                </h3>
                <Button
                  size="sm"
                  className="bg-blue-600 text-white"
                  onClick={() => {
                    setEditingCategory(null);
                    setCategoryName("");
                    setCategoryType("income");
                    setShowCategoryModal(true);
                  }}
                >
                  + Add
                </Button>
              </div>
              <ul className="space-y-2">
                {incomeCategories.map((cat) => (
                  <li
                    key={cat.id}
                    className="flex justify-between items-center"
                  >
                    <span className="text-white">{cat.name}</span>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleEditCategory(cat, "income")}
                      >
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-red-400"
                        onClick={() => handleDeleteCategory(cat.id, "income")}
                      >
                        Delete
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Expenses Categories */}
            <div className="bg-white/5 rounded-lg p-4">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-bold text-white">
                  Expenses Categories
                </h3>
                <Button
                  size="sm"
                  className="bg-blue-600 text-white"
                  onClick={() => {
                    setEditingCategory(null);
                    setCategoryName("");
                    setCategoryType("expenses");
                    setShowCategoryModal(true);
                  }}
                >
                  + Add
                </Button>
              </div>
              <ul className="space-y-2">
                {expensesCategories.map((cat) => (
                  <li
                    key={cat.id}
                    className="flex justify-between items-center"
                  >
                    <span className="text-white">{cat.name}</span>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleEditCategory(cat, "expenses")}
                      >
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-red-400"
                        onClick={() => handleDeleteCategory(cat.id, "expenses")}
                      >
                        Delete
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Category Modal */}
      {showCategoryModal && (
        <CategoryFormDialog
          open={showCategoryModal}
          name={categoryName}
          setName={setCategoryName}
          onSubmit={handleCategorySubmit}
          loading={loading}
          isEdit={!!editingCategory}
          onClose={() => setShowCategoryModal(false)}
          type={categoryType}
        />
      )}

      {/* Tab Navigation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="flex space-x-1 bg-white/5 rounded-lg p-1 mb-6 w-fit">
          {[
            { key: "income", label: "Income" },
            { key: "expenses", label: "Expenses" },
            { key: "profit", label: "Profit Report" },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() =>
                setActiveTab(tab.key as "income" | "expenses" | "profit")
              }
              className={`px-6 py-2 rounded-md transition-all duration-200 font-medium ${
                activeTab === tab.key
                  ? "bg-blue-600 text-white shadow-md"
                  : "text-white/70 hover:text-white hover:bg-white/10"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Content based on active tab */}
      <AnimatePresence mode="wait">
        {activeTab === "profit" ? (
          <motion.div
            key="profit"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <ProfitList
              profits={profits}
              formatCurrency={formatCurrency}
              onMarkAsSeen={handleMarkProfitAsSeen}
              loading={loading}
            />
          </motion.div>
        ) : (
          <motion.div
            key="data-table"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <DataTable
              activeTab={activeTab as "income" | "expenses"}
              incomes={incomes}
              expenses={expenses}
              incomeCategories={incomeCategories}
              expensesCategories={expensesCategories}
              products={products.filter(p => !p.deleted_at)}
              formatCurrency={formatCurrency}
              onAdd={handleAdd}
              onEdit={handleEdit}
              onDelete={handleDelete}
              loading={loading}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add/Edit Dialog - Only for income/expenses */}
      {(activeTab === "income" || activeTab === "expenses") && (
        <AddEditDialog
          isOpen={isDialogOpen}
          onClose={() => {
            setIsDialogOpen(false);
            setEditingItem(null);
          }}
          onSave={handleSave}
          activeTab={activeTab}
          editingItem={editingItem}
          incomeCategories={incomeCategories}
          expensesCategories={expensesCategories}
          products={products.filter(p => !p.deleted_at)}
          loading={loading}
        />
      )}
    </div>
  );
};

export default FinancialReportManager;