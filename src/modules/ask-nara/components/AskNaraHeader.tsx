"use client";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function AskAtosHeader() {
  const router = useRouter();

  return (
    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 sm:mb-8 space-y-4 sm:space-y-0">
      <div className="text-center sm:text-left">
        <h1 className="text-3xl sm:text-4xl font-bold text-white">Ask Nara</h1>
        <p className="text-white/60 text-xs sm:text-sm mt-1 px-2 sm:px-0">
          Asisten AI keuangan canggih Anda: Menawarkan alat pintar dan otak
          kedua untuk memperkuat wawasan Anda
        </p>
      </div>
      <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 px-4 sm:px-0">
        <Button
          variant="ghost"
          className="bg-white/10 backdrop-blur-xl border border-white/20 text-white hover:bg-white/20 transition-all duration-200 text-sm py-2"
        >
          Perpustakaan Alat
        </Button>
        <Button
          variant="ghost"
          className="bg-white/10 backdrop-blur-xl border border-white/20 text-white hover:bg-white/20 transition-all duration-200 text-sm py-2"
          onClick={() => router.push("/ask-nara/history")}
        >
          Riwayat Chat
        </Button>
      </div>
    </div>
  );
}
