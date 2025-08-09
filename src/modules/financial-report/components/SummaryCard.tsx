import { TrendingUp, TrendingDown, Calendar } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";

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
    calendar: <Calendar className="h-6 w-6 sm:h-8 sm:w-8 text-purple-400" />,
  };

  const getGradientByIcon = () => {
    switch (icon) {
      case "up":
        return "from-green-600/20 via-emerald-600/10 to-transparent";
      case "down":
        return "from-red-600/20 via-rose-600/10 to-transparent";
      case "calendar":
        return "from-purple-600/20 via-violet-600/10 to-transparent";
      default:
        return "from-purple-600/20 via-violet-600/10 to-transparent";
    }
  };

  return (
    <motion.div
      className="relative bg-gradient-to-br from-white/90 via-white/80 to-white/70 backdrop-blur-xl border border-white/30 rounded-2xl p-4 sm:p-6 shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden group cursor-pointer"
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Animated Background Gradient */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${getGradientByIcon()} opacity-60 group-hover:opacity-80 transition-opacity duration-500`}
      />

      {/* Floating Purple Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-purple-400/30 rounded-full"
            animate={{
              y: [0, -20, 0],
              x: [0, Math.random() * 20 - 10, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 3 + i,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5,
            }}
            style={{
              left: `${20 + i * 30}%`,
              top: `${60 + i * 10}%`,
            }}
          />
        ))}
      </div>

      {/* Wavy SVG Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <svg
          className="absolute top-0 right-0 w-24 h-24 opacity-10 text-purple-600"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <motion.path
            d="M0,50 Q25,30 50,50 T100,50 L100,100 L0,100 Z"
            fill="currentColor"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
        </svg>
      </div>

      <div className="flex items-center justify-between relative z-10">
        <div className="flex-1 min-w-0">
          <motion.p
            className="text-gray-700/90 text-xs sm:text-sm font-medium truncate"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            {label}
          </motion.p>
          {loading ? (
            <Skeleton className="h-6 sm:h-8 w-24 sm:w-32 bg-purple-200/50 mt-2 rounded-lg" />
          ) : (
            <motion.p
              className={`text-lg sm:text-2xl font-bold truncate mt-1 ${
                color || "text-gray-800"
              }`}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              {value}
            </motion.p>
          )}
        </div>

        <motion.div
          className="flex-shrink-0 ml-3 p-3 bg-gradient-to-br from-purple-500/20 to-purple-600/30 backdrop-blur-sm rounded-xl border border-white/20 shadow-lg"
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.3 }}
        >
          {icons[icon]}
        </motion.div>
      </div>

      {/* Shine Effect */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        initial={false}
      >
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12"
          animate={{
            x: [-100, 200],
          }}
          transition={{
            duration: 1.5,
            ease: "easeInOut",
            repeat: Infinity,
            repeatDelay: 3,
          }}
        />
      </motion.div>
    </motion.div>
  );
}
