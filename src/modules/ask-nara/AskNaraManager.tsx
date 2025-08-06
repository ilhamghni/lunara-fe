"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useIsMobile } from "@/hooks/use-mobile";
import AskAtosHeader from "./components/AskNaraHeader";
import AskAtosFeatureCard from "./components/AskNaraFeatureCard";
import AskAtosChatInput from "./components/AskNaraChatInput";
import AskAtosRecentChats from "./components/AskNaraRecentChats";
import AskAtosTools from "./components/AskNaraTools";

export default function AskAtosManager() {
  const [refreshKey, setRefreshKey] = useState(0);
  const isMobile = useIsMobile();

  const handleNewChat = () => {
    setRefreshKey((prev) => prev + 1);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: isMobile ? 0.4 : 0.6,
        staggerChildren: isMobile ? 0.05 : 0.1,
      },
    },
  };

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
    <motion.div
      className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="relative z-10 p-4 sm:p-6 lg:p-8 lg:pl-10">
        <motion.div variants={itemVariants}>
          <AskAtosHeader />
        </motion.div>

        <div className="max-w-4xl mx-auto px-2 sm:px-0">
          <motion.div
            className="text-center mb-8 sm:mb-12"
            variants={itemVariants}
          >
            <motion.h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4 px-4 sm:px-0"
              variants={itemVariants}
            >
              {`Hai, saya Nara`}{" "}
              <span className="text-2xl sm:text-3xl lg:text-4xl">👋</span>
            </motion.h2>
            <motion.p
              className="text-lg sm:text-xl text-white/70 max-w-2xl mx-auto px-4 sm:px-0"
              variants={itemVariants}
            >
              Saya adalah asisten keuangan Anda untuk wawasan keuangan yang
              mudah dan keputusan tanpa stres.
            </motion.p>
          </motion.div>

          <motion.div variants={itemVariants}>
            <AskAtosFeatureCard />
          </motion.div>

          <motion.div variants={itemVariants}>
            <AskAtosChatInput onNewChat={handleNewChat} />
          </motion.div>

          <motion.div variants={itemVariants}>
            <AskAtosRecentChats key={refreshKey} />
          </motion.div>

          <motion.div variants={itemVariants}>
            <AskAtosTools />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
