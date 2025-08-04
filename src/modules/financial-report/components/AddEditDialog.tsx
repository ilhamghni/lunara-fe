import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Income, Expenses, IncomeCategory, ExpensesCategory } from "../types";

interface AddEditDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: Partial<Income | Expenses>) => void;
  activeTab: "income" | "expenses";
  editingItem: Income | Expenses | null;
  incomeCategories: IncomeCategory[];
  expensesCategories: ExpensesCategory[];
  loading: boolean;
}

interface FormData {
  name: string;
  amount: string;
  description: string;
  date: string;
  category_id: string;
  product_id?: string;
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
  const [formData, setFormData] = useState<FormData>({
    name: "",
    amount: "",
    description: "",
    date: "",
    category_id: "",
    product_id: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isOpen) {
      if (editingItem) {
        setFormData({
          name: editingItem.name ?? "",
          amount: editingItem.amount.toString(),
          description: editingItem.description,
          date: editingItem.date,
          category_id: editingItem.category_id.toString(),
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
    }
  }, [isOpen, editingItem]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
  newErrors.name = "Name is required";
}

    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      newErrors.amount = "Amount must be greater than 0";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Description is required";
    }

    if (!formData.date) {
      newErrors.date = "Date is required";
    }

    if (!formData.category_id) {
      newErrors.category_id = "Category is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const submitData: Partial<Income | Expenses> = {
      name: formData.name.trim(),
      amount: parseFloat(formData.amount),
      description: formData.description.trim(),
      date: new Date(formData.date).toISOString(),
      category_id: parseInt(formData.category_id),
    };

    if (formData.product_id) {
      submitData.product_id = parseInt(formData.product_id);
    }

    onSave(submitData);
  };

  const handleClose = () => {
    setFormData({
      name: "",
      amount: "",
      description: "",
      date: "",
      category_id: "",
      product_id: "",
    });
    setErrors({});
    onClose();
  };

  const currentCategories =
    activeTab === "income" ? incomeCategories : expensesCategories;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="bg-gray-900 border-white/20 text-white sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>
            {editingItem ? "Edit" : "Add New"}{" "}
            {activeTab === "income" ? "Income" : "Expense"}
          </DialogTitle>
          <DialogDescription className="text-white/60">
            {editingItem ? "Update the" : "Fill out the form to add a new"}{" "}
            {activeTab} entry.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                placeholder="Transaction Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="bg-white/10 border-white/20 text-white"
                required
              />
              {errors.name && (
                <p className="text-red-400 text-sm">{errors.name}</p>
              )}
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) =>
                  setFormData({ ...formData, date: e.target.value })
                }
                className="bg-white/10 border-white/20 text-white"
              />
              {errors.date && (
                <p className="text-red-400 text-sm">{errors.date}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select
                value={formData.category_id}
                onValueChange={(value) =>
                  setFormData({ ...formData, category_id: value })
                }
              >
                <SelectTrigger className="bg-white/10 border-white/20 text-white">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-white/20">
                  {currentCategories.map((category) => (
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
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Enter description"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              className="bg-white/10 border-white/20 text-white resize-none"
              rows={3}
            />
            {errors.description && (
              <p className="text-red-400 text-sm">{errors.description}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="amount">Amount (IDR)</Label>
              <Input
                id="amount"
                type="number"
                placeholder="0"
                value={formData.amount}
                onChange={(e) =>
                  setFormData({ ...formData, amount: e.target.value })
                }
                className="bg-white/10 border-white/20 text-white"
                min="0"
                step="0.01"
              />
              {errors.amount && (
                <p className="text-red-400 text-sm">{errors.amount}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="product_id">Product ID (Optional)</Label>
              <Input
                id="product_id"
                type="number"
                placeholder="Product ID"
                value={formData.product_id}
                onChange={(e) =>
                  setFormData({ ...formData, product_id: e.target.value })
                }
                className="bg-white/10 border-white/20 text-white"
              />
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              className="border-white/20 text-white hover:bg-white bg-gray-900"
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white"
              disabled={loading}
            >
              {loading ? "Saving..." : editingItem ? "Update" : "Save"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
