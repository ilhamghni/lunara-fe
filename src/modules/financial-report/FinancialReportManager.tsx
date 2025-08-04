"use client";

import React, { useEffect, useState, useCallback } from "react";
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
import { Income, Expenses, IncomeCategory, ExpensesCategory } from "./types";
import SummaryCard from "./components/SummaryCard";
import TabNavigation from "./components/TabNavigation";
import DataTable from "./components/DataTable";
import AddEditDialog from "./components/AddEditDialog";
import { toast } from "sonner";
import CategoryFormDialog from "./components/CategoryFormDialog";
import { Button } from "@/components/ui/button";

const FinancialReportManager: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"income" | "expenses">("income");
  const [incomes, setIncomes] = useState<Income[]>([]);
  const [expenses, setExpenses] = useState<Expenses[]>([]);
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

  const fetchAll = useCallback(async () => {
    setLoading(true);
    try {
      const [inc, exp, incCat, expCat] = await Promise.all([
        getAllIncomes(),
        getAllExpenses(),
        getAllIncomeCategories(),
        getAllExpensesCategories(),
      ]);
      setIncomes(inc);
      setExpenses(exp);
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

  // Handle create/update operations
  const handleSave = async (data: Partial<Income | Expenses>) => {
    try {
      setLoading(true);

      if (editingItem) {
        // Update existing item
        if (activeTab === "income") {
          await updateIncome(editingItem.id, data as Partial<Income>);
          toast.success("Income updated successfully");
        } else {
          await updateExpenses(editingItem.id, data as Partial<Expenses>);
          toast.success("Expense updated successfully");
        }
      } else {
        // Create new item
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
    } catch (err) {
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
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white">Financial Report</h1>
        <p className="text-white/60 mt-2">
          Manage your income and expenses dynamically.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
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
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Income Categories */}
        <div className="bg-white/5 rounded-lg p-4">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-lg font-bold text-white">Income Categories</h3>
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
              <li key={cat.id} className="flex justify-between items-center">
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
              <li key={cat.id} className="flex justify-between items-center">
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
      </div>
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
      <TabNavigation activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Data Table */}
      <DataTable
        activeTab={activeTab}
        incomes={incomes}
        expenses={expenses}
        incomeCategories={incomeCategories}
        expensesCategories={expensesCategories}
        formatCurrency={formatCurrency}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onDelete={handleDelete}
        loading={loading}
      />

      {/* Add/Edit Dialog */}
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
        loading={loading}
      />
    </div>
  );
};

export default FinancialReportManager;
