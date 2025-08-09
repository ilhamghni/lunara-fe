"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  Zap,
  TrendingUp,
  DollarSign,
  PieChart,
  BarChart3,
  Calculator,
  CreditCard,
  Wallet,
  Target,
  LineChart,
  AreaChart,
  Activity,
  ChartBar,
} from "lucide-react";


import logoIconOnly from "@/modules/ui/assets/svg/lunara_icon_color.svg";

import Image from "next/image";

const HeroSection: React.FC = () => {
  const isMobile = useIsMobile();

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-0 overflow-hidden">
      {/* Content - Very high z-index to be above moon */}
      <div className="relative z-[100] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-8 relative z-[101] w-full"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#1E003E]/50 to-[#2E4A9E]/50 backdrop-blur-xl border border-[#FF4FD8]/30 rounded-full px-6 py-3"
          >
            <Image src={logoIconOnly} alt="Logo" className="w-4 h-4" />
            <span className="text-[#EDEDF5] text-sm font-medium">
              Kecerdasan Finansial Bertenaga AI
            </span>
          </motion.div>

          {/* Main Title */}
          <div className="space-y-6">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-4xl sm:text-5xl lg:text-7xl font-bold text-[#EDEDF5] leading-tight"
            >
              <span className="bg-gradient-to-r from-[#FF4FD8] via-[#EDEDF5] to-[#2E4A9E] bg-clip-text text-transparent">
                Transformasi Keuangan
              </span>
              <br />
              <span className="text-[#EDEDF5]">Usaha dengan AI</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="text-lg sm:text-xl text-[#EDEDF5]/80 max-w-4xl mx-auto leading-relaxed"
            >
              Platform{" "}
              <span className="text-[#FF4FD8] font-bold">Pendamping Usaha</span>{" "}
              berbasis AI, dibuat khusus untuk UMKM Indonesia. Bantu catat
              otomatis, hitung keuangan, dan kasih saran usaha, semua dalam satu
              aplikasi.
            </motion.p>
          </div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8"
          >
            <Link
              href="/auth/register"
              className="group relative px-8 py-4 bg-gradient-to-r from-[#FF4FD8] to-[#2E4A9E] text-[#EDEDF5] font-semibold rounded-xl shadow-lg shadow-[#FF4FD8]/25 hover:shadow-xl hover:shadow-[#FF4FD8]/40 transition-all duration-300 hover:scale-105 overflow-hidden"
            >
              <span className="relative z-10">Daftar Gratis</span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#2E4A9E] to-[#FF4FD8] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Link>

            <Link
              href="#target-audiens"
              className="group px-8 py-4 bg-[#08010D]/50 backdrop-blur-xl border border-[#FF4FD8]/30 text-[#EDEDF5] font-semibold rounded-xl hover:bg-[#08010D]/70 hover:border-[#FF4FD8]/50 transition-all duration-300 hover:scale-105"
            >
              Pelajari Lebih Lanjut
            </Link>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 text-[#EDEDF5]/80 pt-8 relative z-50"
          >
            <div className="flex items-center space-x-2 bg-[#08010D]/60 backdrop-blur-sm px-4 py-2 rounded-full border border-[#FF4FD8]/20">
              <div className="w-3 h-3 bg-gradient-to-r from-[#784fff] to-[#2E4A9E] rounded-full"></div>
              <span className="text-sm font-medium text-[#EDEDF5]">Mudah</span>
            </div>
            <div className="flex items-center space-x-2 bg-[#08010D]/60 backdrop-blur-sm px-4 py-2 rounded-full border border-[#FF4FD8]/20">
              <div className="w-3 h-3 bg-gradient-to-r from-[#FF4FD8] to-[#2E4A9E] rounded-full"></div>
              <span className="text-sm font-medium text-[#EDEDF5]">
                Intuitif
              </span>
            </div>
            <div className="flex items-center space-x-2 bg-[#08010D]/60 backdrop-blur-sm px-4 py-2 rounded-full border border-[#FF4FD8]/20">
              <div className="w-3 h-3 bg-gradient-to-r from-[#359aff] to-[#2E4A9E] rounded-full"></div>
              <span className="text-sm font-medium text-[#EDEDF5]">
                Dukungan Bahasa Indonesia
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* Floating Financial Elements - Optimized for mobile */}
        <div className="absolute inset-0 z-[-100] overflow-hidden">
          {/* Only show essential floating elements on mobile, with reduced animations */}
          {isMobile ? (
            // Mobile version - static or minimal animation
            <>
              <div className="absolute top-[5%] left-[2%] w-12 h-12 bg-gradient-to-r from-[#FF4FD8]/15 to-[#2E4A9E]/15 backdrop-blur-sm border border-[#FF4FD8]/20 rounded-full flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-[#FF4FD8]" />
              </div>
              <div className="absolute top-[3%] right-[1%] w-14 h-14 bg-gradient-to-r from-[#2E4A9E]/15 to-[#FF4FD8]/15 backdrop-blur-sm border border-[#2E4A9E]/20 rounded-full flex items-center justify-center">
                <PieChart className="w-7 h-7 text-[#2E4A9E]" />
              </div>
              <div className="absolute bottom-[25%] left-[4%] w-12 h-12 bg-gradient-to-r from-[#f59e0b]/15 to-[#d97706]/15 backdrop-blur-sm border border-[#f59e0b]/20 rounded-xl flex items-center justify-center">
                <AreaChart className="w-6 h-6 text-[#f59e0b]" />
              </div>
              <div className="absolute bottom-[20%] right-[7%] w-12 h-12 bg-gradient-to-r from-[#8b5cf6]/15 to-[#7c3aed]/15 backdrop-blur-sm border border-[#8b5cf6]/20 rounded-xl flex items-center justify-center">
                <ChartBar className="w-6 h-6 text-[#8b5cf6]" />
              </div>
            </>
          ) : (
            // Desktop version - full animations
            <>
              {/* Original Financial Icon Orbs */}
              <motion.div
                animate={{
                  y: [0, -30, 0],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute top-[5%] left-[2%] w-16 h-16 bg-gradient-to-r from-[#FF4FD8]/20 to-[#2E4A9E]/20 backdrop-blur-sm border border-[#FF4FD8]/30 rounded-full flex items-center justify-center"
              >
                <DollarSign className="w-8 h-8 text-[#FF4FD8]" />
              </motion.div>

              <motion.div
                animate={{
                  y: [0, 40, 0],
                  rotate: [360, 180, 0],
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
                className="absolute top-[3%] right-[1%] w-20 h-20 bg-gradient-to-r from-[#2E4A9E]/20 to-[#FF4FD8]/20 backdrop-blur-sm border border-[#2E4A9E]/30 rounded-full flex items-center justify-center"
              >
                <PieChart className="w-10 h-10 text-[#2E4A9E]" />
              </motion.div>

              {/* Analytics Line Chart - Left Side */}
              <motion.div
                animate={{
                  y: [0, -40, 0],
                  rotate: [0, 15, 0],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 12,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
                className="absolute top-[25%] left-[5%] w-20 h-20 bg-gradient-to-r from-[#3b82f6]/20 to-[#1d4ed8]/20 backdrop-blur-sm border border-[#3b82f6]/40 rounded-xl flex items-center justify-center shadow-lg shadow-[#3b82f6]/25"
              >
                <LineChart className="w-10 h-10 text-[#3b82f6]" />
              </motion.div>

              {/* Growth Activity Chart - Right Side */}
              <motion.div
                animate={{
                  y: [0, 35, 0],
                  rotate: [0, -20, 0],
                  scale: [1, 1.15, 1],
                }}
                transition={{
                  duration: 14,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 2,
                }}
                className="absolute top-[35%] right-[6%] w-18 h-18 bg-gradient-to-r from-[#10b981]/20 to-[#059669]/20 backdrop-blur-sm border border-[#10b981]/40 rounded-xl flex items-center justify-center shadow-lg shadow-[#10b981]/25"
              >
                <Activity className="w-9 h-9 text-[#10b981]" />
              </motion.div>

              {/* Performance Area Chart - Left Bottom */}
              <motion.div
                animate={{
                  x: [0, 25, 0],
                  y: [0, -30, 0],
                  rotate: [0, 10, 0],
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 3,
                }}
                className="absolute bottom-[25%] left-[4%] w-16 h-16 bg-gradient-to-r from-[#f59e0b]/20 to-[#d97706]/20 backdrop-blur-sm border border-[#f59e0b]/40 rounded-xl flex items-center justify-center shadow-lg shadow-[#f59e0b]/25"
              >
                <AreaChart className="w-8 h-8 text-[#f59e0b]" />
              </motion.div>

              {/* Data Bar Chart - Right Bottom */}
              <motion.div
                animate={{
                  x: [0, -20, 0],
                  y: [0, 25, 0],
                  rotate: [0, -25, 0],
                }}
                transition={{
                  duration: 13,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 4,
                }}
                className="absolute bottom-[20%] right-[7%] w-17 h-17 bg-gradient-to-r from-[#8b5cf6]/20 to-[#7c3aed]/20 backdrop-blur-sm border border-[#8b5cf6]/40 rounded-xl flex items-center justify-center shadow-lg shadow-[#8b5cf6]/25"
              >
                <ChartBar className="w-8 h-8 text-[#8b5cf6]" />
              </motion.div>

              {/* Mini Chart Data Points */}
              <motion.div
                animate={{
                  opacity: [0.5, 1, 0.5],
                  scale: [0.8, 1.2, 0.8],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute top-[20%] left-[15%] w-8 h-8 bg-gradient-to-r from-[#3b82f6] to-[#1d4ed8] rounded-lg flex items-center justify-center"
              >
                <div className="w-3 h-3 bg-white rounded-sm" />
              </motion.div>

              <motion.div
                animate={{
                  opacity: [0.3, 0.8, 0.3],
                  scale: [1, 0.7, 1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1.5,
                }}
                className="absolute top-[60%] right-[12%] w-6 h-6 bg-gradient-to-r from-[#10b981] to-[#059669] rounded-full"
              />

              {/* Continue with other original financial elements */}
              <motion.div
                animate={{
                  x: [0, 25, 0],
                  y: [0, -20, 0],
                  rotate: [0, -90, 0],
                }}
                transition={{
                  duration: 12,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 2,
                }}
                className="absolute top-[55%] left-[0.5%] w-14 h-14 bg-gradient-to-r from-[#FF4FD8]/25 to-[#1E003E]/25 backdrop-blur-sm border border-[#FF4FD8]/20 rounded-full flex items-center justify-center"
              >
                <BarChart3 className="w-7 h-7 text-[#FF4FD8]" />
              </motion.div>

              <motion.div
                animate={{
                  y: [0, 35, 0],
                  x: [0, 15, 0],
                  rotate: [0, 45, 0],
                }}
                transition={{
                  duration: 11,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 3,
                }}
                className="absolute bottom-[2%] right-[1%] w-16 h-16 bg-gradient-to-r from-[#FF4FD8]/20 to-[#2E4A9E]/20 backdrop-blur-sm border border-[#FF4FD8]/25 rounded-full flex items-center justify-center"
              >
                <CreditCard className="w-8 h-8 text-[#FF4FD8]" />
              </motion.div>

              <motion.div
                animate={{
                  x: [0, 20, 0],
                  y: [0, -35, 0],
                  rotate: [360, 180, 360],
                }}
                transition={{
                  duration: 13,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1.5,
                }}
                className="absolute bottom-[4%] left-[2%] w-15 h-15 bg-gradient-to-r from-[#1E003E]/25 to-[#FF4FD8]/25 backdrop-blur-sm border border-[#2E4A9E]/20 rounded-full flex items-center justify-center p-1"
              >
                <Wallet className="w-7 h-7 text-[#2E4A9E]" />
              </motion.div>

              <motion.div
                animate={{
                  y: [0, -25, 0],
                  x: [0, -20, 0],
                  rotate: [0, 135, 0],
                }}
                transition={{
                  duration: 7,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 4,
                }}
                className="absolute bottom-[1%] left-[45%] w-17 h-17 bg-gradient-to-r from-[#2E4A9E]/20 to-[#FF4FD8]/20 backdrop-blur-sm border border-[#FF4FD8]/30 rounded-full flex items-center justify-center p-1"
              >
                <Target className="w-8 h-8 text-[#FF4FD8]" />
              </motion.div>

              <motion.div
                animate={{
                  x: [0, 15, 0],
                  y: [0, 20, 0],
                  rotate: [0, -45, 0],
                }}
                transition={{
                  duration: 14,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 2.5,
                }}
                className="absolute top-[1%] left-[45%] w-12 h-12 bg-gradient-to-r from-[#FF4FD8]/15 to-[#2E4A9E]/15 backdrop-blur-sm border border-[#FF4FD8]/25 rounded-full flex items-center justify-center"
              >
                <TrendingUp className="w-6 h-6 text-[#FF4FD8]" />
              </motion.div>

              <motion.div
                animate={{
                  x: [0, -18, 0],
                  y: [0, 15, 0],
                  rotate: [0, 90, 0],
                }}
                transition={{
                  duration: 16,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 3.5,
                }}
                className="absolute top-[8%] left-[8%] w-13 h-13 bg-gradient-to-r from-[#2E4A9E]/15 to-[#1E003E]/15 backdrop-blur-sm border border-[#2E4A9E]/25 rounded-full flex items-center justify-center"
              >
                <Zap className="w-6 h-6 text-[#2E4A9E]" />
              </motion.div>

              <motion.div
                animate={{
                  x: [0, 12, 0],
                  y: [0, -18, 0],
                  rotate: [0, -60, 0],
                }}
                transition={{
                  duration: 11,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 5,
                }}
                className="absolute top-[12%] right-[8%] w-14 h-14 bg-gradient-to-r from-[#FF4FD8]/15 to-[#2E4A9E]/15 backdrop-blur-sm border border-[#FF4FD8]/25 rounded-full flex items-center justify-center"
              >
                <Calculator className="w-7 h-7 text-[#FF4FD8]" />
              </motion.div>
            </>
          )}
        </div>
      </div>

      {/* Hero Background Effects - Optimized for mobile */}
      <div className="absolute inset-0 z-0">
        {/* Central gradient orb */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: isMobile ? 0.2 : 0.3 }}
          transition={{ duration: 2, delay: 0.5 }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-[#FF4FD8]/30 to-[#2E4A9E]/30 rounded-full blur-3xl"
        />

        {/* Rotating orbital rings - disabled on mobile for performance */}
        {!isMobile && (
          <>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[min(600px,90vw)] h-[min(600px,90vw)] border border-[#FF4FD8]/10 rounded-full"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[min(800px,95vw)] h-[min(800px,95vw)] border border-[#2E4A9E]/10 rounded-full"
            />
          </>
        )}
      </div>
    </section>
  );
};

export default HeroSection;
