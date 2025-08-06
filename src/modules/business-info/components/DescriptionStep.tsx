"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, ArrowRight, FileText } from "lucide-react";

interface DescriptionStepProps {
  businessName: string;
  value: string;
  onChange: (value: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function DescriptionStep({
  businessName,
  value,
  onChange,
  onNext,
  onBack,
}: DescriptionStepProps) {
  const [wordCount, setWordCount] = useState(
    value ? value.trim().split(/\s+/).length : 0
  );
  const minWords = 20;

  const handleDescriptionChange = (newValue: string) => {
    onChange(newValue);
    const words =
      newValue.trim() === "" ? 0 : newValue.trim().split(/\s+/).length;
    setWordCount(words);
  };

  const handleNext = () => {
    if (wordCount >= minWords) {
      onNext();
    }
  };

  const isValid = wordCount >= minWords;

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
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-4">
              <FileText className="w-8 h-8 text-white" />
            </div>
            <CardTitle className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-3">
              Ceritakan tentang{" "}
              <span className="text-blue-400">{businessName}</span>
            </CardTitle>
            <p className="text-gray-300 text-base md:text-lg">
              Deskripsikan bisnis Anda dalam minimal {minWords} kata
            </p>
          </motion.div>
        </CardHeader>

        <CardContent className="space-y-6 p-6 sm:p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-4"
          >
            <div className="space-y-3">
              <label className="text-lg font-medium text-white block">
                Deskripsi Bisnis
              </label>
              <Textarea
                value={value}
                onChange={(e) => handleDescriptionChange(e.target.value)}
                placeholder="Contoh: Kami adalah perusahaan teknologi yang berfokus pada pengembangan aplikasi mobile untuk sektor pendidikan. Kami menyediakan platform pembelajaran interaktif yang membantu siswa dan guru dalam proses belajar mengajar. Target pasar kami adalah sekolah-sekolah di Indonesia yang ingin memodernisasi sistem pembelajaran mereka..."
                className={`min-h-[200px] md:min-h-[250px] bg-white/10 border-white/20 text-white placeholder:text-gray-400 resize-none rounded-xl text-base ${
                  wordCount > 0 && wordCount < minWords
                    ? "border-red-500/50 focus:border-red-500"
                    : isValid
                    ? "border-green-500/50 focus:border-green-500"
                    : "border-white/20"
                }`}
              />
            </div>

            <div className="flex justify-between items-center pt-2">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.6 }}
                className={`text-sm flex items-center gap-2 ${
                  wordCount < minWords ? "text-red-400" : "text-green-400"
                }`}
              >
                <motion.div
                  className={`w-2 h-2 rounded-full ${
                    wordCount < minWords ? "bg-red-400" : "bg-green-400"
                  }`}
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                {wordCount} / {minWords} kata minimum
              </motion.div>

              {wordCount > 0 && wordCount < minWords && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-sm text-red-400 flex items-center gap-1"
                >
                  <motion.span
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    ⚠️
                  </motion.span>
                  Perlu {minWords - wordCount} kata lagi
                </motion.div>
              )}

              {isValid && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-sm text-green-400 flex items-center gap-1"
                  transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 15,
                  }}
                >
                  <motion.span
                    animate={{
                      rotate: [0, 360],
                      scale: [1, 1.2, 1],
                    }}
                    transition={{
                      duration: 0.8,
                      ease: "easeInOut",
                    }}
                  >
                    ✓
                  </motion.span>
                  Deskripsi sudah memenuhi syarat
                </motion.div>
              )}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="p-4 md:p-6 bg-blue-500/10 border border-blue-500/20 rounded-xl"
            >
              <p className="text-blue-100 text-sm md:text-base">
                💡 <strong>Tips:</strong> Jelaskan produk/layanan yang Anda
                tawarkan, target pasar, dan apa yang membuat bisnis Anda unik.
                Semakin detail, semakin baik insight yang bisa kami berikan!
              </p>
            </motion.div>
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
              onClick={handleNext}
              disabled={!isValid}
              className={`flex items-center justify-center gap-2 text-white transition-all duration-300 rounded-xl px-6 py-3 order-1 sm:order-2 ${
                isValid
                  ? "bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                  : "bg-gray-600 opacity-50 cursor-not-allowed"
              }`}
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
