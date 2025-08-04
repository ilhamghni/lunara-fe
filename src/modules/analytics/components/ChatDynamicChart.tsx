import React from "react";
import { CustomChartData } from "../types";
import { ChatBarChartRenderer } from "./ChatBarChartRenderer";
import { ChatLineChartRenderer } from "./ChatLineChartRenderer";
import { ChatAreaChartRenderer } from "./ChatAreaChartRenderer";
import { ChatPieChartRenderer } from "./ChatPieChartRenderer";

interface ChatDynamicChartProps {
  chartType: string;
  data: CustomChartData;
  title?: string;
}

export const ChatDynamicChart: React.FC<ChatDynamicChartProps> = ({
  chartType,
  data,
  title,
}) => {
  if (!data || !data.data || data.data.length === 0) {
    return (
      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
        <p className="text-white/60 text-center">No data available for chart</p>
      </div>
    );
  }

  switch (chartType?.toLowerCase()) {
    case "bar":
      return <ChatBarChartRenderer data={data} title={title} />;
    case "line":
      return <ChatLineChartRenderer data={data} title={title} />;
    case "area":
      return <ChatAreaChartRenderer data={data} title={title} />;
    case "pie":
      return <ChatPieChartRenderer data={data} title={title} />;
    default:
      return <ChatBarChartRenderer data={data} title={title} />;
  }
};
