import React from "react";
import { Lightbulb } from "lucide-react";
import { motion } from "framer-motion";

interface ChatKeyInsightsProps {
  insights: string[];
}

export const ChatKeyInsights: React.FC<ChatKeyInsightsProps> = ({
  insights,
}) => {
  if (!insights || insights.length === 0) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="bg-white/90 backdrop-blur-xl border border-purple-200/50 rounded-2xl p-6 shadow-lg"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-yellow-500/10 rounded-lg">
          <Lightbulb className="w-6 h-6 text-yellow-600" />
        </div>
        <h3 className="text-gray-900 text-lg font-semibold">Key Insights</h3>
      </div>
      <ul className="space-y-3">
        {insights.map((insight, index) => (
          <motion.li
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + index * 0.1 }}
            className="flex items-start gap-3"
          >
            <div className="w-2 h-2 rounded-full bg-yellow-500 mt-2 flex-shrink-0" />
            <span className="text-gray-700 leading-relaxed">{insight}</span>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
};
