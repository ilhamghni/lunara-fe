"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { getAllChats, deleteChat } from "../api/ask-nara.api";
import {
  MessageSquare,
  ChevronRight,
  MoreHorizontal,
  Trash2,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";
import { Chat } from "../types";

export default function AskNaraRecentChats() {
  const [chats, setChats] = useState<Chat[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const router = useRouter();

  const fetchChats = async () => {
    try {
      const chatData = await getAllChats();
      // Sort chats by the latest message timestamp (newest first)
      const sortedChats = chatData.sort((a: Chat, b: Chat) => {
        const aLatestTime =
          a.chat_history.length > 0
            ? new Date(
                a.chat_history[a.chat_history.length - 1].timestamp || ""
              ).getTime()
            : a.id; // Use ID as fallback for chats without messages
        const bLatestTime =
          b.chat_history.length > 0
            ? new Date(
                b.chat_history[b.chat_history.length - 1].timestamp || ""
              ).getTime()
            : b.id; // Use ID as fallback for chats without messages
        return bLatestTime - aLatestTime; // Newest first
      });
      setChats(sortedChats);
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
    router.push(`/ask-nara/chat/${chatId}`);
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
      className="flex flex-col"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-gray-700 text-lg font-medium flex items-center">
          <MessageSquare className="w-5 h-5 mr-2 text-purple-500" />
          Percakapan Sebelumnya
        </h3>
        {chats.length > 0 && (
          <motion.button
            onClick={() => router.push("/ask-nara/history")}
            className="text-purple-500 hover:text-purple-600 text-sm font-medium flex items-center gap-1 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Lihat Semua
            <ChevronRight className="w-4 h-4" />
          </motion.button>
        )}
      </div>

      <motion.div
        className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
      >
        {loading ? (
          <motion.div
            className="text-gray-400 text-center py-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="animate-spin w-6 h-6 border-2 border-purple-200 border-t-purple-500 rounded-full mx-auto mb-2"></div>
            Loading chats...
          </motion.div>
        ) : chats.length === 0 ? (
          <motion.div
            className="text-gray-400 text-center py-6 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <MessageSquare className="w-8 h-8 mx-auto mb-3 opacity-50 text-purple-400" />
            <p className="text-sm">Belum Ada Percakapan</p>
            <p className="text-xs mt-1 text-gray-500">
              Tanya nara untuk memulai percakapan
            </p>
          </motion.div>
        ) : (
          <ScrollArea className="h-96">
            <AnimatePresence>
              {chats.map((chat, index) => (
                <motion.div
                  key={chat.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20, height: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center justify-between p-3 hover:bg-gray-50 transition-all duration-200 cursor-pointer border-b border-gray-100 last:border-b-0 group"
                  onClick={() => handleChatClick(chat.id)}
                >
                  <div className="flex items-center space-x-3 flex-1 min-w-0">
                    <motion.div
                      className="w-7 h-7 bg-purple-500 rounded-lg flex items-center justify-center flex-shrink-0"
                      whileHover={{ scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 400 }}
                    >
                      <MessageSquare className="w-3 h-3 text-white" />
                    </motion.div>

                    <div className="flex-1 min-w-0">
                      <h4 className="text-gray-800 font-medium truncate text-sm">
                        {chat.title || "Untitled Chat"}
                      </h4>
                      <p className="text-gray-500 text-xs truncate">
                        {chat.chat_history.length > 0
                          ? chat.chat_history[
                              chat.chat_history.length - 1
                            ].text.slice(0, 35) + "..."
                          : chat.context || "No messages"}
                      </p>
                      <div className="flex items-center space-x-2 mt-1">
                        <p className="text-gray-400 text-xs flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          {chat.chat_history.length} msg
                        </p>
                        {chat.chat_history.length > 0 &&
                          chat.chat_history[chat.chat_history.length - 1]
                            .timestamp && (
                            <p className="text-gray-400 text-xs">
                              •{" "}
                              {formatTimeAgo(
                                chat.chat_history[chat.chat_history.length - 1]
                                  .timestamp
                              )}
                            </p>
                          )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-1">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0 text-gray-400 hover:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <MoreHorizontal className="w-3 h-3" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="bg-white border-gray-200 shadow-lg">
                        <DropdownMenuItem
                          className="text-red-500 hover:bg-red-50 hover:text-red-600"
                          onClick={(e) => handleDeleteChat(chat.id, e)}
                          disabled={deletingId === chat.id}
                        >
                          <Trash2 className="w-3 h-3 mr-2" />
                          {deletingId === chat.id ? "Deleting..." : "Delete"}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>

                    <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-colors flex-shrink-0" />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </ScrollArea>
        )}
      </motion.div>
    </motion.div>
  );
}
