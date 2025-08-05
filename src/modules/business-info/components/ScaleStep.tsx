"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, Users } from "lucide-react";
import { OPERATION_SCALES } from "../types";

interface ScaleStepProps {
  businessName: string;
  value: string;
  onChange: (value: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function ScaleStep({
  businessName,
  value,
  onChange,
  onNext,
  onBack,
}: ScaleStepProps) {
  const handleNext = () => {
    if (value) {
      onNext();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen flex items-center justify-center p-6"
    >
      <Card className="w-full max-w-2xl bg-gradient-to-br from-slate-900/90 to-blue-900/90 border-blue-500/20">
        <CardHeader className="text-center pb-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <CardTitle className="text-3xl font-bold text-white mb-2">
              Seberapa besar skala operasi{" "}
              <span className="text-blue-400">{businessName}</span>?
            </CardTitle>
            <p className="text-gray-300">
              Pilih skala yang menggambarkan ukuran tim Anda saat ini
            </p>
          </motion.div>
        </CardHeader>

        <CardContent className="space-y-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-1 gap-4"
          >
            {OPERATION_SCALES.map((scale, index) => (
              <motion.button
                key={scale}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                onClick={() => onChange(scale)}
                className={`p-6 rounded-lg border-2 transition-all duration-300 text-left hover:scale-[1.02] ${
                  value === scale
                    ? "border-blue-500 bg-blue-500/20 text-blue-100"
                    : "border-white/20 bg-white/5 text-white hover:border-blue-400 hover:bg-blue-400/10"
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div
                    className={`p-3 rounded-full ${
                      value === scale ? "bg-blue-500/30" : "bg-white/10"
                    }`}
                  >
                    <Users className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-lg">{scale}</div>
                    <div className="text-sm text-gray-400 mt-1">
                      {getScaleDescription(scale)}
                    </div>
                  </div>
                  <div className="text-3xl">{getScaleIcon(index)}</div>
                </div>
              </motion.button>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex justify-between pt-4"
          >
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
              onClick={handleNext}
              disabled={!value}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50"
            >
              Lanjut
              <ArrowRight className="w-4 h-4" />
            </Button>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function getScaleDescription(scale: string): string {
  const descriptions: { [key: string]: string } = {
    "Mikro (1-4 karyawan)": "Bisnis rumahan atau startup kecil",
    "Kecil (5-19 karyawan)": "Tim kecil dengan struktur sederhana",
    "Menengah (20-99 karyawan)": "Organisasi dengan departemen terstruktur",
    "Besar (100+ karyawan)": "Perusahaan dengan divisi dan cabang",
  };
  return descriptions[scale] || "";
}

function getScaleIcon(index: number): string {
  const icons = ["🏠", "🏪", "🏢", "🏭"];
  return icons[index] || "🏢";
}
