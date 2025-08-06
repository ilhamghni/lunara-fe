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
          <DialogContent className="sm:max-w-md bg-black/90 backdrop-blur-xl border-white/10 text-white">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              <DialogHeader className="pb-6">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500/20 to-green-600/10 flex items-center justify-center border border-green-400/20">
                    <Boxes className="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <DialogTitle className="text-xl font-semibold bg-gradient-to-r from-green-400 to-green-300 bg-clip-text text-transparent">
                      {editingType ? "Edit Kategori" : "Tambah Kategori Baru"}
                    </DialogTitle>
                    <p className="text-white/60 text-sm mt-1">
                      {editingType
                        ? "Perbarui nama kategori"
                        : "Buat kategori produk baru"}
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
                    <Boxes className="w-4 h-4 mr-2 text-green-400" />
                    Nama Kategori *
                  </Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="Masukkan nama kategori"
                    className="bg-white/5 border-white/20 text-white placeholder:text-white/50 focus:border-green-400 focus:ring-green-400/20 transition-all duration-200"
                    required
                    disabled={isLoading}
                    autoFocus
                  />
                  <p className="text-white/50 text-xs">
                    Kategori akan digunakan untuk mengelompokkan produk sejenis
                  </p>
                </motion.div>

                <motion.div
                  className="flex justify-end space-x-3 pt-6 border-t border-white/10"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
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
