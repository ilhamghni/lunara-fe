"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { RotateCcw, LucideIcon } from "lucide-react";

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
  isLoading,
  onRefresh,
}: ProductHeaderProps) {
  const getColorClasses = (color: string) => {
    const colorMap = {
      blue: {
        bg: "bg-gradient-to-br from-blue-500/20 to-blue-600/10",
        text: "text-blue-300",
        border: "border-blue-400/30",
        glow: "shadow-blue-500/20",
      },
      green: {
        bg: "bg-gradient-to-br from-emerald-500/20 to-emerald-600/10",
        text: "text-emerald-300",
        border: "border-emerald-400/30",
        glow: "shadow-emerald-500/20",
      },
      purple: {
        bg: "bg-gradient-to-br from-purple-500/20 to-purple-600/10",
        text: "text-purple-300",
        border: "border-purple-400/30",
        glow: "shadow-purple-500/20",
      },
      orange: {
        bg: "bg-gradient-to-br from-orange-500/20 to-orange-600/10",
        text: "text-orange-300",
        border: "border-orange-400/30",
        glow: "shadow-orange-500/20",
      },
      red: {
        bg: "bg-gradient-to-br from-red-500/20 to-red-600/10",
        text: "text-red-300",
        border: "border-red-400/30",
        glow: "shadow-red-500/20",
      },
    } as const;

    return colorMap[color as keyof typeof colorMap] || colorMap.blue;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        className="flex items-center justify-between"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent mb-2">
            Manajemen Produk
          </h1>
          <p className="text-white/70 text-lg">
            Kelola produk, kategori, dan sub kategori dengan mudah
          </p>
        </div>
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button
            onClick={onRefresh}
            disabled={isLoading}
            variant="ghost"
            className="text-white/70 hover:text-white hover:bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl px-6 py-3"
          >
            <RotateCcw
              className={`w-5 h-5 mr-2 ${isLoading ? "animate-spin" : ""}`}
            />
            Muat Ulang Data
          </Button>
        </motion.div>
      </motion.div>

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
                className={`${colors.bg} backdrop-blur-xl border ${colors.border} hover:bg-white/15 transition-all duration-300 shadow-xl hover:shadow-2xl ${colors.glow}`}
              >
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div
                      className={`w-14 h-14 rounded-2xl ${colors.bg} flex items-center justify-center border ${colors.border} shadow-lg`}
                    >
                      <stat.icon className={`w-7 h-7 ${colors.text}`} />
                    </div>
                    <div>
                      <p className="text-white/70 text-sm font-medium">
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
                className={`${colors.bg} ${colors.text} border ${colors.border} hover:bg-white/20 backdrop-blur-xl shadow-lg hover:shadow-xl transition-all duration-300 px-6 py-3 rounded-xl font-medium`}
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
