"use client";
import React, { useEffect, useState, useCallback } from "react";
import {
  getAllProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  activateProduct,
  toggleProductStatus,
} from "./api/product.api";
import {
  getAllTypes,
  createType,
  updateType,
  deleteType,
  activateType,
  toggleTypeStatus,
} from "./api/type.api";
import {
  getAllSubTypes,
  createSubType,
  updateSubType,
  deleteSubType,
  activateSubType,
  toggleSubTypeStatus,
} from "./api/sub-type.api";
import { Product, ProductCreateInput, Type, SubType } from "./types";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import {
  Plus,
  Edit,
  Trash2,
  RotateCcw,
  Package,
  Tag,
  Hash,
  Eye,
  EyeOff,
} from "lucide-react";

// Import komponen form
import ProductFormCard from "./components/ProductFormCard";
import TypeFormCard from "./components/TypeFormCard";
import SubTypeFormCard from "./components/SubTypeFormCard";

export default function ProductManager() {
  // State
  const [products, setProducts] = useState<Product[]>([]);
  const [types, setTypes] = useState<Type[]>([]);
  const [subTypes, setSubTypes] = useState<SubType[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Show deleted items toggle
  const [showDeletedProducts, setShowDeletedProducts] = useState(false);
  const [showDeletedTypes, setShowDeletedTypes] = useState(false);
  const [showDeletedSubTypes, setShowDeletedSubTypes] = useState(false);

  // Modal state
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
      setProducts(prod.products || prod);
      setTypes(typ.types || typ);
      setSubTypes(sub.sub_types || sub);
    } catch (err: unknown) {
      setError(handleError(err) || "Failed to fetch data");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  // Filter data berdasarkan deleted_at
  const activeProducts = products.filter((p) => !p.deleted_at);
  const deletedProducts = products.filter((p) => p.deleted_at);

  const activeTypes = types.filter((t) => !t.deleted_at);
  const deletedTypes = types.filter((t) => t.deleted_at);

  const activeSubTypes = subTypes.filter((s) => !s.deleted_at);
  const deletedSubTypes = subTypes.filter((s) => s.deleted_at);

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

  // Toggle Product Status
  const handleToggleProductStatus = async (
    id: number,
    isCurrentlyActive: boolean
  ) => {
    try {
      await toggleProductStatus(id, isCurrentlyActive);
      fetchAll();
    } catch (err: unknown) {
      setError(handleError(err) || "Failed to toggle product status");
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

  // Toggle Type Status
  const handleToggleTypeStatus = async (
    id: number,
    isCurrentlyActive: boolean
  ) => {
    try {
      await toggleTypeStatus(id, isCurrentlyActive);
      fetchAll();
    } catch (err: unknown) {
      setError(handleError(err) || "Failed to toggle type status");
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

  // Toggle SubType Status
  const handleToggleSubTypeStatus = async (
    id: number,
    isCurrentlyActive: boolean
  ) => {
    try {
      await toggleSubTypeStatus(id, isCurrentlyActive);
      fetchAll();
    } catch (err: unknown) {
      setError(handleError(err) || "Failed to toggle sub type status");
    }
  };

  // Filter subtypes sesuai type yang dipilih (hanya yang aktif)
  const filteredSubTypes = activeSubTypes.filter(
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

  // Render product table
  const renderProductTable = (productList: Product[], isDeleted = false) => (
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
          {productList.map((product) => {
            const margin = product.price - product.cost;
            const marginPercent =
              product.price > 0 ? (margin / product.price) * 100 : 0;
            const isActive = !product.deleted_at;

            return (
              <TableRow key={product.id} className="border-gray-700">
                <TableCell className="text-white font-medium">
                  <div className="flex items-center space-x-2">
                    <Package className="w-4 h-4 text-gray-400" />
                    <span
                      className={isDeleted ? "line-through text-gray-500" : ""}
                    >
                      {product.name}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="text-gray-300">
                  <Badge
                    variant="outline"
                    className={
                      isDeleted
                        ? "border-gray-500/20 text-gray-500"
                        : "border-blue-500/20 text-blue-300"
                    }
                  >
                    {types.find((t) => t.id === product.type_id)?.name || "-"}
                  </Badge>
                </TableCell>
                <TableCell
                  className={isDeleted ? "text-gray-500" : "text-gray-300"}
                >
                  {subTypes.find((s) => s.id === product.sub_type_id)?.name ||
                    "-"}
                </TableCell>
                <TableCell
                  className={
                    isDeleted
                      ? "text-gray-500 font-medium"
                      : "text-green-400 font-medium"
                  }
                >
                  {formatCurrency(product.price)}
                </TableCell>
                <TableCell
                  className={
                    isDeleted
                      ? "text-gray-500 font-medium"
                      : "text-red-400 font-medium"
                  }
                >
                  {formatCurrency(product.cost)}
                </TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span
                      className={`font-medium ${
                        isDeleted
                          ? "text-gray-500"
                          : margin >= 0
                          ? "text-green-400"
                          : "text-red-400"
                      }`}
                    >
                      {formatCurrency(margin)}
                    </span>
                    <span
                      className={`text-xs ${
                        isDeleted
                          ? "text-gray-600"
                          : marginPercent >= 0
                          ? "text-green-300"
                          : "text-red-300"
                      }`}
                    >
                      {marginPercent.toFixed(1)}%
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center space-x-3">
                    <div className="flex flex-col space-y-1">
                      <Badge
                        variant={isActive ? "default" : "destructive"}
                        className={
                          isActive
                            ? "bg-green-500/20 text-green-300"
                            : "bg-red-500/20 text-red-300"
                        }
                      >
                        {isActive ? "Active" : "Inactive"}
                      </Badge>
                      <div className="flex space-x-1">
                        {product.is_service && (
                          <Badge
                            variant="secondary"
                            className={`text-xs ${
                              isDeleted
                                ? "bg-gray-500/20 text-gray-400"
                                : "bg-blue-500/20 text-blue-300"
                            }`}
                          >
                            Service
                          </Badge>
                        )}
                        {product.is_processed && (
                          <Badge
                            variant="secondary"
                            className={`text-xs ${
                              isDeleted
                                ? "bg-gray-500/20 text-gray-400"
                                : "bg-purple-500/20 text-purple-300"
                            }`}
                          >
                            Processed
                          </Badge>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch
                        checked={isActive}
                        onCheckedChange={() =>
                          handleToggleProductStatus(product.id, isActive)
                        }
                        className="data-[state=checked]:bg-green-500 data-[state=unchecked]:bg-red-500"
                      />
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
                    {isDeleted && (
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-green-400 hover:text-green-300 hover:bg-green-500/20"
                        onClick={() => handleActivateProduct(product.id)}
                        title="Restore product"
                      >
                        <RotateCcw className="w-4 h-4" />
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
  );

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
            <Button
              variant="ghost"
              size="sm"
              className="mt-2 text-red-300 hover:text-red-200"
              onClick={() => setError(null)}
            >
              ✕ Dismiss
            </Button>
          </div>
        )}

        {/* Product Form Modal */}
        {showProductModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <ProductFormCard
              form={productForm}
              setForm={setProductForm}
              types={activeTypes}
              subTypes={activeSubTypes}
              onSubmit={handleProductSubmit}
              loading={loading}
              error={error}
              onShowTypeModal={() => setShowTypeModal(true)}
              onShowSubTypeModal={() => setShowSubTypeModal(true)}
              isEdit={!!editingProduct}
              onClose={() => {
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
              }}
            />
          </div>
        )}

        {/* Type Form Modal */}
        {showTypeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <TypeFormCard
              name={typeName}
              setName={setTypeName}
              onSubmit={handleTypeSubmit}
              loading={loading}
              isEdit={!!editingType}
              onClose={() => {
                setShowTypeModal(false);
                setEditingType(null);
                setTypeName("");
              }}
            />
          </div>
        )}

        {/* SubType Form Modal */}
        {showSubTypeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <SubTypeFormCard
              name={subTypeName}
              setName={setSubTypeName}
              typeId={subTypeTypeId}
              setTypeId={setSubTypeTypeId}
              types={activeTypes}
              onSubmit={handleSubTypeSubmit}
              loading={loading}
              isEdit={!!editingSubType}
              onClose={() => {
                setShowSubTypeModal(false);
                setEditingSubType(null);
                setSubTypeName("");
                setSubTypeTypeId(0);
              }}
            />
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
                {activeProducts.length} active
              </Badge>
              {deletedProducts.length > 0 && (
                <Badge
                  variant="secondary"
                  className="bg-red-500/20 text-red-300"
                >
                  {deletedProducts.length} inactive
                </Badge>
              )}
            </div>
            <div className="flex items-center space-x-4">
              {deletedProducts.length > 0 && (
                <div className="flex items-center space-x-2">
                  <Switch
                    checked={showDeletedProducts}
                    onCheckedChange={setShowDeletedProducts}
                  />
                  <span className="text-sm text-gray-400">Show inactive</span>
                  {showDeletedProducts ? (
                    <Eye className="w-4 h-4 text-gray-400" />
                  ) : (
                    <EyeOff className="w-4 h-4 text-gray-400" />
                  )}
                </div>
              )}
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
                  setShowProductModal(true);
                }}
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Product
              </Button>
            </div>
          </div>

          {/* Active Products Table */}
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
                <Badge className="bg-green-500/20 text-green-300">
                  Active Products
                </Badge>
              </h3>
              {renderProductTable(activeProducts, false)}
            </div>

            {/* Deleted Products Table */}
            {showDeletedProducts && deletedProducts.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
                  <Badge className="bg-red-500/20 text-red-300">
                    Inactive Products
                  </Badge>
                </h3>
                <div className="opacity-75">
                  {renderProductTable(deletedProducts, true)}
                </div>
              </div>
            )}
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
                  {activeTypes.length} active
                </Badge>
                {deletedTypes.length > 0 && (
                  <Badge
                    variant="secondary"
                    className="bg-red-500/20 text-red-300"
                  >
                    {deletedTypes.length} inactive
                  </Badge>
                )}
              </div>
              <div className="flex items-center space-x-4">
                {deletedTypes.length > 0 && (
                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={showDeletedTypes}
                      onCheckedChange={setShowDeletedTypes}
                    />
                    <span className="text-xs text-gray-400">Show inactive</span>
                  </div>
                )}
                <Button
                  size="sm"
                  className="bg-green-600 hover:bg-green-700 text-white"
                  onClick={() => {
                    setEditingType(null);
                    setTypeName("");
                    setShowTypeModal(true);
                  }}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Type
                </Button>
              </div>
            </div>

            <div className="space-y-4 max-h-96 overflow-y-auto">
              {/* Active Types */}
              <div className="space-y-3">
                {activeTypes.map((type) => {
                  const isActive = !type.deleted_at;
                  return (
                    <div
                      key={type.id}
                      className="flex items-center justify-between p-3 rounded-lg border border-gray-700 bg-gray-800/50"
                    >
                      <div className="flex items-center space-x-3">
                        <Tag className="w-4 h-4 text-green-400" />
                        <span className="font-medium text-white">
                          {type.name}
                        </span>
                        <Badge className="bg-green-500/20 text-green-300">
                          Active
                        </Badge>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Switch
                          checked={isActive}
                          onCheckedChange={() =>
                            handleToggleTypeStatus(type.id, isActive)
                          }
                          className="data-[state=checked]:bg-green-500 data-[state=unchecked]:bg-red-500"
                        />
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-blue-400 hover:text-blue-300 hover:bg-blue-500/20"
                          onClick={() => handleEditType(type)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Deleted Types */}
              {showDeletedTypes && deletedTypes.length > 0 && (
                <div className="space-y-3 pt-4 border-t border-gray-700">
                  <h4 className="text-sm font-medium text-gray-400">
                    Inactive Types
                  </h4>
                  {deletedTypes.map((type) => {
                    const isActive = !type.deleted_at;
                    return (
                      <div
                        key={type.id}
                        className="flex items-center justify-between p-3 rounded-lg border border-red-500/20 bg-red-500/5 opacity-75"
                      >
                        <div className="flex items-center space-x-3">
                          <Tag className="w-4 h-4 text-red-400" />
                          <span className="font-medium text-gray-400 line-through">
                            {type.name}
                          </span>
                          <Badge className="bg-red-500/20 text-red-300">
                            Inactive
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-3">
                          <Switch
                            checked={isActive}
                            onCheckedChange={() =>
                              handleToggleTypeStatus(type.id, isActive)
                            }
                            className="data-[state=checked]:bg-green-500 data-[state=unchecked]:bg-red-500"
                          />
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-blue-400 hover:text-blue-300 hover:bg-blue-500/20"
                            onClick={() => handleEditType(type)}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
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
                  {activeSubTypes.length} active
                </Badge>
                {deletedSubTypes.length > 0 && (
                  <Badge
                    variant="secondary"
                    className="bg-red-500/20 text-red-300"
                  >
                    {deletedSubTypes.length} inactive
                  </Badge>
                )}
              </div>
              <div className="flex items-center space-x-4">
                {deletedSubTypes.length > 0 && (
                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={showDeletedSubTypes}
                      onCheckedChange={setShowDeletedSubTypes}
                    />
                    <span className="text-xs text-gray-400">Show inactive</span>
                  </div>
                )}
                <Button
                  size="sm"
                  className="bg-purple-600 hover:bg-purple-700 text-white"
                  onClick={() => {
                    setEditingSubType(null);
                    setSubTypeName("");
                    setSubTypeTypeId(0);
                    setShowSubTypeModal(true);
                  }}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Sub Type
                </Button>
              </div>
            </div>

            <div className="space-y-4 max-h-96 overflow-y-auto">
              {/* Active SubTypes */}
              <div className="space-y-3">
                {activeSubTypes.map((subType) => {
                  const isActive = !subType.deleted_at;
                  return (
                    <div
                      key={subType.id}
                      className="flex items-center justify-between p-3 rounded-lg border border-gray-700 bg-gray-800/50"
                    >
                      <div className="flex items-center space-x-3">
                        <Hash className="w-4 h-4 text-purple-400" />
                        <div className="flex flex-col">
                          <span className="font-medium text-white">
                            {subType.name}
                          </span>
                          <span className="text-xs text-gray-400">
                            {types.find((t) => t.id === subType.type_id)
                              ?.name || "No parent"}
                          </span>
                        </div>
                        <Badge className="bg-purple-500/20 text-purple-300">
                          Active
                        </Badge>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Switch
                          checked={isActive}
                          onCheckedChange={() =>
                            handleToggleSubTypeStatus(subType.id, isActive)
                          }
                          className="data-[state=checked]:bg-purple-500 data-[state=unchecked]:bg-red-500"
                        />
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-blue-400 hover:text-blue-300 hover:bg-blue-500/20"
                          onClick={() => handleEditSubType(subType)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Deleted SubTypes */}
              {showDeletedSubTypes && deletedSubTypes.length > 0 && (
                <div className="space-y-3 pt-4 border-t border-gray-700">
                  <h4 className="text-sm font-medium text-gray-400">
                    Inactive Sub Types
                  </h4>
                  {deletedSubTypes.map((subType) => {
                    const isActive = !subType.deleted_at;
                    return (
                      <div
                        key={subType.id}
                        className="flex items-center justify-between p-3 rounded-lg border border-red-500/20 bg-red-500/5 opacity-75"
                      >
                        <div className="flex items-center space-x-3">
                          <Hash className="w-4 h-4 text-red-400" />
                          <div className="flex flex-col">
                            <span className="font-medium text-gray-400 line-through">
                              {subType.name}
                            </span>
                            <span className="text-xs text-gray-500">
                              {types.find((t) => t.id === subType.type_id)
                                ?.name || "No parent"}
                            </span>
                          </div>
                          <Badge className="bg-red-500/20 text-red-300">
                            Inactive
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-3">
                          <Switch
                            checked={isActive}
                            onCheckedChange={() =>
                              handleToggleSubTypeStatus(subType.id, isActive)
                            }
                            className="data-[state=checked]:bg-purple-500 data-[state=unchecked]:bg-red-500"
                          />
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-blue-400 hover:text-blue-300 hover:bg-blue-500/20"
                            onClick={() => handleEditSubType(subType)}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
