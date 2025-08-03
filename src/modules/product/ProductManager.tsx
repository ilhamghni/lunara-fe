"use client";
import React, { useEffect, useState, useCallback } from "react";
import {
  getAllProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  activateProduct,
} from "./api/product.api";
import {
  getAllTypes,
  createType,
  updateType,
  deleteType,
  activateType,
} from "./api/type.api";
import {
  getAllSubTypes,
  createSubType,
  updateSubType,
  deleteSubType,
  activateSubType,
} from "./api/sub-type.api";
import { Product, ProductCreateInput, Type, SubType } from "./types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import {
  Plus,
  Edit,
  Trash2,
  RotateCcw,
  Package,
  Tag,
  Hash,
} from "lucide-react";

export default function ProductManager() {
  // State
  const [products, setProducts] = useState<Product[]>([]);
  const [types, setTypes] = useState<Type[]>([]);
  const [subTypes, setSubTypes] = useState<SubType[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Modal state - menggunakan Dialog untuk menghindari double modal
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [showTypeModal, setShowTypeModal] = useState(false);
  const [editingType, setEditingType] = useState<Type | null>(null);

  const [showSubTypeModal, setShowSubTypeModal] = useState(false);
  const [editingSubType, setEditingSubType] = useState<SubType | null>(null);

  // Form state
  const [productForm, setProductForm] = useState<ProductCreateInput>({
    name: "",
    price: 0,
    cost: 0,
    is_service: false,
    is_processed: false,
    type_id: 0,
    sub_type_id: undefined,
  });
  const [typeName, setTypeName] = useState("");
  const [subTypeName, setSubTypeName] = useState("");
  const [subTypeTypeId, setSubTypeTypeId] = useState<number>(0);

  // Helper function to handle errors
  const handleError = (err: unknown): string => {
    if (err instanceof Error) {
      return err.message;
    }
    if (typeof err === "string") {
      return err;
    }
    return "An unknown error occurred";
  };

  // Fetch all data
  const fetchAll = useCallback(async () => {
    setLoading(true);
    try {
      const [prod, typ, sub] = await Promise.all([
        getAllProducts(),
        getAllTypes(),
        getAllSubTypes(),
      ]);
      setProducts(prod.products);
      setTypes(typ.types);
      setSubTypes(sub.sub_types);
    } catch (err: unknown) {
      setError(handleError(err) || "Failed to fetch data");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  // Product CRUD
  const handleProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      if (editingProduct) {
        await updateProduct(editingProduct.id, productForm);
      } else {
        await createProduct(productForm);
      }
      setShowProductModal(false);
      setEditingProduct(null);
      setProductForm({
        name: "",
        price: 0,
        cost: 0,
        is_service: false,
        is_processed: false,
        type_id: 0,
        sub_type_id: undefined,
      });
      fetchAll();
    } catch (err: unknown) {
      setError(handleError(err) || "Failed to save product");
    } finally {
      setLoading(false);
    }
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setProductForm({
      name: product.name,
      price: product.price,
      cost: product.cost,
      is_service: product.is_service,
      is_processed: product.is_processed,
      type_id: product.type_id,
      sub_type_id: product.sub_type_id,
    });
    setShowProductModal(true);
  };

  const handleDeleteProduct = async (id: number) => {
    setLoading(true);
    try {
      await deleteProduct(id);
      fetchAll();
    } catch (err: unknown) {
      setError(handleError(err) || "Failed to delete product");
    } finally {
      setLoading(false);
    }
  };

  const handleActivateProduct = async (id: number) => {
    setLoading(true);
    try {
      await activateProduct(id);
      fetchAll();
    } catch (err: unknown) {
      setError(handleError(err) || "Failed to activate product");
    } finally {
      setLoading(false);
    }
  };

  // Type CRUD
  const handleTypeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      if (editingType) {
        await updateType(editingType.id, { name: typeName });
      } else {
        await createType({ name: typeName });
      }
      setShowTypeModal(false);
      setEditingType(null);
      setTypeName("");
      fetchAll();
    } catch (err: unknown) {
      setError(handleError(err) || "Failed to save type");
    } finally {
      setLoading(false);
    }
  };

  const handleEditType = (type: Type) => {
    setEditingType(type);
    setTypeName(type.name);
    setShowTypeModal(true);
  };

  const handleDeleteType = async (id: number) => {
    setLoading(true);
    try {
      await deleteType(id);
      fetchAll();
    } catch (err: unknown) {
      setError(handleError(err) || "Failed to delete type");
    } finally {
      setLoading(false);
    }
  };

  const handleActivateType = async (id: number) => {
    setLoading(true);
    try {
      await activateType(id);
      fetchAll();
    } catch (err: unknown) {
      setError(handleError(err) || "Failed to activate type");
    } finally {
      setLoading(false);
    }
  };

  // SubType CRUD
  const handleSubTypeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      if (editingSubType) {
        await updateSubType(editingSubType.id, {
          name: subTypeName,
          type_id: subTypeTypeId,
        });
      } else {
        await createSubType({ name: subTypeName, type_id: subTypeTypeId });
      }
      setShowSubTypeModal(false);
      setEditingSubType(null);
      setSubTypeName("");
      setSubTypeTypeId(0);
      fetchAll();
    } catch (err: unknown) {
      setError(handleError(err) || "Failed to save sub type");
    } finally {
      setLoading(false);
    }
  };

  const handleEditSubType = (sub: SubType) => {
    setEditingSubType(sub);
    setSubTypeName(sub.name);
    setSubTypeTypeId(sub.type_id);
    setShowSubTypeModal(true);
  };

  const handleDeleteSubType = async (id: number) => {
    setLoading(true);
    try {
      await deleteSubType(id);
      fetchAll();
    } catch (err: unknown) {
      setError(handleError(err) || "Failed to delete sub type");
    } finally {
      setLoading(false);
    }
  };

  const handleActivateSubType = async (id: number) => {
    setLoading(true);
    try {
      await activateSubType(id);
      fetchAll();
    } catch (err: unknown) {
      setError(handleError(err) || "Failed to activate sub type");
    } finally {
      setLoading(false);
    }
  };

  // Filter subtypes sesuai type yang dipilih
  const filteredSubTypes = subTypes.filter(
    (st) => st.type_id === productForm.type_id
  );

  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center space-x-3">
            <div className="p-3 bg-blue-500/20 rounded-full">
              <Package className="w-8 h-8 text-blue-400" />
            </div>
            <h1 className="text-4xl font-bold text-white">
              Product Management
            </h1>
          </div>
          <p className="text-gray-400 text-lg">
            Manage your products, types, and categories in one place
          </p>
        </div>

        {/* Error Display */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4">
            <p className="text-red-400">{error}</p>
          </div>
        )}

        {/* Products Section */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center space-x-3">
              <Package className="w-6 h-6 text-blue-400" />
              <h2 className="text-2xl font-bold text-white">Products</h2>
              <Badge
                variant="secondary"
                className="bg-blue-500/20 text-blue-300"
              >
                {products.length} items
              </Badge>
            </div>
            <Dialog open={showProductModal} onOpenChange={setShowProductModal}>
              <DialogTrigger asChild>
                <Button
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                  onClick={() => {
                    setEditingProduct(null);
                    setProductForm({
                      name: "",
                      price: 0,
                      cost: 0,
                      is_service: false,
                      is_processed: false,
                      type_id: 0,
                      sub_type_id: undefined,
                    });
                  }}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Product
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-gray-900 border-gray-700 text-white max-w-lg">
                <DialogHeader>
                  <DialogTitle>
                    {editingProduct ? "Edit Product" : "Add New Product"}
                  </DialogTitle>
                  <DialogDescription className="text-gray-400">
                    {editingProduct
                      ? "Update product information"
                      : "Create a new product for your inventory"}
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleProductSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-white mb-2">
                      Product Name
                    </label>
                    <Input
                      className="bg-gray-800 text-white border-gray-700 placeholder:text-gray-400"
                      placeholder="Enter product name"
                      value={productForm.name}
                      onChange={(e) =>
                        setProductForm({ ...productForm, name: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">
                        Price
                      </label>
                      <Input
                        className="bg-gray-800 text-white border-gray-700 placeholder:text-gray-400"
                        type="number"
                        placeholder="0"
                        value={productForm.price}
                        onChange={(e) =>
                          setProductForm({
                            ...productForm,
                            price: Number(e.target.value),
                          })
                        }
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">
                        Cost
                      </label>
                      <Input
                        className="bg-gray-800 text-white border-gray-700 placeholder:text-gray-400"
                        type="number"
                        placeholder="0"
                        value={productForm.cost}
                        onChange={(e) =>
                          setProductForm({
                            ...productForm,
                            cost: Number(e.target.value),
                          })
                        }
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">
                        Type
                      </label>
                      <div className="flex space-x-2">
                        <Select
                          value={
                            productForm.type_id
                              ? String(productForm.type_id)
                              : undefined
                          }
                          onValueChange={(value) => {
                            setProductForm({
                              ...productForm,
                              type_id: value ? Number(value) : 0,
                              sub_type_id: undefined,
                            });
                          }}
                        >
                          <SelectTrigger className="bg-gray-800 text-white border-gray-700">
                            <SelectValue placeholder="Select Type" />
                          </SelectTrigger>
                          <SelectContent>
                            {types.map((type) => (
                              <SelectItem key={type.id} value={String(type.id)}>
                                {type.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={() => setShowTypeModal(true)}
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">
                        Sub Type
                      </label>
                      <div className="flex space-x-2">
                        <Select
                          value={
                            productForm.sub_type_id
                              ? String(productForm.sub_type_id)
                              : undefined
                          }
                          onValueChange={(value) => {
                            setProductForm({
                              ...productForm,
                              sub_type_id: value ? Number(value) : undefined,
                            });
                          }}
                        >
                          <SelectTrigger className="bg-gray-800 text-white border-gray-700">
                            <SelectValue placeholder="Select Sub Type" />
                          </SelectTrigger>
                          <SelectContent>
                            {filteredSubTypes.map((sub) => (
                              <SelectItem key={sub.id} value={String(sub.id)}>
                                {sub.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={() => setShowSubTypeModal(true)}
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="flex space-x-4">
                    <label className="flex items-center space-x-2 text-white">
                      <input
                        type="checkbox"
                        checked={productForm.is_service}
                        onChange={(e) =>
                          setProductForm({
                            ...productForm,
                            is_service: e.target.checked,
                          })
                        }
                        className="rounded"
                      />
                      <span>Service</span>
                    </label>
                    <label className="flex items-center space-x-2 text-white">
                      <input
                        type="checkbox"
                        checked={productForm.is_processed}
                        onChange={(e) =>
                          setProductForm({
                            ...productForm,
                            is_processed: e.target.checked,
                          })
                        }
                        className="rounded"
                      />
                      <span>Processed</span>
                    </label>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                    disabled={loading}
                  >
                    {loading
                      ? "Saving..."
                      : editingProduct
                      ? "Update Product"
                      : "Add Product"}
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {/* Products Table */}
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-gray-700">
                  <TableHead className="text-gray-300">Name</TableHead>
                  <TableHead className="text-gray-300">Type</TableHead>
                  <TableHead className="text-gray-300">Sub Type</TableHead>
                  <TableHead className="text-gray-300">Price</TableHead>
                  <TableHead className="text-gray-300">Cost</TableHead>
                  <TableHead className="text-gray-300">Margin</TableHead>
                  <TableHead className="text-gray-300">Status</TableHead>
                  <TableHead className="text-gray-300">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products.map((product) => {
                  const margin = product.price - product.cost;
                  const marginPercent =
                    product.price > 0 ? (margin / product.price) * 100 : 0;

                  return (
                    <TableRow
                      key={product.id}
                      className={`border-gray-700 ${
                        product.deleted_at ? "opacity-50" : ""
                      }`}
                    >
                      <TableCell className="text-white font-medium">
                        <div className="flex items-center space-x-2">
                          <Package className="w-4 h-4 text-gray-400" />
                          <span>{product.name}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-gray-300">
                        <Badge
                          variant="outline"
                          className="border-blue-500/20 text-blue-300"
                        >
                          {types.find((t) => t.id === product.type_id)?.name ||
                            "-"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-gray-300">
                        {subTypes.find((s) => s.id === product.sub_type_id)
                          ?.name || "-"}
                      </TableCell>
                      <TableCell className="text-green-400 font-medium">
                        {formatCurrency(product.price)}
                      </TableCell>
                      <TableCell className="text-red-400 font-medium">
                        {formatCurrency(product.cost)}
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span
                            className={`font-medium ${
                              margin >= 0 ? "text-green-400" : "text-red-400"
                            }`}
                          >
                            {formatCurrency(margin)}
                          </span>
                          <span
                            className={`text-xs ${
                              marginPercent >= 0
                                ? "text-green-300"
                                : "text-red-300"
                            }`}
                          >
                            {marginPercent.toFixed(1)}%
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col space-y-1">
                          <Badge
                            variant={
                              product.deleted_at ? "destructive" : "default"
                            }
                            className={
                              product.deleted_at
                                ? "bg-red-500/20 text-red-300"
                                : "bg-green-500/20 text-green-300"
                            }
                          >
                            {product.deleted_at ? "Deleted" : "Active"}
                          </Badge>
                          <div className="flex space-x-1">
                            {product.is_service && (
                              <Badge
                                variant="secondary"
                                className="text-xs bg-blue-500/20 text-blue-300"
                              >
                                Service
                              </Badge>
                            )}
                            {product.is_processed && (
                              <Badge
                                variant="secondary"
                                className="text-xs bg-purple-500/20 text-purple-300"
                              >
                                Processed
                              </Badge>
                            )}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-blue-400 hover:text-blue-300 hover:bg-blue-500/20"
                            onClick={() => handleEditProduct(product)}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          {product.deleted_at ? (
                            <Button
                              size="sm"
                              variant="ghost"
                              className="text-green-400 hover:text-green-300 hover:bg-green-500/20"
                              onClick={() => handleActivateProduct(product.id)}
                            >
                              <RotateCcw className="w-4 h-4" />
                            </Button>
                          ) : (
                            <Button
                              size="sm"
                              variant="ghost"
                              className="text-red-400 hover:text-red-300 hover:bg-red-500/20"
                              onClick={() => handleDeleteProduct(product.id)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </div>

        {/* Types and SubTypes Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Types Section */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center space-x-3">
                <Tag className="w-6 h-6 text-green-400" />
                <h2 className="text-xl font-bold text-white">Types</h2>
                <Badge
                  variant="secondary"
                  className="bg-green-500/20 text-green-300"
                >
                  {types.length} items
                </Badge>
              </div>
              <Dialog open={showTypeModal} onOpenChange={setShowTypeModal}>
                <DialogTrigger asChild>
                  <Button
                    size="sm"
                    className="bg-green-600 hover:bg-green-700 text-white"
                    onClick={() => {
                      setEditingType(null);
                      setTypeName("");
                    }}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Type
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-gray-900 border-gray-700 text-white">
                  <DialogHeader>
                    <DialogTitle>
                      {editingType ? "Edit Type" : "Add New Type"}
                    </DialogTitle>
                    <DialogDescription className="text-gray-400">
                      {editingType
                        ? "Update type information"
                        : "Create a new product type"}
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleTypeSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">
                        Type Name
                      </label>
                      <Input
                        className="bg-gray-800 text-white border-gray-700 placeholder:text-gray-400"
                        placeholder="Enter type name"
                        value={typeName}
                        onChange={(e) => setTypeName(e.target.value)}
                        required
                      />
                    </div>
                    <Button
                      type="submit"
                      className="w-full bg-green-600 hover:bg-green-700 text-white"
                      disabled={loading}
                    >
                      {loading
                        ? "Saving..."
                        : editingType
                        ? "Update Type"
                        : "Add Type"}
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            <div className="space-y-3 max-h-96 overflow-y-auto">
              {types.map((type) => (
                <div
                  key={type.id}
                  className={`flex items-center justify-between p-3 rounded-lg border ${
                    type.deleted_at
                      ? "border-red-500/20 bg-red-500/5"
                      : "border-gray-700 bg-gray-800/50"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Tag className="w-4 h-4 text-green-400" />
                    <span
                      className={`font-medium ${
                        type.deleted_at ? "text-gray-500" : "text-white"
                      }`}
                    >
                      {type.name}
                    </span>
                    <Badge
                      variant={type.deleted_at ? "destructive" : "default"}
                      className={
                        type.deleted_at
                          ? "bg-red-500/20 text-red-300"
                          : "bg-green-500/20 text-green-300"
                      }
                    >
                      {type.deleted_at ? "Deleted" : "Active"}
                    </Badge>
                  </div>
                  <div className="flex space-x-2">
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-blue-400 hover:text-blue-300 hover:bg-blue-500/20"
                      onClick={() => handleEditType(type)}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    {type.deleted_at ? (
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-green-400 hover:text-green-300 hover:bg-green-500/20"
                        onClick={() => handleActivateType(type.id)}
                      >
                        <RotateCcw className="w-4 h-4" />
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-red-400 hover:text-red-300 hover:bg-red-500/20"
                        onClick={() => handleDeleteType(type.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SubTypes Section */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center space-x-3">
                <Hash className="w-6 h-6 text-purple-400" />
                <h2 className="text-xl font-bold text-white">Sub Types</h2>
                <Badge
                  variant="secondary"
                  className="bg-purple-500/20 text-purple-300"
                >
                  {subTypes.length} items
                </Badge>
              </div>
              <Dialog
                open={showSubTypeModal}
                onOpenChange={setShowSubTypeModal}
              >
                <DialogTrigger asChild>
                  <Button
                    size="sm"
                    className="bg-purple-600 hover:bg-purple-700 text-white"
                    onClick={() => {
                      setEditingSubType(null);
                      setSubTypeName("");
                      setSubTypeTypeId(0);
                    }}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Sub Type
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-gray-900 border-gray-700 text-white">
                  <DialogHeader>
                    <DialogTitle>
                      {editingSubType ? "Edit Sub Type" : "Add New Sub Type"}
                    </DialogTitle>
                    <DialogDescription className="text-gray-400">
                      {editingSubType
                        ? "Update sub type information"
                        : "Create a new product sub type"}
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleSubTypeSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">
                        Sub Type Name
                      </label>
                      <Input
                        className="bg-gray-800 text-white border-gray-700 placeholder:text-gray-400"
                        placeholder="Enter sub type name"
                        value={subTypeName}
                        onChange={(e) => setSubTypeName(e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">
                        Parent Type
                      </label>
                      <Select
                        value={
                          subTypeTypeId ? String(subTypeTypeId) : undefined
                        }
                        onValueChange={(value) =>
                          setSubTypeTypeId(Number(value))
                        }
                      >
                        <SelectTrigger className="bg-gray-800 text-white border-gray-700">
                          <SelectValue placeholder="Select Type" />
                        </SelectTrigger>
                        <SelectContent>
                          {types.map((type) => (
                            <SelectItem key={type.id} value={String(type.id)}>
                              {type.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <Button
                      type="submit"
                      className="w-full bg-purple-600 hover:bg-purple-700 text-white"
                      disabled={loading}
                    >
                      {loading
                        ? "Saving..."
                        : editingSubType
                        ? "Update Sub Type"
                        : "Add Sub Type"}
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            <div className="space-y-3 max-h-96 overflow-y-auto">
              {subTypes.map((subType) => (
                <div
                  key={subType.id}
                  className={`flex items-center justify-between p-3 rounded-lg border ${
                    subType.deleted_at
                      ? "border-red-500/20 bg-red-500/5"
                      : "border-gray-700 bg-gray-800/50"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Hash className="w-4 h-4 text-purple-400" />
                    <div className="flex flex-col">
                      <span
                        className={`font-medium ${
                          subType.deleted_at ? "text-gray-500" : "text-white"
                        }`}
                      >
                        {subType.name}
                      </span>
                      <span className="text-xs text-gray-400">
                        {types.find((t) => t.id === subType.type_id)?.name ||
                          "No parent"}
                      </span>
                    </div>
                    <Badge
                      variant={subType.deleted_at ? "destructive" : "default"}
                      className={
                        subType.deleted_at
                          ? "bg-red-500/20 text-red-300"
                          : "bg-purple-500/20 text-purple-300"
                      }
                    >
                      {subType.deleted_at ? "Deleted" : "Active"}
                    </Badge>
                  </div>
                  <div className="flex space-x-2">
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-blue-400 hover:text-blue-300 hover:bg-blue-500/20"
                      onClick={() => handleEditSubType(subType)}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    {subType.deleted_at ? (
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-green-400 hover:text-green-300 hover:bg-green-500/20"
                        onClick={() => handleActivateSubType(subType.id)}
                      >
                        <RotateCcw className="w-4 h-4" />
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-red-400 hover:text-red-300 hover:bg-red-500/20"
                        onClick={() => handleDeleteSubType(subType.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
