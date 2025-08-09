"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Loader2, Package, Save, X } from "lucide-react";
import { Product, Type, SubType } from "../types";
import { TypeCombobox } from "./TypeComboBox";
import { SubTypeCombobox } from "./SubTypeComboBox";

interface ProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (product: Partial<Product>) => Promise<void>;
  fecthAll: () => Promise<void>;
  editingProduct?: Product | null;
  types: Type[];
  subTypes: SubType[];
  isLoading?: boolean;
}

export default function ProductModal({
  isOpen,
  onClose,
  onSubmit,
  fecthAll,
  editingProduct,
  types,
  subTypes,
  isLoading = false,
}: ProductModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    cost: "",
    stock: "",
    is_service: false,
    is_processed: false,
    type_id: "",
    sub_type_id: "",
  });

  const [filteredSubTypes, setFilteredSubTypes] = useState<SubType[]>([]);

  useEffect(() => {
    if (editingProduct) {
      setFormData({
        name: editingProduct.name || "",
        price: editingProduct.price?.toString() || "",
        cost: editingProduct.cost?.toString() || "",
        stock: editingProduct.stock?.toString() || "",
        is_service: editingProduct.is_service || false,
        is_processed: editingProduct.is_processed || false,
        type_id: editingProduct.type_id?.toString() || "",
        sub_type_id: editingProduct.sub_type_id?.toString() || "",
      });
    } else {
      setFormData({
        name: "",
        price: "",
        cost: "",
        stock:"",
        is_service: false,
        is_processed: false,
        type_id: "",
        sub_type_id: "",
      });
    }
  }, [editingProduct, isOpen]);

  useEffect(() => {
    if (formData.type_id) {
      const filtered = subTypes.filter(
        (st) => st.type_id === parseInt(formData.type_id) && !st.deleted_at
      );
      setFilteredSubTypes(filtered);

      // Reset sub type if it doesn't belong to the selected type
      if (formData.sub_type_id) {
        const subTypeExists = filtered.some(
          (st) => st.id === parseInt(formData.sub_type_id)
        );
        if (!subTypeExists) {
          setFormData((prev) => ({ ...prev, sub_type_id: "" }));
        }
      }
    } else {
      setFilteredSubTypes([]);
      setFormData((prev) => ({ ...prev, sub_type_id: "" }));
    }
  }, [formData.type_id, formData.sub_type_id, subTypes]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const productData: Partial<Product> = {
      name: formData.name,
      price: formData.price ? parseFloat(formData.price) : 0,
      cost: formData.cost ? parseFloat(formData.cost) : 0,
      stock: formData.stock ? parseInt(formData.stock) : 0,
      is_service: formData.is_service,
      is_processed: formData.is_processed,
      type_id: formData.type_id ? parseInt(formData.type_id) : 0,
      sub_type_id: formData.sub_type_id
        ? parseInt(formData.sub_type_id)
        : undefined,
    };

    if (editingProduct) {
      productData.id = editingProduct.id;
    }

    await onSubmit(productData);
  };

  const handleClose = () => {
    if (!isLoading) {
      onClose();
    }
  };

  const activeTypes = types.filter((t) => !t.deleted_at);
  const selectedType = activeTypes.find(
    (t) => t.id === parseInt(formData.type_id)
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <Dialog open={isOpen} onOpenChange={handleClose}>
          <DialogContent className="sm:max-w-lg bg-white backdrop-blur-xl border-purple-200/50 text-gray-800 shadow-xl max-h-[85vh] overflow-y-auto">
            {/* Wavy background pattern */}
            <div className="absolute inset-0 opacity-5 pointer-events-none">
              <svg viewBox="0 0 400 300" className="w-full h-full">
                <path
                  d="M0,100 Q100,50 200,100 T400,100 L400,300 L0,300 Z"
                  fill="url(#gradient1)"
                />
                <path
                  d="M0,150 Q150,100 300,150 T600,150 L600,300 L0,300 Z"
                  fill="url(#gradient2)"
                />
                <defs>
                  <linearGradient
                    id="gradient1"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#8B5CF6" />
                    <stop offset="100%" stopColor="#A855F7" />
                  </linearGradient>
                  <linearGradient
                    id="gradient2"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#A855F7" />
                    <stop offset="100%" stopColor="#8B5CF6" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="relative z-10"
            >
              <DialogHeader className="pb-6">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
                    <Package className="w-5 h-5 text-purple-600" />
                  </div>
                  <DialogTitle className="text-xl font-semibold bg-gradient-to-r from-purple-600 to-purple-500 bg-clip-text text-transparent">
                    {editingProduct ? "Edit Produk" : "Tambah Produk Baru"}
                  </DialogTitle>
                </div>
                <p className="text-white/60 text-sm mt-2">
                  {editingProduct
                    ? "Perbarui informasi produk"
                    : "Lengkapi informasi produk yang akan ditambahkan"}
                </p>
              </DialogHeader>

              <form onSubmit={handleSubmit} className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="space-y-2"
                >
                  <Label
                    htmlFor="name"
                    className="text-white/90 font-medium flex items-center"
                  >
                    <Package className="w-4 h-4 mr-2 text-blue-400" />
                    <div className="text-gray-800 font-medium">
                      Nama Produk *
                    </div>
                  </Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="Masukkan nama produk"
                    className="bg-white border-purple-200 text-gray-800 placeholder:text-gray-400 focus:border-purple-400 focus:ring-purple-400/20 transition-all duration-200"
                    required
                    disabled={isLoading}
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="grid grid-cols-2 gap-4"
                >
                  <div className="space-y-2">
                    <Label
                      htmlFor="price"
                      className="text-gray-800 font-medium"
                    >
                      Harga Jual *
                    </Label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">
                        Rp
                      </span>
                      <Input
                        id="price"
                        type="number"
                        step="0.01"
                        min="0"
                        value={formData.price}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            price: e.target.value,
                          }))
                        }
                        placeholder="0"
                        className="pl-8 bg-white border-purple-200 text-gray-800 placeholder:text-gray-400 focus:border-purple-400 focus:ring-purple-400/20"
                        required
                        disabled={isLoading}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cost" className="text-gray-800 font-medium">
                      Harga Modal *
                    </Label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">
                        Rp
                      </span>
                      <Input
                        id="cost"
                        type="number"
                        step="0.01"
                        min="0"
                        value={formData.cost}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            cost: e.target.value,
                          }))
                        }
                        placeholder="0"
                        className="pl-8 bg-white border-purple-200 text-gray-800 placeholder:text-gray-400 focus:border-purple-400 focus:ring-purple-400/20"
                        required
                        disabled={isLoading}
                      />
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="grid grid-cols-2 gap-4"
                >
                  <div className="space-y-2">
                    <Label
                      htmlFor="price"
                      className="text-gray-800 font-medium"
                    >
                      Stock 
                    </Label>
                    
                      <Input
                        id="price"
                        type="number"
                        step="0.01"
                        min="0"
                        value={formData.stock}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            stock: e.target.value,
                          }))
                        }
                        placeholder="0"
                        className="pl-4 bg-white border-purple-200 text-gray-800 placeholder:text-gray-400 focus:border-purple-400 focus:ring-purple-400/20"
                        required
                        disabled={isLoading}
                      />
                    
                  </div>
                  </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                  className="space-y-4"
                >
                  <Label className="text-gray-800 font-medium">
                    Jenis Produk
                  </Label>

                  {/* Pilihan Jasa atau Produk */}
                  <div className="flex items-center space-x-6">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="productType"
                        value="jasa"
                        checked={formData.is_service}
                        onChange={() =>
                          setFormData((prev) => ({
                            ...prev,
                            is_service: true,
                            is_processed: false,
                          }))
                        }
                        disabled={isLoading}
                        className="accent-purple-500"
                      />
                      <span>Jasa</span>
                    </label>

                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="productType"
                        value="produk"
                        checked={!formData.is_service}
                        onChange={() =>
                          setFormData((prev) => ({
                            ...prev,
                            is_service: false,
                            is_processed: false,
                          }))
                        }
                        disabled={isLoading}
                        className="accent-purple-500"
                      />
                      <span>Produk</span>
                    </label>
                  </div>

                  {/* Pilihan Produk Jadi atau Produk Olahan */}
                  {!formData.is_service && (
                    <div className="flex flex-col space-y-4">
                      <Label className="text-gray-800 font-medium">
                        Bentuk Produk
                      </Label>
                      <div className="flex items-center space-x-6">
                        <label className="flex space-x-2 cursor-pointer">
                          <input
                            type="radio"
                            name="productForm"
                            value="jadi"
                            checked={!formData.is_processed}
                            onChange={() =>
                              setFormData((prev) => ({
                                ...prev,
                                is_processed: false,
                              }))
                            }
                            disabled={isLoading}
                            className="accent-purple-500"
                          />
                          <div className="flex flex-col">
                            <span>Produk Jadi</span>
                            <p className="text-sm text-gray-800/80">
                              (Mie, Kopi, Deterjen)
                            </p>
                          </div>
                        </label>

                        <label className="flex items-center space-x-2 cursor-pointer">
                          <input
                            type="radio"
                            name="productForm"
                            value="olahan"
                            checked={formData.is_processed}
                            onChange={() =>
                              setFormData((prev) => ({
                                ...prev,
                                is_processed: true,
                              }))
                            }
                            disabled={isLoading}
                            className="accent-purple-500"
                          />
                          <div className="flex flex-col">
                            <span>Produk Olahan</span>
                            <p className="text-sm text-gray-800/80">
                              (Matcha Latte, Nasi goreng)
                            </p>
                          </div>
                        </label>
                      </div>
                    </div>
                  )}
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="space-y-2"
                >
                  <Label className="text-gray-800 font-medium">
                    Kategori *
                  </Label>
                  <TypeCombobox
                    value={formData.type_id}
                    onChange={(value) =>
                      setFormData((prev) => ({ ...prev, type_id: value }))
                    }
                    activeTab="type"
                    categories={activeTypes}
                    onRefresh={fecthAll}
                  />
                  {/* <Select
                    value={formData.type_id}
                    onValueChange={(value) =>
                      setFormData((prev) => ({ ...prev, type_id: value }))
                    }
                    disabled={isLoading}
                  >
                    <SelectTrigger className="bg-white border-purple-200 text-gray-800 focus:border-purple-400 focus:ring-2 focus:ring-purple-100">
                      <SelectValue placeholder="Pilih kategori produk" />
                    </SelectTrigger>
                    <SelectContent className="bg-white backdrop-blur-xl border-purple-200 shadow-xl">
                      {activeTypes.map((type) => (
                        <SelectItem
                          key={type.id}
                          value={type.id.toString()}
                          className="text-gray-800 hover:bg-purple-50 focus:bg-purple-50"
                        >
                          <div className="flex items-center justify-between w-full">
                            <span>{type.name}</span>
                            <Badge
                              variant="secondary"
                              className="bg-purple-100 text-purple-700 text-xs ml-2"
                            >
                              {
                                subTypes.filter(
                                  (st) =>
                                    st.type_id === type.id && !st.deleted_at
                                ).length
                              }{" "}
                              sub kategori
                            </Badge>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select> */}
                  {selectedType && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex items-center space-x-2 text-gray-600 text-sm mt-2"
                    >
                      <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                      <span>Kategori terpilih: {selectedType.name}</span>
                    </motion.div>
                  )}
                </motion.div>

                <AnimatePresence>
                  {formData.type_id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ delay: 0.4 }}
                      className="space-y-2"
                    >
                      <Label className="text-gray-800 font-medium">
                        Sub Kategori
                      </Label>
                      <SubTypeCombobox
                        value={formData.sub_type_id}
                        onChange={(value) =>
                          setFormData((prev) => ({ ...prev, sub_type_id: value }))
                        }
                        activeTab="subtype"
                        categories={filteredSubTypes}
                        onRefresh={fecthAll}
                        typeID={selectedType!.id}
                      />
                      {/* <Select
                        value={formData.sub_type_id}
                        onValueChange={(value) =>
                          setFormData((prev) => ({
                            ...prev,
                            sub_type_id: value,
                          }))
                        }
                        disabled={isLoading}
                      >
                        <SelectTrigger className="bg-white border-purple-200 text-gray-800 focus:border-purple-400 focus:ring-2 focus:ring-purple-100">
                          <SelectValue placeholder="Pilih sub kategori (opsional)" />
                        </SelectTrigger>
                        <SelectContent className="bg-white backdrop-blur-xl border-purple-200 shadow-xl">
                          {filteredSubTypes.map((subType) => (
                            <SelectItem
                              key={subType.id}
                              value={subType.id.toString()}
                              className="text-gray-800 hover:bg-purple-50 focus:bg-purple-50"
                            >
                              {subType.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select> */}
                    </motion.div>
                  )}
                </AnimatePresence>

                <motion.div
                  className="flex justify-end space-x-3 pt-6 border-t border-purple-200"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={handleClose}
                    disabled={isLoading}
                    className="text-gray-600 hover:text-gray-800 hover:bg-purple-50 border border-purple-200"
                  >
                    <X className="w-4 h-4 mr-2" />
                    Batal
                  </Button>
                  <Button
                    type="submit"
                    disabled={
                      !formData.name.trim() ||
                      !formData.price ||
                      !formData.cost || !formData.stock ||
                      isLoading
                    }
                    className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg shadow-blue-500/20"
                  >
                    {isLoading ? (
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    ) : (
                      <Save className="w-4 h-4 mr-2" />
                    )}
                    {editingProduct ? "Perbarui" : "Simpan"}
                    
                  </Button>
                </motion.div>
              </form>

            </motion.div>
          </DialogContent>
        </Dialog>
      )}
    </AnimatePresence>
  );
}
