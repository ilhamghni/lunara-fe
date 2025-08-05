"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CUSTOMER_TYPES } from "../types";

interface CustomerStepProps {
  businessName: string;
  value: string[];
  onChange: (value: string[]) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function CustomerStep({
  businessName,
  value,
  onChange,
  onNext,
  onBack,
}: CustomerStepProps) {
  const handleToggle = (customerType: string) => {
    const newValue = value.includes(customerType)
      ? value.filter((type) => type !== customerType)
      : [...value, customerType];
    onChange(newValue);
  };

  const handleNext = () => {
    if (value.length > 0) {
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
              Jenis pelanggan apa saja yang{" "}
              <span className="text-blue-400">{businessName}</span> layani?
            </CardTitle>
            <p className="text-gray-300">
              Pilih semua yang sesuai dengan target pasar Anda
            </p>
          </motion.div>
        </CardHeader>

        <CardContent className="space-y-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {CUSTOMER_TYPES.map((type, index) => (
              <motion.div
                key={type}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className={`p-4 rounded-lg border-2 transition-all duration-300 cursor-pointer ${
                  value.includes(type)
                    ? "border-blue-500 bg-blue-500/20"
                    : "border-white/20 bg-white/5 hover:border-blue-400 hover:bg-blue-400/10"
                }`}
                onClick={() => handleToggle(type)}
              >
                <div className="flex items-center space-x-3">
                  <Checkbox
                    id={`customer-${type}`}
                    checked={value.includes(type)}
                    onChange={() => {}}
                    className="data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
                  />
                  <Label
                    htmlFor={`customer-${type}`}
                    className="text-white font-medium cursor-pointer flex-1"
                  >
                    {type}
                  </Label>
                </div>
              </motion.div>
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
              disabled={value.length === 0}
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
