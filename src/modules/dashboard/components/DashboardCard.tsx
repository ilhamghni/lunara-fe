"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { DashboardCardProps } from "../types";
import { ArrowUpRight, Sparkles } from "lucide-react";

export default function DashboardCard({
  title,
  description,
  href,
  children,
}: DashboardCardProps) {
  return (
    <Link href={href}>
      <motion.div
        whileHover={{
          scale: 1.02,
          y: -4,
          boxShadow: "0 20px 40px rgba(142, 70, 225, 0.3)",
        }}
        whileTap={{ scale: 0.98 }}
        transition={{
          duration: 0.3,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="group bg-gradient-to-br from-[#9b59b6]/95 via-[#8e44ad]/90 to-[#6a4c93]/85 backdrop-blur-xl border border-white/10 rounded-3xl shadow-[0_8px_32px_rgba(142,70,225,0.2)] hover:shadow-[0_16px_48px_rgba(142,70,225,0.4)] p-6 transition-all duration-500 h-full relative overflow-hidden cursor-pointer"
      >
        {/* Enhanced Background Pattern */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Animated Gradient Orbs */}
          <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-white/20 to-purple-300/30 rounded-full blur-xl animate-pulse"></div>
          <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-tr from-indigo-400/20 to-pink-300/20 rounded-full blur-2xl"></div>

          {/* Dynamic Wave Patterns */}
          <svg
            className="absolute top-0 right-0 w-40 h-40 opacity-30 group-hover:opacity-50 transition-opacity duration-500"
            viewBox="0 0 120 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, ease: "easeInOut" }}
              d="M120 0C105 15 90 30 75 25C60 20 45 10 30 15C20 18 10 25 0 20V0H120Z"
              fill="url(#enhanced-wave-1)"
              className="drop-shadow-lg"
            />
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2.5, ease: "easeInOut", delay: 0.3 }}
              d="M120 15C100 35 85 45 65 40C45 35 30 25 15 30C8 32 3 38 0 35V0H120V15Z"
              fill="url(#enhanced-wave-2)"
            />
            <defs>
              <linearGradient
                id="enhanced-wave-1"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="rgba(255,255,255,0.4)" />
                <stop offset="50%" stopColor="rgba(168,85,247,0.3)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0.1)" />
              </linearGradient>
              <linearGradient
                id="enhanced-wave-2"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="rgba(236,72,153,0.3)" />
                <stop offset="100%" stopColor="rgba(168,85,247,0.1)" />
              </linearGradient>
            </defs>
          </svg>

          {/* Geometric Accent Lines */}
          <div className="absolute top-1/4 right-0 w-20 h-px bg-gradient-to-l from-white/40 via-purple-300/30 to-transparent group-hover:from-white/60 transition-all duration-500"></div>
          <div className="absolute top-1/3 right-0 w-16 h-px bg-gradient-to-l from-pink-300/30 to-transparent group-hover:from-pink-300/50 transition-all duration-500 delay-100"></div>
          <div className="absolute bottom-1/3 left-0 w-24 h-px bg-gradient-to-r from-indigo-300/40 via-purple-400/30 to-transparent group-hover:from-indigo-300/60 transition-all duration-500 delay-200"></div>

          {/* Floating Sparkle Elements */}
          <motion.div
            animate={{
              rotate: 360,
              scale: [1, 1.2, 1],
            }}
            transition={{
              rotate: { duration: 20, repeat: Infinity, ease: "linear" },
              scale: { duration: 3, repeat: Infinity, ease: "easeInOut" },
            }}
            className="absolute top-6 right-8 w-3 h-3"
          >
            <Sparkles className="w-3 h-3 text-white/40 group-hover:text-white/70 transition-colors duration-500" />
          </motion.div>

          <motion.div
            animate={{
              y: [0, -8, 0],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
            className="absolute bottom-8 left-8 w-2 h-2 bg-white/30 rounded-full blur-sm group-hover:bg-white/50 transition-colors duration-500"
          ></motion.div>

          <motion.div
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2,
            }}
            className="absolute top-16 right-16 w-1.5 h-1.5 bg-purple-200/40 rounded-full blur-sm"
          ></motion.div>

          {/* Glass Morphism Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-black/5 rounded-3xl"></div>
        </div>

        {/* Enhanced Content Container */}
        <div className="relative z-10 h-full flex flex-col">
          {/* Header Section */}
          <motion.div
            className="flex items-start justify-between mb-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="text-white font-bold text-xl tracking-tight group-hover:text-white/95 transition-colors duration-300">
                  {title}
                </h3>
                <motion.div
                  whileHover={{ rotate: 45, scale: 1.1 }}
                  transition={{ duration: 0.2 }}
                  className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  <ArrowUpRight className="w-5 h-5 text-white/70" />
                </motion.div>
              </div>
              {description && (
                <p className="text-purple-100/90 text-sm leading-relaxed group-hover:text-purple-50 transition-colors duration-300">
                  {description}
                </p>
              )}
            </div>
          </motion.div>

          {/* Content Section */}
          <motion.div
            className="flex-1 relative"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {/* Content Background Blur */}
            <div className="absolute inset-0 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 group-hover:bg-white/10 group-hover:border-white/20 transition-all duration-500"></div>

            {/* Actual Content */}
            <div className="relative z-10 p-4 h-full">{children}</div>
          </motion.div>

          {/* Subtle Bottom Border Accent */}
          <div className="absolute bottom-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:via-white/40 transition-all duration-500"></div>
        </div>

        {/* Interactive Hover Glow */}
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/0 via-white/0 to-white/0 group-hover:from-white/5 group-hover:via-purple-300/10 group-hover:to-pink-300/5 transition-all duration-700 pointer-events-none"></div>
      </motion.div>
    </Link>
  );
}
