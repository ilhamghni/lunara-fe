"use client";
import { ReactNode } from "react";

interface FlipCardProps {
  frontContent: ReactNode;
  backContent: ReactNode;
  className?: string;
}

export default function FlipCard({
  frontContent,
  backContent,
  className = "",
}: FlipCardProps) {
  return (
    <div className={`group h-40 [perspective:1000px] ${className}`}>
      <div className="relative h-full w-full [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] transition-all duration-700 ease-out">
        {/* Front */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/40 via-blue-900/30 to-purple-900/40 backdrop-blur-xl border border-white/10 rounded-2xl p-4 [backface-visibility:hidden] cursor-pointer shadow-xl hover:shadow-2xl hover:border-white/20 transition-all duration-300 group-hover:scale-[1.02]">
          {/* Decorative overlay */}
          <div className="absolute inset-0 rounded-2xl overflow-hidden">
            <div className="absolute top-0 left-0 w-24 h-24 bg-gradient-radial from-white/5 to-transparent rounded-full blur-xl"></div>
            <div className="absolute bottom-0 right-0 w-16 h-16 bg-gradient-radial from-purple-500/10 to-transparent rounded-full blur-lg"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] bg-[length:20px_20px] opacity-[0.02]"></div>
          </div>

          {/* Content */}
          <div className="relative z-10 h-full flex items-center justify-center">
            {frontContent}
          </div>
        </div>

        {/* Back */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-800/50 via-blue-800/40 to-purple-800/50 backdrop-blur-xl border border-white/15 rounded-2xl p-4 [backface-visibility:hidden] [transform:rotateY(180deg)] cursor-pointer shadow-xl hover:shadow-2xl hover:border-white/25 transition-all duration-300">
          {/* Decorative overlay */}
          <div className="absolute inset-0 rounded-2xl overflow-hidden">
            <div className="absolute top-0 left-4 right-4 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
            <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-white/15 rounded-tr-lg"></div>
            <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-white/15 rounded-bl-lg"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] bg-[length:16px_16px] opacity-[0.03]"></div>
          </div>

          {/* Content */}
          <div className="relative z-10 h-full flex items-center justify-center">
            {backContent}
          </div>
        </div>

        {/* Ambient glow */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/20 via-purple-500/10 to-indigo-500/20 opacity-0 group-hover:opacity-30 transition-opacity duration-700 blur-xl -z-10 scale-110 pointer-events-none"></div>
      </div>
    </div>
  );
}
