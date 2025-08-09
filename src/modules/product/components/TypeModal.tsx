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
import { Loader2, Boxes, Save, X } from "lucide-react";
import { Type } from "../types";

interface TypeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (type: Partial<Type>) => Promise<void>;
  editingType?: Type | null;
  isLoading?: boolean;
}

export default function TypeModal({
  isOpen,
  onClose,
  onSubmit,
  editingType,
  isLoading = false,
}: TypeModalProps) {
  const [formData, setFormData] = useState({
    name: "",
  });

  useEffect(() => {
    if (editingType) {
      setFormData({
        name: editingType.name || "",
      });
    } else {
      setFormData({
        name: "",
      });
    }
  }, [editingType, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const typeData: Partial<Type> = {
      name: formData.name,
    };

    if (editingType) {
      typeData.id = editingType.id;
    }

    await onSubmit(typeData);
  };

  const handleClose = () => {
    if (!isLoading) {
      onClose();
    }
  };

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
                    fill="#10B981"
                  />
                </svg>
                <svg
                  className="absolute bottom-0 left-0 w-20 h-20 opacity-5"
                  viewBox="0 0 100 100"
                >
                  <path
                    d="M0,70 Q25,60 50,70 T100,70 L100,0 L0,0 Z"
                    fill="#10B981"
                  />
                </svg>
              </div>

              <DialogHeader className="pb-6 relative z-10">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center border border-green-200">
                    <Boxes className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <DialogTitle className="text-xl font-semibold bg-gradient-to-r from-green-600 to-green-500 bg-clip-text text-transparent">
                      {editingType ? "Edit Kategori" : "Tambah Kategori Baru"}
                    </DialogTitle>
                    <p className="text-gray-600 text-sm mt-1">
                      {editingType
                        ? "Perbarui nama kategori"
                        : "Buat kategori produk baru"}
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
                    <Boxes className="w-4 h-4 mr-2 text-green-600" />
                    Nama Kategori *
                  </Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="Masukkan nama kategori"
                    className="bg-white border-green-200 text-gray-800 placeholder:text-gray-400 focus:border-green-400 focus:ring-green-400/20 transition-all duration-200"
                    required
                    disabled={isLoading}
                    autoFocus
                  />
                  <p className="text-gray-500 text-xs">
                    Kategori akan digunakan untuk mengelompokkan produk sejenis
                  </p>
                </motion.div>

                <motion.div
                  className="flex justify-end space-x-3 pt-6 border-t border-green-100"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={handleClose}
                    disabled={isLoading}
                    className="text-gray-600 hover:text-green-600 hover:bg-green-50 border border-green-200"
                  >
                    <X className="w-4 h-4 mr-2" />
                    Batal
                  </Button>
                  <Button
                    type="submit"
                    disabled={!formData.name.trim() || isLoading}
                    className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white shadow-lg shadow-green-500/20"
                  >
                    {isLoading ? (
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    ) : (
                      <Save className="w-4 h-4 mr-2" />
                    )}
                    {editingType ? "Perbarui" : "Simpan"}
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
