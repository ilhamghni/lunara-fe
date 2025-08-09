"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  LineChart,
  AreaChart,
  ChartBar,
  PieChart,
  TrendingDown,
  Activity,
  CheckCircle,
  XCircle,
  AlertTriangle,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useIsMobile } from "@/hooks/use-mobile";

const ProblemSolutionSection: React.FC = () => {
  const router = useRouter();
  const isMobile = useIsMobile();

  const problems = [
    {
      icon: XCircle,
      title: "Data Keuangan Tersebar",
      description:
        "Pencatatan manual di berbagai file Excel dan buku, sulit untuk mendapatkan gambaran utuh",
      severity: "high",
    },
    {
      icon: AlertTriangle,
      title: "Analisis Terbatas",
      description:
        "Kesulitan memahami tren usaha dan membuat keputusan berdasarkan data historis",
      severity: "medium",
    },
    {
      icon: TrendingDown,
      title: "Laporan Tidak Real-time",
      description:
        "Membutuhkan waktu berhari-hari untuk menyusun laporan keuangan yang akurat",
      severity: "high",
    },
    {
      icon: AlertTriangle,
      title: "Prediksi Cash Flow",
      description:
        "Sulit memprediksi arus kas masa depan untuk perencanaan usaha",
      severity: "medium",
    },
  ];

  const solutions = [
    {
      icon: LineChart,
      title: "Dashboard Terpusat",
      description:
        "Semua data keuangan terintegrasi dalam satu platform dengan visualisasi real-time",
      color: "from-[#3b82f6] to-[#1d4ed8]",
      chartType: "line",
    },
    {
      icon: AreaChart,
      title: "Analitik AI Cerdas",
      description:
        "AI menganalisis pola usaha dan memberikan insights untuk optimasi keuangan",
      color: "from-[#10b981] to-[#059669]",
      chartType: "area",
    },
    {
      icon: ChartBar,
      title: "Laporan Otomatis",
      description:
        "Laporan keuangan tergenerate otomatis dengan akurasi tinggi setiap saat",
      color: "from-[#f59e0b] to-[#d97706]",
      chartType: "bar",
    },
    {
      icon: PieChart,
      title: "Prediksi Berbasis AI",
      description:
        "Model AI memprediksi cash flow dan memberikan rekomendasi strategis",
      color: "from-[#8b5cf6] to-[#7c3aed]",
      chartType: "pie",
    },
  ];

  const renderMiniChart = (type: string, color: string) => {
    switch (type) {
      case "line":
        return (
          <svg className="w-full h-full" viewBox="0 0 100 40">
            <defs>
              <linearGradient
                id={`line-gradient-${color}`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#1d4ed8" />
              </linearGradient>
            </defs>
            <polyline
              fill="none"
              stroke={`url(#line-gradient-${color})`}
              strokeWidth="2"
              points="5,35 20,25 35,30 50,15 65,20 80,10 95,5"
            />
            {[5, 20, 35, 50, 65, 80, 95].map((x, i) => {
              const y = [35, 25, 30, 15, 20, 10, 5][i];
              return (
                <motion.circle
                  key={i}
                  cx={x}
                  cy={y}
                  r="2"
                  fill="#3b82f6"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.1, duration: 0.3 }}
                />
              );
            })}
          </svg>
        );

      case "area":
        return (
          <svg className="w-full h-full" viewBox="0 0 100 40">
            <defs>
              <linearGradient
                id={`area-gradient-${color}`}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0.1" />
              </linearGradient>
            </defs>
            <path
              d="M5,35 L20,25 L35,30 L50,15 L65,20 L80,10 L95,5 L95,40 L5,40 Z"
              fill={`url(#area-gradient-${color})`}
              stroke="#10b981"
              strokeWidth="1"
            />
          </svg>
        );

      case "bar":
        return (
          <svg className="w-full h-full" viewBox="0 0 100 40">
            {[10, 22, 34, 46, 58, 70, 82, 94].map((x, i) => {
              const height = [15, 25, 10, 30, 18, 28, 22, 32][i];
              return (
                <motion.rect
                  key={i}
                  x={x}
                  y={40 - height}
                  width="8"
                  height={height}
                  fill="#f59e0b"
                  rx="2"
                  initial={{ height: 0, y: 40 }}
                  animate={{ height, y: 40 - height }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                />
              );
            })}
          </svg>
        );

      case "pie":
        return (
          <svg className="w-full h-full" viewBox="0 0 40 40">
            <circle
              cx="20"
              cy="20"
              r="15"
              fill="none"
              stroke="#8b5cf6"
              strokeWidth="10"
              strokeDasharray="23.5 70.5"
              strokeDashoffset="0"
              transform="rotate(-90 20 20)"
            />
            <circle
              cx="20"
              cy="20"
              r="15"
              fill="none"
              stroke="#a855f7"
              strokeWidth="10"
              strokeDasharray="18.8 75.2"
              strokeDashoffset="-23.5"
              transform="rotate(-90 20 20)"
            />
            <circle
              cx="20"
              cy="20"
              r="15"
              fill="none"
              stroke="#c084fc"
              strokeWidth="10"
              strokeDasharray="12.6 81.4"
              strokeDashoffset="-42.3"
              transform="rotate(-90 20 20)"
            />
          </svg>
        );

      default:
        return null;
    }
  };

  return (
    <section
      id="solusi"
      className="relative py-20 bg-gradient-to-b from-[#1E003E] via-[#08010D]/80 to-transparent overflow-x-hidden"
    >
      {/* Background Effects - optimized for mobile */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Nebula effects - reduced animations on mobile */}
        <motion.div
          className="absolute top-40 left-10 w-80 h-80 bg-gradient-to-r from-[#FF4FD8]/15 to-[#2E4A9E]/15 rounded-full blur-3xl"
          animate={
            isMobile
              ? {}
              : {
                  x: [0, -20, 0],
                  y: [0, 10, 0],
                  scale: [1, 0.9, 1],
                }
          }
          transition={{
            duration: isMobile ? 15 : 10,
            repeat: isMobile ? 3 : Infinity,
            ease: "easeOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-[#2E4A9E]/20 to-[#FF4FD8]/20 rounded-full blur-3xl"
          animate={
            isMobile
              ? {}
              : {
                  x: [0, 25, 0],
                  y: [0, -15, 0],
                  scale: [1, 1.1, 1],
                }
          }
          transition={{
            duration: isMobile ? 12 : 8,
            repeat: isMobile ? 3 : Infinity,
            ease: "easeOut",
          }}
        />

        {/* Floating stars - optimized count and animation for mobile */}
        {[...Array(isMobile ? 3 : 10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#EDEDF5] rounded-full"
            style={{
              left: `${Math.max(5, Math.min(95, Math.random() * 90 + 5))}%`,
              top: `${Math.max(5, Math.min(95, Math.random() * 90 + 5))}%`,
            }}
            animate={
              isMobile
                ? {
                    opacity: [0.2, 0.6, 0.2],
                  }
                : {
                    opacity: [0.3, 1, 0.3],
                    scale: [0.5, 1, 0.5],
                  }
            }
            transition={{
              duration: isMobile ? 4 : Math.random() * 3 + 2,
              repeat: isMobile ? 2 : Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: isMobile ? 0.5 : 0.8,
            ease: "easeOut",
          }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{
              duration: isMobile ? 0.4 : 0.6,
              ease: "easeOut",
            }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#1E003E]/50 to-[#2E4A9E]/50 backdrop-blur-xl border border-[#FF4FD8]/30 rounded-full px-6 py-3 mb-6"
          >
            <Activity className="w-4 h-4 text-[#FF4FD8]" />
            <span className="text-[#EDEDF5] text-sm font-medium">
              Solusi Cerdas untuk Masalah Nyata
            </span>
          </motion.div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#EDEDF5] mb-6">
            Bagaimana{" "}
            <span className="bg-gradient-to-r from-[#FF4FD8] to-[#2E4A9E] bg-clip-text text-transparent">
              LUNARA
            </span>{" "}
            Menyelesaikan Masalah
          </h2>
          <p className="text-xl text-[#EDEDF5]/80 max-w-3xl mx-auto">
            Dari data yang tersebar dan analisis manual menuju insight usaha
            yang cerdas dan otomatis
          </p>
        </motion.div>

        {/* Problems Section */}
        <motion.div
          initial={{ opacity: 0, x: isMobile ? 0 : -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{
            duration: isMobile ? 0.5 : 0.8,
            ease: "easeOut",
          }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h3 className="text-2xl font-bold text-[#EDEDF5] mb-8 flex items-center">
            <XCircle className="w-6 h-6 text-red-400 mr-3" />
            Tantangan UMKM Saat Ini
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {problems.map((problem, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: isMobile ? 10 : 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: isMobile ? 0.4 : 0.6,
                  delay: isMobile ? index * 0.05 : index * 0.1,
                  ease: "easeOut",
                }}
                viewport={{ once: true }}
                className="bg-gradient-to-r from-red-500/10 to-red-600/10 backdrop-blur-sm border border-red-500/20 rounded-xl p-6 hover:border-red-500/40 transition-all duration-300"
              >
                <div className="flex items-start space-x-4">
                  <div
                    className={`p-3 rounded-lg ${
                      problem.severity === "high"
                        ? "bg-red-500/20 border border-red-500/30"
                        : "bg-orange-500/20 border border-orange-500/30"
                    }`}
                  >
                    <problem.icon
                      className={`w-6 h-6 ${
                        problem.severity === "high"
                          ? "text-red-400"
                          : "text-orange-400"
                      }`}
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-[#EDEDF5] mb-2">
                      {problem.title}
                    </h4>
                    <p className="text-[#EDEDF5]/70">{problem.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Solutions Section */}
        <motion.div
          initial={{ opacity: 0, x: isMobile ? 0 : 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{
            duration: isMobile ? 0.5 : 0.8,
            ease: "easeOut",
          }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-[#EDEDF5] mb-8 flex items-center">
            <CheckCircle className="w-6 h-6 text-green-400 mr-3" />
            Solusi LUNARA dengan AI
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {solutions.map((solution, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: isMobile ? 10 : 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: isMobile ? 0.4 : 0.6,
                  delay: isMobile ? index * 0.05 : index * 0.1,
                  ease: "easeOut",
                }}
                viewport={{ once: true }}
                className="group bg-gradient-to-r from-[#08010D]/80 to-[#0f0816]/80 backdrop-blur-sm border border-[#FF4FD8]/20 rounded-xl p-6 hover:border-[#FF4FD8]/40 hover:bg-gradient-to-r hover:from-[#1E003E]/20 hover:to-[#2E4A9E]/20 transition-all duration-300"
              >
                <div className="flex items-start space-x-4">
                  <div
                    className={`p-3 rounded-lg bg-gradient-to-r ${solution.color} bg-opacity-20 border border-white/10`}
                  >
                    <solution.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-[#EDEDF5] mb-2">
                      {solution.title}
                    </h4>
                    <p className="text-[#EDEDF5]/70 mb-4">
                      {solution.description}
                    </p>

                    {/* Image Placeholder */}
                    {/* <div className="relative mb-4 bg-gradient-to-r from-[#1E003E]/30 to-[#2E4A9E]/30 backdrop-blur-sm border border-[#FF4FD8]/10 rounded-lg p-4 h-20 flex items-center justify-center group-hover:border-[#FF4FD8]/20 transition-all duration-300">
                      <div className="flex items-center space-x-2">
                        <div className="w-5 h-5 rounded border border-[#FF4FD8]/30 bg-[#FF4FD8]/10 flex items-center justify-center">
                          <div className="w-2 h-2 bg-[#FF4FD8]/60 rounded-sm" />
                        </div>
                        <span className="text-xs text-[#EDEDF5]/50">
                          {solution.chartType}-chart-illustration.jpg
                        </span>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-r from-[#FF4FD8]/5 to-[#2E4A9E]/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div> */}

                    {/* Interactive Chart Illustration */}
                    <motion.div
                      initial={{ opacity: 0, scale: isMobile ? 0.9 : 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{
                        duration: isMobile ? 0.4 : 0.6,
                        delay: isMobile ? 0.1 : 0.3,
                        ease: "easeOut",
                      }}
                      viewport={{ once: true }}
                      className="bg-gradient-to-r from-[#08010D]/60 to-[#0f0816]/60 backdrop-blur-sm border border-white/5 rounded-lg p-4 h-24 group-hover:border-white/10 transition-all duration-300"
                    >
                      {renderMiniChart(solution.chartType, solution.color)}
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        {/* <motion.div
          initial={{ opacity: 0, y: isMobile ? 15 : 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: isMobile ? 0.5 : 0.8,
            ease: "easeOut",
          }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-lg text-[#EDEDF5]/80 mb-8">
            Mulai transformasi digital usaha Anda hari ini
          </p>
          <motion.button
            whileHover={isMobile ? {} : { scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => router.push("/auth/register")}
            className="px-8 py-4 bg-gradient-to-r from-[#FF4FD8] to-[#2E4A9E] text-[#EDEDF5] font-semibold rounded-xl shadow-lg shadow-[#FF4FD8]/25 hover:shadow-xl hover:shadow-[#FF4FD8]/40 transition-all duration-300"
          >
            Daftar Sekarang
          </motion.button>
        </motion.div> */}
      </div>
    </section>
  );
};

export default ProblemSolutionSection;
