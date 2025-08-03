"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sparkles, Send } from "lucide-react";
import { createChat } from "../api/ask-atos.api";
import { ChatHistoryItem, Chat } from "../types";

interface AskAtosChatInputProps {
  onNewChat?: (chat: Chat) => void;
}

export default function AskAtosChatInput({ onNewChat }: AskAtosChatInputProps) {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSend = async () => {
    if (!input.trim()) return;
    setLoading(true);
    try {
      const initialContext = `Saya adalah Atos, AI financial advisor untuk platform Chrematos. User bertanya: "${input}". Saya akan memberikan saran keuangan yang relevan dan membantu dengan analisis finansial.

User: ${input}
Atos:`;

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

      setInput("");
      onNewChat?.(chat);
      router.push(`/ask-atos/chat/${chat.id}`);
    } catch (err) {
      console.error("Failed to send chat:", err);
      alert("Failed to send chat");
    } finally {
      setLoading(false);
    }
  };

  const handleQuickPrompt = (prompt: string) => {
    setInput(prompt);
  };

  return (
    <div className="bg-black/20 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl p-6 mb-8">
      <div className="relative">
        <div className="flex items-center space-x-3 mb-4">
          <Sparkles className="w-5 h-5 text-blue-400" />
          <span className="text-white/80 font-medium">
            Ask Atos anything about finance
          </span>
        </div>
        <div className="relative">
          <Input
            placeholder="How can I improve my investment portfolio?"
            className="bg-white/5 backdrop-blur border border-white/20 rounded-xl text-white placeholder:text-white/50 pr-12 py-4 text-lg focus:border-blue-400/50 focus:bg-white/10 transition-all duration-200"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
            disabled={loading}
          />
          <Button
            size="sm"
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white border-0 rounded-lg"
            onClick={handleSend}
            disabled={loading || !input.trim()}
          >
            {loading ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              <Send className="w-4 h-4" />
            )}
          </Button>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {[
            "Portfolio Analysis",
            "Budget Planning",
            "Investment Tips",
            "Risk Assessment",
            "Market Trends",
            "Retirement Planning",
          ].map((prompt) => (
            <Button
              key={prompt}
              variant="ghost"
              size="sm"
              className="bg-white/5 hover:bg-white/10 text-white/70 border border-white/10 rounded-full text-xs transition-all duration-200 hover:border-blue-400/30"
              onClick={() => handleQuickPrompt(prompt)}
              disabled={loading}
            >
              {prompt}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
