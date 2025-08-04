import React from "react";
import { Brain } from "lucide-react";

interface ChatAnalyticsAnswerProps {
  answer: string;
}

export const ChatAnalyticsAnswer: React.FC<ChatAnalyticsAnswerProps> = ({
  answer,
}) => {
  return (
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
      <div className="flex items-center gap-3 mb-4">
        <Brain className="w-6 h-6 text-blue-400" />
        <h3 className="text-white text-lg font-semibold">AI Answer</h3>
      </div>
      <div className="text-white/90 leading-relaxed">
        {answer.split("\n").map((paragraph, index) => (
          <p key={index} className="mb-3 last:mb-0">
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  );
};
