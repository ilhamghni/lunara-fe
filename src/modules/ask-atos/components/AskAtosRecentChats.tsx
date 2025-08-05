"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { getAllChats, deleteChat } from "../api/ask-atos.api";
import {
  MessageSquare,
  ChevronRight,
  MoreHorizontal,
  Trash2,
  Calendar,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Chat } from "../types";

export default function AskAtosRecentChats() {
  const [chats, setChats] = useState<Chat[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const router = useRouter();

  const fetchChats = async () => {
    try {
      const chatData = await getAllChats();
      setChats(chatData);
    } catch (error) {
      console.error("Failed to fetch chats:", error);
      toast.error("Failed to load chat history");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchChats();
  }, []);

  const handleChatClick = (chatId: number) => {
    router.push(`/ask-atos/chat/${chatId}`);
  };

  const handleDeleteChat = async (chatId: number, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent chat click when clicking delete

    if (!confirm("Are you sure you want to delete this chat?")) {
      return;
    }

    setDeletingId(chatId);
    try {
      await deleteChat(chatId);
      setChats(chats.filter((chat) => chat.id !== chatId));
      toast.success("Chat deleted successfully");
    } catch (error) {
      console.error("Failed to delete chat:", error);
      toast.error("Failed to delete chat");
    } finally {
      setDeletingId(null);
    }
  };

  const formatTimeAgo = (timestamp: string | undefined) => {
    if (!timestamp) return "Unknown";

    const date = new Date(timestamp);
    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    const diffInHours = diffInMs / (1000 * 60 * 60);

    if (diffInHours < 1) {
      const diffInMins = Math.floor(diffInMs / (1000 * 60));
      return `${diffInMins}m ago`;
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h ago`;
    } else {
      const diffInDays = Math.floor(diffInHours / 24);
      return `${diffInDays}d ago`;
    }
  };

  return (
    <motion.div
      className="mb-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white/80 text-lg font-medium flex items-center">
          <MessageSquare className="w-5 h-5 mr-2" />
          Recent Conversations
        </h3>
        <div className="flex items-center gap-3">
          {chats.length > 0 && (
            <Badge variant="secondary" className="bg-blue-500/20 text-blue-300">
              {chats.length} chat{chats.length !== 1 ? "s" : ""}
            </Badge>
          )}
          {chats.length > 0 && (
            <motion.button
              onClick={() => router.push("/ask-atos/history")}
              className="text-blue-300 hover:text-blue-200 text-sm font-medium flex items-center gap-1 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {chats.length > 3 ? "View All" : "History"}
              <ChevronRight className="w-4 h-4" />
            </motion.button>
          )}
        </div>
      </div>

      <motion.div
        className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl overflow-hidden"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
      >
        {loading ? (
          <motion.div
            className="text-white/40 text-center py-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="animate-spin w-6 h-6 border-2 border-white/20 border-t-white/60 rounded-full mx-auto mb-2"></div>
            Loading conversations...
          </motion.div>
        ) : chats.length === 0 ? (
          <motion.div
            className="text-white/40 text-center py-8 p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p className="text-lg">No conversations yet</p>
            <p className="text-sm mt-1">
              Start a new chat to see your history here
            </p>
          </motion.div>
        ) : (
          <div className="max-h-96 overflow-y-auto">
            <AnimatePresence>
              {chats.slice(0, 3).map((chat, index) => (
                <motion.div
                  key={chat.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20, height: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center justify-between p-4 hover:bg-white/10 transition-all duration-200 cursor-pointer border-b border-white/5 last:border-b-0 group"
                  onClick={() => handleChatClick(chat.id)}
                >
                  <div className="flex items-center space-x-3 flex-1 min-w-0">
                    <motion.div
                      className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0"
                      whileHover={{ scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 400 }}
                    >
                      <MessageSquare className="w-5 h-5 text-white" />
                    </motion.div>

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
                      <div className="flex items-center space-x-3 mt-1">
                        <p className="text-white/40 text-xs flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          {chat.chat_history.length} message
                          {chat.chat_history.length !== 1 ? "s" : ""}
                        </p>
                        {chat.chat_history.length > 0 &&
                          chat.chat_history[chat.chat_history.length - 1]
                            .timestamp && (
                            <p className="text-white/40 text-xs flex items-center">
                              <Calendar className="w-3 h-3 mr-1" />
                              {formatTimeAgo(
                                chat.chat_history[chat.chat_history.length - 1]
                                  .timestamp
                              )}
                            </p>
                          )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0 text-white/40 hover:text-white/80 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="bg-gray-800 border-white/20">
                        <DropdownMenuItem
                          className="text-red-400 hover:bg-red-500/20 hover:text-red-300"
                          onClick={(e) => handleDeleteChat(chat.id, e)}
                          disabled={deletingId === chat.id}
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          {deletingId === chat.id
                            ? "Deleting..."
                            : "Delete Chat"}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>

                    <ChevronRight className="w-5 h-5 text-white/40 group-hover:text-white/80 transition-colors flex-shrink-0" />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
