"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { getAllChats, deleteChat } from "./api/ask-nara.api";
import {
  MessageSquare,
  ChevronRight,
  MoreHorizontal,
  Trash2,
  Calendar,
  Clock,
  ArrowLeft,
  Search,
  Filter,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";
import { Chat } from "./types";

export default function AskNaraHistoryManager() {
  const [chats, setChats] = useState<Chat[]>([]);
  const [filteredChats, setFilteredChats] = useState<Chat[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"recent" | "oldest" | "title">("recent");
  const router = useRouter();

  const fetchChats = async () => {
    try {
      setLoading(true);
      const chatData = await getAllChats();
      setChats(chatData);
      setFilteredChats(chatData);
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

  useEffect(() => {
    let filtered = chats.filter(
      (chat) =>
        (chat.title || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
        chat.chat_history?.some((msg) =>
          msg.text.toLowerCase().includes(searchQuery.toLowerCase())
        )
    );

    // Sort chats
    filtered = filtered.sort((a, b) => {
      switch (sortBy) {
        case "recent":
          // Use the last message timestamp or fallback to id for ordering
          const aLastTimestamp =
            a.chat_history?.[a.chat_history.length - 1]?.timestamp;
          const bLastTimestamp =
            b.chat_history?.[b.chat_history.length - 1]?.timestamp;
          if (aLastTimestamp && bLastTimestamp) {
            return (
              new Date(bLastTimestamp).getTime() -
              new Date(aLastTimestamp).getTime()
            );
          }
          return b.id - a.id; // Fallback to ID ordering
        case "oldest":
          const aFirstTimestamp = a.chat_history?.[0]?.timestamp;
          const bFirstTimestamp = b.chat_history?.[0]?.timestamp;
          if (aFirstTimestamp && bFirstTimestamp) {
            return (
              new Date(aFirstTimestamp).getTime() -
              new Date(bFirstTimestamp).getTime()
            );
          }
          return a.id - b.id; // Fallback to ID ordering
        case "title":
          return (a.title || "").localeCompare(b.title || "");
        default:
          return 0;
      }
    });

    setFilteredChats(filtered);
  }, [chats, searchQuery, sortBy]);

  const handleChatClick = (chatId: number) => {
    router.push(`/ask-nara/chat/${chatId}`);
  };

  const handleDeleteChat = async (chatId: number, e: React.MouseEvent) => {
    e.stopPropagation();

    try {
      setDeletingId(chatId);
      await deleteChat(chatId);
      setChats((prev) => prev.filter((chat) => chat.id !== chatId));
      toast.success("Chat berhasil dihapus");
    } catch (error) {
      console.error("Gagal menghapus chat:", error);
      toast.error("Gagal menghapus chat");
    } finally {
      setDeletingId(null);
    }
  };

  const formatTimeAgo = (chat: Chat): string => {
    // Use the last message timestamp or fallback
    const lastMessage = chat.chat_history?.[chat.chat_history.length - 1];
    if (!lastMessage?.timestamp) return "Tidak diketahui";

    const now = new Date();
    const messageTime = new Date(lastMessage.timestamp);
    const diffInMs = now.getTime() - messageTime.getTime();
    const diffInHours = diffInMs / (1000 * 60 * 60);

    if (diffInHours < 1) {
      const diffInMins = Math.floor(diffInMs / (1000 * 60));
      return `${diffInMins} menit lalu`;
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)} jam lalu`;
    } else {
      const diffInDays = Math.floor(diffInHours / 24);
      if (diffInDays < 7) {
        return `${diffInDays} hari lalu`;
      } else if (diffInDays < 30) {
        const weeks = Math.floor(diffInDays / 7);
        return `${weeks} minggu lalu`;
      } else if (diffInDays < 365) {
        const months = Math.floor(diffInDays / 30);
        return `${months} bulan lalu`;
      } else {
        const years = Math.floor(diffInDays / 365);
        return `${years} tahun lalu`;
      }
    }
  };

  const formatDate = (chat: Chat): string => {
    const lastMessage = chat.chat_history?.[chat.chat_history.length - 1];
    if (!lastMessage?.timestamp) return "Tidak diketahui";

    return new Date(lastMessage.timestamp).toLocaleDateString("id-ID", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3,
      },
    },
  };

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <div className="relative z-10 p-6">
        {/* Header */}
        <motion.div
          className="flex items-center justify-between mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.3 }}
        >
          <div className="flex items-center gap-4">
            <motion.button
              onClick={() => router.push("/ask-nara")}
              className="p-2 hover:bg-white/10 rounded-full transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ArrowLeft className="w-6 h-6 text-white" />
            </motion.button>
            <div>
              <h1 className="text-3xl font-bold text-white">Chat History</h1>
              <p className="text-white/70">All your conversations with Nara</p>
            </div>
          </div>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.3 }}
        >
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/40" />
            <Input
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-white/40"
            />
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="bg-white/10 border-white/20 text-white hover:bg-white/20"
              >
                <Filter className="w-4 h-4 mr-2" />
                Sort by:{" "}
                {sortBy === "recent"
                  ? "Recent"
                  : sortBy === "oldest"
                  ? "Oldest"
                  : "Title"}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-gray-800 border-white/20">
              <DropdownMenuItem
                onClick={() => setSortBy("recent")}
                className="text-white hover:bg-white/10"
              >
                <Clock className="w-4 h-4 mr-2" />
                Most Recent
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => setSortBy("oldest")}
                className="text-white hover:bg-white/10"
              >
                <Calendar className="w-4 h-4 mr-2" />
                Oldest First
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-white/20" />
              <DropdownMenuItem
                onClick={() => setSortBy("title")}
                className="text-white hover:bg-white/10"
              >
                <MessageSquare className="w-4 h-4 mr-2" />
                Alphabetical
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </motion.div>

        {/* Chat List */}
        <motion.div
          className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl overflow-hidden"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {loading ? (
            <motion.div
              className="text-white/40 text-center py-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="flex flex-col items-center gap-4">
                <motion.div
                  className="w-8 h-8 border-4 border-white/20 border-t-white/60 rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
                <p>Memuat percakapan Anda...</p>
              </div>
            </motion.div>
          ) : filteredChats.length === 0 ? (
            <motion.div
              className="text-white/40 text-center py-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <MessageSquare className="w-16 h-16 mx-auto mb-4 text-white/20" />
              <p className="text-lg mb-2">
                {searchQuery ? "Belum Ada Percakapan" : "Belum ada percakapan"}
              </p>
              <p className="text-sm">
                {searchQuery
                  ? "Try adjusting your search terms"
                  : "Start a new chat to see your history here"}
              </p>
            </motion.div>
          ) : (
            <div className="max-h-[70vh] overflow-y-auto">
              <AnimatePresence mode="popLayout">
                {filteredChats.map((chat, index) => (
                  <motion.div
                    key={chat.id}
                    variants={itemVariants}
                    initial="hidden"
                    animate="visible"
                    exit={{ opacity: 0, x: 20, height: 0 }}
                    transition={{ delay: index * 0.03 }}
                    className="flex items-center justify-between p-6 hover:bg-white/10 transition-all duration-200 cursor-pointer border-b border-white/5 last:border-b-0 group"
                    onClick={() => handleChatClick(chat.id)}
                  >
                    <div className="flex items-center space-x-4 flex-1 min-w-0">
                      <motion.div
                        className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0"
                        whileHover={{ scale: 1.1 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <MessageSquare className="w-6 h-6 text-blue-400" />
                      </motion.div>

                      <div className="flex-1 min-w-0">
                        <h4 className="text-white font-medium truncate mb-1">
                          {chat.title}
                        </h4>
                        <p className="text-white/60 text-sm truncate mb-2">
                          {chat.chat_history && chat.chat_history.length > 0
                            ? chat.chat_history[
                                chat.chat_history.length - 1
                              ].text.slice(0, 100) + "..."
                            : "Belum ada Pesan"}
                        </p>
                        <div className="flex items-center space-x-4 text-xs text-white/40">
                          <span className="flex items-center">
                            <MessageSquare className="w-3 h-3 mr-1" />
                            {chat.chat_history?.length || 0} message
                            {(chat.chat_history?.length || 0) !== 1 ? "s" : ""}
                          </span>
                          <span className="flex items-center">
                            <Clock className="w-3 h-3 mr-1" />
                            {formatTimeAgo(chat)}
                          </span>
                          <span className="flex items-center">
                            <Calendar className="w-3 h-3 mr-1" />
                            {formatDate(chat)}
                          </span>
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
                            onClick={(e) => handleDeleteChat(chat.id, e)}
                            disabled={deletingId === chat.id}
                            className="text-red-400 hover:text-red-300 hover:bg-red-500/10 focus:text-red-300 focus:bg-red-500/10"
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
      </div>
    </motion.div>
  );
}
