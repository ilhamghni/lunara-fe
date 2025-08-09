"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useEffect, useRef, useCallback } from "react";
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
} from "@/modules/ask-nara/api/ask-nara.api";
import { Chat, ChatHistoryItem } from "@/modules/ask-nara/types";
import { toast } from "sonner";
import ReactMarkdown from "react-markdown";

const useChatManager = (chatId: number | null) => {
  const [chat, setChat] = useState<Chat | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadChat = useCallback(async () => {
    if (!chatId) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const chats = await getAllChats();
      const foundChat = chats.find((c: Chat) => c.id === chatId);

      if (foundChat) {
        setChat(foundChat);
      } else {
        setError("Chat tidak ditemukan");
      }
    } catch (error) {
      console.error("Gagal memuat chat:", error);
      setError("Gagal memuat chat");
      toast.error("Gagal memuat chat");
    } finally {
      setLoading(false);
    }
  }, [chatId]);

  const updateChatState = useCallback(
    (updater: (prev: Chat | null) => Chat | null) => {
      setChat(updater);
    },
    []
  );

  return {
    chat,
    loading,
    error,
    loadChat,
    updateChatState,
  };
};

const useMessageStreaming = () => {
  const [streaming, setStreaming] = useState(false);
  const [streamingMessage, setStreamingMessage] = useState("");

  const simulateStreamingResponse = useCallback(
    async (responseText: string) => {
      setStreaming(true);
      setStreamingMessage("");

      for (let i = 0; i <= responseText.length; i++) {
        await new Promise((resolve) => setTimeout(resolve, 5));
        setStreamingMessage(responseText.slice(0, i));
      }

      setStreaming(false);
      return responseText;
    },
    []
  );

  const resetStreaming = useCallback(() => {
    setStreaming(false);
    setStreamingMessage("");
  }, []);

  return {
    streaming,
    streamingMessage,
    simulateStreamingResponse,
    resetStreaming,
  };
};

// Animation configuration
const ANIMATION_VARIANTS = {
  pageVariants: {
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
  },
  messageVariants: {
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
  },
  inputVariants: {
    initial: { opacity: 0, y: 20 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { delay: 0.2, duration: 0.3 },
    },
  },
  typingVariants: {
    initial: { opacity: 0, y: 10 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
    exit: {
      opacity: 0,
      y: -10,
      transition: { duration: 0.3 },
    },
  },
  streamingVariants: {
    initial: { opacity: 0, y: 10 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3 },
    },
    exit: {
      opacity: 0,
      y: -10,
      transition: { duration: 0.3 },
    },
  },
};

const LoadingSpinner = () => (
  <motion.div
    className="flex items-center justify-center h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.3 }}
  >
    <div className="text-center">
      <motion.div
        className="w-12 h-12 border-4 border-blue-400/30 border-t-blue-400 rounded-full mx-auto mb-4"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      />
      <p className="text-white/60">Memuat chat...</p>
    </div>
  </motion.div>
);

const ErrorMessage = ({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) => (
  <motion.div
    className="flex items-center justify-center h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.3 }}
  >
    <div className="text-center max-w-md">
      <div className="text-6xl mb-4">😕</div>
      <h2 className="text-2xl font-bold text-white mb-4">Oops!</h2>
      <p className="text-white/60 mb-6">{message}</p>
      <Button onClick={onRetry} className="bg-blue-600 hover:bg-blue-700">
        Try Again
      </Button>
    </div>
  </motion.div>
);

interface AskNaraChatManagerProps {
  chatId?: number | null;
  onClose?: () => void;
  embedded?: boolean;
}

export default function AskNaraChatManager({
  chatId: propChatId,
  onClose,
  embedded = false,
}: AskNaraChatManagerProps = {}) {
  const params = useParams();
  const router = useRouter();
  const chatId = propChatId || parseInt(params.id as string);

  const { chat, loading, error, loadChat, updateChatState } =
    useChatManager(chatId);
  const {
    streaming,
    streamingMessage,
    simulateStreamingResponse,
    resetStreaming,
  } = useMessageStreaming();

  const [newMessage, setNewMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [chat?.chat_history, streamingMessage, scrollToBottom]);

  useEffect(() => {
    if (chatId) {
      loadChat();
    }
  }, [chatId, loadChat]);

  const handleDeleteChat = useCallback(async () => {
    if (!chat) return;

    try {
      await deleteChat(chat.id);
      toast.success("Chat deleted successfully");
      router.push("/ask-nara");
    } catch (error) {
      console.error("Failed to delete chat:", error);
      toast.error("Failed to delete chat");
    }
  }, [chat, router]);

  const buildContextFromHistory = useCallback(
    (history: ChatHistoryItem[], newUserMessage: string): string => {
      const baseContext =
        chat?.context || "Saya adalah Nara, AI financial advisor kalian.";

      let contextHistory = "";
      const recentMessages = history.slice(-10);

      recentMessages.forEach((msg) => {
        contextHistory += `${msg.sender === "user" ? "User" : "Nara"}: ${
          msg.text
        }\n`;
      });

      contextHistory += `User: ${newUserMessage}\n`;
      const fullContext = `${baseContext}\n\nPercakapan sebelumnya:\n${contextHistory}\nNara:`;

      return fullContext;
    },
    [chat?.context]
  );

  const sendMessage = useCallback(async () => {
    if (!newMessage.trim() || isSending || !chat) return;

    const userMessage = newMessage.trim();
    setNewMessage("");
    setIsSending(true);
    setIsTyping(true);
    resetStreaming();

    try {
      // Create user message
      const newUserMsg: ChatHistoryItem = {
        sender: "user",
        text: userMessage,
        timestamp: new Date().toISOString(),
      };

      // Update chat state immediately with user message
      const updatedHistory = [...chat.chat_history, newUserMsg];
      updateChatState((prev) =>
        prev ? { ...prev, chat_history: updatedHistory } : null
      );

      // Build context for AI
      const contextForAI = buildContextFromHistory(
        chat.chat_history,
        userMessage
      );

      // Update chat on server
      const response = await updateChat(chat.id, {
        context: contextForAI,
        chat_history: updatedHistory,
      });

      setIsTyping(false);

      // Handle AI response
      const aiResponseText =
        response.data?.message ||
        response.message?.text ||
        "Terima kasih atas pertanyaan Anda. Sebagai Nara, saya akan membantu memberikan saran finansial yang tepat.";

      // Simulate streaming response
      const finalResponse = await simulateStreamingResponse(aiResponseText);

      // Create AI message
      const aiMessage: ChatHistoryItem = {
        sender: "ai",
        text: finalResponse,
        timestamp: new Date().toISOString(),
      };

      // Update final chat state
      updateChatState((prev) =>
        prev ? { ...prev, chat_history: [...updatedHistory, aiMessage] } : null
      );
    } catch (error) {
      console.error("Failed to send message:", error);
      toast.error("Failed to send message");

      // Rollback user message on error
      updateChatState((prev) =>
        prev ? { ...prev, chat_history: prev.chat_history.slice(0, -1) } : null
      );

      // Show fallback response
      setIsTyping(false);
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

      updateChatState((prev) =>
        prev
          ? { ...prev, chat_history: [...prev.chat_history, aiMessage] }
          : null
      );
    } finally {
      setIsSending(false);
      setIsTyping(false);
      resetStreaming();
    }
  }, [
    newMessage,
    isSending,
    chat,
    updateChatState,
    buildContextFromHistory,
    simulateStreamingResponse,
    resetStreaming,
  ]);

  const handleKeyPress = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
      }
    },
    [sendMessage]
  );

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={loadChat} />;
  }

  if (!chat && chatId) {
    return (
      <ErrorMessage
        message="Chat not found"
        onRetry={() =>
          embedded && onClose ? onClose() : router.push("/ask-nara")
        }
      />
    );
  }

  if (!chat) {
    return (
      <div className="flex items-center justify-center h-full bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
        <div className="text-white text-center">
          <div className="text-lg font-medium mb-2">No chat selected</div>
          <div className="text-sm opacity-70">
            Start a conversation to begin chatting
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className={`flex flex-col ${
        embedded ? "h-full" : "h-screen"
      } bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900`}
      variants={ANIMATION_VARIANTS.pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {/* Header */}
      <motion.div
        className="flex items-center justify-between p-4 bg-black/20 backdrop-blur-sm border-b border-white/10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="flex items-center space-x-3">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              variant="ghost"
              size="sm"
              onClick={() =>
                embedded && onClose ? onClose() : router.push("/ask-nara")
              }
              className="text-white hover:bg-white/10"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              {embedded ? "Close" : "Back"}
            </Button>
          </motion.div>
          <div>
            <h1 className="text-white font-semibold">
              {chat.title || "Chat dengan Nara"}
            </h1>
            <p className="text-white/60 text-sm">
              {chat.chat_history?.length || 0} messages
            </p>
          </div>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/10"
              >
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </motion.div>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="bg-slate-800 border-slate-700">
            <DropdownMenuItem
              onClick={handleDeleteChat}
              className="text-red-400 hover:bg-red-500/10 hover:text-red-300"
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
              key={`${index}-${message.timestamp}`}
              variants={ANIMATION_VARIANTS.messageVariants}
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
                whileHover={{ scale: 1.01 }}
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

        <AnimatePresence>
          {streaming && (
            <motion.div
              key="streaming-message"
              variants={ANIMATION_VARIANTS.streamingVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="flex gap-3 justify-start"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div className="bg-white/10 border border-white/20 p-3 rounded-lg max-w-[70%]">
                <div className="whitespace-pre-wrap text-white">
                  {streamingMessage}
                  <motion.span
                    className="inline-block ml-1"
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                  >
                    |
                  </motion.span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Typing indicator */}
        <AnimatePresence>
          {isTyping && !streaming && (
            <motion.div
              key="typing-indicator"
              variants={ANIMATION_VARIANTS.typingVariants}
              initial="initial"
              animate="animate"
              exit="exit"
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
        variants={ANIMATION_VARIANTS.inputVariants}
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
