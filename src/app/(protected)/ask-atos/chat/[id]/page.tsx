"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ArrowLeft,
  Send,
  User,
  Bot,
  Trash2,
  MoreHorizontal,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  updateChat,
  getAllChats,
  deleteChat,
} from "@/modules/ask-atos/api/ask-atos.api";
import { Chat, ChatHistoryItem } from "@/modules/ask-atos/types";
import { toast } from "sonner";
import ReactMarkdown from "react-markdown";

export default function ChatDetailPage() {
  const params = useParams();
  const router = useRouter();
  const chatId = parseInt(params.id as string);
  const [chat, setChat] = useState<Chat | null>(null);
  const [loading, setLoading] = useState(true);
  const [newMessage, setNewMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [streaming, setStreaming] = useState(false);
  const [streamingMessage, setStreamingMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [chat?.chat_history, streamingMessage]);

  const loadChat = async () => {
    try {
      setLoading(true);
      const chats = await getAllChats();
      const foundChat = chats.find((c: Chat) => c.id === chatId);

      if (foundChat) {
        setChat(foundChat);
      } else {
        router.push("/ask-atos");
      }
    } catch (error) {
      console.error("Failed to load chat:", error);
      toast.error("Failed to load chat");
      router.push("/ask-atos");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (chatId) {
      loadChat();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chatId]);

  const handleDeleteChat = async () => {
    try {
      await deleteChat(chatId);
      toast.success("Chat deleted successfully");
      router.push("/ask-atos");
    } catch (error) {
      console.error("Failed to delete chat:", error);
      toast.error("Failed to delete chat");
    }
  };

  const simulateStreamingResponse = async (responseText: string) => {
    setStreaming(true);
    setStreamingMessage("");

    for (let i = 0; i <= responseText.length; i++) {
      setStreamingMessage(responseText.slice(0, i));
      await new Promise((resolve) => setTimeout(resolve, 4));
    }

    setStreaming(false);
    return responseText;
  };

  const buildContextFromHistory = (
    history: ChatHistoryItem[],
    newUserMessage: string
  ): string => {
    const baseContext =
      chat?.context ||
      "Saya adalah Atos, AI financial advisor untuk platform Chrematos.";

    let contextHistory = "";

    const recentMessages = history.slice(-10);
    recentMessages.forEach((msg) => {
      contextHistory += `${msg.sender === "user" ? "User" : "Atos"}: ${
        msg.text
      }\n`;
    });

    contextHistory += `User: ${newUserMessage}\n`;

    const fullContext = `${baseContext}\n\nPercakapan sebelumnya:\n${contextHistory}\nAtos:`;

    return fullContext;
  };

  const sendMessage = async () => {
    if (!newMessage.trim() || isSending || !chat) return;

    const userMessage = newMessage.trim();
    setNewMessage("");
    setIsSending(true);
    setIsTyping(true);

    try {
      // Add user message immediately
      const newUserMsg: ChatHistoryItem = {
        sender: "user",
        text: userMessage,
        timestamp: new Date().toISOString(),
      };

      const updatedHistory = [...chat.chat_history, newUserMsg];
      setChat((prev) =>
        prev ? { ...prev, chat_history: updatedHistory } : null
      );

      // Build context for AI
      const contextForAI = buildContextFromHistory(
        chat.chat_history,
        userMessage
      );

      console.log("Context yang dikirim ke AI:", contextForAI);

      const response = await updateChat(chatId, {
        title: chat.title,
        context: contextForAI,
        chat_history: [newUserMsg],
      });

      console.log("Backend response:", response);

      let aiResponseText = "Saya mengerti, mohon tunggu sebentar";

      if (response && response.message && response.message.text) {
        aiResponseText = response.message.text;
      } else if (
        response &&
        response.message &&
        typeof response.message === "string"
      ) {
        aiResponseText = response.message;
      } else if (response && response.data && response.data.message) {
        aiResponseText = response.data.message;
      } else if (response && typeof response === "string") {
        aiResponseText = response;
      }

      const finalAiResponse = await simulateStreamingResponse(aiResponseText);

      const aiMessage: ChatHistoryItem = {
        sender: "ai",
        text: finalAiResponse,
        timestamp: new Date().toISOString(),
      };

      setChat((prev) =>
        prev
          ? {
              ...prev,
              context: contextForAI + ` ${finalAiResponse}`,
              chat_history: [...prev.chat_history, aiMessage],
            }
          : null
      );

      setStreamingMessage("");
    } catch (error) {
      console.error("Failed to send message:", error);
      toast.error("Failed to send message");

      setChat((prev) =>
        prev
          ? {
              ...prev,
              chat_history: prev.chat_history.slice(0, -1),
            }
          : null
      );

      const fallbackResponse =
        "Maaf, terjadi kesalahan saat memproses permintaan Anda. Silakan coba lagi.";
      const finalFallbackResponse = await simulateStreamingResponse(
        fallbackResponse
      );

      const aiMessage: ChatHistoryItem = {
        sender: "ai",
        text: finalFallbackResponse,
        timestamp: new Date().toISOString(),
      };

      setChat((prev) =>
        prev
          ? {
              ...prev,
              chat_history: [...prev.chat_history, aiMessage],
            }
          : null
      );

      setStreamingMessage("");
    } finally {
      setIsSending(false);
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  // Animation variants
  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: [0.6, -0.05, 0.01, 0.99] as const,
      },
    },
    exit: { opacity: 0, y: -20 },
  };

  const messageVariants = {
    initial: { opacity: 0, y: 20, scale: 0.95 },
    animate: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.3,
        ease: [0.6, -0.05, 0.01, 0.99] as const,
      },
    },
    exit: { opacity: 0, scale: 0.95 },
  };

  const inputVariants = {
    initial: { opacity: 0, y: 20 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { delay: 0.2, duration: 0.3 },
    },
  };

  const typingVariants = {
    initial: { opacity: 0, y: 10 },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3,
        repeat: Infinity,
        repeatType: "reverse" as const,
      },
    },
  };

  if (loading) {
    return (
      <motion.div
        className="flex items-center justify-center h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex flex-col items-center gap-4">
          <motion.div
            className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
          <motion.p
            className="text-white"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            Loading chat...
          </motion.p>
        </div>
      </motion.div>
    );
  }

  if (!chat) {
    return (
      <motion.div
        className="flex items-center justify-center h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="text-center">
          <h2 className="text-xl font-semibold text-white mb-2">
            Chat not found
          </h2>
          <p className="text-white/70 mb-4">
            The chat you&apos;re looking for doesn&apos;t exist.
          </p>
          <Button onClick={() => router.push("/ask-atos")}>
            Go back to Ask Atos
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="flex flex-col h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {/* Header */}
      <motion.div
        className="flex items-center justify-between p-4 bg-black/20 backdrop-blur-sm border-b border-white/10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.3 }}
      >
        <div className="flex items-center gap-3">
          <motion.button
            onClick={() => router.push("/ask-atos")}
            className="p-2 hover:bg-white/10 rounded-full transition-colors text-white"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowLeft className="w-5 h-5" />
          </motion.button>
          <div>
            <h1 className="font-semibold text-white truncate max-w-md">
              {chat.title || "Untitled Chat"}
            </h1>
            <p className="text-sm text-white/60">
              {chat.chat_history?.length || 0} messages
            </p>
          </div>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <motion.button
              className="p-2 hover:bg-white/10 rounded-full transition-colors text-white"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <MoreHorizontal className="w-5 h-5" />
            </motion.button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="bg-gray-800 border-white/20"
          >
            <DropdownMenuItem
              onClick={handleDeleteChat}
              className="text-red-400 hover:text-red-300 hover:bg-red-500/10 focus:text-red-300 focus:bg-red-500/10"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Delete Chat
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </motion.div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <AnimatePresence mode="popLayout">
          {chat.chat_history?.map((message, index) => (
            <motion.div
              key={index}
              variants={messageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              layout
              className={`flex gap-3 ${
                message.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >
              {message.sender === "ai" && (
                <motion.div
                  className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center flex-shrink-0"
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Bot className="w-4 h-4 text-white" />
                </motion.div>
              )}

              <motion.div
                className={`max-w-[70%] p-3 rounded-lg ${
                  message.sender === "user"
                    ? "bg-blue-600 text-white"
                    : "bg-white/10 text-white border border-white/20"
                }`}
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {message.sender === "user" ? (
                  <p className="whitespace-pre-wrap">{message.text}</p>
                ) : (
                  <div className="prose prose-sm max-w-none text-white prose-headings:text-white prose-p:text-white prose-strong:text-white prose-code:text-blue-200">
                    <ReactMarkdown>{message.text}</ReactMarkdown>
                  </div>
                )}
                {message.timestamp && (
                  <p className="text-xs opacity-60 mt-2">
                    {new Date(message.timestamp).toLocaleTimeString()}
                  </p>
                )}
              </motion.div>

              {message.sender === "user" && (
                <motion.div
                  className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0"
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <User className="w-4 h-4 text-white" />
                </motion.div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Streaming Message */}
        <AnimatePresence>
          {streaming && (
            <motion.div
              variants={typingVariants}
              initial="initial"
              animate="animate"
              exit={{ opacity: 0, y: -10 }}
              className="flex gap-3 justify-start"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div className="bg-white/10 border border-white/20 p-3 rounded-lg max-w-[70%]">
                <div className="whitespace-pre-wrap text-white">
                  {streamingMessage}
                  <span className="animate-pulse">|</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Typing indicator */}
        <AnimatePresence>
          {isTyping && !streaming && (
            <motion.div
              variants={typingVariants}
              initial="initial"
              animate="animate"
              exit={{ opacity: 0, y: -10 }}
              className="flex gap-3 justify-start"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div className="bg-white/10 border border-white/20 p-3 rounded-lg">
                <div className="flex gap-1">
                  <motion.div
                    className="w-2 h-2 bg-white/60 rounded-full"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1, repeat: Infinity, delay: 0 }}
                  />
                  <motion.div
                    className="w-2 h-2 bg-white/60 rounded-full"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
                  />
                  <motion.div
                    className="w-2 h-2 bg-white/60 rounded-full"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <motion.div
        className="p-4 bg-black/20 backdrop-blur-sm border-t border-white/10"
        variants={inputVariants}
        initial="initial"
        animate="animate"
      >
        <div className="flex gap-2">
          <Input
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message..."
            disabled={isSending || streaming}
            className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-blue-400/50 focus:ring-1 focus:ring-blue-400/50"
          />
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              onClick={sendMessage}
              disabled={isSending || streaming || !newMessage.trim()}
              className="px-3 bg-blue-600 hover:bg-blue-700"
            >
              <motion.div
                animate={isSending ? { rotate: 360 } : { rotate: 0 }}
                transition={{
                  duration: 1,
                  repeat: isSending ? Infinity : 0,
                  ease: "linear",
                }}
              >
                <Send className="w-4 h-4" />
              </motion.div>
            </Button>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}
