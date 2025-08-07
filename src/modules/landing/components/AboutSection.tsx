"use client";

import React from "react";
import { motion } from "framer-motion";
import { Zap, Brain, Shield, TrendingUp, Users, Clock } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

const AboutSection: React.FC = () => {
  const isMobile = useIsMobile();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const,
      },
    },
  };

  const features = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Otomatisasi Cerdas",
      description:
        "Pencatatan transaksi bertenaga AI yang belajar dari pola bisnis Anda untuk otomatisasi yang akurat.",
      gradient: "from-[#FF4FD8] to-[#2E4A9E]",
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "Analitik Pintar",
      description:
        "Wawasan keuangan mendalam dengan analitik prediktif yang disesuaikan untuk UKM Indonesia.",
      gradient: "from-[#2E4A9E] to-[#FF4FD8]",
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Aman & Terpercaya",
      description:
        "Keamanan setara perbankan dengan kepatuhan penuh terhadap regulasi keuangan Indonesia.",
      gradient: "from-[#FF4FD8] to-[#1E003E]",
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Wawasan Pertumbuhan",
      description:
        "Rekomendasi strategis dan peluang pertumbuhan yang didukung algoritma pembelajaran mesin.",
      gradient: "from-[#2E4A9E] to-[#1E003E]",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Kolaborasi Tim",
      description:
        "Akses multi-pengguna dengan kontrol peran untuk manajemen keuangan tim yang seamless.",
      gradient: "from-[#1E003E] to-[#FF4FD8]",
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Monitoring Real-time",
      description:
        "Dashboard langsung dengan notifikasi instan untuk semua kejadian keuangan penting bisnis Anda.",
      gradient: "from-[#1E003E] to-[#2E4A9E]",
    },
  ];

  return (
    <section
      id="tentang"
      className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-[#08010D]/50 to-[#1E003E] overflow-x-hidden w-full max-w-full"
    >
      <div className="relative z-20 max-w-7xl mx-auto pt-1 w-full overflow-x-hidden">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-center space-y-16"
        >
          {/* Moon Transition - Behind the text */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-64 z-0 overflow-hidden w-full max-w-screen">
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              viewport={{ once: true }}
              className="relative mx-auto"
              style={{
                width: `min(576px, 80vw)`,
                height: `min(576px, 80vw)`,
              }}
            >
              {/* Moon gradient - responsive size */}
              <div className="w-[min(576px,80vw)] h-[min(576px,80vw)] sm:w-[min(750px,75vw)] sm:h-[min(750px,75vw)] lg:w-[min(900px,70vw)] lg:h-[min(900px,70vw)] bg-gradient-to-b from-[#FF4FD8]/30 via-[#2E4A9E]/40 to-[#1E003E]/60 rounded-full blur-sm"></div>
              <div className="absolute top-2 left-2 right-2 bottom-2 bg-gradient-to-b from-[#FF4FD8]/40 via-[#2E4A9E]/50 to-[#1E003E]/70 rounded-full"></div>

              {/* Moon surface details */}
              <div className="absolute top-4 left-4 right-4 bottom-4 rounded-full overflow-hidden">
                {/* Crater effects distributed across moon */}
                <div className="absolute top-8 left-12 w-8 h-8 bg-[#1E003E]/60 rounded-full blur-sm"></div>
                <div className="absolute top-16 right-16 w-6 h-6 bg-[#1E003E]/50 rounded-full blur-sm"></div>
                <div className="absolute top-24 left-1/3 w-10 h-10 bg-[#1E003E]/60 rounded-full blur-sm"></div>
                <div className="absolute top-32 right-1/4 w-4 h-4 bg-[#1E003E]/40 rounded-full blur-sm"></div>
                <div className="absolute bottom-32 left-16 w-6 h-6 bg-[#1E003E]/50 rounded-full blur-sm"></div>
                <div className="absolute bottom-24 right-12 w-8 h-8 bg-[#1E003E]/60 rounded-full blur-sm"></div>
                <div className="absolute bottom-40 left-1/4 w-4 h-4 bg-[#1E003E]/40 rounded-full blur-sm"></div>
                <div className="absolute bottom-16 left-1/2 w-10 h-10 bg-[#1E003E]/60 rounded-full blur-sm"></div>
                <div className="absolute top-40 right-1/3 w-6 h-6 bg-[#1E003E]/50 rounded-full blur-sm"></div>
                <div className="absolute bottom-48 right-1/3 w-8 h-8 bg-[#1E003E]/60 rounded-full blur-sm"></div>

                {/* Surface texture */}
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-[#2E4A9E]/20 to-[#1E003E]/30 rounded-full"></div>
              </div>

              {/* Glow effect */}
              <div className="absolute -inset-8 bg-gradient-to-r from-[#FF4FD8]/20 via-[#2E4A9E]/25 to-[#FF4FD8]/20 rounded-full blur-2xl"></div>

              {/* Animated particles around moon edge - circular pattern */}
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-[#EDEDF5] rounded-full"
                  style={{
                    left: `${50 + 45 * Math.cos((i * 18 * Math.PI) / 180)}%`,
                    top: `${50 + 45 * Math.sin((i * 18 * Math.PI) / 180)}%`,
                  }}
                  animate={{
                    opacity: [0.3, 1, 0.3],
                    scale: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 2 + i * 0.1,
                    repeat: Infinity,
                    delay: i * 0.2,
                  }}
                />
              ))}

              {/* Floating stardust around the moon */}
              {[...Array(isMobile ? 15 : 30)].map((_, i) => (
                <motion.div
                  key={`stardust-${i}`}
                  className="absolute w-1 h-1 bg-[#EDEDF5] rounded-full"
                  style={{
                    left: `${Math.max(
                      10,
                      Math.min(90, Math.random() * 80 + 10)
                    )}%`,
                    top: `${Math.max(
                      10,
                      Math.min(90, Math.random() * 80 + 10)
                    )}%`,
                  }}
                  animate={
                    isMobile
                      ? {
                          opacity: [0, 0.5, 0],
                        }
                      : {
                          y: [0, -20, 0],
                          opacity: [0, 1, 0],
                          scale: [0, 1, 0],
                        }
                  }
                  transition={{
                    duration: Math.random() * 3 + 2,
                    repeat: Infinity,
                    delay: Math.random() * 2,
                  }}
                />
              ))}
            </motion.div>
          </div>

          {/* Section Header */}
          <motion.div
            variants={itemVariants}
            className="space-y-6 relative z-10"
          >
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#1E003E]/50 to-[#2E4A9E]/50 backdrop-blur-xl border border-[#FF4FD8]/30 rounded-full px-6 py-3">
              <Brain className="w-4 h-4 text-[#FF4FD8]" />
              <span className="text-[#EDEDF5] text-sm font-medium">
                Didukung AI Canggih
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#EDEDF5] leading-tight">
              Kenalan dengan{" "}
              <span className="bg-gradient-to-r from-[#FF4FD8] to-[#2E4A9E] bg-clip-text text-transparent">
                Asisten Keuangan
              </span>{" "}
              AI Anda
            </h2>

            <p className="text-xl text-[#EDEDF5]/70 max-w-4xl mx-auto leading-relaxed">
              Lunara menggabungkan kecerdasan buatan terdepan dengan pemahaman
              mendalam tentang praktik bisnis Indonesia untuk memberikan
              otomatisasi keuangan dan wawasan yang tak tertandingi bagi bisnis
              kecil.
            </p>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            variants={containerVariants}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.02, y: -5 }}
                className="group relative"
              >
                {/* Card Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#1E003E]/30 to-[#08010D]/50 backdrop-blur-xl border border-[#FF4FD8]/20 rounded-2xl transition-all duration-300 group-hover:border-[#FF4FD8]/40"></div>

                {/* Card Content */}
                <div className="relative p-8 space-y-6">
                  {/* Icon */}
                  <div
                    className={`w-16 h-16 bg-gradient-to-r ${feature.gradient} rounded-xl flex items-center justify-center mx-auto text-[#EDEDF5] shadow-lg`}
                  >
                    {feature.icon}
                  </div>

                  {/* Text Content */}
                  <div className="space-y-3">
                    <h3 className="text-xl font-semibold text-[#EDEDF5] group-hover:text-[#FF4FD8] transition-colors duration-300">
                      {feature.title}
                    </h3>
                    <p className="text-[#EDEDF5]/70 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>

                {/* Hover Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#FF4FD8]/5 to-[#2E4A9E]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </motion.div>
            ))}
          </motion.div>

          {/* Bottom CTA */}
          <motion.div variants={itemVariants} className="pt-8">
            <div className="inline-flex items-center space-x-6">
              <div className="text-[#EDEDF5]/60 text-sm">
                Dipercaya oleh 1000+ UKM Indonesia
              </div>
              <div className="flex -space-x-2">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 bg-gradient-to-r from-[#FF4FD8] to-[#2E4A9E] rounded-full border-2 border-[#08010D] flex items-center justify-center text-[#EDEDF5] text-xs font-bold"
                  >
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Background decorative elements - reduced animations on mobile */}
      <div className="absolute inset-0 overflow-hidden z-0 w-full max-w-full">
        <motion.div
          animate={
            isMobile
              ? {}
              : {
                  x: [0, 50, 0],
                  y: [0, -25, 0],
                }
          }
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-20 right-10 w-64 h-64 bg-gradient-to-r from-[#2E4A9E]/10 to-[#FF4FD8]/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={
            isMobile
              ? {}
              : {
                  x: [0, -40, 0],
                  y: [0, 30, 0],
                }
          }
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-20 left-10 w-48 h-48 bg-gradient-to-r from-[#FF4FD8]/10 to-[#1E003E]/10 rounded-full blur-3xl"
        />
      </div>
    </section>
  );
};

export default AboutSection;
