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
          <DialogContent className="sm:max-w-md bg-white backdrop-blur-xl border-purple-200/50 text-gray-800 shadow-xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              {/* Background wavy patterns */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <svg
                  className="absolute top-0 right-0 w-24 h-24 opacity-5"
                  viewBox="0 0 100 100"
                >
                  <path
                    d="M0,30 Q25,20 50,30 T100,30 L100,100 L0,100 Z"
                    fill="#8B5CF6"
                  />
                </svg>
                <svg
                  className="absolute bottom-0 left-0 w-20 h-20 opacity-5"
                  viewBox="0 0 100 100"
                >
                  <path
                    d="M0,70 Q25,60 50,70 T100,70 L100,0 L0,0 Z"
                    fill="#8B5CF6"
                  />
                </svg>
              </div>

              <DialogHeader className="pb-6 relative z-10">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center border border-purple-200">
                    <Hash className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <DialogTitle className="text-xl font-semibold bg-gradient-to-r from-purple-600 to-purple-500 bg-clip-text text-transparent">
                      {editingSubType
                        ? "Edit Sub Kategori"
                        : "Tambah Sub Kategori Baru"}
                    </DialogTitle>
                    <p className="text-gray-600 text-sm mt-1">
                      {editingSubType
                        ? "Perbarui sub kategori"
                        : "Buat sub kategori untuk kategori tertentu"}
                    </p>
                  </div>
                </div>
              </DialogHeader>

              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="space-y-2"
                >
                  <Label
                    htmlFor="name"
                    className="text-gray-800 font-medium flex items-center"
                  >
                    <Hash className="w-4 h-4 mr-2 text-purple-600" />
                    Nama Sub Kategori *
                  </Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="Masukkan nama sub kategori"
                    className="bg-white border-purple-200 text-gray-800 placeholder:text-gray-400 focus:border-purple-400 focus:ring-purple-400/20 transition-all duration-200"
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
                  <Label className="text-gray-800 font-medium">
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
                    <SelectTrigger className="bg-white border-purple-200 text-gray-800 focus:border-purple-400 focus:ring-2 focus:ring-purple-100">
                      <SelectValue placeholder="Pilih kategori induk" />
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
                              className="bg-green-100 text-green-700 text-xs ml-2"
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
                      className="flex items-center space-x-2 text-gray-600 text-sm mt-2"
                    >
                      <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                      <span>Kategori induk: {selectedType.name}</span>
                    </motion.div>
                  )}
                  <p className="text-gray-500 text-xs">
                    Sub kategori akan menjadi bagian dari kategori yang dipilih
                  </p>
                </motion.div>

                <motion.div
                  className="flex justify-end space-x-3 pt-6 border-t border-purple-200"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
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
