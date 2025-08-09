"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  TrendingUp,
  TrendingDown,
  Eye,
  ExternalLink,
  Bell,
  Calendar,
  DollarSign,
} from "lucide-react";
import { NotificationPanelProps } from "../types";

export default function NotificationPanel({
  profits,
  onMarkAsSeen,
  onViewAll,
  formatCurrency,
}: NotificationPanelProps) {
  // Original implementation commented out - replaced with hardcoded check-in notifications
  /*
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (profits.length === 0) {
    return (
      <Card className="w-80 bg-slate-900/95 border-slate-700/50 backdrop-blur-xl">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center text-white text-sm">
            <Bell className="w-4 h-4 mr-2" />
            Notifikasi Keuntungan
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-6">
            <Bell className="w-8 h-8 text-gray-400 mx-auto mb-2 opacity-50" />
            <p className="text-gray-400 text-sm">
              Tidak ada notifikasi keuntungan yang belum dibaca
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }
  */

  // Hardcoded check-in notifications
  const checkInNotifications = [
    {
      id: 1,
      type: "harian",
      title: "Notifikasi harian",
      description: "Waduh hari ini minus Rp75.000! Besok lebih hati-hati ya!",
      amount: -75000,
      time: "2 menit lalu",
      icon: Calendar,
      bgColor: "bg-red-500/10",
      borderColor: "border-red-500/20",
      iconBg: "bg-red-500/20",
      iconColor: "text-red-400",
      textColor: "text-red-400",
    },
    {
      id: 2,
      type: "mingguan",
      title: "Notifikasi mingguan",
      description:
        "Mantap! Net worth naik Rp500.000, 5% lebih dekat ke target kamu.",
      amount: 500000,
      time: "1 jam lalu",
      icon: TrendingUp,
      bgColor: "bg-green-500/10",
      borderColor: "border-green-500/20",
      iconBg: "bg-green-500/20",
      iconColor: "text-green-400",
      textColor: "text-green-400",
    },
    {
      id: 3,
      type: "bulanan",
      title: "Notifikasi bulanan",
      description:
        "Agak berat bulan ini, net worth turun Rp300.000. Tapi ga papa, bulan depan pasti lebih baik!",
      amount: -300000,
      time: "3 jam lalu",
      icon: DollarSign,
      bgColor: "bg-orange-500/10",
      borderColor: "border-orange-500/20",
      iconBg: "bg-orange-500/20",
      iconColor: "text-orange-400",
      textColor: "text-orange-400",
    },
  ];

  return (
    <Card className="w-80 bg-gradient-to-r from-[#8255b0] to-[#785bcf] rounded-xl backdrop-blur-xl border border-white/10">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center text-white text-sm">
            <Bell className="w-4 h-4 mr-2" />
            Notifikasi
          </CardTitle>
          <Badge variant="secondary" className="bg-blue-500/20 text-blue-300">
            {checkInNotifications.length}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-64 pr-4">
          <div className="space-y-3">
            <AnimatePresence>
              {checkInNotifications.map((notification, index) => (
                <motion.div
                  key={notification.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ delay: index * 0.1 }}
                  className="group"
                >
                  <div
                    className={`p-3 rounded-lg border transition-all duration-200 hover:scale-[1.02] ${notification.bgColor} ${notification.borderColor} hover:opacity-80`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <div
                          className={`p-1.5 rounded-full ${notification.iconBg}`}
                        >
                          <notification.icon
                            className={`w-3 h-3 ${notification.iconColor}`}
                          />
                        </div>
                        <Badge
                          variant="outline"
                          className={`text-xs border-gray-400/50 text-gray-300`}
                        >
                          {notification.type}
                        </Badge>
                      </div>
                      <button
                        onClick={() =>
                          onMarkAsSeen && onMarkAsSeen(notification.id)
                        }
                        className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-white/10"
                        title="Mark as seen"
                      >
                        <Eye className="w-3 h-3 text-gray-400" />
                      </button>
                    </div>

                    <div className="space-y-1">
                      <h4 className="text-white text-sm font-medium">
                        {notification.title}
                      </h4>

                      <div className="flex items-center space-x-2 mb-2">
                        <span
                          className={`font-semibold text-sm ${notification.textColor}`}
                        >
                          {notification.amount >= 0 ? "+" : "-"}Rp
                          {Math.abs(notification.amount).toLocaleString()}
                        </span>
                      </div>

                      <p className="text-gray-300 text-xs line-clamp-2">
                        {notification.description}
                      </p>

                      <div className="flex items-center justify-between text-xs text-gray-400 mt-2">
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-3 h-3" />
                          <span>{notification.time}</span>
                        </div>
                        <span className="text-xs text-green-400">Progress</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </ScrollArea>

        <div className="mt-4 pt-3 border-t border-slate-700/50">
          <Button
            onClick={onViewAll}
            variant="ghost"
            size="sm"
            className="w-full text-blue-400 hover:text-blue-300 hover:bg-blue-400/10"
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            Lihat Semua Notifikasi
          </Button>
        </div>
      </CardContent>
    </Card>

    /* Original profit notifications implementation commented out:
    <Card className="w-80 bg-slate-900/95 border-slate-700/50 backdrop-blur-xl">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center text-white text-sm">
            <Bell className="w-4 h-4 mr-2" />
            Notifikasi Keuntungan
          </CardTitle>
          <Badge variant="secondary" className="bg-blue-500/20 text-blue-300">
            {profits.length}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-64 pr-4">
          <div className="space-y-3">
            <AnimatePresence>
              {profits.map((profit, index) => (
                <motion.div
                  key={profit.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ delay: index * 0.1 }}
                  className="group"
                >
                  <div
                    className={`p-3 rounded-lg border transition-all duration-200 hover:scale-[1.02] ${
                      profit.amount >= 0
                        ? "bg-green-500/10 border-green-500/20 hover:bg-green-500/15"
                        : "bg-red-500/10 border-red-500/20 hover:bg-red-500/15"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <div
                          className={`p-1.5 rounded-full ${
                            profit.amount >= 0
                              ? "bg-green-500/20"
                              : "bg-red-500/20"
                          }`}
                        >
                          {profit.amount >= 0 ? (
                            <TrendingUp className="w-3 h-3 text-green-400" />
                          ) : (
                            <TrendingDown className="w-3 h-3 text-red-400" />
                          )}
                        </div>
                        <Badge
                          variant="outline"
                          className={`text-xs ${
                            profit.type === "auto"
                              ? "border-purple-400/50 text-purple-300"
                              : "border-blue-400/50 text-blue-300"
                          }`}
                        >
                          {profit.type}
                        </Badge>
                      </div>
                      <button
                        onClick={() => onMarkAsSeen(profit.id)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-white/10"
                        title="Tandai sudah dilihat"
                      >
                        <Eye className="w-3 h-3 text-gray-400" />
                      </button>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <DollarSign className="w-3 h-3 text-gray-400" />
                        <span
                          className={`font-semibold text-sm ${
                            profit.amount >= 0
                              ? "text-green-400"
                              : "text-red-400"
                          }`}
                        >
                          {formatCurrency(Math.abs(profit.amount))}
                        </span>
                      </div>

                      <p className="text-gray-300 text-xs line-clamp-2">
                        {profit.description}
                      </p>

                      <div className="flex items-center justify-between text-xs text-gray-400 mt-2">
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-3 h-3" />
                          <span>{formatDate(profit.created_at)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </ScrollArea>

        <div className="mt-4 pt-3 border-t border-slate-700/50">
          <Button
            onClick={onViewAll}
            variant="ghost"
            size="sm"
            className="w-full text-blue-400 hover:text-blue-300 hover:bg-blue-400/10"
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            Lihat Semua Keuntungan
          </Button>
        </div>
      </CardContent>
    </Card>
    */
  );
}
