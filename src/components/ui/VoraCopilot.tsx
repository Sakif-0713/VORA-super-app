"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, X, Mic, Send, Minimize2, Maximize2, Sparkles, Cpu, Activity, Zap } from "lucide-react";
import { usePathname } from "next/navigation";
import { useChatStore } from "@/lib/store/useChatStore";

type Message = {
  id: string;
  role: "user" | "ai";
  text: string;
};

interface VoraCopilotProps {
  isSidebar?: boolean;
}

export function VoraCopilot({ isSidebar = false }: VoraCopilotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: "1", role: "ai", text: "Hi! I'm VORA, your AI assistant. How can I help you explore the app or answer any questions you have today? 😊" }
  ]);
  const [input, setInput] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Pull global chat store properties
  const { isFloating, position, size, setRightSidebarOpen } = useChatStore();
  const [bottomOffset, setBottomOffset] = useState("24px");

  // Dynamic overlap checking for Global Chat window (only relevant for floating instance)
  useEffect(() => {
    if (isSidebar || !isFloating || typeof window === "undefined") {
      setBottomOffset("24px");
      return;
    }

    const checkOverlap = () => {
      const padding = 160;
      const overlapsX = position.x + size.width >= window.innerWidth - padding;
      const overlapsY = position.y + size.height >= window.innerHeight - padding;

      if (overlapsX && overlapsY) {
        const targetBottom = window.innerHeight - position.y + 20;
        setBottomOffset(`${targetBottom}px`);
      } else {
        setBottomOffset("24px");
      }
    };

    checkOverlap();
    window.addEventListener("resize", checkOverlap);
    return () => window.removeEventListener("resize", checkOverlap);
  }, [isFloating, position, size, isSidebar]);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Context-aware greetings based on route
  useEffect(() => {
    if ((isOpen || isSidebar) && messages.length === 1) {
      if (pathname.includes("/shop")) {
        setMessages(prev => [...prev, { id: Date.now().toString(), role: "ai", text: "Welcome to the VORA Shop! I'm here to help you find the best tech and gear. What are you looking for today? 🛍️" }]);
      } else if (pathname.includes("/mine")) {
        setMessages(prev => [...prev, { id: Date.now().toString(), role: "ai", text: "Welcome to the Mining dashboard! Let me know if you have any questions about how mining works or how your GPU is utilized. ⚡" }]);
      }
    }
  }, [isOpen, isSidebar, pathname]);

  const handleSend = () => {
    if (!input.trim()) return;
    
    const newMsg: Message = { id: Date.now().toString(), role: "user", text: input };
    setMessages(prev => [...prev, newMsg]);
    setInput("");
    setIsTyping(true);

    // Dynamic, high-fidelity AI response routing engine
    setTimeout(() => {
      const lowerInput = newMsg.text.toLowerCase();
      let responseText = "";

      const GREETINGS = [
        "Hi! I'm VORA, your AI companion. I'm here to help you navigate the app, find products, or check your mining status. What's on your mind today? 😊",
        "Hello! Great to connect with you. How can I help make your VORA experience even better today?",
        "Hey! Welcome back. I'm ready to assist you with shopping, mining, or anything else you'd like to explore in the app. Let me know what you need!",
        "Hi there! How is your day going? I'm here to help you find whatever you're looking for. Just ask!"
      ];

      const SHOP_RESPONSES = [
        "We want to make sure you get your orders quickly! All VORA deliveries in Dhaka are securely packed and typically arrive in under 45 minutes. You can check the Shop page to see what's in stock. 🛍️",
        "If you're looking for recommendations, our VORA Cyber Jacket v3 is extremely popular right now! Feel free to head over to the Shop tab to check it out.",
        "Your shopping cart is fully secured and linked to your account, so you can add items now and checkout whenever you're ready! Let me know if you need help finding anything. 📦"
      ];

      const MINING_RESPONSES = [
        "Our GPU Miner lets you contribute your device's computational power to earn $VORA coins. You can easily start or stop it from the Mine page! ⚡",
        "Earning points (PTS) is designed to be fun! You can watch reels, complete simple daily tasks, or keep the GPU miner running. Every bit counts towards your rewards!",
        "Your mining hashrate depends on your device's graphics card. High-performance GPUs will automatically yield higher hashrates and rewards, but any modern device can join in! 💻"
      ];

      const CREATOR_RESPONSES = [
        "I'm VORA AI, created by the VORA developer team in collaboration with advanced AI models to make your journey through the super-app seamless and enjoyable! 🚀",
        "I was built to be your friendly assistant, combining local expertise with powerful AI to help you shop, mine, and explore VORA's services easily."
      ];

      const HELP_RESPONSES = [
        "I'm here to help! You can use the Shop tab to buy premium gear, use the Mine tab to earn VORA coins, or watch engaging videos in the Reels tab. Feel free to drag or resize this chat window to make it comfortable for you! 🌟",
        "I can guide you through the entire app. Just type keywords like 'shop', 'mine', 'reels', 'wallet' or ask me any general question you have!"
      ];

      const FALLBACK_RESPONSES = [
        "That's a great question! I'm here to help you get the most out of VORA. Could you tell me a bit more about what you're trying to do?",
        "I'd love to help with that! Let me know if you'd like me to guide you to the Shop, the Mining dashboard, or explain any of our rewards.",
        "I appreciate your input! The VORA network is fully active today and running smoothly. Let me know what we should look at next.",
        "That sounds interesting! Let's explore that. What details are you most curious about?",
        "Got it! I'm scanning our resources to give you the best assistance possible. What else is on your mind? 🌟",
        "That's a wonderful point. Our goal is to make the VORA experience as smooth and rewarding as possible for everyone in Dhaka. How can I assist you further?",
        "Our system is operating perfectly and ready for whatever you need. Are you interested in checking out some new products or starting a mining session?",
        "Thank you for sharing that! I'm always learning and improving to help you better. Let me know what you'd like to do next. ⚡",
        "I'm on it! Let me know if you want to head over to the Shop, or check your active rewards. I'm here to guide you step-by-step!",
        "Understood! Let's make it happen. What would you like to check out first?"
      ];

      if (lowerInput.includes("hello") || lowerInput.includes("hi") || lowerInput.includes("hey") || lowerInput.includes("sup") || lowerInput.includes("yo") || lowerInput.includes("how are you") || lowerInput.includes("who are you")) {
        responseText = GREETINGS[Math.floor(Math.random() * GREETINGS.length)];
      } else if (lowerInput.includes("shop") || lowerInput.includes("buy") || lowerInput.includes("product") || lowerInput.includes("order") || lowerInput.includes("cart") || lowerInput.includes("jacket")) {
        responseText = SHOP_RESPONSES[Math.floor(Math.random() * SHOP_RESPONSES.length)];
      } else if (lowerInput.includes("mine") || lowerInput.includes("crypto") || lowerInput.includes("coin") || lowerInput.includes("gpu") || lowerInput.includes("rig") || lowerInput.includes("points") || lowerInput.includes("pts")) {
        responseText = MINING_RESPONSES[Math.floor(Math.random() * MINING_RESPONSES.length)];
      } else if (lowerInput.includes("creator") || lowerInput.includes("developer") || lowerInput.includes("made you") || lowerInput.includes("built you") || lowerInput.includes("deepmind") || lowerInput.includes("team")) {
        responseText = CREATOR_RESPONSES[Math.floor(Math.random() * CREATOR_RESPONSES.length)];
      } else if (lowerInput.includes("help") || lowerInput.includes("guide") || lowerInput.includes("features")) {
        responseText = HELP_RESPONSES[Math.floor(Math.random() * HELP_RESPONSES.length)];
      } else {
        responseText = FALLBACK_RESPONSES[Math.floor(Math.random() * FALLBACK_RESPONSES.length)];
      }

      setMessages(prev => [...prev, { id: Date.now().toString(), role: "ai", text: responseText }]);
      setIsTyping(false);
    }, 1200);
  };

  const toggleListening = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert("Speech recognition is not supported in this browser.");
      return;
    }
    
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    
    if (isListening) {
      recognition.stop();
      setIsListening(false);
      return;
    }

    setIsListening(true);
    recognition.start();

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
      setIsListening(false);
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };
  };

  // 1. Persistent Sidebar Render Mode (No floating boundaries or screen limitations)
  if (isSidebar) {
    return (
      <div className="flex flex-col h-full w-full bg-background/80 select-none overflow-hidden relative">
        
        {/* Sidebar Header */}
        <div className="p-4 border-b border-glass-border/30 flex items-center justify-between bg-gradient-to-r from-gold/10 to-transparent shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center shadow-[0_0_12px_rgba(217,119,6,0.3)]">
              <Bot className="w-4 h-4 text-cyan animate-pulse" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-foreground font-display uppercase tracking-wider">VORA AI Copilot</h3>
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="text-[9px] text-emerald-500 font-mono">Agent Active</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-cyan animate-pulse shrink-0 hidden sm:inline" />
            <button
              onClick={() => setRightSidebarOpen(false)}
              className="p-1.5 rounded-lg bg-red-500/5 border border-red-500/20 hover:border-red-500/50 text-muted/70 hover:text-red-400 transition-all duration-200 cursor-pointer hover:scale-105 active:scale-95 shrink-0"
              title="Close Sidebar"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Scrollable Messages Panel */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar pb-24">
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div 
                className={`max-w-[88%] rounded-2xl p-3 text-xs leading-relaxed border ${
                  msg.role === "user" 
                    ? "bg-gradient-to-r from-gold to-ember text-white rounded-br-sm shadow-md" 
                    : "bg-glass border-glass-border text-foreground rounded-bl-sm"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start animate-pulse">
              <div className="bg-glass border border-glass-border rounded-2xl rounded-bl-sm p-3 text-muted flex gap-1 items-center">
                <span className="w-1 h-1.5 rounded-full bg-cyan animate-bounce" style={{ animationDelay: '0s' }} />
                <span className="w-1 h-1.5 rounded-full bg-cyan animate-bounce" style={{ animationDelay: '0.2s' }} />
                <span className="w-1 h-1.5 rounded-full bg-cyan animate-bounce" style={{ animationDelay: '0.4s' }} />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Form */}
        <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-background via-background/90 to-transparent z-10 shrink-0">
          <div className="relative flex items-center bg-glass backdrop-blur-md rounded-xl border border-glass-border focus-within:border-gold/50 transition-colors shadow-lg">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ask VORA..."
              className="flex-1 bg-transparent border-none text-foreground text-xs px-4 py-3 focus:outline-none placeholder:text-muted/60"
            />
            <div className="flex items-center gap-1 pr-2">
              <button 
                onClick={toggleListening}
                className={`p-2 rounded-lg transition-colors cursor-pointer ${isListening ? 'text-ember bg-ember/10 animate-pulse' : 'text-muted hover:text-foreground hover:bg-glass'}`}
                title="Voice Input"
              >
                <Mic className="w-3.5 h-3.5" />
              </button>
              <button 
                onClick={handleSend}
                disabled={!input.trim()}
                className="p-2 rounded-lg text-cyan hover:bg-cyan/10 disabled:opacity-50 disabled:hover:bg-transparent transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 2. Responsive Floating Button Mode (Only visible on screens smaller than large, i.e., lg:hidden)
  return (
    <>
      {/* Floating Action Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ 
              scale: 1, 
              opacity: 1,
              bottom: bottomOffset 
            }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            onClick={() => setIsOpen(true)}
            className="fixed right-6 p-4 rounded-full bg-brand-violet text-white shadow-lg shadow-brand-violet/50 hover:shadow-brand-violet/80 transition-shadow z-50 flex items-center justify-center overflow-hidden group cursor-pointer lg:hidden"
          >
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            <Sparkles className="w-6 h-6 animate-pulse relative z-10" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ 
              opacity: 1, 
              y: 0, 
              scale: 1,
              height: isMinimized ? "60px" : "450px",
              bottom: bottomOffset
            }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed right-6 w-full max-w-[350px] bg-background/95 backdrop-blur-xl border border-glass-border rounded-2xl shadow-2xl flex flex-col overflow-hidden z-50 lg:hidden"
          >
            {/* Header */}
            <div className="p-4 border-b border-glass-border flex items-center justify-between bg-gradient-to-r from-gold/15 to-transparent shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-cyan" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-foreground font-display">VORA AI</h3>
                  <p className="text-xs text-muted">Always here to help</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-muted">
                <button onClick={() => setIsMinimized(!isMinimized)} className="hover:text-foreground transition-colors cursor-pointer">
                  {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
                </button>
                <button onClick={() => setIsOpen(false)} className="hover:text-foreground transition-colors cursor-pointer">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            {!isMinimized && (
              <>
                <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
                  {messages.map((msg) => (
                    <div 
                      key={msg.id} 
                      className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div 
                        className={`max-w-[85%] rounded-2xl p-3 text-sm ${
                          msg.role === "user" 
                            ? "bg-gradient-to-r from-gold to-ember text-white rounded-br-sm shadow-md" 
                            : "bg-glass border border-glass-border text-foreground rounded-bl-sm"
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))}
                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="bg-glass border border-glass-border rounded-2xl rounded-bl-sm p-3 text-muted flex gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-bounce" />
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-bounce" style={{ animationDelay: '0.2s' }} />
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-bounce" style={{ animationDelay: '0.4s' }} />
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="p-3 border-t border-glass-border bg-background/80 shrink-0">
                  <div className="relative flex items-center bg-glass rounded-xl border border-glass-border focus-within:border-gold/50 transition-colors">
                    <input
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleSend()}
                      placeholder="Ask VORA..."
                      className="flex-1 bg-transparent border-none text-foreground text-sm px-4 py-3 focus:outline-none placeholder:text-muted/60"
                    />
                    <div className="flex items-center gap-1 pr-2">
                      <button 
                        onClick={toggleListening}
                        className={`p-2 rounded-lg transition-colors cursor-pointer ${isListening ? 'text-ember bg-ember/10 animate-pulse' : 'text-muted hover:text-foreground hover:bg-glass'}`}
                      >
                        <Mic className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={handleSend}
                        disabled={!input.trim()}
                        className="p-2 rounded-lg text-cyan hover:bg-cyan/10 disabled:opacity-50 disabled:hover:bg-transparent transition-colors cursor-pointer"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
