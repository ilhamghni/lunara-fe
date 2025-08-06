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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Loader2, Hash, Save, X } from "lucide-react";
import { SubType, Type } from "../types";

interface SubTypeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (subType: Partial<SubType>) => Promise<void>;
  editingSubType?: SubType | null;
  types: Type[];
  isLoading?: boolean;
}

export default function SubTypeModal({
  isOpen,
  onClose,
  onSubmit,
  editingSubType,
  types,
  isLoading = false,
}: SubTypeModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    type_id: "",
  });

  useEffect(() => {
    if (editingSubType) {
      setFormData({
        name: editingSubType.name || "",
        type_id: editingSubType.type_id?.toString() || "",
      });
    } else {
      setFormData({
        name: "",
        type_id: "",
      });
    }
  }, [editingSubType, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const subTypeData: Partial<SubType> = {
      name: formData.name,
      type_id: formData.type_id ? parseInt(formData.type_id) : 0,
    };

    if (editingSubType) {
      subTypeData.id = editingSubType.id;
    }

    await onSubmit(subTypeData);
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
          <DialogContent className="sm:max-w-md bg-black/90 backdrop-blur-xl border-white/10 text-white">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              <DialogHeader className="pb-6">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-purple-600/10 flex items-center justify-center border border-purple-400/20">
                    <Hash className="w-6 h-6 text-purple-400" />
                  </div>
                  <div>
                    <DialogTitle className="text-xl font-semibold bg-gradient-to-r from-purple-400 to-purple-300 bg-clip-text text-transparent">
                      {editingSubType
                        ? "Edit Sub Kategori"
                        : "Tambah Sub Kategori Baru"}
                    </DialogTitle>
                    <p className="text-white/60 text-sm mt-1">
                      {editingSubType
                        ? "Perbarui sub kategori"
                        : "Buat sub kategori untuk kategori tertentu"}
                    </p>
                  </div>
                </div>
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
                    <Hash className="w-4 h-4 mr-2 text-purple-400" />
                    Nama Sub Kategori *
                  </Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="Masukkan nama sub kategori"
                    className="bg-white/5 border-white/20 text-white placeholder:text-white/50 focus:border-purple-400 focus:ring-purple-400/20 transition-all duration-200"
                    required
                    disabled={isLoading}
                    autoFocus
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="space-y-2"
                >
                  <Label className="text-white/90 font-medium">
                    Kategori Induk *
                  </Label>
                  <Select
                    value={formData.type_id}
                    onValueChange={(value) =>
                      setFormData((prev) => ({ ...prev, type_id: value }))
                    }
                    disabled={isLoading}
                    required
                  >
                    <SelectTrigger className="bg-white/5 border-white/20 text-white focus:border-purple-400">
                      <SelectValue placeholder="Pilih kategori induk" />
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
                              Aktif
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
                      <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                      <span>Kategori induk: {selectedType.name}</span>
                    </motion.div>
                  )}
                  <p className="text-white/50 text-xs">
                    Sub kategori akan menjadi bagian dari kategori yang dipilih
                  </p>
                </motion.div>

                <motion.div
                  className="flex justify-end space-x-3 pt-6 border-t border-white/10"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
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
                      !formData.name.trim() || !formData.type_id || isLoading
                    }
                    className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white shadow-lg shadow-purple-500/20"
                  >
                    {isLoading ? (
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    ) : (
                      <Save className="w-4 h-4 mr-2" />
                    )}
                    {editingSubType ? "Perbarui" : "Simpan"}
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
