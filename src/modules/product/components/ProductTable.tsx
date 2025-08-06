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
  Wrench,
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
      className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
              <Package className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white">Produk</h3>
              <p className="text-white/60 text-sm">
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
              className="text-white/60 hover:text-white hover:bg-white/10"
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

      {/* Table */}
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-white/10 hover:bg-white/5">
              <TableHead className="text-white/80 font-medium">
                Produk
              </TableHead>
              <TableHead className="text-white/80 font-medium">
                Kategori
              </TableHead>
              <TableHead className="text-white/80 font-medium">Harga</TableHead>
              <TableHead className="text-white/80 font-medium">
                Properti
              </TableHead>
              <TableHead className="text-white/80 font-medium">
                Status
              </TableHead>
              <TableHead className="text-white/80 font-medium">Aksi</TableHead>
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
                    className="border-white/10 hover:bg-white/5 transition-colors duration-200"
                    transition={{ delay: index * 0.05 }}
                  >
                    <TableCell>
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
                          <Package className="w-5 h-5 text-blue-400" />
                        </div>
                        <div>
                          <p className="font-medium text-white">
                            {product.name}
                          </p>
                          <p className="text-xs text-white/60">
                            ID: {product.id}
                          </p>
                        </div>
                      </div>
                    </TableCell>

                    <TableCell>
                      <div className="space-y-1">
                        <Badge className="bg-green-500/20 text-green-300 border-green-500/30">
                          {getTypeName(product.type_id)}
                        </Badge>
                        {product.sub_type_id && (
                          <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30 text-xs">
                            {getSubTypeName(product.sub_type_id)}
                          </Badge>
                        )}
                      </div>
                    </TableCell>

                    <TableCell>
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <DollarSign className="w-4 h-4 text-green-400" />
                          <span className="text-white font-medium">
                            {formatCurrency(product.price)}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm">
                          <span className="text-white/60">
                            Modal: {formatCurrency(product.cost)}
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <TrendingUp className="w-3 h-3 text-green-400" />
                          <span
                            className={`text-xs ${
                              profit >= 0 ? "text-green-400" : "text-red-400"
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
                        {product.is_service && (
                          <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30 text-xs">
                            <Wrench className="w-3 h-3 mr-1" />
                            Layanan
                          </Badge>
                        )}
                        {product.is_processed && (
                          <Badge className="bg-orange-500/20 text-orange-300 border-orange-500/30 text-xs">
                            <Settings className="w-3 h-3 mr-1" />
                            Diproses
                          </Badge>
                        )}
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
                              ? "bg-green-500/20 text-green-300 border-green-500/30"
                              : "bg-red-500/20 text-red-300 border-red-500/30"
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
                          className="text-blue-400 hover:text-blue-300 hover:bg-blue-500/20"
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

        {displayProducts.length === 0 && (
          <motion.div
            className="text-center py-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Package className="w-12 h-12 text-white/20 mx-auto mb-3" />
            <p className="text-white/40">
              {showDeleted
                ? "Tidak ada produk yang dihapus"
                : "Tidak ada produk"}
            </p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
