"use client";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function AskAtosHeader() {
  const router = useRouter();

  return (
    <div className="flex flex-row justify-between items-center mb-8">
      <div>
        <h1 className="text-4xl font-bold text-white">FinSense Chat</h1>
        <p className="text-white/60 text-sm mt-1">
          Your advanced AI financial partner: Offering smart tools and a second
          brain to amplify your insights
        </p>
      </div>
      <div className="flex space-x-3">
        <Button
          variant="ghost"
          className="bg-white/10 backdrop-blur-xl border border-white/20 text-white hover:bg-white/20 transition-all duration-200"
        >
          Tools Library
        </Button>
        <Button
          variant="ghost"
          className="bg-white/10 backdrop-blur-xl border border-white/20 text-white hover:bg-white/20 transition-all duration-200"
          onClick={() => router.push("/ask-atos/history")}
        >
          Chat History
        </Button>
      </div>
    </div>
  );
}
