"use client";

import { useIsMobile } from "@/hooks/use-mobile";
import { motion } from "framer-motion";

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
    <div className="relative mb-6 sm:mb-8">
      
      {/* Centered text content */}
      <motion.div className="text-center" variants={itemVariants}>
        <motion.h2
          className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4 px-4 sm:px-0"
          variants={itemVariants}
        >
          {`Hai, Nara Disini`}{" "}
        </motion.h2>
        <motion.p
          className="text-lg sm:text-xl text-white/70 max-w-2xl mx-auto px-4 sm:px-0"
          variants={itemVariants}
        >
          Apa ada yang ingin kamu tanyakan?.
        </motion.p>
      </motion.div>
    </div>
  );
}
