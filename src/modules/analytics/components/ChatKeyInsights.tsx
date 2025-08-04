import React from "react";
import { Lightbulb } from "lucide-react";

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
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
      <div className="flex items-center gap-3 mb-4">
        <Lightbulb className="w-6 h-6 text-yellow-400" />
        <h3 className="text-white text-lg font-semibold">Key Insights</h3>
      </div>
      <ul className="space-y-3">
        {insights.map((insight, index) => (
          <li key={index} className="flex items-start gap-3">
            <div className="w-2 h-2 rounded-full bg-yellow-400 mt-2 flex-shrink-0" />
            <span className="text-white/90 leading-relaxed">{insight}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};
