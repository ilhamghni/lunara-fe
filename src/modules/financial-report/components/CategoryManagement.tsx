"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Tag, Plus, Edit, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { IncomeCategory, ExpensesCategory } from "../types";

// Import income category functions from income.api.ts
import {
  createIncomeCategory,
  updateIncomeCategory,
  deleteIncomeCategory,
} from "../api/income.api";

// Import expenses category functions from expense.api.ts
import {
  createExpensesCategory,
  updateExpensesCategory,
  deleteExpensesCategory,
} from "../api/expense.api";

import { toast } from "sonner";

interface CategoryManagementProps {
  isOpen: boolean;
  onClose: () => void;
  incomeCategories: IncomeCategory[];
  expensesCategories: ExpensesCategory[];
  onRefresh: () => void;
}

export default function CategoryManagement({
  isOpen,
  onClose,
  incomeCategories,
  expensesCategories,
  onRefresh,
}: CategoryManagementProps) {
  const [activeTab, setActiveTab] = useState<"income" | "expense">("income");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<
    IncomeCategory | ExpensesCategory | null
  >(null);
  const [categoryName, setCategoryName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAddCategory = () => {
    setEditingCategory(null);
    setCategoryName("");
    setIsFormOpen(true);
  };

  const handleEditCategory = (category: IncomeCategory | ExpensesCategory) => {
    setEditingCategory(category);
    setCategoryName(category.name);
    setIsFormOpen(true);
  };

  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!categoryName.trim()) {
      toast.error("Category name is required");
      return;
    }

    try {
      setLoading(true);

      // Data sesuai dengan API backend (hanya name)
      const categoryData = {
        name: categoryName.trim(),
      };

      if (editingCategory) {
        if (activeTab === "income") {
          await updateIncomeCategory(editingCategory.id, categoryData);
          toast.success("Income category updated successfully");
        } else {
          await updateExpensesCategory(editingCategory.id, categoryData);
          toast.success("Expense category updated successfully");
        }
      } else {
        if (activeTab === "income") {
          await createIncomeCategory(categoryData);
          toast.success("Income category created successfully");
        } else {
          await createExpensesCategory(categoryData);
          toast.success("Expense category created successfully");
        }
      }

      setIsFormOpen(false);
      setEditingCategory(null);
      setCategoryName("");
      onRefresh();
    } catch (error) {
      console.error("Error saving category:", error);
      toast.error(
        `Failed to ${editingCategory ? "update" : "create"} category`
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCategory = async (
    category: IncomeCategory | ExpensesCategory
  ) => {
    if (!confirm(`Are you sure you want to delete "${category.name}"?`)) {
      return;
    }

    try {
      setLoading(true);
      if (activeTab === "income") {
        await deleteIncomeCategory(category.id);
        toast.success("Income category deleted successfully");
      } else {
        await deleteExpensesCategory(category.id);
        toast.success("Expense category deleted successfully");
      }
      onRefresh();
    } catch (error) {
      console.error("Error deleting category:", error);
      toast.error("Failed to delete category");
    } finally {
      setLoading(false);
    }
  };

  const renderCategoryList = (
    categories: (IncomeCategory | ExpensesCategory)[]
  ) => (
    <div className="space-y-3">
      <AnimatePresence>
        {categories.map((category, index) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="bg-white/5 border-white/10 hover:bg-white/10 transition-all">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div
                      className={`p-2 rounded-full ${
                        activeTab === "income"
                          ? "bg-green-500/20"
                          : "bg-red-500/20"
                      }`}
                    >
                      <Tag
                        className={`w-4 h-4 ${
                          activeTab === "income"
                            ? "text-green-400"
                            : "text-red-400"
                        }`}
                      />
                    </div>
                    <div>
                      <h4 className="text-white font-medium">
                        {category.name}
                      </h4>
                      <p className="text-white/60 text-sm">ID: {category.id}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleEditCategory(category)}
                      className="text-blue-400 hover:text-blue-300 hover:bg-blue-400/10"
                      disabled={loading}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleDeleteCategory(category)}
                      className="text-red-400 hover:text-red-300 hover:bg-red-400/10"
                      disabled={loading}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </AnimatePresence>

      {categories.length === 0 && (
        <div className="text-center py-12">
          <Tag className="w-12 h-12 text-gray-400 opacity-50 mx-auto mb-4" />
          <p className="text-white/60">No {activeTab} categories found</p>
          <p className="text-white/40 text-sm">
            Start by creating your first category
          </p>
        </div>
      )}
    </div>
  );

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-4xl bg-gray-900 border-white/20 text-white max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold flex items-center">
              <Tag className="w-6 h-6 mr-2 text-blue-400" />
              Category Management
              <Badge
                variant="outline"
                className="ml-2 border-blue-500/50 text-blue-300"
              >
                Financial Categories
              </Badge>
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            <Tabs
              value={activeTab}
              onValueChange={(value: string) =>
                setActiveTab(value as "income" | "expense")
              }
            >
              <div className="flex justify-between items-center">
                <TabsList className="grid w-full max-w-md grid-cols-2 bg-black/20">
                  <TabsTrigger
                    value="income"
                    className="data-[state=active]:bg-green-600"
                  >
                    Income Categories
                  </TabsTrigger>
                  <TabsTrigger
                    value="expense"
                    className="data-[state=active]:bg-red-600"
                  >
                    Expense Categories
                  </TabsTrigger>
                </TabsList>

                <Button
                  onClick={handleAddCategory}
                  className={`${
                    activeTab === "income"
                      ? "bg-green-600 hover:bg-green-700"
                      : "bg-red-600 hover:bg-red-700"
                  }`}
                  disabled={loading}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add {activeTab === "income" ? "Income" : "Expense"} Category
                </Button>
              </div>

              <TabsContent value="income" className="mt-6">
                {renderCategoryList(incomeCategories)}
              </TabsContent>

              <TabsContent value="expense" className="mt-6">
                {renderCategoryList(expensesCategories)}
              </TabsContent>
            </Tabs>
          </div>
        </DialogContent>
      </Dialog>

      {/* Category Form Dialog */}
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="max-w-md bg-gray-900 border-white/20 text-white">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center">
              <Tag
                className={`w-5 h-5 mr-2 ${
                  activeTab === "income" ? "text-green-400" : "text-red-400"
                }`}
              />
              {editingCategory ? "Edit" : "Add"}{" "}
              {activeTab === "income" ? "Income" : "Expense"} Category
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSaveCategory} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="category-name" className="text-white/80">
                Category Name *
              </Label>
              <Input
                id="category-name"
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
                placeholder="Enter category name"
                className="bg-white/5 border-white/20 text-white"
                required
              />
            </div>

            <div className="flex justify-end space-x-3 pt-4 border-t border-white/10">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsFormOpen(false)}
                disabled={loading}
                className="border-white/20 text-white hover:bg-white/10"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={loading || !categoryName.trim()}
                className={`${
                  activeTab === "income"
                    ? "bg-green-600 hover:bg-green-700"
                    : "bg-red-600 hover:bg-red-700"
                }`}
              >
                {loading ? (
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Saving...
                  </div>
                ) : (
                  <>{editingCategory ? "Update" : "Create"} Category</>
                )}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
