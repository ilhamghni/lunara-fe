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
        <div className="absolute inset-0 bg-white/90 backdrop-blur-xl border border-purple-200/50 rounded-xl p-4 [backface-visibility:hidden] cursor-pointer shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-[1.02]">
          {/* Decorative overlay */}
          <div className="absolute inset-0 rounded-xl overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 opacity-5">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <path
                  d="M0,30 Q30,10 60,30 T120,30 L120,100 L0,100 Z"
                  fill="#8B5CF6"
                />
              </svg>
            </div>
            <div className="absolute bottom-0 left-0 w-12 h-12 bg-gradient-radial from-purple-200/30 to-transparent rounded-full blur-lg"></div>
          </div>

          {/* Content */}
          <div className="relative z-10 h-full flex items-center justify-center">
            {frontContent}
          </div>
        </div>

        {/* Back */}
        <div className="absolute inset-0 bg-white/95 backdrop-blur-xl border border-purple-200/60 rounded-xl p-4 [backface-visibility:hidden] [transform:rotateY(180deg)] cursor-pointer shadow-lg hover:shadow-xl transition-all duration-300">
          {/* Decorative overlay */}
          <div className="absolute inset-0 rounded-xl overflow-hidden">
            <div className="absolute top-0 left-4 right-4 h-[1px] bg-gradient-to-r from-transparent via-purple-200 to-transparent"></div>
            <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-purple-200 rounded-tr-lg"></div>
            <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-purple-200 rounded-bl-lg"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(139,92,246,0.1)_1px,transparent_0)] bg-[length:16px_16px] opacity-20"></div>
          </div>

          {/* Content */}
          <div className="relative z-10 h-full flex items-center justify-center">
            {backContent}
          </div>
        </div>

        {/* Ambient glow */}
        <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-purple-200/30 via-purple-100/20 to-indigo-100/30 opacity-0 group-hover:opacity-50 transition-opacity duration-700 blur-xl -z-10 scale-110 pointer-events-none"></div>
      </div>
    </div>
  );
}
