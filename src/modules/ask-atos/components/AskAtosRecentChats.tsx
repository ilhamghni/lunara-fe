"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getAllChats } from "../api/ask-atos.api";
import { MessageSquare, ChevronRight } from "lucide-react";
import { Chat } from "../types";

export default function AskAtosRecentChats() {
  const [chats, setChats] = useState<Chat[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    getAllChats()
      .then(setChats)
      .finally(() => setLoading(false));
  }, []);

  const handleChatClick = (chatId: number) => {
    router.push(`/ask-atos/chat/${chatId}`);
  };

  return (
    <div className="mb-8">
      <h3 className="text-white/80 text-lg font-medium mb-4">Recent Chats</h3>
      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl overflow-hidden">
        {loading ? (
          <div className="text-white/40 text-center py-8">
            <div className="animate-spin w-6 h-6 border-2 border-white/20 border-t-white/60 rounded-full mx-auto mb-2"></div>
            Loading chats...
          </div>
        ) : chats.length === 0 ? (
          <div className="text-white/40 text-center py-8 p-6">
            <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>No recent conversations yet</p>
            <p className="text-sm mt-1">
              Start a new chat to see your history here
            </p>
          </div>
        ) : (
          <div className="max-h-96 overflow-y-auto">
            {chats.slice(0, 10).map((chat) => (
              <div
                key={chat.id}
                onClick={() => handleChatClick(chat.id)}
                className="flex items-center justify-between p-4 hover:bg-white/10 transition-all duration-200 cursor-pointer border-b border-white/5 last:border-b-0 group"
              >
                <div className="flex items-center space-x-3 flex-1 min-w-0">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <MessageSquare className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-white font-medium truncate">
                      {chat.title || "Untitled Chat"}
                    </h4>
                    <p className="text-white/60 text-sm truncate">
                      {chat.chat_history.length > 0
                        ? chat.chat_history[
                            chat.chat_history.length - 1
                          ].text.slice(0, 60) + "..."
                        : chat.context || "No messages"}
                    </p>
                    <p className="text-white/40 text-xs mt-1">
                      {chat.chat_history.length} message
                      {chat.chat_history.length !== 1 ? "s" : ""}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-white/40 group-hover:text-white/80 transition-colors flex-shrink-0 ml-2" />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
