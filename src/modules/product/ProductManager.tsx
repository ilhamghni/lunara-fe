"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Package, Boxes, Hash } from "lucide-react";

// Import hooks
import { useProductManager } from "./hooks/useProductManager";
import { useProductModals } from "./hooks/useProductModals";

// Import components
import ProductHeader from "./components/ProductHeader";
import ProductTable from "./components/ProductTable";
import TypesSubTypesGrid from "./components/TypesSubTypesGrid";
import ProductModal from "./components/ProductModal";
import TypeModal from "./components/TypeModal";
import SubTypeModal from "./components/SubTypeModal";

export default function ProductManager() {
  // Custom hooks untuk state management
  const {
    products,
    types,
    subTypes,
    loading,
    showDeletedProducts,
    showDeletedTypes,
    showDeletedSubTypes,
    fetchAll,
    fetchTypesSubTypes,
    toggleShowDeletedProducts,
    toggleShowDeletedTypes,
    toggleShowDeletedSubTypes,
    handleCreateProduct,
    handleUpdateProduct,
    handleToggleProductStatus,
    handleCreateType,
    handleUpdateType,
    handleToggleTypeStatus,
    handleCreateSubType,
    handleUpdateSubType,
    handleToggleSubTypeStatus,
  } = useProductManager();

  const {
    // Product modals
    showProductModal,
    editingProduct,
    openProductModal,
    closeProductModal,
    openEditProductModal,
    // Type modals
    showTypeModal,
    editingType,
    openTypeModal,
    closeTypeModal,
    openEditTypeModal,
    // SubType modals
    showSubTypeModal,
    editingSubType,
    openSubTypeModal,
    closeSubTypeModal,
    openEditSubTypeModal,
  } = useProductModals();

  // Auto-fetch data saat component mount
  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  // Stats untuk header
  const stats = {
    totalProducts: products.filter((p) => !p.deleted_at).length,
    totalTypes: types.filter((t) => !t.deleted_at).length,
    totalSubTypes: subTypes.filter((st) => !st.deleted_at).length,
    activeProducts: products.filter((p) => !p.deleted_at && p.is_active).length,
  };

  const quickActions = [
    {
      label: "Tambah Produk",
      action: openProductModal,
      icon: Package,
      color: "blue",
    },
    {
      label: "Tambah Kategori",
      action: openTypeModal,
      icon: Boxes,
      color: "green",
    },
    {
      label: "Tambah Sub Kategori",
      action: openSubTypeModal,
      icon: Hash,
      color: "purple",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-purple-50 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-purple-100/30 via-transparent to-transparent"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-blue-100/30 via-transparent to-transparent"></div>

      {/* Wavy background pattern */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <svg
          className="absolute top-0 right-0 w-96 h-96 opacity-5"
          viewBox="0 0 200 200"
        >
          <path
            d="M0,50 Q50,30 100,50 T200,50 L200,200 L0,200 Z"
            fill="#8B5CF6"
          />
        </svg>
        <svg
          className="absolute bottom-0 left-0 w-80 h-80 opacity-5"
          viewBox="0 0 200 200"
        >
          <path
            d="M0,150 Q50,130 100,150 T200,150 L200,0 L0,0 Z"
            fill="#8B5CF6"
          />
        </svg>
      </div>

      {/* Animated background elements */}
      <div className="absolute top-20 left-20 w-32 h-32 bg-purple-200/20 rounded-full blur-2xl animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-40 h-40 bg-blue-200/20 rounded-full blur-2xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-indigo-200/20 rounded-full blur-2xl animate-pulse delay-500"></div>

      <div className="relative z-0 p-6">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header with stats */}
          <ProductHeader
            stats={[
              {
                label: "Total Produk",
                value: stats.totalProducts,
                icon: Package,
                color: "blue",
              },
              {
                label: "Produk Aktif",
                value: stats.activeProducts,
                icon: Package,
                color: "green",
              },
              {
                label: "Kategori",
                value: stats.totalTypes,
                icon: Boxes,
                color: "purple",
              },
              {
                label: "Sub Kategori",
                value: stats.totalSubTypes,
                icon: Hash,
                color: "orange",
              },
            ]}
            quickActions={quickActions}
            isLoading={loading}
            onRefresh={fetchAll}
          />

          {/* Main content tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Tabs defaultValue="products" className="space-y-6">
              <TabsList className="bg-white/80 backdrop-blur-xl border border-purple-200/50 p-1 rounded-2xl shadow-lg">
                <TabsTrigger
                  value="products"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-purple-500 data-[state=active]:text-white text-gray-600 rounded-xl transition-all duration-300 data-[state=active]:shadow-md font-medium"
                >
                  <Package className="w-4 h-4 mr-2" />
                  Produk
                </TabsTrigger>
                <TabsTrigger
                  value="types"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-purple-500 data-[state=active]:text-white text-gray-600 rounded-xl transition-all duration-300 data-[state=active]:shadow-md font-medium"
                >
                  <Boxes className="w-4 h-4 mr-2" />
                  Kategori & Sub Kategori
                </TabsTrigger>
              </TabsList>

              {/* Products Tab */}
              <TabsContent value="products" className="space-y-6">
                <ProductTable
                  products={products}
                  types={types}
                  subTypes={subTypes}
                  showDeleted={showDeletedProducts}
                  onToggleShowDeleted={toggleShowDeletedProducts}
                  onEditProduct={openEditProductModal}
                  onToggleStatus={handleToggleProductStatus}
                />
              </TabsContent>

              {/* Types & SubTypes Tab */}
              <TabsContent value="types" className="space-y-6">
                <TypesSubTypesGrid
                  types={types}
                  subTypes={subTypes}
                  showDeletedTypes={showDeletedTypes}
                  showDeletedSubTypes={showDeletedSubTypes}
                  onToggleShowDeletedTypes={toggleShowDeletedTypes}
                  onToggleShowDeletedSubTypes={toggleShowDeletedSubTypes}
                  onEditType={openEditTypeModal}
                  onToggleTypeStatus={handleToggleTypeStatus}
                  onEditSubType={openEditSubTypeModal}
                  onToggleSubTypeStatus={handleToggleSubTypeStatus}
                  onAddType={openTypeModal}
                  onAddSubType={openSubTypeModal}
                />
              </TabsContent>
            </Tabs>
          </motion.div>

          {/* Modals */}
          <ProductModal
            isOpen={showProductModal}
            onClose={closeProductModal}
            onSubmit={
              editingProduct ? handleUpdateProduct : handleCreateProduct
            }
            fecthAll={fetchTypesSubTypes}
            editingProduct={editingProduct}
            types={types}
            subTypes={subTypes}
            isLoading={loading}
          />

          <TypeModal
            isOpen={showTypeModal}
            onClose={closeTypeModal}
            onSubmit={editingType ? handleUpdateType : handleCreateType}
            editingType={editingType}
            isLoading={loading}
          />

          <SubTypeModal
            isOpen={showSubTypeModal}
            onClose={closeSubTypeModal}
            onSubmit={
              editingSubType ? handleUpdateSubType : handleCreateSubType
            }
            editingSubType={editingSubType}
            types={types}
            isLoading={loading}
          />
        </div>
      </div>
    </div>
  );
}
