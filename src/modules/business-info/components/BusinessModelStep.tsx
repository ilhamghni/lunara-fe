"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { BUSINESS_MODELS } from "../types";

interface ModelStepProps {
  businessName: string;
  value: string;
  onChange: (value: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function ModelStep({
  businessName,
  value,
  onChange,
  onNext,
  onBack,
}: ModelStepProps) {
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
              Model bisnis apa yang diterapkan oleh{" "}
              <span className="text-blue-400">{businessName}</span>?
            </CardTitle>
            <p className="text-gray-300">
              Pilih model bisnis yang paling sesuai dengan cara Anda beroperasi
            </p>
          </motion.div>
        </CardHeader>

        <CardContent className="space-y-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-3"
          >
            {BUSINESS_MODELS.map((model, index) => (
              <motion.button
                key={model}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                onClick={() => onChange(model)}
                className={`p-4 rounded-lg border-2 transition-all duration-300 text-left ${
                  value === model
                    ? "border-blue-500 bg-blue-500/20 text-blue-100"
                    : "border-white/20 bg-white/5 text-white hover:border-blue-400 hover:bg-blue-400/10"
                }`}
              >
                <div className="space-y-1">
                  <span className="font-medium block">{model}</span>
                  <span className="text-sm text-gray-400">
                    {getModelDescription(model)}
                  </span>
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

function getModelDescription(model: string): string {
  const descriptions: { [key: string]: string } = {
    B2B: "Business to Business - Menjual ke perusahaan lain",
    B2C: "Business to Consumer - Menjual langsung ke konsumen",
    B2B2C: "Business to Business to Consumer - Melalui partner ke konsumen",
    C2C: "Consumer to Consumer - Platform untuk konsumen jual beli",
    Marketplace: "Platform yang mempertemukan penjual dan pembeli",
    Subscription: "Model berlangganan dengan pembayaran berkala",
    Freemium: "Gratis dengan fitur premium berbayar",
  };
  return descriptions[model] || "";
}
