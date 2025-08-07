"use client";

import React from "react";
import { motion } from "framer-motion";
import { useIsMobile } from "@/hooks/use-mobile";

const CosmicBackground: React.FC = () => {
  const isMobile = useIsMobile();

  return (
    <div className="fixed inset-0 z-0 overflow-hidden w-screen h-screen max-w-full">
      {/* Base gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#08010D] via-[#1E003E] to-[#08010D] w-full h-full" />

      {/* Animated stars - reduced count on mobile */}
      <div className="absolute inset-0">
        {[...Array(isMobile ? 30 : 100)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#EDEDF5] rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.3, 1, 0.3],
              scale: [0.5, 1, 0.5],
            }}
            transition={{
              duration: isMobile
                ? Math.random() * 2 + 3
                : Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Floating nebula effects - reduced animations on mobile */}
      <motion.div
        className="absolute top-20 right-20 w-80 h-80 bg-gradient-to-r from-[#2E4A9E]/20 to-[#FF4FD8]/20 rounded-full blur-3xl"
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
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          maxWidth: "min(320px, 25vw)",
          maxHeight: "min(320px, 25vw)",
        }}
      />

      <motion.div
        className="absolute bottom-40 left-20 w-64 h-64 bg-gradient-to-r from-[#FF4FD8]/15 to-[#2E4A9E]/15 rounded-full blur-3xl"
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
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          maxWidth: "min(256px, 20vw)",
          maxHeight: "min(256px, 20vw)",
        }}
      />

      {/* Cosmic particles - reduced count on mobile */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(isMobile ? 5 : 20)].map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute w-2 h-2 bg-gradient-to-r from-[#FF4FD8] to-[#2E4A9E] rounded-full"
            style={{
              left: `${Math.max(5, Math.min(95, Math.random() * 90 + 5))}%`,
              top: `${Math.max(5, Math.min(95, Math.random() * 90 + 5))}%`,
            }}
            animate={
              isMobile
                ? {
                    opacity: [0, 0.5, 0],
                  }
                : {
                    y: [0, -50, 0],
                    x: [0, Math.random() * 25 - 12.5, 0],
                    opacity: [0, 1, 0],
                  }
            }
            transition={{
              duration: isMobile
                ? Math.random() * 3 + 2
                : Math.random() * 5 + 3,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default CosmicBackground;
