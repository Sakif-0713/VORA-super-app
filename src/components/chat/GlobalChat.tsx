"use client";

import { useEffect, useState, useRef } from "react";
import { rtdb } from "@/lib/firebase/config";
import { ref, push, onValue, serverTimestamp, query, limitToLast, orderByChild } from "firebase/database";
import { useAuthStore } from "@/lib/store/useAuthStore";
import { MessageCircle, Crown, Send } from "lucide-react";

interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string | null;
  privilegeTier: string;
  text: string;
  timestamp: number;
}

export function GlobalChat() {
  const { user, userData } = useAuthStore();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom internally when new messages arrive
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
    }
  }, [messages]);

  // Subscribe to RTDB messages
  useEffect(() => {
    const chatRef = query(ref(rtdb, "global_chat"), limitToLast(50));
    
    const unsubscribe = onValue(chatRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const msgList = Object.entries(data).map(([key, value]: [string, any]) => ({
          id: key,
          ...value
        })).sort((a, b) => a.timestamp - b.timestamp);
        
        setMessages(msgList);
      } else {
        setMessages([]);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || !user) return;

    try {
      const chatRef = ref(rtdb, "global_chat");
      await push(chatRef, {
        senderId: user.uid,
        senderName: userData?.name || user.displayName || "Anonymous User",
        senderAvatar: userData?.avatar || user.photoURL || null,
        privilegeTier: userData?.privilegeTier || "bronze",
        text: inputText.trim(),
        timestamp: serverTimestamp(),
      });
      setInputText("");
    } catch (error: any) {
      alert("Error sending message. Check Firebase Database rules.");
      console.error(error);
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden relative">
      <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-background to-transparent z-10 pointer-events-none" />
      
      {/* Messages List */}
      <div 
        ref={scrollContainerRef}
        className="flex-1 overflow-y-auto pt-2 pb-24 px-1 flex flex-col gap-3 custom-scrollbar"
      >
        {messages.map((msg) => {
          const isMe = user?.uid === msg.senderId;
          const isGold = msg.privilegeTier === "gold";
          const isDiamond = msg.privilegeTier === "diamond";
          const isVIP = isGold || isDiamond;
          
          return (
            <div key={msg.id} className={`flex gap-3 text-xs md:text-sm ${isMe ? "justify-end" : "justify-start"}`}>
              <div className={`flex gap-2 max-w-[90%] ${isMe ? "flex-row-reverse" : "flex-row"}`}>
                
                {/* Avatar with Status Ring */}
                <div className="flex-shrink-0 mt-0.5 relative">
                  {msg.senderAvatar ? (
                    <img src={msg.senderAvatar} alt="avatar" className={`w-8 h-8 rounded-full object-cover border-2 ${
                      isDiamond ? "border-cyan animate-pulse shadow-[0_0_10px_rgba(0,209,255,0.5)]" : 
                      isGold ? "border-gold shadow-[0_0_8px_rgba(245,166,35,0.4)]" : "border-glass-border"
                    }`} referrerPolicy="no-referrer" />
                  ) : (
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 text-[10px] font-bold uppercase ${
                      isDiamond ? "bg-cyan/20 border-cyan text-cyan" : 
                      isGold ? "bg-gold/20 border-gold text-gold" : "bg-glass border-glass-border text-muted"
                    }`}>
                      {msg.senderName.substring(0, 2)}
                    </div>
                  )}
                  {isVIP && (
                    <div className={`absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center shadow-lg ${isDiamond ? "bg-cyan" : "bg-gold"}`}>
                      <Crown className="w-2.5 h-2.5 text-white" />
                    </div>
                  )}
                </div>
                
                <div className={`flex flex-col ${isMe ? "items-end" : "items-start"}`}>
                  {/* Nameplate with VIP Effects */}
                  <div className="flex items-center gap-1.5 mb-1 px-1">
                    <span className={`font-bold tracking-tight ${
                      isDiamond ? "text-cyan drop-shadow-[0_0_5px_rgba(0,209,255,0.8)] animate-pulse" : 
                      isGold ? "text-gold drop-shadow-[0_0_4px_rgba(245,166,35,0.6)]" : "text-muted"
                    }`}>
                      {isMe ? "You" : `@${msg.senderName.replace(/\s+/g, '_').toLowerCase()}`}
                    </span>
                    {isDiamond && (
                      <span className="text-[8px] font-black bg-cyan/20 text-cyan px-1.5 py-0.5 rounded-sm uppercase tracking-tighter border border-cyan/30">
                        DIAMOND VIP
                      </span>
                    )}
                    {isGold && !isDiamond && (
                      <span className="text-[8px] font-black bg-gold/20 text-gold px-1.5 py-0.5 rounded-sm uppercase tracking-tighter border border-gold/30">
                        GOLD VIP
                      </span>
                    )}
                  </div>

                  {/* Message Bubble with VIP Gradient */}
                  <div className={`px-4 py-2.5 rounded-2xl text-foreground/90 relative overflow-hidden ${
                    isMe 
                      ? "bg-glass border border-gold/30 rounded-tr-sm" 
                      : isDiamond 
                        ? "bg-cyan/10 border border-cyan/40 rounded-tl-sm shadow-[inset_0_0_15px_rgba(0,209,255,0.1)]"
                        : isGold
                          ? "bg-gold/10 border border-gold/40 rounded-tl-sm shadow-[inset_0_0_15px_rgba(245,166,35,0.1)]"
                          : "bg-glass border border-glass-border rounded-tl-sm"
                  }`}>
                    {/* Subtle VIP Shimmer Effect */}
                    {isVIP && (
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-[shimmer_3s_infinite] pointer-events-none" />
                    )}
                    <span className="relative z-10 font-medium">{msg.text}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Input Area */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background via-background/95 to-transparent z-10 flex items-end pb-1 pt-6 px-1">
        <form onSubmit={handleSendMessage} className="w-full relative">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={user ? "Join the conversation..." : "Sign in to chat..."}
            disabled={!user}
            className="w-full py-3 pl-4 pr-12 bg-background/80 backdrop-blur-md border border-glass-border focus:border-gold/50 rounded-xl text-sm text-foreground focus:outline-none transition-colors shadow-lg placeholder:text-muted disabled:opacity-50"
          />
          <button 
            type="submit" 
            disabled={!user || !inputText.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-gold/10 hover:bg-gold/20 text-gold rounded-lg transition-colors disabled:opacity-50 disabled:hover:bg-gold/10"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
