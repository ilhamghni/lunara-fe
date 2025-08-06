"use client";

import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Sparkles } from "lucide-react";
import { getDashboardSuggestions } from "../utils";

export default function SearchBar() {
  const suggestions = getDashboardSuggestions();
  const [currentSuggestion, setCurrentSuggestion] = useState(0);
  const [nextSuggestion, setNextSuggestion] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentSuggestion(nextSuggestion);
        setNextSuggestion((prev) => (prev + 1) % suggestions.length);
        setIsAnimating(false);
      }, 500);
    }, 3000);

    return () => clearInterval(interval);
  }, [suggestions.length, nextSuggestion]);

  return (
    <div>
      <p className="text-xl text-white font-semibold tracking-wide">
        Butuh insight penjualan cepat? Tanya Nara sekarang.
      </p>
      <div className="relative mt-2">
        <Sparkles className="absolute left-3 top-1/2 -translate-y-1/2 text-white w-5 h-5 z-10" />
        <Input
          placeholder=""
          className="pl-10 border rounded-xl bg-gradient-to-r from-gray-800/40 to-gray-700/40 w-full"
        />
        <div className="absolute left-10 top-1/2 -translate-y-1/2 pointer-events-none overflow-hidden w-full pr-12">
          <div className="relative h-6">
            <div
              className={`absolute top-0 left-0 text-gray-400 text-sm whitespace-nowrap transition-all duration-500 ease-in-out ${
                isAnimating
                  ? "transform -translate-y-6 opacity-0"
                  : "transform translate-y-0 opacity-100"
              }`}
            >
              {suggestions[currentSuggestion]}
            </div>
            <div
              className={`absolute top-0 left-0 text-gray-400 text-sm whitespace-nowrap transition-all duration-500 ease-in-out ${
                isAnimating
                  ? "transform translate-y-0 opacity-100"
                  : "transform translate-y-6 opacity-0"
              }`}
            >
              {suggestions[nextSuggestion]}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
