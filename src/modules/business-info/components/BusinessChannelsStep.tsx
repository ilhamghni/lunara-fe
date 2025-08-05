"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SALES_CHANNELS } from "../types";

interface ChannelsStepProps {
  businessName: string;
  value: string[];
  onChange: (value: string[]) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function ChannelsStep({
  businessName,
  value,
  onChange,
  onNext,
  onBack,
}: ChannelsStepProps) {
  const handleToggle = (channel: string) => {
    const newValue = value.includes(channel)
      ? value.filter((c) => c !== channel)
      : [...value, channel];
    onChange(newValue);
  };

  const handleNext = () => {
    if (value.length > 0) {
      onNext();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen flex items-center justify-center p-6"
    >
      <Card className="w-full max-w-2xl bg-gradient-to-br from-slate-900/90 to-blue-900/90 border-blue-500/20">
        <CardHeader className="text-center pb-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <CardTitle className="text-3xl font-bold text-white mb-2">
              Melalui saluran apa saja{" "}
              <span className="text-blue-400">{businessName}</span> menjual
              produknya?
            </CardTitle>
            <p className="text-gray-300">
              Pilih semua saluran penjualan yang Anda gunakan
            </p>
          </motion.div>
        </CardHeader>

        <CardContent className="space-y-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {SALES_CHANNELS.map((channel, index) => (
              <motion.div
                key={channel}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className={`p-4 rounded-lg border-2 transition-all duration-300 cursor-pointer hover:scale-[1.02] ${
                  value.includes(channel)
                    ? "border-blue-500 bg-blue-500/20"
                    : "border-white/20 bg-white/5 hover:border-blue-400 hover:bg-blue-400/10"
                }`}
                onClick={() => handleToggle(channel)}
              >
                <div className="flex items-center space-x-3">
                  <Checkbox
                    id={`channel-${channel}`}
                    checked={value.includes(channel)}
                    onChange={() => {}}
                    className="data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
                  />
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-xl">{getChannelIcon(channel)}</span>
                      <Label
                        htmlFor={`channel-${channel}`}
                        className="text-white font-medium cursor-pointer"
                      >
                        {channel}
                      </Label>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">
                      {getChannelDescription(channel)}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-center"
          >
            <p className="text-sm text-gray-400">
              {value.length === 0
                ? "Pilih minimal satu saluran penjualan"
                : `${value.length} saluran dipilih`}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex justify-between pt-4"
          >
            <Button
              type="button"
              variant="outline"
              onClick={onBack}
              className="flex items-center gap-2 border-white/20 text-white hover:bg-white/10 bg-transparent"
            >
              <ArrowLeft className="w-4 h-4" />
              Kembali
            </Button>

            <Button
              onClick={handleNext}
              disabled={value.length === 0}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50"
            >
              Lanjut
              <ArrowRight className="w-4 h-4" />
            </Button>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function getChannelIcon(channel: string): string {
  const icons: { [key: string]: string } = {
    "Toko Fisik": "🏪",
    Website: "🌐",
    Marketplace: "🛒",
    "Media Sosial": "📱",
    "Aplikasi Mobile": "📲",
    Telepon: "📞",
    Email: "📧",
    "Direct Sales": "🤝",
  };
  return icons[channel] || "📦";
}

function getChannelDescription(channel: string): string {
  const descriptions: { [key: string]: string } = {
    "Toko Fisik": "Penjualan langsung di lokasi toko",
    Website: "Website e-commerce milik sendiri",
    Marketplace: "Tokopedia, Shopee, Bukalapak, dll",
    "Media Sosial": "Instagram, Facebook, TikTok, WhatsApp",
    "Aplikasi Mobile": "Aplikasi mobile khusus bisnis",
    Telepon: "Penjualan melalui telepon",
    Email: "Penjualan melalui email marketing",
    "Direct Sales": "Penjualan langsung ke klien",
  };
  return descriptions[channel] || "";
}
