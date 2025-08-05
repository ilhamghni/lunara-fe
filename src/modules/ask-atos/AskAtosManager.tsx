"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import AskAtosHeader from "./components/AskAtosHeader";
import AskAtosFeatureCard from "./components/AskAtosFeatureCard";
import AskAtosChatInput from "./components/AskAtosChatInput";
import AskAtosRecentChats from "./components/AskAtosRecentChats";
import AskAtosTools from "./components/AskAtosTools";

export default function AskAtosManager() {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleNewChat = () => {
    setRefreshKey((prev) => prev + 1);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <motion.div
      className=""
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="relative z-10 p-6 pl-10">
        <motion.div variants={itemVariants}>
          <AskAtosHeader />
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div className="text-center mb-12" variants={itemVariants}>
            <motion.h2
              className="text-5xl font-bold text-white mb-4"
              variants={itemVariants}
            >
              {`Hi, it's Atos`} <span className="text-4xl">👋</span>
            </motion.h2>
            <motion.p
              className="text-xl text-white/70 max-w-2xl mx-auto"
              variants={itemVariants}
            >
              {`I'm`} your go-to for easy financial insights and stress-free
              decisions.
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
