"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, CheckCircle, BotIcon } from "lucide-react";
import { createChat } from "../api/ask-nara.api";
import { ChatHistoryItem } from "../types";

interface AskNaraChatInputProps {
  onChatStart?: (chatId: number) => void;
}

export default function AskNaraChatInput({
  onChatStart,
}: AskNaraChatInputProps) {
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
        if (onChatStart) {
          // Use callback to open chat in the same page
          onChatStart(chat.id);
        } else {
          // Fallback to navigation for standalone usage
          router.push(`/ask-nara/chat/${chat.id}`);
        }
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
      className="bg-white/90 backdrop-blur-xl border border-purple-200/50 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-4 relative overflow-hidden"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* Compact Background Pattern */}
      <div className="absolute top-0 right-0 w-18 h-18 opacity-5">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path
            d="M0,30 Q30,10 60,30 T120,30 L120,100 L0,100 Z"
            fill="#8B5CF6"
          />
        </svg>
      </div>

      <div className="relative z-10">
        <motion.div
          className="flex items-center justify-between mb-4"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
              <BotIcon className="w-4 h-4 text-white" />
            </div>
            <span className="text-gray-800 font-bold text-base">
              Tanya Nara
            </span>
          </div>
        </motion.div>

        <motion.div
          className="relative mb-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Input
            placeholder="Tanya tentang strategi finansial..."
            className="bg-white border border-purple-200 rounded-lg text-gray-800 placeholder:text-gray-400 pr-12 py-3 text-sm focus:border-purple-400 focus:ring-1 focus:ring-purple-100 transition-all duration-200"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
            disabled={loading}
          />

          <Button
            size="sm"
            className="absolute right-1 top-1/2 -translate-y-1/2 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white border-0 rounded-md transition-all duration-200 h-8 w-8 shadow-md shadow-purple-500/20"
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
                  className="w-3 h-3 border border-white/30 border-t-white rounded-full animate-spin"
                />
              ) : success ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                >
                  <CheckCircle className="w-3 h-3" />
                </motion.div>
              ) : (
                <motion.div
                  key="send"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                >
                  <Send className="w-3 h-3" />
                </motion.div>
              )}
            </AnimatePresence>
          </Button>
        </motion.div>

        <motion.div
          className="flex flex-wrap gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, staggerChildren: 0.05 }}
        >
          {[ 
            "Rekomendasi Bisnis",
             "Evaluasi Risiko",
            "Analisis Portfolio",
            "Alokasi Anggaran",
            "Situasi Ekonomi",
            "Perencanaan Pajak",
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
                className="bg-purple-50/70 hover:bg-purple-100 text-purple-700 border border-purple-200 rounded-full text-xs transition-all duration-200 hover:border-purple-300 hover:scale-105 px-3 py-1 h-auto font-medium"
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
