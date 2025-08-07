"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface NameStepProps {
  value: string;
  onChange: (value: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function NameStep({
  value,
  onChange,
  onNext,
  onBack,
}: NameStepProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim()) {
      onNext();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-4xl mx-auto"
    >
      <Card className="bg-black/20 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl">
        <CardHeader className="text-center pb-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <CardTitle className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-3">
              Apa nama bisnis Anda?
            </CardTitle>
            <p className="text-gray-300 text-base md:text-lg">
              Ceritakan nama bisnis yang Anda banggakan
            </p>
          </motion.div>
        </CardHeader>

        <CardContent className="space-y-8 px-6 md:px-12">
          <form onSubmit={handleSubmit} className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="space-y-4"
            >
              <Label
                htmlFor="businessName"
                className="text-lg text-white font-medium block"
              >
                Nama Bisnis
              </Label>
              <Input
                id="businessName"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Contoh: Toko Berkah Makmur"
                className="text-lg py-4 bg-white/10 border-white/20 text-white placeholder-gray-400 focus:border-blue-400 focus:ring-blue-400 rounded-xl"
                autoFocus
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row justify-between gap-4 pt-6"
            >
              <Button
                type="button"
                variant="outline"
                onClick={onBack}
                className="flex items-center justify-center gap-2 border-white/20 text-white hover:bg-white/10 bg-transparent rounded-xl px-6 py-3 order-2 sm:order-1"
              >
                <ArrowLeft className="w-4 h-4" />
                Kembali
              </Button>

              <Button
                type="submit"
                disabled={!value.trim()}
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white disabled:opacity-50 rounded-xl px-6 py-3 order-1 sm:order-2"
              >
                Lanjut
                <ArrowRight className="w-4 h-4" />
              </Button>
            </motion.div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}
