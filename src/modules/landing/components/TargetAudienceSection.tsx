"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  TrendingUp,
  MessageSquare,
  Users,
  CheckCircle,
  ImageIcon,
} from "lucide-react";

import Image, { StaticImageData } from "next/image";
import { useIsMobile } from "@/hooks/use-mobile";

import kelontong from "@/modules/ui/assets/image/kelontong.jpg";
import cafe from "@/modules/ui/assets/image/cafe.jpg";
import pameran from "@/modules/ui/assets/image/pameran.jpg";

interface ImageWithFallbackProps {
  src: StaticImageData | string;
  alt: string;
  title: string;
}

const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  title,
}) => {
  const [imageError, setImageError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  if (imageError) {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center space-y-2 bg-gradient-to-r from-[#1E003E]/40 to-[#2E4A9E]/40">
        <ImageIcon className="w-8 h-8 text-[#FF4FD8]/60" />
        <span className="text-xs text-[#EDEDF5]/50 text-center px-2">
          {title}
        </span>
      </div>
    );
  }

  return (
    <div className="absolute inset-0">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-r from-[#1E003E]/40 to-[#2E4A9E]/40">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#FF4FD8]"></div>
        </div>
      )}
      <Image
        src={src}
        alt={alt}
        width={500}
        height={300}
        className={`w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300 ${
          isLoading ? "opacity-0" : "opacity-80"
        }`}
        onLoad={() => setIsLoading(false)}
        onError={() => {
          setImageError(true);
          setIsLoading(false);
        }}
      />
    </div>
  );
};

const TargetAudienceSection: React.FC = () => {
  const isMobile = useIsMobile();

  const targetSegments = [
    {
      icon: BookOpen,
      title: "Bagi Yang Baru Berusaha",
      subtitle: "Belum memiliki pencatatan keuangan terstruktur",
      description:
        "Mulai perjalanan keuangan bisnis Anda dengan pencatatan yang mudah dan laporan yang sederhana dipahami",
      examples: ["Warung makan", "Toko kelontong", "Usaha konveksi rumahan"],
      needs: [
        "Pencatatan pendapatan & pengeluaran yang mudah",
        "Laporan keuangan sederhana",
        "Visualisasi data yang mudah dipahami",
      ],
      color: "from-[#FF4FD8] to-[#2E4A9E]",
      bgColor: "from-[#FF4FD8]/10 to-[#2E4A9E]/10",
      stats: "60% UMKM Indonesia",
      imagePlaceholder: kelontong,
    },
    {
      icon: TrendingUp,
      title: "Bagi Yang Berkembang",
      subtitle: "Sudah berjalan tetapi ingin meningkatkan strategi bisnis",
      description:
        "Tingkatkan performa bisnis dengan analisis mendalam dan rekomendasi strategis berbasis AI",
      examples: ["Bisnis online shop skala kecil", "Kafe", "Jasa kreatif"],
      needs: [
        "Analisis tren penjualan",
        "Rekomendasi strategi berbasis AI",
        "Forecasting keuangan",
      ],
      color: "from-[#2E4A9E] to-[#FF4FD8]",
      bgColor: "from-[#2E4A9E]/10 to-[#FF4FD8]/10",
      stats: "30% UMKM Indonesia",
      imagePlaceholder: cafe,
    },
    {
      icon: MessageSquare,
      title: "Bagi Yang Kesulitan Mendapat Akses",
      subtitle: "Butuh konsultasi bisnis/keuangan tetapi terbatas aksesnya",
      description:
        "Dapatkan bimbingan bisnis 24/7 dengan AI assistant dan edukasi keuangan yang komprehensif",
      examples: [
        "Pemilik usaha di daerah terpencil",
        "Pemula di bidang bisnis",
        "Usaha keluarga tradisional",
      ],
      needs: [
        "Chatbot keuangan 24/7",
        "Edukasi literasi keuangan",
        "Panduan pengambilan keputusan",
      ],
      color: "from-[#1E003E] to-[#FF4FD8]",
      bgColor: "from-[#1E003E]/10 to-[#FF4FD8]/10",
      stats: "10% UMKM Indonesia",
      imagePlaceholder: pameran,
    },
  ];

  return (
    <section
      id="target-audiens"
      className="relative py-20 bg-gradient-to-b from-transparent via-[#08010D]/50 to-[#1E003E] overflow-x-hidden"
    >
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-r from-[#2E4A9E]/20 to-[#FF4FD8]/20 rounded-full blur-3xl"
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
            repeat: isMobile ? 2 : Infinity,
            ease: "easeOut",
          }}
        />
        <motion.div
          className="absolute bottom-40 left-20 w-80 h-80 bg-gradient-to-r from-[#FF4FD8]/15 to-[#2E4A9E]/15 rounded-full blur-3xl"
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
            repeat: isMobile ? 2 : Infinity,
            ease: "easeOut",
          }}
        />

        {/* Floating stars - reduced count and optimized animation for mobile */}
        {[...Array(isMobile ? 3 : 12)].map((_, i) => (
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
                    opacity: [0.2, 0.5, 0.2],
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
          initial={{ opacity: 0, y: isMobile ? 15 : 30 }}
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
            <Users className="w-4 h-4 text-[#FF4FD8]" />
            <span className="text-[#EDEDF5] text-sm font-medium">
              Untuk Semua Jenis Bisnis UMKM
            </span>
          </motion.div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#EDEDF5] mb-6">
            Siapa yang{" "}
            <span className="bg-gradient-to-r from-[#FF4FD8] to-[#2E4A9E] bg-clip-text text-transparent">
              Cocok
            </span>{" "}
            dengan LUNARA?
          </h2>
          <p className="text-xl text-[#EDEDF5]/80 max-w-3xl mx-auto">
            Solusi keuangan cerdas untuk setiap tahap perjalanan bisnis UMKM
            Indonesia
          </p>
        </motion.div>

        {/* Target Segments Grid - Updated with new content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {targetSegments.map((segment, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: isMobile ? 10 : 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: isMobile ? 0.4 : 0.6,
                delay: isMobile ? index * 0.05 : index * 0.2,
                ease: "easeOut",
              }}
              viewport={{ once: true }}
              className={`group bg-gradient-to-r from-[#08010D]/80 to-[#0f0816]/80 backdrop-blur-sm border border-[#FF4FD8]/20 rounded-2xl p-8 hover:border-[#FF4FD8]/40 hover:bg-gradient-to-r hover:from-[#1E003E]/20 hover:to-[#2E4A9E]/20 transition-all duration-300 ${
                isMobile ? "" : "hover:scale-105"
              }`}
            >
              {/* Header with Icon and Stats */}
              {/* <div className="flex items-center justify-between mb-6">
                <div
                  className={`p-4 rounded-xl bg-gradient-to-r ${segment.color} bg-opacity-20 border border-white/10`}
                >
                  <segment.icon className="w-8 h-8 text-white" />
                </div>
                <span className="text-xs text-[#FF4FD8] font-medium bg-[#FF4FD8]/10 px-3 py-1 rounded-full border border-[#FF4FD8]/20">
                  {segment.stats}
                </span>
              </div> */}

              {/* Image */}
              <div className="relative mb-6 bg-gradient-to-r from-[#1E003E]/30 to-[#2E4A9E]/30 backdrop-blur-sm border border-[#FF4FD8]/10 rounded-xl overflow-hidden h-48 group-hover:border-[#FF4FD8]/20 transition-all duration-300">
                <ImageWithFallback
                  src={segment.imagePlaceholder}
                  alt={segment.title}
                  title={segment.title}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#FF4FD8]/5 to-[#2E4A9E]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Content */}
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-[#EDEDF5] mb-2">
                    {segment.title}
                  </h3>
                  <p className="text-sm text-[#EDEDF5]/60 mb-3">
                    {segment.subtitle}
                  </p>
                  <p className="text-[#EDEDF5]/80 text-sm leading-relaxed">
                    {segment.description}
                  </p>
                </div>

                {/* Examples */}
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-[#EDEDF5]/90">
                    Contoh bisnis:
                  </h4>
                  <div className="space-y-2">
                    {segment.examples.map((example, i) => (
                      <div
                        key={i}
                        className="flex items-center space-x-2 text-sm text-[#EDEDF5]/70"
                      >
                        <div className="w-1.5 h-1.5 bg-[#FF4FD8] rounded-full" />
                        <span>{example}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Needs */}
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-[#EDEDF5]/90">
                    Kebutuhan utama:
                  </h4>
                  <div className="space-y-2">
                    {segment.needs.map((need, i) => (
                      <div
                        key={i}
                        className="flex items-center space-x-2 text-sm text-[#EDEDF5]/70"
                      >
                        <CheckCircle className="w-3 h-3 text-green-400 flex-shrink-0" />
                        <span>{need}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Hover Effect */}
              <div className="mt-6 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <div
                  className={`h-1 bg-gradient-to-r ${segment.color} rounded-full`}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TargetAudienceSection;
