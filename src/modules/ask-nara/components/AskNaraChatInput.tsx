"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sparkles, Send, CheckCircle } from "lucide-react";
import { createChat } from "../api/ask-nara.api";
import { ChatHistoryItem } from "../types";

export default function AskNaraChatInput() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const router = useRouter();

  const handleSend = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setSuccess(false);

    try {
      const initialContext = `Saya adalah Nara, AI financial advisor untuk kalian. User bertanya: "${input}". Saya akan memberikan saran keuangan yang relevan dan membantu dengan analisis finansial.

User: ${input}
Nara:`;

      const chat = await createChat({
        title: input.slice(0, 50),
        context: initialContext,
        chat_history: [
          {
            sender: "user",
            text: input,
            timestamp: new Date().toISOString(),
          } as ChatHistoryItem,
        ],
      });

      setSuccess(true);
      setInput("");

      console.log("Chat created successfully with ID:", chat.id);
      setTimeout(() => {
        router.push(`/ask-nara/chat/${chat.id}`);
      }, 200);
    } catch (err) {
      console.error("Gagal mengirim pesan:", err);
      alert("Gagal mengirim pesan");
    } finally {
      setLoading(false);
    }
  };

  const handleQuickPrompt = (prompt: string) => {
    setInput(prompt);
  };

  return (
    <motion.div
      className="bg-black/20 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl p-4 sm:p-6 mb-6 sm:mb-8 mx-2 sm:mx-0"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="relative">
        <motion.div
          className="flex items-center space-x-2 sm:space-x-3 mb-3 sm:mb-4"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400 flex-shrink-0" />
          <span className="text-white/80 font-medium text-sm sm:text-base">
            Tanya Nara tentang keuangan apa saja
          </span>
        </motion.div>

        <motion.div className="absolute top-0 right-4 sm:right-0">
          <Button
            variant="ghost"
            className="bg-white/10 backdrop-blur-xl border border-white/20 text-white/75 hover:bg-white/20 transition-all duration-200 text-sm py-0"
            onClick={() => router.push("/ask-nara/history")}
          >
            Riwayat Chat
          </Button>
        </motion.div>

        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Input
            placeholder="Bagaimana cara saya meningkatkan portofolio investasi?"
            className="bg-white/5 backdrop-blur border border-white/20 rounded-xl text-white placeholder:text-white/50 pr-12 py-3 sm:py-4 text-sm sm:text-lg focus:border-blue-400/50 focus:bg-white/10 transition-all duration-200"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
            disabled={loading}
          />

          <Button
            size="sm"
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white border-0 rounded-lg transition-all duration-200 h-8 w-8 sm:h-auto sm:w-auto"
            onClick={handleSend}
            disabled={loading || !input.trim()}
          >
            <AnimatePresence mode="wait">
              {loading ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"
                />
              ) : success ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                >
                  <CheckCircle className="w-4 h-4" />
                </motion.div>
              ) : (
                <motion.div
                  key="send"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                >
                  <Send className="w-3 h-3 sm:w-4 sm:h-4" />
                </motion.div>
              )}
            </AnimatePresence>
          </Button>
        </motion.div>

        <motion.div
          className="mt-3 sm:mt-4 flex flex-wrap gap-1.5 sm:gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, staggerChildren: 0.05 }}
        >
          {[
            "Analisis Portofolio",
            "Perencanaan Anggaran",
            "Tips Investasi",
            "Penilaian Risiko",
            "Tren Pasar",
            "Perencanaan Pensiun",
          ].map((prompt, index) => (
            <motion.div
              key={prompt}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.05 }}
            >
              <Button
                variant="ghost"
                size="sm"
                className="bg-white/5 hover:bg-white/10 text-white/70 border border-white/10 rounded-full text-xs transition-all duration-200 hover:border-blue-400/30 hover:scale-105 px-3 py-1.5 h-auto"
                onClick={() => handleQuickPrompt(prompt)}
                disabled={loading}
              >
                {prompt}
              </Button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}
