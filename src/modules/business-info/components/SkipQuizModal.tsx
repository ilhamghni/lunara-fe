"use client";

import { motion } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Brain, Star, Award, Trophy, Sparkles } from "lucide-react";
import { FINANCIAL_LITERACY_LEVELS } from "../types";

interface SkipQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectLevel: (level: string) => void;
}

const levelIcons = {
  Pemula: Brain,
  Menengah: Star,
  Lanjutan: Award,
  Ahli: Trophy,
};

const levelColors = {
  Pemula: "from-green-500 to-emerald-600",
  Menengah: "from-blue-500 to-cyan-600",
  Lanjutan: "from-purple-500 to-violet-600",
  Ahli: "from-yellow-500 to-orange-600",
};

const levelBorderColors = {
  Pemula: "border-green-500/50",
  Menengah: "border-blue-500/50",
  Lanjutan: "border-purple-500/50",
  Ahli: "border-yellow-500/50",
};

const levelHoverColors = {
  Pemula: "hover:border-green-400 hover:bg-green-400/10",
  Menengah: "hover:border-blue-400 hover:bg-blue-400/10",
  Lanjutan: "hover:border-purple-400 hover:bg-purple-400/10",
  Ahli: "hover:border-yellow-400 hover:bg-yellow-400/10",
};

const levelDescriptions = {
  Pemula: "Saya baru memulai dan ingin belajar dasar-dasar keuangan bisnis",
  Menengah: "Saya memahami konsep dasar dan ingin mengembangkan pengetahuan",
  Lanjutan: "Saya sudah berpengalaman dalam mengelola keuangan bisnis",
  Ahli: "Saya memiliki keahlian mendalam dalam analisis keuangan bisnis",
};

const FloatingParticle = ({ delay }: { delay: number }) => (
  <motion.div
    className="absolute w-2 h-2 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full opacity-30"
    animate={{
      y: [-20, -40, -20],
      x: [-10, 10, -10],
      scale: [1, 1.2, 1],
      opacity: [0.3, 0.6, 0.3],
    }}
    transition={{
      duration: 4,
      delay,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    style={{
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
    }}
  />
);

export default function SkipQuizModal({
  isOpen,
  onClose,
  onSelectLevel,
}: SkipQuizModalProps) {
  const handleSelectLevel = (level: string) => {
    onSelectLevel(level);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[450px] max-h-[85vh] bg-gradient-to-br from-slate-900/95 to-purple-900/95 border-purple-500/20 text-white absolute overflow-hidden">
        {Array.from({ length: 6 }).map((_, i) => (
          <FloatingParticle key={i} delay={i * 0.5} />
        ))}

        <div className="max-h-[80vh] overflow-y-auto scrollbar-thin scrollbar-track-transparent scrollbar-thumb-purple-500/30">
          <DialogHeader className="pb-3 px-1">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="relative z-10"
            >
              <motion.div
                className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-600 rounded-full mb-3 mx-auto relative"
                animate={{
                  scale: [1, 1.05, 1],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{ willChange: "transform" }}
              >
                <Brain className="w-6 h-6 text-white" />
                <motion.div
                  className="absolute -top-1 -right-1"
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 180, 360],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  style={{ willChange: "transform" }}
                >
                  <Sparkles className="w-3 h-3 text-yellow-400" />
                </motion.div>
              </motion.div>
              <DialogTitle className="text-xl font-bold text-center text-white">
                Pilih Level Keahlian Anda
              </DialogTitle>
              <motion.p
                className="text-center text-gray-300 mt-1 text-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                Pilih level yang paling sesuai dengan pengetahuan keuangan Anda
              </motion.p>
            </motion.div>
          </DialogHeader>

          <div className="space-y-3 relative z-10 px-1">
            {FINANCIAL_LITERACY_LEVELS.map((level, index) => {
              const Icon = levelIcons[level as keyof typeof levelIcons];
              const colorClass = levelColors[level as keyof typeof levelColors];
              const borderColor =
                levelBorderColors[level as keyof typeof levelBorderColors];
              const hoverColor =
                levelHoverColors[level as keyof typeof levelHoverColors];
              const description =
                levelDescriptions[level as keyof typeof levelDescriptions];

              return (
                <motion.button
                  key={level}
                  initial={{ opacity: 0, x: -50, scale: 0.9 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  transition={{
                    delay: 0.1 * (index + 2),
                    type: "spring",
                    stiffness: 100,
                    damping: 15,
                  }}
                  whileHover={{
                    scale: 1.01,
                    y: -1,
                    transition: { duration: 0.2 },
                  }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => handleSelectLevel(level)}
                  className={`w-full p-3 rounded-lg border-2 ${borderColor} bg-white/5 ${hoverColor} transition-all duration-300 text-left group relative overflow-hidden`}
                  style={{ willChange: "transform" }}
                >
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-r ${colorClass} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                    initial={false}
                  />

                  <div className="flex items-start gap-3 relative z-10">
                    <motion.div
                      className={`p-2 rounded-full bg-gradient-to-br ${colorClass} group-hover:scale-105 transition-transform duration-300 shadow-lg flex-shrink-0`}
                      whileHover={{
                        rotate: [0, -5, 5, 0],
                        transition: { duration: 0.3 },
                      }}
                      style={{ willChange: "transform" }}
                    >
                      <Icon className="w-5 h-5 text-white" />
                    </motion.div>
                    <div className="flex-1 min-w-0">
                      <motion.h3
                        className="text-base font-semibold text-white mb-1"
                        initial={{ opacity: 0.8 }}
                        whileHover={{ opacity: 1 }}
                      >
                        {level}
                      </motion.h3>
                      <motion.p
                        className="text-xs text-gray-300 leading-relaxed group-hover:text-gray-200 transition-colors duration-300"
                        initial={{ opacity: 0.7 }}
                        whileHover={{ opacity: 1 }}
                      >
                        {description}
                      </motion.p>
                    </div>
                  </div>

                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"
                    initial={false}
                  />
                </motion.button>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-4 pt-3 border-t border-white/10 relative z-10 px-1"
          >
            <motion.p
              className="text-xs text-gray-400 text-center"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              ✨ Anda dapat mengubah level ini kapan saja di pengaturan profil
            </motion.p>
          </motion.div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
