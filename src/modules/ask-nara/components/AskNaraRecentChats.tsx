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
      console.error("Gagal mengambil chat:", error);
      toast.error("Gagal memuat riwayat chat");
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
    e.stopPropagation();

    if (!confirm("Apakah Anda yakin ingin menghapus chat ini?")) {
      return;
    }

    setDeletingId(chatId);
    try {
      await deleteChat(chatId);
      setChats(chats.filter((chat) => chat.id !== chatId));
      toast.success("Chat berhasil dihapus");
    } catch (error) {
      console.error("Gagal menghapus chat:", error);
      toast.error("Gagal menghapus chat");
    } finally {
      setDeletingId(null);
    }
  };

  const formatTimeAgo = (timestamp: string | undefined) => {
    if (!timestamp) return "Tidak diketahui";

    const date = new Date(timestamp);
    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    const diffInHours = diffInMs / (1000 * 60 * 60);

    if (diffInHours < 1) {
      const diffInMins = Math.floor(diffInMs / (1000 * 60));
      return `${diffInMins} menit lalu`;
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)} jam lalu`;
    } else {
      const diffInDays = Math.floor(diffInHours / 24);
      return `${diffInDays} hari lalu`;
    }
  };

  return (
    <motion.div
      className="mb-6 sm:mb-8 mx-2 sm:mx-0"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3 sm:mb-4 space-y-2 sm:space-y-0">
        <h3 className="text-white/80 text-base sm:text-lg font-medium flex items-center">
          <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 mr-2 flex-shrink-0" />
          Percakapan Terbaru
        </h3>
        <div className="flex items-center gap-2 sm:gap-3">
          {chats.length > 0 && (
            <Badge
              variant="secondary"
              className="bg-blue-500/20 text-blue-300 text-xs"
            >
              {chats.length} chat
            </Badge>
          )}
          {chats.length > 0 && (
            <motion.button
              onClick={() => router.push("/ask-nara/history")}
              className="text-blue-300 hover:text-blue-200 text-xs sm:text-sm font-medium flex items-center gap-1 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {chats.length > 3 ? "Lihat Semua" : "Riwayat"}
              <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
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
            className="text-white/40 text-center py-6 sm:py-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="animate-spin w-5 h-5 sm:w-6 sm:h-6 border-2 border-white/20 border-t-white/60 rounded-full mx-auto mb-2"></div>
            <span className="text-sm">Memuat percakapan...</span>
          </motion.div>
        ) : chats.length === 0 ? (
          <motion.div
            className="text-white/40 text-center py-6 sm:py-8 p-4 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <MessageSquare className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3 opacity-50" />
            <p className="text-base sm:text-lg">Belum ada percakapan</p>
            <p className="text-xs sm:text-sm mt-1">
              Mulai chat baru untuk melihat riwayat di sini
            </p>
          </motion.div>
        ) : (
          <div className="max-h-80 sm:max-h-96 overflow-y-auto">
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
                        {chat.title || "Chat Tanpa Judul"}
                      </h4>
                      <p className="text-white/60 text-sm truncate">
                        {chat.chat_history.length > 0
                          ? chat.chat_history[
                              chat.chat_history.length - 1
                            ].text.slice(0, 60) + "..."
                          : chat.context || "Tidak ada pesan"}
                      </p>
                      <div className="flex items-center space-x-3 mt-1">
                        <p className="text-white/40 text-xs flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          {chat.chat_history.length} pesan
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
                            ? "Menghapus..."
                            : "Hapus Chat"}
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
