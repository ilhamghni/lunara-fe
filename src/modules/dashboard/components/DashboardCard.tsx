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
        className="bg-black/20 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl p-6 hover:bg-black/30 transition-all duration-300 h-full"
      >
        <div className="flex items-center space-x-3 mb-3">
          <div className="w-full flex flex-col space-y-4">
            <h3 className="text-white font-semibold text-xl">{title}</h3>
            <p className="text-white/60 text-sm">{description}</p>
            {children}
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
