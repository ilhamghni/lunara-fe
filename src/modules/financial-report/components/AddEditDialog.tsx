"use client";

import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DollarSign,
  Save,
  X,
  FileText,
  Calendar,
  Tag,
} from "lucide-react";
import { Income, Expenses, IncomeCategory, ExpensesCategory } from "../types";
import { toast } from "sonner";

interface AddEditDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: {
    name: string;
    amount: number;
    description: string;
    date: string;
    category_id: number;
    product_id?: number;
  }) => Promise<void>;
  activeTab: "income" | "expenses";
  editingItem: Income | Expenses | null;
  incomeCategories: IncomeCategory[];
  expensesCategories: ExpensesCategory[];
  loading: boolean;
}

export default function AddEditDialog({
  isOpen,
  onClose,
  onSave,
  activeTab,
  editingItem,
  incomeCategories,
  expensesCategories,
  loading,
}: AddEditDialogProps) {
  const [formData, setFormData] = useState({
    name: "",
    amount: "",
    description: "",
    date: new Date().toISOString().split("T")[0],
    category_id: "",
    product_id: "", // Optional field
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (editingItem) {
      setFormData({
        name: editingItem.name || "",
        amount: editingItem.amount?.toString() || "",
        description: editingItem.description || "",
        date:
          editingItem.date?.split("T")[0] ||
          new Date().toISOString().split("T")[0],
        category_id: editingItem.category_id?.toString() || "",
        product_id: editingItem.product_id?.toString() || "",
      });
    } else {
      setFormData({
        name: "",
        amount: "",
        description: "",
        date: new Date().toISOString().split("T")[0],
        category_id: "",
        product_id: "",
      });
    }
    setErrors({});
  }, [editingItem, isOpen]);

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

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Please fix the form errors");
      return;
    }

    try {
      // Prepare data according to backend API requirements
      const submitData: {
        name: string;
        amount: number;
        description: string;
        date: string;
        category_id: number;
        product_id?: number;
      } = {
        name: formData.name.trim(),
        amount: parseFloat(formData.amount),
        description: formData.description.trim(),
        date: formData.date,
        category_id: parseInt(formData.category_id),
      };

      // Only include product_id if it has a value
      if (formData.product_id && formData.product_id.trim()) {
        submitData.product_id = parseInt(formData.product_id);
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

  const categories =
    activeTab === "income" ? incomeCategories : expensesCategories;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl bg-gray-900 border-white/20 text-white max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold flex items-center">
            {activeTab === "income" ? (
              <DollarSign className="w-6 h-6 mr-2 text-green-400" />
            ) : (
              <DollarSign className="w-6 h-6 mr-2 text-red-400" />
            )}
            {editingItem ? "Edit" : "Add"}{" "}
            {activeTab === "income" ? "Income" : "Expense"}
            <Badge
              variant="outline"
              className={`ml-2 ${
                activeTab === "income"
                  ? "border-green-500/50 text-green-300"
                  : "border-red-500/50 text-red-300"
              }`}
            >
              {editingItem ? "Update" : "Create"}
            </Badge>
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Basic Information */}
            <Card className="bg-black/20 border-white/10">
              <CardContent className="p-4 space-y-4">
                <h3 className="text-lg font-semibold text-white flex items-center">
                  <FileText className="w-5 h-5 mr-2 text-blue-400" />
                  Basic Information
                </h3>

                {/* Name */}
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-white/80">
                    {activeTab === "income" ? "Income" : "Expense"} Name *
                  </Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    placeholder={`Enter ${activeTab} name`}
                    className={`bg-white/5 border-white/20 text-white ${
                      errors.name ? "border-red-500" : ""
                    }`}
                  />
                  {errors.name && (
                    <p className="text-red-400 text-sm">{errors.name}</p>
                  )}
                </div>

                {/* Amount */}
                <div className="space-y-2">
                  <Label htmlFor="amount" className="text-white/80">
                    Amount (IDR) *
                  </Label>
                  <Input
                    id="amount"
                    type="number"
                    min="0"
                    step="0.01"
                    value={formData.amount}
                    onChange={(e) => handleInputChange("amount", e.target.value)}
                    placeholder="0"
                    className={`bg-white/5 border-white/20 text-white ${
                      errors.amount ? "border-red-500" : ""
                    }`}
                  />
                  {errors.amount && (
                    <p className="text-red-400 text-sm">{errors.amount}</p>
                  )}
                </div>

                {/* Date */}
                <div className="space-y-2">
                  <Label htmlFor="date" className="text-white/80 flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    Date *
                  </Label>
                  <Input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => handleInputChange("date", e.target.value)}
                    className={`bg-white/5 border-white/20 text-white ${
                      errors.date ? "border-red-500" : ""
                    }`}
                  />
                  {errors.date && (
                    <p className="text-red-400 text-sm">{errors.date}</p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Category and Optional Fields */}
            <Card className="bg-black/20 border-white/10">
              <CardContent className="p-4 space-y-4">
                <h3 className="text-lg font-semibold text-white flex items-center">
                  <Tag className="w-5 h-5 mr-2 text-purple-400" />
                  Category & Details
                </h3>

                {/* Category */}
                <div className="space-y-2">
                  <Label htmlFor="category" className="text-white/80">
                    Category *
                  </Label>
                  <Select
                    value={formData.category_id}
                    onValueChange={(value) => handleInputChange("category_id", value)}
                  >
                    <SelectTrigger
                      className={`bg-white/5 border-white/20 text-white ${
                        errors.category_id ? "border-red-500" : ""
                      }`}
                    >
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-800 border-white/20">
                      {categories.map((category) => (
                        <SelectItem
                          key={category.id}
                          value={category.id.toString()}
                          className="text-white hover:bg-white/10"
                        >
                          {category.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.category_id && (
                    <p className="text-red-400 text-sm">{errors.category_id}</p>
                  )}
                </div>

                {/* Product ID (Optional) */}
                <div className="space-y-2">
                  <Label htmlFor="product_id" className="text-white/80">
                    Product ID (Optional)
                  </Label>
                  <Input
                    id="product_id"
                    type="number"
                    value={formData.product_id}
                    onChange={(e) => handleInputChange("product_id", e.target.value)}
                    placeholder="Product ID (if applicable)"
                    className="bg-white/5 border-white/20 text-white"
                  />
                  <p className="text-white/50 text-xs">
                    Link this transaction to a specific product (optional)
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Description */}
          <Card className="bg-black/20 border-white/10">
            <CardContent className="p-4 space-y-4">
              <h3 className="text-lg font-semibold text-white flex items-center">
                <FileText className="w-5 h-5 mr-2 text-blue-400" />
                Description
              </h3>
              <div className="space-y-2">
                <Label htmlFor="description" className="text-white/80">
                  Description
                </Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) =>
                    handleInputChange("description", e.target.value)
                  }
                  placeholder={`Enter ${activeTab} description`}
                  rows={3}
                  className="bg-white/5 border-white/20 text-white resize-none"
                />
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-3 pt-6 border-t border-white/10">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={loading}
              className="border-white/20 text-white hover:bg-white/10 bg-transparent"
            >
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading}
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
                <div className="flex items-center">
                  <Save className="w-4 h-4 mr-2" />
                  {editingItem ? "Update" : "Create"} {activeTab === "income" ? "Income" : "Expense"}
                </div>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}