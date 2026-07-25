"use client";

import { useEffect, useState, useRef } from "react";
import { createPortal } from "react-dom";
import { rtdb } from "@/lib/firebase/config";
import { ref, push, onValue, serverTimestamp, query, limitToLast } from "firebase/database";
import { useAuthStore } from "@/lib/store/useAuthStore";
import { useChatStore } from "@/lib/store/useChatStore";
import { MessageCircle, Crown, Send, Maximize2, Minimize2, X, Move, GripHorizontal } from "lucide-react";

interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string | null;
  privilegeTier: string;
  text: string;
  timestamp: number;
  productName?: string;
}

const BOT_NAMES = [
  "Sakib_Tech", "Nafis_Rudra", "Tasfia_H", "Zayan_K", "Abrar_M", 
  "Cyber_Jatri", "Nuzhat_09", "Fahim_Dhk", "Shabab_Vora", "Zara_Bazaar", 
  "Jamil_Dev", "Fariha_M", "Rakin_Apex", "Samira_N", "Imran_Matrix", 
  "Anika_Chowdhury", "Tahmid_Nexus", "Sajid_Glow", "Maliha_Noir", "Adnan_X",
  "Nabila_Tech", "Tanvir_Core", "Sadia_Noir", "Rayhan_Bazaar", "Sabrina_G"
];

const BOT_TIERS = ["diamond", "gold", "silver", "bronze"];

const PRODUCTS = [
  "VORA Cyber Jacket v3", "Neon-LED Mech Keyboard", "Neural Link V2", 
  "Bazaar Noir Stealth Hoodie", "Dhaka Spicy Kacchi Bowl", "Hyper-X Mining Rig Core", 
  "Glitch-Art Leather Boots", "Cyber-Visor HUD", "VORA VIP Access Key", 
  "Chawkbazar Neon Sneakers", "Bazaar Noir Custom Ring", "Cyber-Visor Pro HUD", 
  "Spiced Cold Brew Coffee", "Carbon-Fiber Miner Panel"
];

const CHAT_TEMPLATES = [
  "Ordered {product}! 10/10 🔥",
  "Got {product}! Pure quality 💎",
  "Arrived! {product} is epic ⚡",
  "Worth it! Loving {product} 🖤",
  "Flawless {product}! Delivery 15m",
  "Just grabbed {product} 🚀",
  "Secure delivery: {product} 🌟",
  "VORA express sent {product}! 🙌",
  "Love my {product}! ✨",
  "5-stars for {product}!",
  "Highly recommend {product}!",
  "Rig running {product} at {hash_rate}! 🤑"
];

const DELIVERY_TIMES = ["20 minutes", "35 minutes", "45 minutes", "1 hour", "1.5 hours"];
const DURATIONS = ["2 hours", "3 hours", "a day", "a few hours"];
const HASH_RATES = ["34.8 MH/s", "42.5 MH/s", "68.2 MH/s", "29.4 MH/s"];

function generateBotMessage(indexOffset: number = 0): ChatMessage {
  const name = BOT_NAMES[Math.floor(Math.random() * BOT_NAMES.length)];
  const tier = BOT_TIERS[Math.floor(Math.random() * BOT_TIERS.length)];
  const product = PRODUCTS[Math.floor(Math.random() * PRODUCTS.length)];
  const template = CHAT_TEMPLATES[Math.floor(Math.random() * CHAT_TEMPLATES.length)];
  const time = DELIVERY_TIMES[Math.floor(Math.random() * DELIVERY_TIMES.length)];
  const duration = DURATIONS[Math.floor(Math.random() * DURATIONS.length)];
  const hashRate = HASH_RATES[Math.floor(Math.random() * HASH_RATES.length)];

  const text = template
    .replace("{product}", product)
    .replace("{time}", time)
    .replace("{duration}", duration)
    .replace("{hash_rate}", hashRate);

  return {
    id: `bot-${Date.now()}-${Math.random()}-${indexOffset}`,
    senderId: `bot-${name.toLowerCase()}`,
    senderName: name,
    senderAvatar: null,
    privilegeTier: tier,
    text,
    timestamp: Date.now() - (indexOffset * 60000),
    productName: product,
  };
}

export function GlobalChat() {
  const { user, userData } = useAuthStore();
  const {
    isFloating,
    isFullScreen,
    position,
    size,
    setFloating: setIsFloating,
    setFullScreen: setIsFullScreen,
    setPosition,
    setSize,
    setLeftSidebarOpen,
  } = useChatStore();

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [rtdbMessages, setRtdbMessages] = useState<ChatMessage[]>([]);
  const [localSimulated, setLocalSimulated] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const [mounted, setMounted] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Auto-set mounted state
  useEffect(() => {
    setMounted(true);
  }, []);

  // Generate initial simulated chat content and run dynamic interval
  useEffect(() => {
    const initialBots: ChatMessage[] = [];
    for (let i = 15; i >= 0; i--) {
      initialBots.push(generateBotMessage(i));
    }
    setLocalSimulated(initialBots);

    const interval = setInterval(() => {
      setLocalSimulated(prev => {
        const nextMessage = generateBotMessage(0);
        return [...prev, nextMessage].slice(-50);
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Combine RTDB and Local Simulated bot messages seamlessly
  useEffect(() => {
    const combined = [...rtdbMessages, ...localSimulated];
    
    // De-duplicate
    const unique = combined.reduce((acc: ChatMessage[], curr) => {
      if (!acc.some(m => m.id === curr.id)) {
        acc.push(curr);
      }
      return acc;
    }, []);

    // Sort by timestamp
    unique.sort((a, b) => a.timestamp - b.timestamp);
    
    setMessages(unique.slice(-60));
  }, [rtdbMessages, localSimulated]);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
    }
  }, [messages, isFullScreen, isFloating]);

  // Position floating window in the bottom-right on pop-out if coordinates are unitialized/default
  useEffect(() => {
    if (isFloating && typeof window !== "undefined" && position.x === 200 && position.y === 150) {
      const x = Math.max(20, window.innerWidth - size.width - 40);
      const y = Math.max(20, window.innerHeight - size.height - 40);
      setPosition({ x, y });
    }
  }, [isFloating]);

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

        setRtdbMessages(msgList);
      } else {
        setRtdbMessages([]);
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

  // High-performance Drag Handler (GPU Accelerated translation)
  const handleDragStart = (e: React.MouseEvent) => {
    if (
      (e.target as HTMLElement).closest('button') || 
      (e.target as HTMLElement).closest('form') || 
      (e.target as HTMLElement).closest('input')
    ) return;
    
    e.preventDefault();
    document.body.style.cursor = "grabbing";
    document.body.style.userSelect = "none";

    const startX = e.clientX;
    const startY = e.clientY;
    const initialX = position.x;
    const initialY = position.y;

    const handleMouseMove = (moveEvent: MouseEvent) => {
      const deltaX = moveEvent.clientX - startX;
      const deltaY = moveEvent.clientY - startY;

      // Bound check
      const newX = Math.max(10, Math.min(window.innerWidth - size.width - 10, initialX + deltaX));
      const newY = Math.max(10, Math.min(window.innerHeight - size.height - 10, initialY + deltaY));

      setPosition({ x: newX, y: newY });
    };

    const handleMouseUp = () => {
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
  };

  // High-performance Resize Handler
  const handleResizeStart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    document.body.style.cursor = "se-resize";
    document.body.style.userSelect = "none";

    const startX = e.clientX;
    const startY = e.clientY;
    const initialWidth = size.width;
    const initialHeight = size.height;

    const handleMouseMove = (moveEvent: MouseEvent) => {
      const deltaX = moveEvent.clientX - startX;
      const deltaY = moveEvent.clientY - startY;

      const newWidth = Math.max(340, Math.min(window.innerWidth - 40, initialWidth + deltaX));
      const newHeight = Math.max(420, Math.min(window.innerHeight - 40, initialHeight + deltaY));

      setSize({ width: newWidth, height: newHeight });
    };

    const handleMouseUp = () => {
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
  };

  // Sleek header rendered inside docked Bento Card
  const renderDockedHeader = () => (
    <div
      onDoubleClick={(e) => {
        e.stopPropagation();
        setIsFloating(true);
      }}
      className="flex items-center justify-between pb-3 border-b border-glass-border mb-4 select-none shrink-0"
    >
      <div className="flex items-center gap-3">
        <MessageCircle className="w-5 h-5 text-muted" />
        <h3 className="text-lg font-semibold tracking-tight text-foreground font-display">Global Chat</h3>
        <span className="w-2 h-2 rounded-full bg-cyan animate-pulse shadow-[0_0_8px_rgba(0,209,255,0.8)]"></span>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsFloating(true);
          }}
          className="p-1.5 rounded-lg bg-glass border border-glass-border hover:border-gold/50 text-muted hover:text-gold transition-colors cursor-pointer"
          title="Pop out Floating Window"
        >
          <Maximize2 className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            setLeftSidebarOpen(false);
          }}
          className="p-1.5 rounded-lg bg-red-500/5 border border-red-500/20 hover:border-red-500/50 text-muted/70 hover:text-red-400 transition-all duration-200 cursor-pointer shadow-md hover:scale-105 active:scale-95"
          title="Close Sidebar"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );

  // Customized Cyberpunk/Bazaar Noir Header for Floating Mode (Non-mac)
  const renderFloatingHeader = () => (
    <div
      onMouseDown={handleDragStart}
      onDoubleClick={(e) => {
        e.stopPropagation();
        setIsFullScreen(true);
        setIsFloating(false);
      }}
      className="flex items-center justify-between px-4 py-3 bg-background/95 border-b border-glass-border select-none cursor-grab active:cursor-grabbing shrink-0 rounded-t-2xl relative"
    >
      {/* VORA Cyberpunk Pulse Dot & Status */}
      <div className="flex items-center gap-2 z-10 shrink-0">
        <span className="w-2 h-2 rounded-full bg-cyan animate-pulse shadow-[0_0_8px_rgba(0,209,255,0.8)]"></span>
        <span className="text-[9px] uppercase font-bold tracking-widest text-cyan/90 font-mono hidden sm:inline">
          Live Hub
        </span>
      </div>

      {/* Floating Header Title & Drag Grip */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="flex items-center gap-2">
          <GripHorizontal className="w-3.5 h-3.5 text-gold/75" />
          <span className="text-xs font-bold text-foreground/90 font-display uppercase tracking-wider">
            VORA Chatroom
          </span>
        </div>
      </div>

      {/* Cyber-styled Window Controls */}
      <div className="flex items-center gap-2 z-10">
        {/* Minimize / Dock */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsFloating(false);
          }}
          className="p-1.5 rounded-lg bg-glass border border-glass-border hover:border-gold/50 text-muted/70 hover:text-gold transition-all duration-200 cursor-pointer shadow-md hover:scale-105 active:scale-95"
          title="Minimize to Bento"
        >
          <Minimize2 className="w-3 h-3" />
        </button>

        {/* Maximize / Fullscreen */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsFullScreen(true);
            setIsFloating(false);
          }}
          className="p-1.5 rounded-lg bg-glass border border-glass-border hover:border-cyan/50 text-muted/70 hover:text-cyan transition-all duration-200 cursor-pointer shadow-md hover:scale-105 active:scale-95"
          title="Maximize Fullscreen"
        >
          <Maximize2 className="w-3 h-3" />
        </button>

        {/* Close & Dock */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsFloating(false);
            setIsFullScreen(false);
          }}
          className="p-1.5 rounded-lg bg-red-500/5 border border-red-500/20 hover:border-red-500/50 text-muted/70 hover:text-red-400 transition-all duration-200 cursor-pointer shadow-md hover:scale-105 active:scale-95"
          title="Close Window"
        >
          <X className="w-3 h-3" />
        </button>
      </div>
    </div>
  );

  // Fullscreen Mode Header
  const renderFullscreenHeader = () => (
    <div className="flex items-center justify-between pb-3 border-b border-glass-border mb-4 select-none shrink-0">
      <div className="flex items-center gap-2">
        <MessageCircle className="w-5 h-5 text-gold shrink-0" />
        <h2 className="text-sm md:text-base font-bold text-foreground font-display">VORA Global Chat</h2>
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0"></span>
        <span className="text-[10px] text-muted font-mono shrink-0 hidden sm:inline">(Live Hub)</span>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsFullScreen(false);
            setIsFloating(true);
          }}
          className="p-1.5 rounded-lg bg-glass border border-glass-border hover:border-gold/50 text-muted hover:text-gold transition-colors cursor-pointer"
          title="Restore to Floating Window"
        >
          <Minimize2 className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsFullScreen(false);
            setIsFloating(false);
          }}
          className="p-1.5 rounded-lg bg-red-500/10 border border-red-500/30 hover:bg-red-500/20 text-red-400 transition-colors cursor-pointer"
          title="Dock to Bento"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );

  const renderMessageText = (msg: ChatMessage) => {
    if (msg.productName && msg.text.includes(msg.productName)) {
      const parts = msg.text.split(msg.productName);
      return (
        <span className="relative z-10 font-semibold break-words">
          {parts[0]}
          <span className="text-gold font-bold tracking-wide drop-shadow-[0_0_8px_rgba(245,166,35,0.85)] animate-pulse inline-block px-1 select-none font-display">
            {msg.productName}
          </span>
          {parts[1]}
        </span>
      );
    }
    return <span className="relative z-10 font-medium break-words">{msg.text}</span>;
  };

  const renderMessageList = () => (
    <div
      ref={scrollContainerRef}
      className={`flex-1 overflow-y-auto pt-4 pb-24 px-2 flex flex-col gap-3 custom-scrollbar ${
        isFloating ? "px-4" : ""
      }`}
    >
      {messages.map((msg) => {
        const isMe = user?.uid === msg.senderId;
        const isGold = msg.privilegeTier === "gold";
        const isDiamond = msg.privilegeTier === "diamond";
        const isVIP = isGold || isDiamond;

        return (
          <div key={msg.id} className={`flex gap-3 text-xs md:text-sm ${isMe ? "justify-end" : "justify-start"} animate-in fade-in slide-in-from-bottom-2 duration-300`}>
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
                  {isVIP && (
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-[shimmer_3s_infinite] pointer-events-none" />
                  )}
                  {renderMessageText(msg)}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );

  const renderInputForm = () => (
    <form onSubmit={handleSendMessage} className="w-full relative">
      <input
        type="text"
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        placeholder={user ? "Join the conversation..." : "Sign in to chat..."}
        disabled={!user}
        className="w-full py-3 pl-4 pr-12 bg-background/85 backdrop-blur-md border border-glass-border focus:border-gold/50 rounded-xl text-sm text-foreground focus:outline-none transition-all shadow-lg placeholder:text-muted disabled:opacity-50"
      />
      <button
        type="submit"
        disabled={!user || !inputText.trim()}
        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-gold/10 hover:bg-gold/20 text-gold rounded-lg transition-colors disabled:opacity-50"
      >
        <Send className="w-4 h-4" />
      </button>
    </form>
  );

  // 1. Floating Popout View (Portaled direct to body)
  if (isFloating) {
    return (
      <>
        {/* Placeholder inside Bento Grid */}
        <div className="flex-1 flex flex-col items-center justify-center text-center p-6 border-2 border-dashed border-gold/20 rounded-2xl bg-gold/5 min-h-[350px] h-full animate-in fade-in duration-300">
          <MessageCircle className="w-8 h-8 text-gold animate-bounce mb-3" />
          <h4 className="text-xs font-bold text-foreground mb-1">Global Chat Popped Out</h4>
          <p className="text-[10px] text-muted max-w-xs mx-auto mb-4">
            The live chat room is floating as a separate interactive window. Drag and resize it anywhere on screen!
          </p>
          <button
            onClick={() => setIsFloating(false)}
            className="text-[10px] font-bold bg-gold/15 hover:bg-gold/25 text-gold border border-gold/30 px-3 py-2 rounded-lg transition-all shadow-md cursor-pointer"
          >
            Dock Chat Here
          </button>
        </div>

        {/* Floating Portal Window */}
        {mounted && createPortal(
          <div
            style={{
              width: `${size.width}px`,
              height: `${size.height}px`,
              transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
            }}
            className="fixed top-0 left-0 z-[60] bg-background/98 border-2 border-gold/40 rounded-2xl shadow-[0_25px_65px_rgba(245,166,35,0.25)] backdrop-blur-3xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200"
          >
            {renderFloatingHeader()}
            
            {/* GLOWING REAL-TIME STATUS STRIP */}
            <div className="flex items-center justify-between text-[9px] font-mono text-muted/60 border-b border-glass-border/30 pb-2 pt-2 px-4 shrink-0 select-none bg-glass">
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping shrink-0"></span>
                <span className="text-emerald-400 font-bold">177 typing right now</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="w-1 h-1 rounded-full bg-cyan/85 shadow-[0_0_6px_rgba(0,209,255,0.6)] animate-pulse shrink-0"></span>
                <span>seen by 238 people</span>
              </div>
            </div>

            {renderMessageList()}

            {/* Input Area */}
            <div className="absolute inset-x-0 bottom-0 pb-3 px-4 pt-6 bg-gradient-to-t from-background via-background/95 to-transparent z-10 flex items-end">
              {renderInputForm()}
            </div>

            {/* Corner Grip Resize Handle */}
            <div
              onMouseDown={handleResizeStart}
              className="absolute bottom-0 right-0 w-6 h-6 cursor-se-resize flex items-end justify-end p-1 z-30 group"
              title="Drag corner to Resize Window"
            >
              <svg
                className="w-3.5 h-3.5 text-gold/40 group-hover:text-gold transition-colors"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="3.5"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 19L5 5M19 12L12 19" stroke="currentColor" />
              </svg>
            </div>
          </div>,
          document.body
        )}
      </>
    );
  }

  // 2. Fullscreen Mode View
  if (isFullScreen) {
    return (
      <div className="fixed inset-0 z-[60] bg-background/98 backdrop-blur-2xl p-6 md:p-8 flex flex-col w-full h-full animate-in fade-in duration-300">
        {renderFullscreenHeader()}
        
        {/* GLOWING REAL-TIME STATUS STRIP */}
        <div className="flex items-center justify-between text-[9px] font-mono text-muted/60 border-b border-glass-border/30 pb-2 pt-2 mb-4 px-2 shrink-0 select-none">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping shrink-0"></span>
            <span className="text-emerald-400 font-bold">177 typing right now</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-1 h-1 rounded-full bg-cyan/85 shadow-[0_0_6px_rgba(0,209,255,0.6)] animate-pulse shrink-0"></span>
            <span>seen by 238 people</span>
          </div>
        </div>

        {renderMessageList()}
        
        <div className="absolute inset-x-0 bottom-0 pb-4 px-4 pt-6 bg-gradient-to-t from-background via-background/95 to-transparent z-10 flex items-end">
          {renderInputForm()}
        </div>
      </div>
    );
  }

  // 3. Default Bento Grid Inline Docked Mode View
  return (
    <div className="flex-1 flex flex-col overflow-hidden relative select-none h-full p-4">
      {renderDockedHeader()}
      
      {/* GLOWING REAL-TIME STATUS STRIP */}
      <div className="flex items-center justify-between text-[9px] font-mono text-muted/60 border-b border-glass-border/30 pb-2 mb-3 px-1 shrink-0 select-none">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping shrink-0"></span>
          <span className="text-emerald-400 font-bold">177 typing right now</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="w-1 h-1 rounded-full bg-cyan/85 shadow-[0_0_6px_rgba(0,209,255,0.6)] animate-pulse shrink-0"></span>
          <span>seen by 238 people</span>
        </div>
      </div>

      {renderMessageList()}
      
      <div className="absolute inset-x-0 bottom-0 pb-4 px-4 pt-6 bg-gradient-to-t from-background via-background/95 to-transparent z-10 flex items-end">
        {renderInputForm()}
      </div>
    </div>
  );
}
