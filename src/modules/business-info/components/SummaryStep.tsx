"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  CheckCircle,
  Edit3,
  Building2,
  Users,
  Target,
  Zap,
  Brain,
} from "lucide-react";
import { BusinessFormData } from "../types";

interface SummaryStepProps {
  formData: BusinessFormData;
  isEditing: boolean;
  onSubmit: () => void;
  onEdit: () => void;
  onBack: () => void;
}

export default function SummaryStep({
  formData,
  isEditing,
  onSubmit,
  onEdit,
  onBack,
}: SummaryStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen flex items-center justify-center p-6"
    >
      <Card className="w-full max-w-3xl bg-gradient-to-br from-slate-900/90 to-green-900/90 border-green-500/20">
        <CardHeader className="text-center pb-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-500 rounded-full mb-4">
              <CheckCircle className="w-8 h-8 text-white" />
            </div>
            <CardTitle className="text-3xl font-bold text-white mb-2">
              {isEditing
                ? "Konfirmasi Perubahan"
                : "Ringkasan Informasi Bisnis"}
            </CardTitle>
            <p className="text-gray-300">
              {isEditing
                ? "Periksa kembali perubahan informasi bisnis Anda"
                : "Periksa kembali informasi bisnis Anda sebelum menyimpan"}
            </p>
          </motion.div>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Business Overview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="p-6 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-lg border border-blue-500/20"
          >
            <div className="flex items-center space-x-3 mb-4">
              <Building2 className="w-6 h-6 text-blue-400" />
              <h3 className="text-xl font-bold text-white">Informasi Dasar</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <span className="text-gray-400 text-sm">Nama Bisnis</span>
                <p className="text-white font-medium text-lg">
                  {formData.name}
                </p>
              </div>
              <div className="md:col-span-2">
                <span className="text-gray-400 text-sm">Deskripsi Bisnis</span>
                <p className="text-white font-medium leading-relaxed">
                  {formData.description}
                </p>
              </div>
              <div>
                <span className="text-gray-400 text-sm">Model Bisnis</span>
                <p className="text-white font-medium">{formData.model}</p>
              </div>
              <div>
                <span className="text-gray-400 text-sm">Sektor Industri</span>
                <p className="text-white font-medium">
                  {formData.industry_sector || "-"}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Operations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="p-6 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-lg border border-purple-500/20"
          >
            <div className="flex items-center space-x-3 mb-4">
              <Users className="w-6 h-6 text-purple-400" />
              <h3 className="text-xl font-bold text-white">Operasional</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <span className="text-gray-400 text-sm">Skala Operasi</span>
                <p className="text-white font-medium">
                  {formData.operation_scale || "-"}
                </p>
              </div>
              <div>
                <span className="text-gray-400 text-sm">
                  Tingkat Literasi Keuangan
                </span>
                <div className="flex items-center space-x-2">
                  <Brain className="w-4 h-4 text-green-400" />
                  <Badge
                    variant="secondary"
                    className="bg-green-500/20 text-green-300"
                  >
                    {formData.financial_literacy_level || "-"}
                  </Badge>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Customer & Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="p-6 bg-gradient-to-r from-green-500/10 to-blue-500/10 rounded-lg border border-green-500/20"
          >
            <div className="flex items-center space-x-3 mb-4">
              <Target className="w-6 h-6 text-green-400" />
              <h3 className="text-xl font-bold text-white">Target & Saluran</h3>
            </div>
            <div className="space-y-4">
              <div>
                <span className="text-gray-400 text-sm block mb-2">
                  Jenis Pelanggan
                </span>
                <div className="flex flex-wrap gap-2">
                  {formData.customer_type.length > 0 ? (
                    formData.customer_type.map((type) => (
                      <Badge
                        key={type}
                        variant="outline"
                        className="border-green-400/50 text-green-300"
                      >
                        {type}
                      </Badge>
                    ))
                  ) : (
                    <span className="text-gray-400">-</span>
                  )}
                </div>
              </div>
              <div>
                <span className="text-gray-400 text-sm block mb-2">
                  Saluran Penjualan
                </span>
                <div className="flex flex-wrap gap-2">
                  {formData.sales_channels_type.length > 0 ? (
                    formData.sales_channels_type.map((channel) => (
                      <Badge
                        key={channel}
                        variant="outline"
                        className="border-blue-400/50 text-blue-300"
                      >
                        {channel}
                      </Badge>
                    ))
                  ) : (
                    <span className="text-gray-400">-</span>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex justify-between pt-6"
          >
            <div className="flex space-x-3">
              <Button
                type="button"
                variant="outline"
                onClick={onBack}
                className="flex items-center gap-2 border-white/20 text-white hover:bg-white/10 bg-transparent"
              >
                <ArrowLeft className="w-4 h-4" />
                Kembali
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={onEdit}
                className="flex items-center gap-2 border-blue-400/50 text-blue-300 hover:bg-blue-400/10 bg-transparent"
              >
                <Edit3 className="w-4 h-4" />
                Edit Informasi
              </Button>
            </div>

            <Button
              onClick={onSubmit}
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-8"
            >
              <Zap className="w-4 h-4" />
              {isEditing ? "Simpan Perubahan" : "Selesai & Simpan"}
            </Button>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
