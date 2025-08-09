import React from "react";
import { Brain } from "lucide-react";
import { motion } from "framer-motion";

interface ChatAnalyticsAnswerProps {
  answer: string;
}

// Simple markdown renderer for basic formatting
const renderMarkdown = (text: string) => {
  // Convert **bold** to <strong>
  let formatted = text.replace(
    /\*\*(.*?)\*\*/g,
    '<strong class="font-semibold text-gray-900">$1</strong>'
  );

  // Convert *italic* to <em>
  formatted = formatted.replace(
    /\*(.*?)\*/g,
    '<em class="italic text-gray-800">$1</em>'
  );

  // Convert `code` to <code>
  formatted = formatted.replace(
    /`(.*?)`/g,
    '<code class="bg-purple-100 text-purple-700 px-1 py-0.5 rounded text-sm font-mono">$1</code>'
  );

  // Convert ### headings to <h3>
  formatted = formatted.replace(
    /^### (.*$)/gim,
    '<h3 class="text-lg font-semibold text-gray-900 mt-4 mb-2">$1</h3>'
  );

  // Convert ## headings to <h2>
  formatted = formatted.replace(
    /^## (.*$)/gim,
    '<h2 class="text-xl font-semibold text-gray-900 mt-4 mb-2">$1</h2>'
  );

  // Convert # headings to <h1>
  formatted = formatted.replace(
    /^# (.*$)/gim,
    '<h1 class="text-2xl font-bold text-gray-900 mt-4 mb-3">$1</h1>'
  );

  // Convert line breaks
  formatted = formatted.replace(/\n/g, "<br />");

  return formatted;
};

export const ChatAnalyticsAnswer: React.FC<ChatAnalyticsAnswerProps> = ({
  answer,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="bg-white/90 backdrop-blur-xl border border-purple-200/50 rounded-2xl p-6 shadow-lg"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-purple-500/10 rounded-lg">
          <Brain className="w-6 h-6 text-purple-600" />
        </div>
        <h3 className="text-gray-900 text-lg font-semibold">AI Answer</h3>
      </div>
      <div
        className="text-gray-700 leading-relaxed prose prose-sm max-w-none"
        dangerouslySetInnerHTML={{ __html: renderMarkdown(answer) }}
      />
    </motion.div>
  );
};
