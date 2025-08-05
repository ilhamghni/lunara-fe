import { useState, useEffect, useRef } from "react";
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
import { Badge } from "@/components/ui/badge";
import { ChevronDownIcon, CheckIcon, Package, Edit3, Info } from "lucide-react";
import { Income, Expenses, IncomeCategory, ExpensesCategory } from "../types";
import { Product } from "../../product/types";

interface AddEditDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: Partial<Income | Expenses>) => void;
  activeTab: "income" | "expenses";
  editingItem: Income | Expenses | null;
  incomeCategories: IncomeCategory[];
  expensesCategories: ExpensesCategory[];
  products: Product[];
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
  products,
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

  const [isFromProduct, setIsFromProduct] = useState(false);
  const [isAmountAutoFilled, setIsAmountAutoFilled] = useState(false);

  const [isProductDropdownOpen, setIsProductDropdownOpen] = useState(false);
  const [productSearch, setProductSearch] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const productDropdownRef = useRef<HTMLDivElement>(null);
  const productInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      if (editingItem) {
        const product = editingItem.product_id
          ? products.find((p) => p.id === editingItem.product_id)
          : null;

        setFormData({
          name: editingItem.name ?? "",
          amount: editingItem.amount.toString(),
          description: editingItem.description,
          date: editingItem.date,
          category_id: editingItem.category_id.toString(),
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
    }
  }, [isOpen, editingItem, products]);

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

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      newErrors.amount = "Amount must be greater than 0";
    }

    if (!formData.category_id) {
      newErrors.category_id = "Category is required";
    }

    if (isFromProduct && !selectedProduct) {
      newErrors.product_id = "Product selection is required in product mode";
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
      date: new Date(formData.date).toISOString() || new Date().toISOString(),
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
    setSelectedProduct(null);
    setProductSearch("");
    setIsProductDropdownOpen(false);
    setHighlightedIndex(-1);
    setIsFromProduct(false);
    setIsAmountAutoFilled(false);
    onClose();
  };

  const currentCategories =
    activeTab === "income" ? incomeCategories : expensesCategories;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="bg-gray-900 border-white/20 text-white sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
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

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex space-x-1 bg-white/5 rounded-lg p-1 border border-white/10">
            <button
              type="button"
              onClick={() => handleModeToggle(false)}
              className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-md transition-all duration-200 font-medium ${
                !isFromProduct
                  ? "bg-gray-600 text-white shadow-md"
                  : "text-white/70 hover:text-white hover:bg-white/10"
              }`}
            >
              <Edit3 className="w-4 h-4" />
              <span>Manual Entry</span>
            </button>
            <button
              type="button"
              onClick={() => handleModeToggle(true)}
              className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-md transition-all duration-200 font-medium ${
                isFromProduct
                  ? "bg-blue-600 text-white shadow-md"
                  : "text-white/70 hover:text-white hover:bg-white/10"
              }`}
            >
              <Package className="w-4 h-4" />
              <span>From Product</span>
            </button>
          </div>

          <div className="text-center">
            <p className="text-sm text-white/60">
              {isFromProduct
                ? `Select a product and auto-fill ${
                    activeTab === "income" ? "price" : "cost"
                  } as amount`
                : "Enter all transaction details manually"}
            </p>
          </div>

          {isFromProduct && (
            <div className="space-y-2">
              <Label
                htmlFor="product_search"
                className="flex items-center space-x-2"
              >
                <Package className="w-4 h-4 text-blue-400" />
                <span>Select Product</span>
              </Label>
              <div className="relative" ref={productDropdownRef}>
                <Input
                  ref={productInputRef}
                  id="product_search"
                  placeholder="Search products..."
                  value={productSearch}
                  onChange={(e) => handleProductSearchChange(e.target.value)}
                  onFocus={() => setIsProductDropdownOpen(true)}
                  onKeyDown={handleKeyDown}
                  className="bg-white/10 border-white/20 text-white pr-8"
                  autoComplete="off"
                />
                <ChevronDownIcon
                  className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-white/60 cursor-pointer"
                  onClick={() =>
                    setIsProductDropdownOpen(!isProductDropdownOpen)
                  }
                />

                {isProductDropdownOpen && (
                  <div className="absolute z-50 w-full mt-1 bg-gray-800 border border-white/20 rounded-md shadow-lg max-h-48 overflow-y-auto">
                    {filteredProducts.length > 0 ? (
                      filteredProducts.map((product, index) => (
                        <div
                          key={product.id}
                          className={`px-3 py-2 cursor-pointer transition-colors ${
                            index === highlightedIndex
                              ? "bg-blue-600/20 border-l-2 border-blue-500"
                              : "hover:bg-white/10"
                          }`}
                          onClick={() => handleProductSelect(product)}
                          onMouseEnter={() => setHighlightedIndex(index)}
                        >
                          <div className="flex items-center justify-between text-white">
                            <div className="flex flex-col">
                              <span className="font-medium">
                                {product.name}
                              </span>
                              <span className="text-xs text-white/60">
                                {activeTab === "income" ? "Price" : "Cost"}:{" "}
                                {new Intl.NumberFormat("id-ID", {
                                  style: "currency",
                                  currency: "IDR",
                                  minimumFractionDigits: 0,
                                }).format(
                                  activeTab === "income"
                                    ? product.price ?? 0
                                    : product.cost ?? 0
                                )}
                              </span>
                            </div>
                            {selectedProduct?.id === product.id && (
                              <CheckIcon className="h-4 w-4 text-blue-500" />
                            )}
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="px-3 py-2 text-white/60 text-sm">
                        {productSearch
                          ? "No products found"
                          : "Start typing to search products"}
                      </div>
                    )}
                  </div>
                )}
              </div>
              {errors.product_id && (
                <p className="text-red-400 text-sm mt-1">{errors.product_id}</p>
              )}

              {selectedProduct && (
                <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3 mt-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-medium">
                        {selectedProduct.name}
                      </p>
                      <p className="text-blue-300 text-sm">
                        {activeTab === "income" ? "Price" : "Cost"}:{" "}
                        {new Intl.NumberFormat("id-ID", {
                          style: "currency",
                          currency: "IDR",
                          minimumFractionDigits: 0,
                        }).format(
                          activeTab === "income"
                            ? selectedProduct.price ?? 0
                            : selectedProduct.cost ?? 0
                        )}
                      </p>
                    </div>
                    <Package className="w-5 h-5 text-blue-400" />
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">
                Name <span className="text-white/60 text-sm">(Optional)</span>
              </Label>
              <Input
                id="name"
                placeholder="Transaction Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="bg-white/10 border-white/20 text-white"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="date">
                Date <span className="text-white/60 text-sm">(Optional)</span>
              </Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) =>
                  setFormData({ ...formData, date: e.target.value })
                }
                className="bg-white/10 border-white/20 text-white"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">
              Description{" "}
              <span className="text-white/60 text-sm">(Optional)</span>
            </Label>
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
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Label htmlFor="amount">
                  Amount (IDR) <span className="text-red-400">*</span>
                </Label>
                {isAmountAutoFilled && selectedProduct && (
                  <Badge
                    variant="secondary"
                    className="bg-blue-500/20 text-blue-300 text-xs"
                  >
                    <Info className="w-3 h-3 mr-1" />
                    Auto-filled from product{" "}
                    {activeTab === "income" ? "price" : "cost"}
                  </Badge>
                )}
              </div>
              <Input
                id="amount"
                type="number"
                placeholder="0"
                value={formData.amount}
                onChange={(e) => handleAmountChange(e.target.value)}
                className={`bg-white/10 border-white/20 text-white ${
                  isAmountAutoFilled ? "border-blue-500/50 bg-blue-500/10" : ""
                }`}
                min="0"
                step="0.01"
                required
              />
              {errors.amount && (
                <p className="text-red-400 text-sm">{errors.amount}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">
                Category <span className="text-red-400">*</span>
              </Label>
              <Select
                value={formData.category_id}
                onValueChange={(value) =>
                  setFormData({ ...formData, category_id: value })
                }
              >
                <SelectTrigger className="w-full bg-white/10 border-white/20 text-white">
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
