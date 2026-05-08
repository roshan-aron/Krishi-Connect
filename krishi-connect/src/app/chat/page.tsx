"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { Send, MessageCircle, Search, Phone, RefreshCw, CheckCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface StoreMessage {
  id: string;
  fromId: string;
  toId: string;
  fromName: string;
  message: string;
  timestamp: string;
  read: boolean;
}

interface Conversation {
  partnerId: string;
  partnerName: string;
  partnerRole: string;
  partnerLocation: string;
  lastMessage: string;
  lastTimestamp: string;
  unread: number;
}

interface StoreUser {
  id: string;
  name: string;
  phone: string;
  role: string;
  location: string;
}

function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  if (diff < 60000) return "just now";
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

export default function ChatPage() {
  const { user, token, isLoading } = useAuth();
  const router = useRouter();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [allUsers, setAllUsers] = useState<StoreUser[]>([]);
  const [selectedPartnerId, setSelectedPartnerId] = useState<string | null>(null);
  const [messages, setMessages] = useState<StoreMessage[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [loadingConvs, setLoadingConvs] = useState(true);
  const [searchUser, setSearchUser] = useState("");
  const [showNewChat, setShowNewChat] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!isLoading && !user) router.push("/login");
  }, [user, isLoading, router]);

  const fetchConversations = useCallback(async () => {
    if (!token) return;
    try {
      const res = await fetch("/api/messages/conversations", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setConversations(data.conversations || []);
    } catch { /* ignore */ } finally {
      setLoadingConvs(false);
    }
  }, [token]);

  const fetchAllUsers = useCallback(async () => {
    if (!token) return;
    try {
      const res = await fetch("/api/users", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setAllUsers(data.users || []);
    } catch { /* ignore */ }
  }, [token]);

  const fetchMessages = useCallback(async (partnerId: string) => {
    if (!token) return;
    try {
      const res = await fetch(`/api/messages?with=${partnerId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setMessages(data.messages || []);
    } catch { /* ignore */ }
  }, [token]);

  // Initial load
  useEffect(() => {
    if (token) {
      fetchConversations();
      fetchAllUsers();
    }
  }, [token, fetchConversations, fetchAllUsers]);

  // Auto-select first conversation
  useEffect(() => {
    if (conversations.length > 0 && !selectedPartnerId) {
      setSelectedPartnerId(conversations[0].partnerId);
    }
  }, [conversations, selectedPartnerId]);

  // Poll messages every 2.5s
  useEffect(() => {
    if (selectedPartnerId && token) {
      fetchMessages(selectedPartnerId);
      pollRef.current = setInterval(() => {
        fetchMessages(selectedPartnerId);
        fetchConversations();
      }, 2500);
    }
    return () => {
      if (pollRef.current) clearInterval(pollRef.current);
    };
  }, [selectedPartnerId, token, fetchMessages, fetchConversations]);

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !selectedPartnerId || !token) return;
    setSending(true);

    // Optimistic update
    const optimistic: StoreMessage = {
      id: `opt_${Date.now()}`,
      fromId: user!.id,
      toId: selectedPartnerId,
      fromName: user!.name,
      message: input.trim(),
      timestamp: new Date().toISOString(),
      read: false,
    };
    setMessages((prev) => [...prev, optimistic]);
    const msgText = input.trim();
    setInput("");

    try {
      await fetch("/api/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ toId: selectedPartnerId, message: msgText }),
      });
      // Refresh immediately
      fetchMessages(selectedPartnerId);
      fetchConversations();
    } catch { /* ignore */ } finally {
      setSending(false);
    }
  };

  const selectConversation = (partnerId: string) => {
    setSelectedPartnerId(partnerId);
    setShowNewChat(false);
  };

  const startNewChat = (userId: string) => {
    // If no existing conversation, create one by selecting the user
    setSelectedPartnerId(userId);
    setShowNewChat(false);
    setMessages([]);
  };

  const selectedPartner = conversations.find((c) => c.partnerId === selectedPartnerId) ||
    allUsers.find((u) => u.id === selectedPartnerId)
      ? { partnerName: allUsers.find((u) => u.id === selectedPartnerId)?.name || "", partnerRole: allUsers.find((u) => u.id === selectedPartnerId)?.role || "", partnerLocation: allUsers.find((u) => u.id === selectedPartnerId)?.location || "", unread: 0 }
      : null;

  const filteredUsers = allUsers.filter(
    (u) => u.name.toLowerCase().includes(searchUser.toLowerCase()) || u.location.toLowerCase().includes(searchUser.toLowerCase())
  );

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex items-center justify-between mb-5">
          <h1 className="text-2xl font-black text-gray-900 flex items-center gap-2">
            <MessageCircle className="w-7 h-7 text-green-700" /> Messages
          </h1>
          <div className="flex items-center gap-2">
            <span className="text-xs text-emerald-600 font-medium flex items-center gap-1">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse inline-block" /> Live
            </span>
            <button onClick={() => { fetchConversations(); if (selectedPartnerId) fetchMessages(selectedPartnerId); }}
              className="p-2 hover:bg-gray-200 rounded-lg transition-colors text-gray-500">
              <RefreshCw className="w-4 h-4" />
            </button>
            <button onClick={() => setShowNewChat(!showNewChat)}
              className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-green-700 transition-colors shadow-sm">
              + New Chat
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden" style={{ height: "calc(100vh - 220px)" }}>
          <div className="flex h-full">
            {/* Sidebar */}
            <div className="w-72 border-r border-gray-100 flex-shrink-0 flex flex-col">
              <div className="p-3 border-b border-gray-50">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    value={searchUser}
                    onChange={(e) => setSearchUser(e.target.value)}
                    onFocus={() => setShowNewChat(true)}
                    placeholder="Search people..."
                    className="w-full pl-9 pr-3 py-2 bg-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-300"
                  />
                </div>
              </div>

              <div className="flex-1 overflow-y-auto">
                {/* New Chat search results */}
                <AnimatePresence>
                  {showNewChat && searchUser && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider px-4 py-2 bg-gray-50">People</p>
                      {filteredUsers.map((u) => (
                        <button key={u.id} onClick={() => startNewChat(u.id)}
                          className={`w-full p-3 flex items-center gap-3 hover:bg-green-50 text-left border-b border-gray-50 transition-colors ${selectedPartnerId === u.id ? "bg-green-50 border-l-4 border-l-green-500" : ""}`}>
                          <div className="w-9 h-9 rounded-full bg-green-gradient flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                            {u.name.charAt(0)}
                          </div>
                          <div className="min-w-0">
                            <p className="font-semibold text-gray-900 text-sm truncate">{u.name}</p>
                            <p className="text-xs text-green-600 capitalize">{u.role} • {u.location}</p>
                          </div>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Conversations */}
                {!showNewChat || !searchUser ? (
                  loadingConvs ? (
                    <div className="p-4 space-y-3">
                      {[...Array(4)].map((_, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <div className="w-10 h-10 skeleton rounded-full flex-shrink-0" />
                          <div className="flex-1 space-y-2">
                            <div className="h-3 skeleton rounded w-3/4" />
                            <div className="h-2 skeleton rounded w-1/2" />
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : conversations.length === 0 ? (
                    <div className="text-center py-12 px-4">
                      <MessageCircle className="w-10 h-10 text-gray-200 mx-auto mb-3" />
                      <p className="text-gray-400 text-sm">No conversations yet</p>
                      <p className="text-gray-300 text-xs mt-1">Search above to start chatting</p>
                    </div>
                  ) : (
                    conversations.map((conv) => (
                      <button key={conv.partnerId} onClick={() => selectConversation(conv.partnerId)}
                        className={`w-full p-4 flex items-start gap-3 hover:bg-gray-50 text-left border-b border-gray-50 transition-colors ${selectedPartnerId === conv.partnerId ? "bg-green-50 border-l-4 border-l-green-500" : ""}`}>
                        <div className="w-11 h-11 rounded-full bg-green-gradient flex items-center justify-center text-white font-bold text-lg flex-shrink-0 shadow-sm">
                          {conv.partnerName.charAt(0)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <p className="font-semibold text-gray-900 text-sm truncate">{conv.partnerName}</p>
                            {conv.unread > 0 && (
                              <span className="w-5 h-5 bg-green-500 rounded-full text-white text-xs flex items-center justify-center font-bold flex-shrink-0">{conv.unread}</span>
                            )}
                          </div>
                          <p className="text-xs text-green-600 font-medium capitalize">{conv.partnerRole} • {conv.partnerLocation}</p>
                          <p className="text-xs text-gray-400 truncate mt-0.5">{conv.lastMessage}</p>
                        </div>
                      </button>
                    ))
                  )
                ) : null}
              </div>
            </div>

            {/* Chat area */}
            <div className="flex-1 flex flex-col">
              {!selectedPartnerId ? (
                <div className="flex-1 flex items-center justify-center flex-col text-center p-8">
                  <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-4">
                    <MessageCircle className="w-10 h-10 text-green-600" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">Select a conversation</h3>
                  <p className="text-gray-400 text-sm">Choose from the left or search to start a new chat</p>
                </div>
              ) : (
                <>
                  {/* Chat header */}
                  <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-100 bg-white">
                    <div className="w-10 h-10 rounded-full bg-green-gradient flex items-center justify-center text-white font-bold shadow-sm">
                      {(selectedPartner?.partnerName || "?").charAt(0)}
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-gray-900">{selectedPartner?.partnerName || allUsers.find(u => u.id === selectedPartnerId)?.name || "User"}</p>
                      <p className="text-xs text-green-600 capitalize flex items-center gap-1">
                        <span className="w-2 h-2 bg-green-400 rounded-full inline-block" />
                        {selectedPartner?.partnerRole || allUsers.find(u => u.id === selectedPartnerId)?.role} • {selectedPartner?.partnerLocation || allUsers.find(u => u.id === selectedPartnerId)?.location}
                      </p>
                    </div>
                    <a href={`tel:${allUsers.find(u => u.id === selectedPartnerId)?.phone}`}
                      className="w-9 h-9 rounded-xl bg-green-50 flex items-center justify-center text-green-700 hover:bg-green-100 transition-colors">
                      <Phone className="w-4 h-4" />
                    </a>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 overflow-y-auto p-5 space-y-3 bg-gray-50">
                    {messages.length === 0 && (
                      <div className="text-center py-12">
                        <p className="text-4xl mb-3">👋</p>
                        <p className="text-gray-400 text-sm">No messages yet. Say hello!</p>
                      </div>
                    )}
                    {messages.map((msg) => {
                      const isMe = msg.fromId === user.id;
                      return (
                        <motion.div key={msg.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                          className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
                          {!isMe && (
                            <div className="w-7 h-7 rounded-full bg-green-gradient flex items-center justify-center text-white font-bold text-xs mr-2 mt-auto flex-shrink-0">
                              {msg.fromName.charAt(0)}
                            </div>
                          )}
                          <div className={`max-w-xs lg:max-w-sm px-4 py-3 rounded-2xl text-sm shadow-sm ${isMe ? "bg-green-600 text-white rounded-br-sm" : "bg-white text-gray-900 rounded-bl-sm border border-gray-100"}`}>
                            <p className="leading-relaxed">{msg.message}</p>
                            <div className={`flex items-center gap-1 mt-1.5 ${isMe ? "justify-end" : "justify-start"}`}>
                              <p className={`text-xs ${isMe ? "text-green-200" : "text-gray-400"}`}>
                                {timeAgo(msg.timestamp)}
                              </p>
                              {isMe && <CheckCheck className="w-3 h-3 text-green-200" />}
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                    <div ref={messagesEndRef} />
                  </div>

                  {/* Input */}
                  <form onSubmit={sendMessage} className="flex gap-3 p-4 border-t border-gray-100 bg-white">
                    <input value={input} onChange={(e) => setInput(e.target.value)}
                      placeholder={`Message ${selectedPartner?.partnerName || ""}...`}
                      className="flex-1 px-4 py-3 bg-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 text-sm transition-all"
                    />
                    <motion.button type="submit" disabled={!input.trim() || sending}
                      whileHover={{ scale: input.trim() && !sending ? 1.05 : 1 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-12 h-12 bg-green-gradient rounded-xl flex items-center justify-center text-white hover:opacity-90 transition-all disabled:opacity-40 shadow-md flex-shrink-0">
                      {sending ? <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" /> : <Send className="w-5 h-5" />}
                    </motion.button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
