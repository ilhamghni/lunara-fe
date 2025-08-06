import { TrendingUp, TrendingDown, Calendar } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface SummaryCardProps {
  label: string;
  value: string;
  icon: "up" | "down" | "calendar";
  color?: string;
  loading?: boolean;
}

export default function SummaryCard({
  label,
  value,
  icon,
  color,
  loading = false,
}: SummaryCardProps) {
  const icons = {
    up: <TrendingUp className="h-6 w-6 sm:h-8 sm:w-8 text-green-400" />,
    down: <TrendingDown className="h-6 w-6 sm:h-8 sm:w-8 text-red-400" />,
    calendar: <Calendar className="h-6 w-6 sm:h-8 sm:w-8 text-blue-400" />,
  };

  return (
    <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-lg p-4 sm:p-6">
      <div className="flex items-center justify-between">
        <div className="flex-1 min-w-0">
          <p className="text-white/60 text-xs sm:text-sm truncate">{label}</p>
          {loading ? (
            <Skeleton className="h-6 sm:h-8 w-24 sm:w-32 bg-white/20 mt-1" />
          ) : (
            <p className={`text-lg sm:text-2xl font-bold truncate ${color}`}>
              {value}
            </p>
          )}
        </div>
        <div className="flex-shrink-0 ml-2">{icons[icon]}</div>
      </div>
    </div>
  );
}
