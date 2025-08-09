"use client";

import { useIsMobile } from "@/hooks/use-mobile";
import { motion } from "framer-motion";

import lunara_icon_color from "@/modules/ui/assets/svg/lunara_icon_color.svg";
import Image from "next/image";

export default function AskNaraHeader() {
  const isMobile = useIsMobile();

  const itemVariants = {
    hidden: { opacity: 0, y: isMobile ? 10 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: isMobile ? 0.3 : 0.5,
      },
    },
  };

  return (
    <div className="relative">
      {/* Centered content */}
      <motion.div className="text-center space-y-4" variants={itemVariants}>
        {/* Large Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex justify-center"
        >
          <div className="w-12 h-12 rounded-xl">
            <Image src={lunara_icon_color} alt="Lunara Icon" />
          </div>
        </motion.div>

        {/* Title */}
        <motion.h2
          className="text-3xl font-bold bg-gradient-to-r from-gray-900 via-purple-800 to-indigo-900 bg-clip-text text-transparent"
          variants={itemVariants}
        >
          Tanya Nara tentang apa saja
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          className="text-gray-600 text-sm max-w-md mx-auto"
          variants={itemVariants}
        >
          Nara siap membantu analisis keuangan dan
          memberikan rekomendasi strategis anda kapanpun dibutuhkan
        </motion.p>
      </motion.div>
    </div>
  );
}
