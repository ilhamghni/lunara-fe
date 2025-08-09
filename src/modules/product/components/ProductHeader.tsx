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
            Laporan Keuangan
          </h2>
          <p className="text-gray-600 text-sm mt-1">
            Halaman untuk mengelola laporan keuangan kamu
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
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
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div
                      className={`w-14 h-14 rounded-2xl ${colors.bg} flex items-center justify-center border ${colors.border} shadow-sm`}
                    >
                      <stat.icon className={`w-7 h-7 ${colors.text}`} />
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm font-medium">
                        {stat.label}
                      </p>
                      <p
                        className={`text-3xl font-bold ${colors.text} tracking-tight`}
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
        className="flex flex-wrap gap-4 justify-center"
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
                className={`${colors.bg} ${colors.text} border ${colors.border} hover:bg-white/50 backdrop-blur-xl shadow-md hover:shadow-lg transition-all duration-300 px-6 py-3 rounded-xl font-medium`}
                variant="ghost"
              >
                <action.icon className="w-5 h-5 mr-2" />
                {action.label}
              </Button>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
