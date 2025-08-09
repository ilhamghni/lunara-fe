"use client";
import { useState } from "react";
import { motion, Variants, AnimatePresence } from "framer-motion";
import { useIsMobile } from "@/hooks/use-mobile";
import AskNaraHeader from "./components/AskNaraHeader";
import AskNaraChatInput from "./components/AskNaraChatInput";
import AskNaraRecentChats from "./components/AskNaraRecentChat";
import DailyReport from "./components/DailyReport";
import DetailedAnalysis from "./components/DetailedAnalysis";
import AskNaraChatManager from "./AskNaraChatManager";
import { useFinancialData } from "./api/financial-data.api";

export default function AskNaraManager() {
  const [showDetailedCharts, setShowDetailedCharts] = useState(false);
  const [activeChatId, setActiveChatId] = useState<number | null>(null);
  const [isChatMode, setIsChatMode] = useState(false);
  const isMobile = useIsMobile();
  const { data: financialData } = useFinancialData();

  const handleToggleDetailedCharts = () => {
    setShowDetailedCharts(!showDetailedCharts);
  };

  const handleChatStart = (chatId: number) => {
    setActiveChatId(chatId);
    setIsChatMode(true);
  };

  const handleChatClose = () => {
    setIsChatMode(false);
    setActiveChatId(null);
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: isMobile ? 0.4 : 0.6,
        staggerChildren: isMobile ? 0.05 : 0.1,
      },
    },
  };

  const itemVariants: Variants = {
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
      className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-purple-50 relative overflow-hidden"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-purple-100/30 via-transparent to-transparent"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-blue-100/30 via-transparent to-transparent"></div>

      {/* Wavy background pattern */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <svg
          className="absolute top-0 right-0 w-96 h-96 opacity-5"
          viewBox="0 0 200 200"
        >
          <path
            d="M0,50 Q50,30 100,50 T200,50 L200,200 L0,200 Z"
            fill="#8B5CF6"
          />
        </svg>
        <svg
          className="absolute bottom-0 left-0 w-80 h-80 opacity-5"
          viewBox="0 0 200 200"
        >
          <path
            d="M0,150 Q50,130 100,150 T200,150 L200,0 L0,0 Z"
            fill="#8B5CF6"
          />
        </svg>
      </div>

      {/* Animated background elements */}
      <div className="absolute top-20 left-20 w-32 h-32 bg-purple-200/20 rounded-full blur-2xl animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-40 h-40 bg-blue-200/20 rounded-full blur-2xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-indigo-200/20 rounded-full blur-2xl animate-pulse delay-500"></div>

      <div className="relative z-0 p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Centered Header */}
          <motion.div variants={itemVariants} className="text-center mb-8">
            <AskNaraHeader />
          </motion.div>

          {/* Main Content Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Column - Suggestions & Daily Report */}
            <motion.div
              className={`space-y-6 transition-all duration-500 ${
                isChatMode ? "lg:col-span-6" : "lg:col-span-8"
              }`}
              layout
            >
              {/* Suggestions Cards */}
              {/* <motion.div
                variants={itemVariants}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
              >
                {[
                  "Analisis keuangan usaha saya",
                  "Rekomendasi inventaris terbaik",
                  "Strategi mengurangi pengeluaran",
                ].map((suggestion, index) => (
                  <motion.div
                    key={suggestion}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + index * 0.1 }}
                    className="bg-white/60 backdrop-blur-sm border border-purple-200/50 rounded-2xl p-3 hover:bg-white/80 transition-all duration-300 cursor-pointer group hover:scale-[1.02] hover:shadow-lg"
                  >
                    <p className="text-gray-700 text-sm font-medium group-hover:text-gray-800 transition-colors text-center sm:text-left">
                      {suggestion}
                    </p>
                  </motion.div>
                ))}
              </motion.div> */}

              {/* Laporan Nara Hari Ini */}
              <motion.div variants={itemVariants}>
                <DailyReport
                  financialData={financialData}
                  onToggleDetailedCharts={handleToggleDetailedCharts}
                  showDetailedCharts={showDetailedCharts}
                />
              </motion.div>
            </motion.div>

            <motion.div
              className={`transition-all duration-500 ${
                isChatMode ? "lg:col-span-6" : "lg:col-span-4"
              }`}
              layout
            >
              <AnimatePresence mode="wait">
                {!isChatMode ? (
                  <motion.div
                    key="chat-input"
                    variants={itemVariants}
                    className="lg:sticky lg:top-6 space-y-6 h-[calc(100vh-8rem)] flex flex-col"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.5 }}
                  >
                    <AskNaraChatInput onChatStart={handleChatStart} />
                    <div className="flex-1">
                      <AskNaraRecentChats />
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="chat-manager"
                    className="h-[calc(100vh-8rem)] bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.5 }}
                  >
                    <AskNaraChatManager
                      chatId={activeChatId}
                      onClose={handleChatClose}
                      embedded={true}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          {showDetailedCharts && (
            <motion.div
              variants={itemVariants}
              className="mt-8"
              data-detailed-analysis
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <DetailedAnalysis
                financialData={financialData}
                onClose={() => setShowDetailedCharts(false)}
                itemVariants={itemVariants}
              />
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
