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

interface ProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (product: Partial<Product>) => Promise<void>;
  editingProduct?: Product | null;
  types: Type[];
  subTypes: SubType[];
  isLoading?: boolean;
}

export default function ProductModal({
  isOpen,
  onClose,
  onSubmit,
  editingProduct,
  types,
  subTypes,
  isLoading = false,
}: ProductModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    cost: "",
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
          <DialogContent className="sm:max-w-lg bg-black/90 backdrop-blur-xl border-white/10 text-white">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              <DialogHeader className="pb-6">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
                    <Package className="w-5 h-5 text-blue-400" />
                  </div>
                  <DialogTitle className="text-xl font-semibold bg-gradient-to-r from-blue-400 to-blue-300 bg-clip-text text-transparent">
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
                    Nama Produk *
                  </Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="Masukkan nama produk"
                    className="bg-white/5 border-white/20 text-white placeholder:text-white/50 focus:border-blue-400 focus:ring-blue-400/20 transition-all duration-200"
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
                      className="text-white/90 font-medium"
                    >
                      Harga Jual *
                    </Label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/60 text-sm">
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
                        className="pl-8 bg-white/5 border-white/20 text-white placeholder:text-white/50 focus:border-blue-400 focus:ring-blue-400/20"
                        required
                        disabled={isLoading}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cost" className="text-white/90 font-medium">
                      Harga Modal *
                    </Label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/60 text-sm">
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
                        className="pl-8 bg-white/5 border-white/20 text-white placeholder:text-white/50 focus:border-blue-400 focus:ring-blue-400/20"
                        required
                        disabled={isLoading}
                      />
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                  className="space-y-4"
                >
                  <Label className="text-white/90 font-medium">
                    Jenis Produk
                  </Label>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="flex items-center space-x-3 p-3 rounded-lg bg-white/5 border border-white/10">
                      <Switch
                        checked={formData.is_service}
                        onCheckedChange={(checked) =>
                          setFormData((prev) => ({
                            ...prev,
                            is_service: checked,
                          }))
                        }
                        className="data-[state=checked]:bg-blue-500"
                        disabled={isLoading}
                      />
                      <div>
                        <Label className="text-white/90 font-medium">
                          Layanan
                        </Label>
                        <p className="text-white/60 text-xs">
                          Produk berupa jasa
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-3 rounded-lg bg-white/5 border border-white/10">
                      <Switch
                        checked={formData.is_processed}
                        onCheckedChange={(checked) =>
                          setFormData((prev) => ({
                            ...prev,
                            is_processed: checked,
                          }))
                        }
                        className="data-[state=checked]:bg-green-500"
                        disabled={isLoading}
                      />
                      <div>
                        <Label className="text-white/90 font-medium">
                          Diproses
                        </Label>
                        <p className="text-white/60 text-xs">
                          Memerlukan proses
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="space-y-2"
                >
                  <Label className="text-white/90 font-medium">
                    Kategori *
                  </Label>
                  <Select
                    value={formData.type_id}
                    onValueChange={(value) =>
                      setFormData((prev) => ({ ...prev, type_id: value }))
                    }
                    disabled={isLoading}
                  >
                    <SelectTrigger className="bg-white/5 border-white/20 text-white focus:border-blue-400">
                      <SelectValue placeholder="Pilih kategori produk" />
                    </SelectTrigger>
                    <SelectContent className="bg-black/95 backdrop-blur-xl border-white/20">
                      {activeTypes.map((type) => (
                        <SelectItem
                          key={type.id}
                          value={type.id.toString()}
                          className="text-white hover:bg-white/10 focus:bg-white/10"
                        >
                          <div className="flex items-center justify-between w-full">
                            <span>{type.name}</span>
                            <Badge
                              variant="secondary"
                              className="bg-green-500/20 text-green-300 text-xs ml-2"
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
                  </Select>
                  {selectedType && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex items-center space-x-2 text-white/70 text-sm mt-2"
                    >
                      <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                      <span>Kategori terpilih: {selectedType.name}</span>
                    </motion.div>
                  )}
                </motion.div>

                <AnimatePresence>
                  {formData.type_id && filteredSubTypes.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ delay: 0.4 }}
                      className="space-y-2"
                    >
                      <Label className="text-white/90 font-medium">
                        Sub Kategori
                      </Label>
                      <Select
                        value={formData.sub_type_id}
                        onValueChange={(value) =>
                          setFormData((prev) => ({
                            ...prev,
                            sub_type_id: value,
                          }))
                        }
                        disabled={isLoading}
                      >
                        <SelectTrigger className="bg-white/5 border-white/20 text-white focus:border-blue-400">
                          <SelectValue placeholder="Pilih sub kategori (opsional)" />
                        </SelectTrigger>
                        <SelectContent className="bg-black/95 backdrop-blur-xl border-white/20">
                          {filteredSubTypes.map((subType) => (
                            <SelectItem
                              key={subType.id}
                              value={subType.id.toString()}
                              className="text-white hover:bg-white/10 focus:bg-white/10"
                            >
                              {subType.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </motion.div>
                  )}
                </AnimatePresence>

                <motion.div
                  className="flex justify-end space-x-3 pt-6 border-t border-white/10"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={handleClose}
                    disabled={isLoading}
                    className="text-white/70 hover:text-white hover:bg-white/10 border border-white/20"
                  >
                    <X className="w-4 h-4 mr-2" />
                    Batal
                  </Button>
                  <Button
                    type="submit"
                    disabled={
                      !formData.name.trim() ||
                      !formData.price ||
                      !formData.cost ||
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
