"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Send, User, Bot } from "lucide-react";
import { updateChat, getAllChats } from "@/modules/ask-atos/api/ask-atos.api";
import { Chat, ChatHistoryItem } from "@/modules/ask-atos/types";
import ReactMarkdown from "react-markdown";

export default function ChatDetailPage() {
  const params = useParams();
  const router = useRouter();
  const chatId = parseInt(params.id as string);

  const [chat, setChat] = useState<Chat | null>(null);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [streaming, setStreaming] = useState(false);
  const [streamingMessage, setStreamingMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadChat();
  }, [chatId]);

  useEffect(() => {
    scrollToBottom();
  }, [chat?.chat_history, streamingMessage]);

  const loadChat = async () => {
    try {
      const chats = await getAllChats();
      const foundChat = chats.find((c: Chat) => c.id === chatId);
      if (foundChat) {
        setChat(foundChat);
      } else {
        router.push("/ask-atos");
      }
    } catch (error) {
      console.error("Failed to load chat:", error);
      router.push("/ask-atos");
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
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

  const handleSendMessage = async () => {
    if (!input.trim() || !chat) return;

    setLoading(true);
    const userMessage: ChatHistoryItem = {
      sender: "user",
      text: input,
      timestamp: new Date().toISOString(),
    };

    // Add user message to display history
    const updatedHistory = [...chat.chat_history, userMessage];
    setChat({ ...chat, chat_history: updatedHistory });
    const currentInput = input;
    setInput("");

    try {
      const contextForAI = buildContextFromHistory(
        chat.chat_history,
        currentInput
      );

      console.log("Context yang dikirim ke AI:", contextForAI);

      const response = await updateChat(chatId, {
        title: chat.title,
        context: contextForAI,
        chat_history: [userMessage],
      });

      console.log("Backend response:", response);

      let aiResponseText =
        "Saya mengerti, mohon tunggu sebentar";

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
      setLoading(false);
    }
  };

  if (!chat) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
        <div className="text-white">Loading chat...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex flex-col">
      {/* Header - Fixed */}
      <div className="flex-shrink-0 flex items-center justify-between p-4 border-b border-white/10 bg-gray-900/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="flex items-center space-x-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.push("/ask-atos")}
            className="text-white hover:bg-white/10 transition-colors duration-200"
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h1 className="text-white font-semibold">
              {chat.title || "Untitled Chat"}
            </h1>
            <p className="text-white/60 text-sm">
              {chat.chat_history.length} messages
            </p>
          </div>
        </div>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-hidden flex flex-col">
        <div className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth">
          {chat.chat_history.map((message, index) => (
            <div
              key={index}
              className={`flex ${
                message.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`flex max-w-[80%] ${
                  message.sender === "user" ? "flex-row-reverse" : "flex-row"
                } items-start space-x-3`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    message.sender === "user"
                      ? "bg-blue-600"
                      : "bg-gradient-to-r from-purple-500 to-blue-500"
                  } ${message.sender === "user" ? "ml-3" : "mr-3"}`}
                >
                  {message.sender === "user" ? (
                    <User className="w-4 h-4 text-white" />
                  ) : (
                    <Bot className="w-4 h-4 text-white" />
                  )}
                </div>
                <div
                  className={`rounded-2xl p-4 ${
                    message.sender === "user"
                      ? "bg-blue-600 text-white"
                      : "bg-white/10 text-white border border-white/20"
                  }`}
                >
                  <div className="whitespace-pre-wrap break-words">
                    <ReactMarkdown>{message.text}</ReactMarkdown>
                  </div>
                  <p className="text-xs opacity-60 mt-2">
                    {new Date(message.timestamp || "").toLocaleTimeString()}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {/* Streaming Message */}
          {streaming && (
            <div className="flex justify-start">
              <div className="flex max-w-[80%] flex-row items-start space-x-3">
                <div className="w-8 h-8 rounded-full flex items-center justify-center bg-gradient-to-r from-purple-500 to-blue-500 flex-shrink-0">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div className="rounded-2xl p-4 bg-white/10 text-white border border-white/20">
                  <p className="whitespace-pre-wrap break-words">
                    {streamingMessage}
                    <span className="animate-pulse">|</span>
                  </p>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input - Fixed Bottom */}
      <div className="flex-shrink-0 p-4 border-t border-white/10 bg-gray-900/50 backdrop-blur-sm">
        <div className="flex space-x-2 max-w-4xl mx-auto">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) =>
              e.key === "Enter" && !e.shiftKey && handleSendMessage()
            }
            placeholder="Type your message..."
            disabled={loading || streaming}
            className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-blue-400/50 focus:ring-1 focus:ring-blue-400/50 transition-all duration-200"
          />
          <Button
            onClick={handleSendMessage}
            disabled={loading || streaming || !input.trim()}
            className="bg-blue-600 hover:bg-blue-700 text-white transition-colors duration-200 flex-shrink-0"
          >
            {loading ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              <Send className="w-4 h-4" />
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
