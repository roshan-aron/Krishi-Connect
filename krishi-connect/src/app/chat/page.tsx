"use client";
import { useState, useEffect, useRef } from "react";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { Send, MessageCircle } from "lucide-react";

interface Message {
  id: string;
  from: string;
  fromName: string;
  text: string;
  timestamp: string;
  mine: boolean;
}

const DEMO_CONVERSATIONS = [
  { id: "conv_1", name: "Ramesh Kumar", role: "Farmer", location: "Nashik, MH", lastMessage: "Yes, the tomatoes are ready for pickup.", unread: 2 },
  { id: "conv_2", name: "Anil Sharma", role: "Buyer", location: "Mumbai, MH", lastMessage: "What is the minimum order quantity?", unread: 0 },
  { id: "conv_3", name: "Sunita Devi", role: "Farmer", location: "Amritsar, PB", lastMessage: "I can deliver within 2 days.", unread: 1 },
];

const DEMO_MESSAGES: Message[] = [
  { id: "m1", from: "other", fromName: "Ramesh Kumar", text: "Namaste! I saw your interest in my tomatoes.", timestamp: "10:00 AM", mine: false },
  { id: "m2", from: "me", fromName: "You", text: "Yes, I need 50kg. What is the final rate?", timestamp: "10:02 AM", mine: true },
  { id: "m3", from: "other", fromName: "Ramesh Kumar", text: "For 50kg I can give ₹22/kg. It's Grade A, freshly harvested this morning.", timestamp: "10:05 AM", mine: false },
  { id: "m4", from: "me", fromName: "You", text: "That's a good price. Can you deliver to Mumbai?", timestamp: "10:07 AM", mine: true },
  { id: "m5", from: "other", fromName: "Ramesh Kumar", text: "Yes, the tomatoes are ready for pickup. Delivery charges extra ₹200.", timestamp: "10:10 AM", mine: false },
];

export default function ChatPage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [selectedConv, setSelectedConv] = useState(DEMO_CONVERSATIONS[0]);
  const [messages, setMessages] = useState<Message[]>(DEMO_MESSAGES);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isLoading && !user) router.push("/login");
  }, [user, isLoading, router]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const newMsg: Message = {
      id: `m_${Date.now()}`,
      from: "me",
      fromName: "You",
      text: input.trim(),
      timestamp: new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
      mine: true,
    };
    setMessages((prev) => [...prev, newMsg]);
    setInput("");

    // Auto-reply after delay
    setTimeout(() => {
      const replies = [
        "That sounds good! I'll arrange it.",
        "Yes, we can discuss that. When do you need it?",
        "Please go ahead and place the order on the app.",
        "The quality is very good, you won't be disappointed.",
        "I'll check the availability and get back to you.",
      ];
      const reply: Message = {
        id: `m_${Date.now()}_r`,
        from: "other",
        fromName: selectedConv.name,
        text: replies[Math.floor(Math.random() * replies.length)],
        timestamp: new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
        mine: false,
      };
      setMessages((prev) => [...prev, reply]);
    }, 1200 + Math.random() * 1000);
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <MessageCircle className="w-7 h-7 text-green-700" /> Messages
        </h1>

        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden h-[calc(100vh-220px)] flex">
          {/* Conversations list */}
          <div className="w-72 border-r border-gray-100 flex-shrink-0 overflow-y-auto">
            {DEMO_CONVERSATIONS.map((conv) => (
              <button key={conv.id} onClick={() => setSelectedConv(conv)}
                className={`w-full p-4 flex items-start gap-3 hover:bg-gray-50 transition-colors border-b border-gray-50 text-left ${selectedConv.id === conv.id ? "bg-green-50 border-l-4 border-l-green-500" : ""}`}>
                <div className="w-11 h-11 rounded-full bg-green-gradient flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                  {conv.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-gray-900 text-sm truncate">{conv.name}</p>
                    {conv.unread > 0 && (
                      <span className="w-5 h-5 bg-green-500 rounded-full text-white text-xs flex items-center justify-center font-bold flex-shrink-0">{conv.unread}</span>
                    )}
                  </div>
                  <p className="text-xs text-green-600 font-medium">{conv.role} • {conv.location}</p>
                  <p className="text-xs text-gray-400 truncate mt-0.5">{conv.lastMessage}</p>
                </div>
              </button>
            ))}
          </div>

          {/* Chat area */}
          <div className="flex-1 flex flex-col">
            {/* Chat header */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-100">
              <div className="w-10 h-10 rounded-full bg-green-gradient flex items-center justify-center text-white font-bold">
                {selectedConv.name.charAt(0)}
              </div>
              <div>
                <p className="font-bold text-gray-900">{selectedConv.name}</p>
                <p className="text-xs text-green-600">{selectedConv.role} • {selectedConv.location} • 🟢 Online</p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.mine ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-xs lg:max-w-sm px-4 py-3 rounded-2xl text-sm shadow-sm ${
                    msg.mine
                      ? "bg-green-600 text-white rounded-br-sm"
                      : "bg-gray-100 text-gray-900 rounded-bl-sm"
                  }`}>
                    <p className="leading-relaxed">{msg.text}</p>
                    <p className={`text-xs mt-1.5 ${msg.mine ? "text-green-200" : "text-gray-400"}`}>{msg.timestamp}</p>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef}></div>
            </div>

            {/* Input */}
            <form onSubmit={sendMessage} className="flex gap-3 p-4 border-t border-gray-100">
              <input value={input} onChange={(e) => setInput(e.target.value)}
                placeholder={`Message ${selectedConv.name}...`}
                className="flex-1 px-4 py-3 bg-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 text-sm" />
              <button type="submit" disabled={!input.trim()}
                className="w-12 h-12 bg-green-gradient rounded-xl flex items-center justify-center text-white hover:opacity-90 transition-all disabled:opacity-40 shadow-md">
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
