"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Edit,
  Eye,
  EyeOff,
  Package,
  DollarSign,
  TrendingUp,
  Settings,
} from "lucide-react";
import { Product, Type, SubType } from "../types";

interface ProductTableProps {
  products: Product[];
  types: Type[];
  subTypes: SubType[];
  showDeleted: boolean;
  onToggleShowDeleted: () => void;
  onEditProduct: (product: Product) => void;
  onToggleStatus: (id: number, isActive: boolean) => void;
}

export default function ProductTable({
  products,
  types,
  subTypes,
  showDeleted,
  onToggleShowDeleted,
  onEditProduct,
  onToggleStatus,
}: ProductTableProps) {
  const activeProducts = products.filter((p) => !p.deleted_at);
  const deletedProducts = products.filter((p) => p.deleted_at);
  const displayProducts = showDeleted ? deletedProducts : activeProducts;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
    }).format(amount);
  };

  const getTypeName = (typeId: number) => {
    return types.find((t) => t.id === typeId)?.name || "Unknown";
  };

  const getSubTypeName = (subTypeId?: number) => {
    if (!subTypeId) return "-";
    return subTypes.find((st) => st.id === subTypeId)?.name || "Unknown";
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3,
      },
    },
    exit: {
      opacity: 0,
      x: -100,
      transition: {
        duration: 0.3,
      },
    },
  };

  return (
    <motion.div
      className="bg-white/80 backdrop-blur-xl border border-purple-200/50 rounded-2xl overflow-hidden shadow-lg"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <div className="p-6 border-b border-purple-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
              <Package className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800">Produk</h3>
              <p className="text-gray-600 text-sm">
                {displayProducts.length} produk{" "}
                {showDeleted ? "dihapus" : "aktif"}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggleShowDeleted}
              className="text-gray-600 hover:text-purple-600 hover:bg-purple-50"
            >
              {showDeleted ? (
                <>
                  <Eye className="w-4 h-4 mr-2" />
                  Tampilkan Aktif
                </>
              ) : (
                <>
                  <EyeOff className="w-4 h-4 mr-2" />
                  Tampilkan Dihapus ({deletedProducts.length})
                </>
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Desktop Table */}
      <div className="hidden lg:block overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-purple-100 hover:bg-purple-50/30">
              <TableHead className="text-gray-700 font-medium">
                Produk
              </TableHead>
              <TableHead className="text-gray-700 font-medium">
                Kategori
              </TableHead>
              <TableHead className="text-gray-700 font-medium">Harga</TableHead>
              <TableHead className="text-gray-700 font-medium">
                Jenis & Tipe
              </TableHead>
              <TableHead className="text-gray-700 font-medium">Stok</TableHead>
              <TableHead className="text-gray-700 font-medium">
                Status
              </TableHead>
              <TableHead className="text-gray-700 font-medium">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <AnimatePresence mode="popLayout">
              {displayProducts.map((product, index) => {
                const isActive = !product.deleted_at;
                const profit = product.price - product.cost;
                const profitMargin =
                  product.price > 0 ? (profit / product.price) * 100 : 0;

                return (
                  <motion.tr
                    key={product.id}
                    variants={itemVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    layout
                    className="border-purple-100 hover:bg-purple-50/30 transition-colors duration-200"
                    transition={{ delay: index * 0.05 }}
                  >
                    <TableCell>
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-100 to-blue-100 flex items-center justify-center">
                          <Package className="w-5 h-5 text-purple-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">
                            {product.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            ID: {product.id}
                          </p>
                        </div>
                      </div>
                    </TableCell>

                    <TableCell>
                      <div className="space-y-1">
                        <Badge className="bg-green-100 text-green-700 border-green-200">
                          {getTypeName(product.type_id)}
                        </Badge>
                        {product.sub_type_id && (
                          <Badge className="bg-purple-100 text-purple-700 border-purple-200 text-xs">
                            {getSubTypeName(product.sub_type_id)}
                          </Badge>
                        )}
                      </div>
                    </TableCell>

                    <TableCell>
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <DollarSign className="w-4 h-4 text-green-600" />
                          <span className="text-gray-800 font-medium">
                            {formatCurrency(product.price)}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm">
                          <span className="text-gray-600">
                            Modal: {formatCurrency(product.cost)}
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <TrendingUp className="w-3 h-3 text-green-600" />
                          <span
                            className={`text-xs ${
                              profit >= 0 ? "text-green-600" : "text-red-600"
                            }`}
                          >
                            {formatCurrency(profit)} ({profitMargin.toFixed(1)}
                            %)
                          </span>
                        </div>
                      </div>
                    </TableCell>

                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        <Badge
                          className={`text-xs ${
                            product.is_service
                              ? "bg-blue-100 text-blue-700 border-blue-200"
                              : "bg-green-100 text-green-700 border-green-200"
                          }`}
                        >
                          <Package className="w-3 h-3 mr-1" />
                          {product.is_service ? "Jasa" : "Produk"}
                        </Badge>
                        {product.is_processed && (
                          <Badge className="bg-orange-100 text-orange-700 border-orange-200 text-xs">
                            <Settings className="w-3 h-3 mr-1" />
                            Olahan
                          </Badge>
                        )}
                        {!product.is_processed && !product.is_service && (
                          <Badge className="bg-gray-100 text-gray-700 border-gray-200 text-xs">
                            Jadi
                          </Badge>
                        )}
                      </div>
                    </TableCell>

                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {product.stock}
                      </div>
                    </TableCell>

                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <Switch
                          checked={isActive}
                          onCheckedChange={() =>
                            onToggleStatus(product.id, isActive)
                          }
                          className="data-[state=checked]:bg-green-500 data-[state=unchecked]:bg-red-500"
                        />
                        <Badge
                          className={
                            isActive
                              ? "bg-green-100 text-green-700 border-green-200"
                              : "bg-red-100 text-red-700 border-red-200"
                          }
                        >
                          {isActive ? "Aktif" : "Dihapus"}
                        </Badge>
                      </div>
                    </TableCell>

                    <TableCell>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-purple-600 hover:text-purple-700 hover:bg-purple-100"
                          onClick={() => onEditProduct(product)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                      </motion.div>
                    </TableCell>
                  </motion.tr>
                );
              })}
            </AnimatePresence>
          </TableBody>
        </Table>
      </div>

      {/* Mobile Card Layout */}
      <div className="lg:hidden space-y-4">
        <AnimatePresence mode="popLayout">
          {displayProducts.map((product, index) => {
            const isActive = !product.deleted_at;
            const profit = product.price - product.cost;
            const profitMargin =
              product.price > 0 ? (profit / product.price) * 100 : 0;

            return (
              <motion.div
                key={product.id}
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                layout
                transition={{ delay: index * 0.05 }}
                className="bg-white/80 backdrop-blur-xl border border-purple-200/50 rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                {/* Header */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-100 to-blue-100 flex items-center justify-center">
                      <Package className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800 text-lg">
                        {product.name}
                      </h3>
                      <p className="text-xs text-gray-500">ID: {product.id}</p>
                    </div>
                  </div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-purple-600 hover:text-purple-700 hover:bg-purple-100"
                      onClick={() => onEditProduct(product)}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                  </motion.div>
                </div>

                {/* Content */}
                <div className="space-y-3">
                  {/* Categories */}
                  <div>
                    <p className="text-xs font-medium text-gray-600 mb-1">
                      Kategori
                    </p>
                    <div className="flex flex-wrap gap-1">
                      <Badge className="bg-green-100 text-green-700 border-green-200">
                        {getTypeName(product.type_id)}
                      </Badge>
                      {product.sub_type_id && (
                        <Badge className="bg-purple-100 text-purple-700 border-purple-200 text-xs">
                          {getSubTypeName(product.sub_type_id)}
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Price & Cost */}
                  <div>
                    <p className="text-xs font-medium text-gray-600 mb-1">
                      Harga & Modal
                    </p>
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <DollarSign className="w-4 h-4 text-green-600" />
                        <span className="font-medium text-gray-800">
                          {formatCurrency(product.price)}
                        </span>
                      </div>
                      <span className="text-sm text-gray-600">
                        Modal: {formatCurrency(product.cost)}
                      </span>
                    </div>
                    <div className="flex items-center space-x-1 mt-1">
                      <TrendingUp className="w-3 h-3 text-green-600" />
                      <span
                        className={`text-xs ${
                          profit >= 0 ? "text-green-600" : "text-red-600"
                        }`}
                      >
                        Profit: {formatCurrency(profit)} (
                        {profitMargin.toFixed(1)}%)
                      </span>
                    </div>
                  </div>

                  {/* Product Type & Processing */}
                  <div>
                    <p className="text-xs font-medium text-gray-600 mb-1">
                      Jenis & Tipe
                    </p>
                    <div className="flex flex-wrap gap-1">
                      <Badge
                        className={`text-xs ${
                          product.is_service
                            ? "bg-blue-100 text-blue-700 border-blue-200"
                            : "bg-green-100 text-green-700 border-green-200"
                        }`}
                      >
                        <Package className="w-3 h-3 mr-1" />
                        {product.is_service ? "Jasa" : "Produk"}
                      </Badge>
                      {product.is_processed && (
                        <Badge className="bg-orange-100 text-orange-700 border-orange-200 text-xs">
                          <Settings className="w-3 h-3 mr-1" />
                          Olahan
                        </Badge>
                      )}
                      {!product.is_processed && !product.is_service && (
                        <Badge className="bg-gray-100 text-gray-700 border-gray-200 text-xs">
                          Jadi
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Stock & Status */}
                  <div className="flex items-center justify-between pt-2 border-t border-gray-200">
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">
                        Stok
                      </p>
                      <span className="text-sm font-medium">
                        {product.stock}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch
                        checked={isActive}
                        onCheckedChange={() =>
                          onToggleStatus(product.id, isActive)
                        }
                        className="data-[state=checked]:bg-green-500 data-[state=unchecked]:bg-red-500"
                      />
                      <Badge
                        className={
                          isActive
                            ? "bg-green-100 text-green-700 border-green-200"
                            : "bg-red-100 text-red-700 border-red-200"
                        }
                      >
                        {isActive ? "Aktif" : "Dihapus"}
                      </Badge>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Empty State */}
      {displayProducts.length === 0 && (
        <motion.div
          className="text-center py-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <Package className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-500">
            {showDeleted ? "Tidak ada produk yang dihapus" : "Tidak ada produk"}
          </p>
        </motion.div>
      )}
    </motion.div>
  );
}
