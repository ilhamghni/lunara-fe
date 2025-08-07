"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, Brain, Target, BookOpen } from "lucide-react";
import SkipQuizModal from "./SkipQuizModal";

interface PreQuizStepProps {
  onNext: () => void;
  onBack: () => void;
  onSkipQuiz: (level: string) => void;
}

export default function PreQuizStep({
  onNext,
  onBack,
  onSkipQuiz,
}: PreQuizStepProps) {
  const [showSkipModal, setShowSkipModal] = useState(false);

  const handleSkipQuiz = (level: string) => {
    onSkipQuiz(level);
    setShowSkipModal(false);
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
            className="space-y-4"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-600 rounded-2xl mb-4">
              <Brain className="w-8 h-8 text-white" />
            </div>
            <CardTitle className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-3">
              Kuis Literasi Keuangan
            </CardTitle>
            <p className="text-lg md:text-xl text-purple-100">
              Agar <span className="text-blue-400 font-semibold">Lunara</span>{" "}
              bisa lebih memahami kamu
            </p>
          </motion.div>
        </CardHeader>

        <CardContent className="space-y-8 px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-center space-y-6"
          >
            <p className="text-lg text-gray-300 leading-relaxed">
              Jawablah kuis berikut{" "}
              <span className="text-purple-300 font-medium">
                sepengetahuan kamu saja
              </span>
              . Tidak perlu khawatir jika tidak tahu jawabannya!
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
                className="p-4 bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-lg border border-purple-500/20"
              >
                <Target className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                <h3 className="text-white font-semibold mb-1">10 Pertanyaan</h3>
                <p className="text-gray-400 text-sm">Seputar keuangan bisnis</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 }}
                className="p-4 bg-gradient-to-br from-blue-500/10 to-green-500/10 rounded-lg border border-blue-500/20"
              >
                <BookOpen className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                <h3 className="text-white font-semibold mb-1">
                  Tingkat Bervariasi
                </h3>
                <p className="text-gray-400 text-sm">
                  Dari dasar hingga lanjutan
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 }}
                className="p-4 bg-gradient-to-br from-green-500/10 to-purple-500/10 rounded-lg border border-green-500/20"
              >
                <Brain className="w-8 h-8 text-green-400 mx-auto mb-2" />
                <h3 className="text-white font-semibold mb-1">
                  Hasil Personal
                </h3>
                <p className="text-gray-400 text-sm">
                  Rekomendasi sesuai level
                </p>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.0 }}
              className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg"
            >
              <p className="text-blue-100 text-sm md:text-base">
                💡 <strong>Tips:</strong> Jangan terburu-buru dan baca setiap
                pertanyaan dengan teliti. Setiap jawaban akan membantu kami
                memberikan insight yang lebih tepat untuk bisnis kamu.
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
              className="flex items-center justify-center gap-2 border-white/20 text-white hover:bg-white/10 bg-transparent rounded-xl px-6 py-3 order-3 sm:order-1"
            >
              <ArrowLeft className="w-4 h-4" />
              Kembali
            </Button>

            <div className="flex flex-col sm:flex-row gap-3 order-1 sm:order-2">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="order-2 sm:order-1"
              >
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowSkipModal(true)}
                  className="w-full border-purple-500/50 text-purple-300 hover:bg-purple-500/10 bg-transparent transition-all duration-300 rounded-xl px-6 py-3"
                >
                  Lewati Quiz
                </Button>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="order-1 sm:order-2"
              >
                <Button
                  onClick={onNext}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-6 py-3 transition-all duration-300 rounded-xl"
                >
                  <motion.span
                    animate={{
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    Mulai Kuis
                  </motion.span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </CardContent>

        <SkipQuizModal
          isOpen={showSkipModal}
          onClose={() => setShowSkipModal(false)}
          onSelectLevel={handleSkipQuiz}
        />
      </Card>
    </motion.div>
  );
}
