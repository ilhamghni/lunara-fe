"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
import {
  ChevronDownIcon,
  CheckIcon,
  Package,
  Edit3,
  Info,
  Sparkles,
  X,
} from "lucide-react";
import { DollarSign, Save } from "lucide-react";
import { Income, Expenses, IncomeCategory, ExpensesCategory } from "../types";
import { Product } from "../../product/types";
import { toast } from "sonner";
import { CategoryCombobox } from "./CategoryCombobox";

interface AddEditDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: {
    name: string;
    amount: number;
    description: string;
    date: string;
    category_id: number;
    stock?: number;
    product_id?: number;
  }) => Promise<void>;
  activeTab: "income" | "expenses";
  editingItem: Income | Expenses | null;
  incomeCategories: IncomeCategory[];
  expensesCategories: ExpensesCategory[];
  products: Product[];
  loading: boolean;
  fetchAll: () => Promise<void>;
}

export default function AddEditDialog({
  isOpen,
  onClose,
  onSave,
  activeTab,
  editingItem,
  incomeCategories,
  expensesCategories,
  products,
  loading,
  fetchAll,
}: AddEditDialogProps) {
  const [formData, setFormData] = useState({
    name: "",
    amount: "",
    description: "",
    stock: "",
    date: new Date().toISOString().split("T")[0],
    category_id: "",
    product_id: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [productSearch, setProductSearch] = useState("");
  const [isFromProduct, setIsFromProduct] = useState(false);
  const [isAmountAutoFilled, setIsAmountAutoFilled] = useState(false);
  const [isProductDropdownOpen, setIsProductDropdownOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);

  const productInputRef = useRef<HTMLInputElement>(null);
  const productDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (editingItem) {
      const product = editingItem.product_id
        ? products.find((p) => p.id === editingItem.product_id)
        : null;

      setFormData({
        name: editingItem.name || "",
        amount: editingItem.amount?.toString() || "",
        description: editingItem.description || "",
        stock: editingItem.stock?.toString() || "",
        date:
          editingItem.date?.split("T")[0] ||
          new Date().toISOString().split("T")[0],
        category_id: editingItem.category_id?.toString() || "",
        product_id: editingItem.product_id?.toString() || "",
      });
      setSelectedProduct(product || null);
      setProductSearch(product?.name || "");
      setIsFromProduct(!!editingItem.product_id);
      setIsAmountAutoFilled(false);
    } else {
      setFormData({
        name: "",
        amount: "",
        description: "",
        stock: "",
        date: new Date().toISOString().split("T")[0],
        category_id: "",
        product_id: "",
      });
      setSelectedProduct(null);
      setProductSearch("");
      setIsFromProduct(false);
      setIsAmountAutoFilled(false);
    }
    setErrors({});
    setIsProductDropdownOpen(false);
    setHighlightedIndex(-1);
  }, [editingItem, products, isOpen]);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(productSearch.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        productDropdownRef.current &&
        !productDropdownRef.current.contains(event.target as Node)
      ) {
        setIsProductDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleProductSelect = (product: Product) => {
    setSelectedProduct(product);
    setProductSearch(product.name);

    const autoAmount =
      activeTab === "income" ? product.price ?? 0 : product.cost ?? 0;

    setFormData({
      ...formData,
      product_id: product.id.toString(),
      amount: autoAmount.toString(),
    });
    setIsAmountAutoFilled(true);
    setIsProductDropdownOpen(false);
    setHighlightedIndex(-1);
  };

  const handleProductSearchChange = (value: string) => {
    setProductSearch(value);
    setIsProductDropdownOpen(true);
    setHighlightedIndex(-1);
    if (!value) {
      setSelectedProduct(null);
      setFormData({ ...formData, product_id: "", amount: "" });
      setIsAmountAutoFilled(false);
    }
  };

  const handleModeToggle = (fromProduct: boolean) => {
    setIsFromProduct(fromProduct);
    if (!fromProduct) {
      setSelectedProduct(null);
      setProductSearch("");
      setFormData({ ...formData, product_id: "", amount: "" });
      setIsAmountAutoFilled(false);
    } else {
      if (!selectedProduct) {
        setFormData({ ...formData, amount: "" });
        setIsAmountAutoFilled(false);
      }
    }
    setIsProductDropdownOpen(false);
    setHighlightedIndex(-1);
  };

  const handleAmountChange = (value: string) => {
    setFormData({ ...formData, amount: value });
    setIsAmountAutoFilled(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isProductDropdownOpen || filteredProducts.length === 0) return;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setHighlightedIndex((prev) =>
          prev < filteredProducts.length - 1 ? prev + 1 : 0
        );
        break;
      case "ArrowUp":
        e.preventDefault();
        setHighlightedIndex((prev) =>
          prev > 0 ? prev - 1 : filteredProducts.length - 1
        );
        break;
      case "Enter":
        e.preventDefault();
        if (
          highlightedIndex >= 0 &&
          highlightedIndex < filteredProducts.length
        ) {
          handleProductSelect(filteredProducts[highlightedIndex]);
        }
        break;
      case "Escape":
        e.preventDefault();
        setIsProductDropdownOpen(false);
        setHighlightedIndex(-1);
        productInputRef.current?.blur();
        break;
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      newErrors.amount = "Amount must be greater than 0";
    }

    if (!formData.category_id) {
      newErrors.category_id = "Category is required";
    }

    if (!formData.date) {
      newErrors.date = "Date is required";
    }

    if (isFromProduct && !selectedProduct) {
      newErrors.product_id = "Product selection is required in product mode";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Silakan perbaiki kesalahan pada form");
      return;
    }

    try {
      const submitData: {
        name: string;
        amount: number;
        description: string;
        date: string;
        stock: number;
        category_id: number;
        product_id?: number;
      } = {
        name: formData.name.trim(),
        amount: parseFloat(formData.amount),
        stock: parseInt(formData.stock),
        description: formData.description.trim(),
        date: formData.date || new Date().toISOString(),
        category_id: parseInt(formData.category_id),
      };

      if (formData.product_id && formData.product_id.trim()) {
        submitData.product_id = parseInt(formData.product_id);
        submitData.amount =
          parseInt(formData.stock) * parseFloat(formData.amount);
      }

      await onSave(submitData);
    } catch (error) {
      console.error("Error saving data:", error);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleClose = () => {
    setFormData({
      name: "",
      amount: "",
      description: "",
      stock: "",
      date: "",
      category_id: "",
      product_id: "",
    });
    setErrors({});
    setSelectedProduct(null);
    setProductSearch("");
    setIsProductDropdownOpen(false);
    setHighlightedIndex(-1);
    setIsFromProduct(false);
    setIsAmountAutoFilled(false);
    onClose();
  };

  const categories =
    activeTab === "income" ? incomeCategories : expensesCategories;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="pt-12 bg-gradient-to-br from-slate-900/95 to-purple-900/95 border-purple-500/20 text-white sm:max-w-[500px] max-h-[95vh] overflow-hidden backdrop-blur-xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="relative"
        >
          {/* Background particles */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full opacity-20"
                animate={{
                  y: [-20, -40, -20],
                  x: [-10, 10, -10],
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

          <div className="overflow-y-auto custom-scrollbar">
            <DialogHeader className="space-y-4 pb-6 relative z-10">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1, duration: 0.3 }}
                className="flex items-center justify-center"
              >
                <motion.div
                  className={`p-3 rounded-full bg-gradient-to-br ${
                    activeTab === "income"
                      ? "from-green-500 to-emerald-600"
                      : "from-red-500 to-rose-600"
                  } shadow-lg`}
                  whileHover={{ scale: 1.05, rotate: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <DollarSign className="w-6 h-6 text-white" />
                </motion.div>
              </motion.div>

              <DialogTitle className="text-2xl font-bold text-center">
                <motion.span
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.3 }}
                >
                  {editingItem ? "Edit" : "Tambah"}{" "}
                  {activeTab === "income" ? "Pemasukan" : "Pengeluaran"}
                </motion.span>
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3, duration: 0.3 }}
                  className="flex justify-center mt-2"
                ></motion.div>
              </DialogTitle>
            </DialogHeader>

            <div
              className="max-h-[60vh] pr-2"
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
                .custom-scrollbar::-webkit-scrollbar-corner {
                  background: transparent;
                }
              `,
                }}
              />
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                {/* Mode Toggle */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.3 }}
                  className="relative"
                >
                  <div className="flex space-x-1 bg-black/20 rounded-xl p-1 border border-white/10 backdrop-blur-sm">
                    <motion.button
                      type="button"
                      onClick={() => handleModeToggle(false)}
                      className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-lg transition-all duration-300 font-medium relative overflow-hidden ${
                        !isFromProduct
                          ? "bg-gradient-to-r from-gray-600 to-gray-700 text-white shadow-lg"
                          : "text-white/70 hover:text-white hover:bg-white/10"
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {!isFromProduct && (
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-gray-500/20 to-gray-600/20"
                          initial={{ x: "-100%" }}
                          animate={{ x: "100%" }}
                          transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                        />
                      )}
                      <Edit3 className="w-4 h-4 relative z-10" />
                      <span className="relative z-10">Input Manual</span>
                    </motion.button>
                    <motion.button
                      type="button"
                      onClick={() => handleModeToggle(true)}
                      className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-lg transition-all duration-300 font-medium relative overflow-hidden ${
                        isFromProduct
                          ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
                          : "text-white/70 hover:text-white hover:bg-white/10"
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {isFromProduct && (
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20"
                          initial={{ x: "-100%" }}
                          animate={{ x: "100%" }}
                          transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                        />
                      )}
                      <Package className="w-4 h-4 relative z-10" />
                      <span className="relative z-10">Dari Produk</span>
                    </motion.button>
                  </div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.3 }}
                    className="text-center mt-3"
                  >
                    <p className="text-sm text-gray-400">
                      {isFromProduct
                        ? "Select a product to auto-fill amount and details"
                        : "Manually enter transaction details"}
                    </p>
                  </motion.div>
                </motion.div>

                {/* Product Selection */}
                <AnimatePresence>
                  {isFromProduct && (
                    <motion.div
                      initial={{ opacity: 0, height: 0, y: -20 }}
                      animate={{ opacity: 1, height: "auto", y: 0 }}
                      exit={{ opacity: 0, height: 0, y: -20 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="space-y-3"
                      ref={productDropdownRef}
                    >
                      <Label
                        htmlFor="product"
                        className="text-white/90 font-medium"
                      >
                        Pilih Produk *
                      </Label>
                      <div className="relative">
                        <motion.div
                          whileFocus={{ scale: 1.02 }}
                          transition={{ duration: 0.2 }}
                        >
                          <Input
                            ref={productInputRef}
                            id="product"
                            type="text"
                            placeholder="Cari Produk..."
                            value={productSearch}
                            onChange={(e) =>
                              handleProductSearchChange(e.target.value)
                            }
                            onKeyDown={handleKeyDown}
                            onFocus={() => setIsProductDropdownOpen(true)}
                            className={`bg-black/20 border-white/20 text-white pr-10 placeholder-gray-400 focus:border-purple-500/50 transition-all duration-300 ${
                              errors.product_id ? "border-red-500" : ""
                            }`}
                          />
                        </motion.div>
                        <ChevronDownIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />

                        <AnimatePresence>
                          {isProductDropdownOpen &&
                            filteredProducts.length > 0 && (
                              <motion.div
                                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                                transition={{ duration: 0.2 }}
                                className="absolute z-50 w-full mt-2 bg-gray-800/95 backdrop-blur-xl border border-white/20 rounded-xl shadow-2xl max-h-48 overflow-y-auto"
                              >
                                {filteredProducts.map((product, index) => (
                                  <motion.div
                                    key={product.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{
                                      delay: index * 0.05,
                                      duration: 0.2,
                                    }}
                                    className={`px-4 py-3 cursor-pointer transition-all duration-200 ${
                                      index === highlightedIndex
                                        ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                                        : "hover:bg-white/10 text-gray-200"
                                    } ${index === 0 ? "rounded-t-xl" : ""} ${
                                      index === filteredProducts.length - 1
                                        ? "rounded-b-xl"
                                        : ""
                                    }`}
                                    onClick={() => handleProductSelect(product)}
                                    whileHover={{ x: 4 }}
                                  >
                                    <div className="flex items-center justify-between">
                                      <div>
                                        <p className="font-medium">
                                          {product.name}
                                        </p>
                                        <p className="text-sm opacity-70">
                                          {activeTab === "income"
                                            ? "Harga"
                                            : "Biaya"}
                                          : Rp{" "}
                                          {(activeTab === "income"
                                            ? product.price
                                            : product.cost
                                          )?.toLocaleString("id-ID") || "0"}
                                        </p>
                                      </div>
                                      {selectedProduct?.id === product.id && (
                                        <motion.div
                                          initial={{ scale: 0 }}
                                          animate={{ scale: 1 }}
                                          transition={{ duration: 0.2 }}
                                        >
                                          <CheckIcon className="w-4 h-4 text-green-400" />
                                        </motion.div>
                                      )}
                                    </div>
                                  </motion.div>
                                ))}
                              </motion.div>
                            )}
                        </AnimatePresence>
                      </div>
                      {errors.product_id && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-red-400 text-sm"
                        >
                          {errors.product_id}
                        </motion.p>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Form Fields */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.3 }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                >
                  {/* Name */}
                  <motion.div
                    className="space-y-2"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Label htmlFor="name" className="text-white/90 font-medium">
                      Nama{" "}
                      {activeTab === "income" ? "Pemasukan" : "Pengeluaran"} *
                    </Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) =>
                        handleInputChange("name", e.target.value)
                      }
                      placeholder={`Masukkan nama ${
                        activeTab === "income" ? "pemasukan" : "pengeluaran"
                      }`}
                      className={`bg-black/20 border-white/20 text-white placeholder-gray-400 focus:border-purple-500/50 transition-all duration-300 ${
                        errors.name ? "border-red-500" : ""
                      }`}
                    />
                    <AnimatePresence>
                      {errors.name && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="text-red-400 text-sm"
                        >
                          {errors.name}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </motion.div>

                  {/* Amount */}
                  <motion.div
                    className="space-y-2"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Label
                      htmlFor="amount"
                      className="text-white/90 font-medium flex items-center"
                    >
                      {isAmountAutoFilled ? "Jumlah satuan (IDR) *" : "Jumlah"}
                      <AnimatePresence>
                        {isAmountAutoFilled && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            className="ml-2"
                          >
                            <Badge
                              variant="secondary"
                              className="text-xs bg-blue-500/20 text-blue-300 border-blue-500/30"
                            >
                              <Sparkles className="w-3 h-3 mr-1" />
                              Otomatis
                            </Badge>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </Label>
                    <Input
                      id="amount"
                      type="number"
                      min="0"
                      step="0.01"
                      value={formData.amount}
                      onChange={(e) => handleAmountChange(e.target.value)}
                      placeholder="0"
                      className={`bg-black/20 border-white/20 text-white placeholder-gray-400 focus:border-purple-500/50 transition-all duration-300 ${
                        errors.amount ? "border-red-500" : ""
                      }`}
                    />
                    <AnimatePresence>
                      {errors.amount && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="text-red-400 text-sm"
                        >
                          {errors.amount}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </motion.div>

                {/* Description */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, duration: 0.3 }}
                  className="space-y-2"
                  whileHover={{ scale: 1.01 }}
                >
                  <Label
                    htmlFor="description"
                    className="text-white/90 font-medium"
                  >
                    Deskripsi
                  </Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    placeholder="Tambahkan deskripsi (opsional)"
                    className="bg-black/20 border-white/20 text-white placeholder-gray-400 focus:border-purple-500/50 resize-none transition-all duration-300"
                    rows={3}
                  />
                </motion.div>

                {/* Stock */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, duration: 0.3 }}
                  className="space-y-2"
                  whileHover={{ scale: 1.01 }}
                >
                  {isFromProduct && (
                    <>
                      <Label
                        htmlFor="stock"
                        className="text-white/90 font-medium"
                      >
                        Kuantitas
                      </Label>
                      <Input
                        id="stock"
                        type="number"
                        min="0"
                        step="1"
                        value={formData.stock}
                        onChange={(e) =>
                          setFormData({ ...formData, stock: e.target.value })
                        }
                        placeholder="0"
                        className="bg-black/20 border-white/20 text-white placeholder-gray-400 focus:border-purple-500/50 resize-none transition-all duration-300"
                      />
                    </>
                  )}
                </motion.div>

                {/* Category and Date */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.3 }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                >
                  {/* Category */}
                  <motion.div
                    className="space-y-2"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Label
                      htmlFor="category"
                      className="text-white/90 font-medium"
                    >
                      Kategori *
                    </Label>
                    <CategoryCombobox
                      value={formData.category_id}
                      onChange={(val: string) =>
                        handleInputChange("category_id", val)
                      }
                      categories={categories}
                      activeTab={activeTab}
                      onRefresh={fetchAll}
                    />
                    {/* <Select
                    value={formData.category_id}
                    onValueChange={(value) =>
                      handleInputChange("category_id", value)
                    }
                  >
                    <SelectTrigger
                      className={`bg-black/20 border-white/20 text-white focus:border-purple-500/50 transition-all duration-300 ${
                        errors.category_id ? "border-red-500" : ""
                      }`}
                    >
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-900/95 border-white/20 backdrop-blur-sm">
                      {categories.map((category) => (
                        <SelectItem
                          key={category.id}
                          value={category.id.toString()}
                          className="text-white hover:bg-white/10 focus:bg-white/10"
                        >
                          {category.name}
                        </SelectItem>
                      ))}
                      
                    </SelectContent>
                  </Select> */}
                    <AnimatePresence>
                      {errors.category_id && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="text-red-400 text-sm"
                        >
                          {errors.category_id}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </motion.div>

                  {/* Date */}
                  <motion.div
                    className="space-y-2"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Label htmlFor="date" className="text-white/90 font-medium">
                      Tanggal *
                    </Label>
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) =>
                        handleInputChange("date", e.target.value)
                      }
                      className={`bg-black/20 border-white/20 text-white focus:border-purple-500/50 transition-all duration-300 ${
                        errors.date ? "border-red-500" : ""
                      }`}
                    />
                    <AnimatePresence>
                      {errors.date && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="text-red-400 text-sm"
                        >
                          {errors.date}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9, duration: 0.3 }}
                >
                  <Card className="bg-black/20 border-white/10 backdrop-blur-sm">
                    <CardContent className="p-4">
                      <div className="flex items-start space-x-3">
                        <motion.div
                          animate={{ rotate: [0, 10, -10, 0] }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                        >
                          <Info className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                        </motion.div>
                        <div className="text-sm text-gray-300">
                          <p className="font-medium text-white mb-1">Tips:</p>
                          <ul className="space-y-1 list-disc list-inside">
                            <li>
                              Gunakan mode &quot;Dari Produk&quot; untuk mengisi
                              jumlah dan detail secara otomatis
                            </li>
                            <li>
                              Input manual memberikan kontrol penuh atas semua
                              kolom
                            </li>
                            <li>
                              Entri berbasis produk membantu melacak
                              profitabilitas produk
                            </li>
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.0, duration: 0.3 }}
                  className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-white/10"
                >
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1"
                  >
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleClose}
                      className="w-full bg-white/10 border-white/30 text-white hover:bg-white/20 transition-all duration-300"
                      disabled={loading}
                    >
                      <X className="w-4 h-4 mr-2" />
                      Batal
                    </Button>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1"
                  >
                    <Button
                      type="submit"
                      className={`w-full ${
                        activeTab === "income"
                          ? "bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                          : "bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700"
                      } text-white font-semibold shadow-lg transition-all duration-300`}
                      disabled={loading}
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
                          <motion.div
                            key="text"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex items-center"
                          >
                            <Save className="w-4 h-4 mr-2" />
                            {editingItem ? "Perbarui" : "Simpan"}{" "}
                            {activeTab === "income"
                              ? "Pemasukan"
                              : "Pengeluaran"}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </Button>
                  </motion.div>
                </motion.div>
              </form>
            </div>
          </div>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
}
