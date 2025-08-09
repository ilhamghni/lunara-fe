"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { DashboardCardProps } from "../types";

export default function DashboardCard({
  title,
  description,
  href,
  children,
}: DashboardCardProps) {
  return (
    <Link href={href}>
      <motion.div
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.2 }}
        className="bg-gradient-to-br from-[#8e46e1] to-[#4a1686] backdrop-blur-2xl border border-purple-200/20 rounded-2xl shadow-2xl p-6 hover:from-[#6d30b3] hover:to-[#49138c] transition-all duration-300 h-full relative overflow-hidden"
      >
        {/* Wavy Line Effects */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Top Right Wave */}
          <svg
            className="absolute top-0 right-0 w-32 h-32 opacity-20"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M100 0C90 10 80 20 70 15C60 10 50 5 40 10C30 15 20 25 10 20C5 17 0 10 0 0H100Z"
              fill="url(#wave-gradient-1)"
            />
            <path
              d="M100 10C85 25 75 35 60 30C45 25 35 15 20 20C10 23 5 30 0 25V0H100V10Z"
              fill="url(#wave-gradient-2)"
            />
            <defs>
              <linearGradient
                id="wave-gradient-1"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="rgba(255,255,255,0.3)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0.1)" />
              </linearGradient>
              <linearGradient
                id="wave-gradient-2"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="rgba(255,255,255,0.2)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0.05)" />
              </linearGradient>
            </defs>
          </svg>

          {/* Bottom Left Wave */}
          <svg
            className="absolute bottom-0 left-0 w-40 h-40 opacity-15 transform rotate-180"
            viewBox="0 0 120 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 120C15 100 30 80 45 85C60 90 75 100 90 95C105 90 115 80 120 85V120H0Z"
              fill="url(#wave-gradient-3)"
            />
            <path
              d="M0 110C20 85 40 75 60 80C80 85 100 95 120 90V120H0V110Z"
              fill="url(#wave-gradient-4)"
            />
            <defs>
              <linearGradient
                id="wave-gradient-3"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="rgba(139, 69, 194, 0.3)" />
                <stop offset="100%" stopColor="rgba(139, 69, 194, 0.1)" />
              </linearGradient>
              <linearGradient
                id="wave-gradient-4"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="rgba(139, 69, 194, 0.2)" />
                <stop offset="100%" stopColor="rgba(139, 69, 194, 0.05)" />
              </linearGradient>
            </defs>
          </svg>

          {/* Floating Circles */}
          <div className="absolute top-4 right-8 w-3 h-3 bg-white/20 rounded-full blur-sm"></div>
          <div className="absolute top-12 right-16 w-2 h-2 bg-white/15 rounded-full blur-sm"></div>
          <div className="absolute bottom-8 left-12 w-4 h-4 bg-purple-300/20 rounded-full blur-sm"></div>
          <div className="absolute bottom-16 left-6 w-2 h-2 bg-purple-200/25 rounded-full blur-sm"></div>

          {/* Decorative Lines */}
          <div className="absolute top-1/3 right-0 w-20 h-px bg-gradient-to-l from-white/30 to-transparent"></div>
          <div className="absolute top-1/2 right-0 w-16 h-px bg-gradient-to-l from-white/20 to-transparent"></div>
          <div className="absolute bottom-1/3 left-0 w-24 h-px bg-gradient-to-r from-purple-300/30 to-transparent"></div>
        </div>

        <div className="flex items-center space-x-3 mb-3 relative z-10">
          <div className="w-full flex flex-col space-y-4">
            <h3 className="text-white font-semibold text-xl">{title}</h3>
            <p className="text-purple-100 text-sm">{description}</p>
            {children}
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
