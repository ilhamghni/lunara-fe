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
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-800 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-600/20 via-transparent to-transparent"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-violet-600/20 via-transparent to-transparent"></div>

      {/* Animated background elements */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>

      <div className="relative z-10 p-6">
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
              <TabsList className="bg-white/10 backdrop-blur-xl border border-white/20 p-1 rounded-2xl shadow-2xl">
                <TabsTrigger
                  value="products"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-blue-500 data-[state=active]:text-white text-white/70 rounded-xl transition-all duration-300 data-[state=active]:shadow-lg"
                >
                  <Package className="w-4 h-4 mr-2" />
                  Produk
                </TabsTrigger>
                <TabsTrigger
                  value="types"
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-600 data-[state=active]:to-emerald-500 data-[state=active]:text-white text-white/70 rounded-xl transition-all duration-300 data-[state=active]:shadow-lg"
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
