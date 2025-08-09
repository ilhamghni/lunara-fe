"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Tag, Plus, Edit2, Trash2, Folder } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { IncomeCategory, ExpensesCategory } from "../types";

import {
  createIncomeCategory,
  updateIncomeCategory,
  deleteIncomeCategory,
} from "../api/income.api";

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
      toast.error("Nama kategori harus diisi");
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
          toast.success("Kategori pemasukan berhasil diperbarui");
        } else {
          await updateExpensesCategory(editingCategory.id, categoryData);
          toast.success("Kategori pengeluaran berhasil diperbarui");
        }
      } else {
        if (activeTab === "income") {
          await createIncomeCategory(categoryData);
          toast.success("Kategori pemasukan berhasil dibuat");
        } else {
          await createExpensesCategory(categoryData);
          toast.success("Kategori pengeluaran berhasil dibuat");
        }
      }

      setIsFormOpen(false);
      setEditingCategory(null);
      setCategoryName("");
      onRefresh();
    } catch (error) {
      console.error("Error saving category:", error);
      toast.error(
        `Gagal ${editingCategory ? "memperbarui" : "membuat"} kategori`
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCategory = async (
    category: IncomeCategory | ExpensesCategory
  ) => {
    if (!confirm(`Apakah Anda yakin ingin menghapus "${category.name}"?`)) {
      return;
    }

    try {
      setLoading(true);
      if (activeTab === "income") {
        await deleteIncomeCategory(category.id);
        toast.success("Kategori pemasukan berhasil dihapus");
      } else {
        await deleteExpensesCategory(category.id);
        toast.success("Kategori pengeluaran berhasil dihapus");
      }
      onRefresh();
    } catch (error) {
      console.error("Error deleting category:", error);
      toast.error("Gagal menghapus kategori");
    } finally {
      setLoading(false);
    }
  };

  const renderCategoryList = (
    categories: (IncomeCategory | ExpensesCategory)[]
  ) => (
    <div className="space-y-2">
      <AnimatePresence>
        {categories.map((category, index) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            className="bg-white border border-purple-200 rounded-lg p-3 shadow-sm hover:shadow-md transition-all duration-200 relative overflow-hidden"
          >
            {/* Wavy pattern */}
            <div className="absolute top-0 right-0 w-16 h-16 opacity-5 pointer-events-none">
              <svg viewBox="0 0 60 60" className="w-full h-full">
                <path
                  d="M0,20 Q15,10 30,20 T60,20 L60,60 L0,60 Z"
                  fill="#8B5CF6"
                />
              </svg>
            </div>

            <div className="flex items-center justify-between relative z-10">
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium text-gray-800 truncate">
                  {category.name}
                </h4>
                <p className="text-xs text-gray-500 mt-1">ID: {category.id}</p>
              </div>
              <div className="flex items-center space-x-2 ml-3">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleEditCategory(category)}
                  className="h-8 w-8 p-0 text-purple-600 hover:bg-purple-100"
                >
                  <Edit2 className="h-3 w-3" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDeleteCategory(category)}
                  className="h-8 w-8 p-0 text-red-600 hover:bg-red-100"
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {categories.length === 0 && (
        <motion.div
          className="text-center py-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="bg-purple-50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
            <Folder className="w-8 h-8 text-purple-400" />
          </div>
          <h4 className="text-sm font-medium text-gray-800 mb-2">
            Belum ada kategori
          </h4>
          <p className="text-xs text-gray-500">
            Tambahkan kategori{" "}
            {activeTab === "income" ? "pemasukan" : "pengeluaran"} untuk memulai
          </p>
        </motion.div>
      )}
    </div>
  );

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-4xl bg-gradient-to-br from-gray-900/95 via-purple-900/90 to-gray-900/95 backdrop-blur-xl border border-white/20 text-white max-h-[90vh] overflow-hidden shadow-2xl">
          {/* Animated Background */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {/* Floating Particles */}
            {[...Array(8)].map((_, i) => (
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

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="relative z-10"
          >
            <DialogHeader className="relative z-10 pb-6">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1, duration: 0.3 }}
                className="flex items-center justify-center"
              >
                <motion.div
                  className="p-3 rounded-full bg-gradient-to-br from-purple-500 to-violet-600 shadow-lg"
                  whileHover={{ scale: 1.05, rotate: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <Tag className="w-6 h-6 text-white" />
                </motion.div>
              </motion.div>

              <DialogTitle className="text-2xl font-bold text-center">
                <motion.span
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.3 }}
                >
                  Manajemen Kategori
                </motion.span>
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3, duration: 0.3 }}
                  className="flex justify-center mt-2"
                >
                  <Badge
                    variant="outline"
                    className="border-purple-400/50 text-purple-300 bg-purple-500/20 text-sm"
                  >
                    Kategori Keuangan
                  </Badge>
                </motion.div>
              </DialogTitle>
            </DialogHeader>

            <div
              className="space-y-6 mt-6 max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar"
              style={{
                scrollbarWidth: "thin",
                scrollbarColor: "rgba(147, 51, 234, 0.6) rgba(30, 41, 59, 0.2)",
              }}
            >
              <style
                dangerouslySetInnerHTML={{
                  __html: `
                  .custom-scrollbar::-webkit-scrollbar {
                    width: 8px;
                  }
                  .custom-scrollbar::-webkit-scrollbar-track {
                    background: rgba(30, 41, 59, 0.2);
                    border-radius: 10px;
                    margin: 4px;
                  }
                  .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: linear-gradient(135deg, rgba(147, 51, 234, 0.6), rgba(168, 85, 247, 0.6));
                    border-radius: 10px;
                    border: 1px solid rgba(255, 255, 255, 0.1);
                  }
                  .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: linear-gradient(135deg, rgba(147, 51, 234, 0.8), rgba(168, 85, 247, 0.8));
                  }
                `,
                }}
              />
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.3 }}
              >
                <Tabs
                  value={activeTab}
                  onValueChange={(value: string) =>
                    setActiveTab(value as "income" | "expense")
                  }
                >
                  <div className="flex justify-between items-center">
                    <TabsList className="grid w-full max-w-md grid-cols-2 bg-black/20 border border-white/10 backdrop-blur-sm rounded-xl">
                      <TabsTrigger
                        value="income"
                        className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-600 data-[state=active]:to-emerald-600 data-[state=active]:text-white transition-all duration-300 text-white/70 hover:text-white text-xs sm:text-sm font-medium rounded-lg"
                      >
                        Pemasukan
                      </TabsTrigger>
                      <TabsTrigger
                        value="expense"
                        className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-red-600 data-[state=active]:to-rose-600 data-[state=active]:text-white transition-all duration-300 text-white/70 hover:text-white text-xs sm:text-sm font-medium rounded-lg"
                      >
                        Pengeluaran
                      </TabsTrigger>
                    </TabsList>

                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button
                        onClick={handleAddCategory}
                        className={`${
                          activeTab === "income"
                            ? "bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                            : "bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700"
                        } text-white font-semibold shadow-lg transition-all duration-300 text-xs sm:text-sm px-3 py-2 sm:px-4 sm:py-2`}
                        disabled={loading}
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Tambah Kategori{" "}
                        {activeTab === "income" ? "Pemasukan" : "Pengeluaran"}
                      </Button>
                    </motion.div>
                  </div>

                  <TabsContent value="income" className="mt-6">
                    {renderCategoryList(incomeCategories)}
                  </TabsContent>

                  <TabsContent value="expense" className="mt-6">
                    {renderCategoryList(expensesCategories)}
                  </TabsContent>
                </Tabs>
              </motion.div>
            </div>
          </motion.div>
        </DialogContent>
      </Dialog>

      {/* Category Form Dialog */}
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="max-w-md bg-white/95 border-purple-200 text-gray-800 backdrop-blur-xl shadow-2xl">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="relative"
          >
            {/* Background particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {[...Array(4)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-20"
                  animate={{
                    y: [-15, -30, -15],
                    x: [-8, 8, -8],
                    scale: [1, 1.2, 1],
                    opacity: [0.2, 0.4, 0.2],
                  }}
                  transition={{
                    duration: 4,
                    delay: i * 0.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                  }}
                />
              ))}
            </div>

            <DialogHeader className="relative z-10">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1, duration: 0.3 }}
              >
                <DialogTitle className="text-xl font-bold flex items-center">
                  <motion.div
                    className={`p-2 rounded-full bg-gradient-to-br ${
                      activeTab === "income"
                        ? "from-green-500 to-emerald-600"
                        : "from-red-500 to-rose-600"
                    } shadow-lg mr-3`}
                    whileHover={{ scale: 1.05, rotate: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Tag className="w-5 h-5 text-white" />
                  </motion.div>
                  {editingCategory ? "Edit" : "Tambah"} Kategori{" "}
                  {activeTab === "income" ? "Pemasukan" : "Pengeluaran"}
                </DialogTitle>
              </motion.div>
            </DialogHeader>

            <motion.form
              onSubmit={handleSaveCategory}
              className="space-y-4 mt-6 relative z-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.3 }}
            >
              <motion.div
                className="space-y-2"
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.2 }}
              >
                <Label
                  htmlFor="category-name"
                  className="text-gray-700 font-medium"
                >
                  Nama Kategori *
                </Label>
                <Input
                  id="category-name"
                  value={categoryName}
                  onChange={(e) => setCategoryName(e.target.value)}
                  placeholder="Masukkan nama kategori"
                  className="bg-white border-purple-200 text-gray-800 placeholder-gray-400 focus:border-purple-500 transition-all duration-300"
                  required
                />
              </motion.div>

              <motion.div
                className="flex justify-end space-x-3 pt-6 border-t border-purple-200"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.3 }}
              >
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsFormOpen(false)}
                    disabled={loading}
                    className="border-purple-200 text-purple-600 hover:bg-purple-50 transition-all duration-300"
                  >
                    Batal
                  </Button>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    type="submit"
                    disabled={loading || !categoryName.trim()}
                    className={`${
                      activeTab === "income"
                        ? "bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                        : "bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700"
                    } text-white font-semibold shadow-lg transition-all duration-300`}
                  >
                    <AnimatePresence mode="wait">
                      {loading ? (
                        <motion.div
                          key="loading"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center"
                        >
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                          Menyimpan...
                        </motion.div>
                      ) : (
                        <motion.span
                          key="text"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                        >
                          {editingCategory ? "Perbarui" : "Buat"} Kategori
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </Button>
                </motion.div>
              </motion.div>
            </motion.form>
          </motion.div>
        </DialogContent>
      </Dialog>
    </>
  );
}
