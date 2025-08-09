"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon, PackageSearch } from "lucide-react";

interface StatCard {
  label: string;
  value: number;
  icon: LucideIcon;
  color: string;
}

interface QuickAction {
  label: string;
  action: () => void;
  icon: LucideIcon;
  color: string;
}

interface ProductHeaderProps {
  stats: StatCard[];
  quickActions: QuickAction[];
  isLoading: boolean;
  onRefresh: () => void;
}

export default function ProductHeader({
  stats,
  quickActions,
}: ProductHeaderProps) {
  const getColorClasses = (color: string) => {
    const colorMap = {
      blue: {
        bg: "bg-gradient-to-br from-blue-50 to-blue-100/50",
        text: "text-blue-600",
        border: "border-blue-200",
        glow: "shadow-blue-200/30",
      },
      green: {
        bg: "bg-gradient-to-br from-emerald-50 to-emerald-100/50",
        text: "text-emerald-600",
        border: "border-emerald-200",
        glow: "shadow-emerald-200/30",
      },
      purple: {
        bg: "bg-gradient-to-br from-purple-50 to-purple-100/50",
        text: "text-purple-600",
        border: "border-purple-200",
        glow: "shadow-purple-200/30",
      },
      orange: {
        bg: "bg-gradient-to-br from-orange-50 to-orange-100/50",
        text: "text-orange-600",
        border: "border-orange-200",
        glow: "shadow-orange-200/30",
      },
      red: {
        bg: "bg-gradient-to-br from-red-50 to-red-100/50",
        text: "text-red-600",
        border: "border-red-200",
        glow: "shadow-red-200/30",
      },
    } as const;

    return colorMap[color as keyof typeof colorMap] || colorMap.blue;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <motion.div
          className="p-2.5 bg-gradient-to-br from-purple-500/20 to-indigo-500/20 backdrop-blur-sm rounded-xl border border-purple-400/20"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
        >
          <PackageSearch color="indigo" />
        </motion.div>
        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-900 via-purple-800 to-indigo-900 bg-clip-text text-transparent">
            Manajemen Produk
          </h2>
          <p className="text-gray-600 text-sm mt-1">
            Halaman untuk mengelola produk dan layanan kamu
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <motion.div
        className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        {stats.map((stat, index) => {
          const colors = getColorClasses(stat.color);
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              <Card
                className={`${colors.bg} backdrop-blur-xl border ${colors.border} hover:bg-white/70 transition-all duration-300 shadow-lg hover:shadow-xl ${colors.glow}`}
              >
                <CardContent className="p-4 sm:p-5 md:p-6">
                  <div className="flex flex-col lg:flex-row items-center lg:items-start space-y-2 lg:space-y-0 lg:space-x-3 text-center lg:text-left">
                    <div
                      className={`w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl ${colors.bg} flex items-center justify-center border ${colors.border} shadow-sm flex-shrink-0`}
                    >
                      <stat.icon
                        className={`w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 ${colors.text}`}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-gray-600 text-sm sm:text-base font-medium leading-tight">
                        {stat.label}
                      </p>
                      <p
                        className={`text-xl sm:text-2xl md:text-3xl font-bold ${colors.text} tracking-tight`}
                      >
                        {stat.value.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        className="flex flex-wrap gap-2 sm:gap-3 md:gap-4 justify-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        {quickActions.map((action, index) => {
          const colors = getColorClasses(action.color);
          return (
            <motion.div
              key={action.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                onClick={action.action}
                className={`${colors.bg} ${colors.text} border ${colors.border} hover:bg-white/50 backdrop-blur-xl shadow-md hover:shadow-lg transition-all duration-300 px-3 py-2 sm:px-4 sm:py-2 md:px-6 md:py-3 rounded-lg sm:rounded-xl font-medium text-xs sm:text-sm md:text-base`}
                variant="ghost"
              >
                <action.icon className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">{action.label}</span>
                <span className="sm:hidden">
                  {action.label.split(" ")[1] || action.label}
                </span>
              </Button>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
