"use client";
import { useState } from "react";
import { motion, Variants } from "framer-motion";
import { useIsMobile } from "@/hooks/use-mobile";
import AskNaraHeader from "./components/AskNaraHeader";
import AskNaraChatInput from "./components/AskNaraChatInput";
import DailyReport from "./components/DailyReport";
import DetailedAnalysis from "./components/DetailedAnalysis";
import { useFinancialData } from "./api/financial-data.api";

export default function AskNaraManager() {
  const [showDetailedCharts, setShowDetailedCharts] = useState(false);
  const isMobile = useIsMobile();
  const { data: financialData } = useFinancialData();

  const handleToggleDetailedCharts = () => {
    setShowDetailedCharts(!showDetailedCharts);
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
      className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="relative z-10 p-4 sm:p-6 lg:p-8 lg:pl-10">
        <motion.div variants={itemVariants}>
          <AskNaraHeader />
        </motion.div>

        <div className="max-w-6xl mx-auto sm:px-0 ">
          {/* Daily Report Section */}
          <motion.div variants={itemVariants} className="mb-8">
            <DailyReport
              financialData={financialData}
              showDetailedCharts={showDetailedCharts}
              onToggleDetailedCharts={handleToggleDetailedCharts}
            />
          </motion.div>

          {/* Chat Input Section */}
          <motion.div variants={itemVariants}>
            <AskNaraChatInput />
          </motion.div>

          {/* Detailed Analysis Section */}
          {showDetailedCharts && (
            <DetailedAnalysis
              financialData={financialData}
              onClose={() => setShowDetailedCharts(false)}
              itemVariants={itemVariants}
            />
          )}
        </div>
      </div>
    </motion.div>
  );
}
