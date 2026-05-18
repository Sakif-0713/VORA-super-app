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
    { id: "1", role: "ai", text: "Hello! I'm VORA. How can I assist you today?" }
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
        setMessages(prev => [...prev, { id: Date.now().toString(), role: "ai", text: "I see you're browsing the shop. Looking for anything specific?" }]);
      } else if (pathname.includes("/mine")) {
        setMessages(prev => [...prev, { id: Date.now().toString(), role: "ai", text: "Welcome to the GPU Miner! Start mining to earn VORA coins." }]);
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
        "Greetings, operator! I am VORA AI, your cybernetic copilot. System diagnostics are green. What are we processing today? ⚡",
        "Hey there! VORA AI online and fully loaded. How can I elevate your experience in the Bazaar Noir today? 💎",
        "System online. Processing user frequencies... Ready for input, operator! What's on your mind? 🖤",
        "Welcome back to the terminal! I'm ready to assist. Type 'shop' or 'mine' to explore our active modules!"
      ];

      const SHOP_RESPONSES = [
        "All VORA shipments are sealed in ultra-secure, custom shock-proof packaging and delivered straight to your coordinates in Dhaka in under 45 minutes! Check the Shop tab for real-time stock levels. 🛍️",
        "Our highest selling gear right now is the VORA Cyber Jacket v3. Tap the Shop tab to view details, add to cart, and enjoy high-speed delivery!",
        "Looking to upgrade your gear? The shopping cart persists to your secure account, so your list is safe even if you close the site! 📦"
      ];

      const MINING_RESPONSES = [
        "The VORA GPU Miner connects your device directly to the mining core. Toggle it ON in the Mine tab to accumulate passive VORA coins! 🤑",
        "Accumulating PTS is simple: watch reels on the Reels tab, complete cyber tasks, or spin up the GPU Miner. High hash rates mean high payout frequencies!",
        "Your mining hash rate is determined by your hardware. Standard nodes run around 35 MH/s, while fully tuned nodes surpass 60 MH/s!"
      ];

      const CREATOR_RESPONSES = [
        "I am the sovereign AI intelligence of the VORA Super-App ecosystem, forged by our lead engineers to navigate the high-frequency markets of Dhaka.",
        "I was built by the Google DeepMind team and VORA's core developers to serve as the ultimate interactive companion for our cyber-commerce bazaar."
      ];

      const HELP_RESPONSES = [
        "I've got you covered! You can browse premium gear in the Shop, accumulate passive gains in the Miner, watch reward reels, or double-click to drag and resize the Global Chat window anywhere on screen! 🚀",
        "VORA terminal is fully active. You can type keywords like 'shop', 'mine', 'crypto', 'delivery' or ask me about the app features!"
      ];

      const FALLBACK_RESPONSES = [
        "Processing request... My neural pathways indicate that's a brilliant thought, operator! Tell me more.",
        "Interesting query! Searching the cybernetic databases... Let's explore that further. What specific details are you after?",
        "VORA core online. I'm currently running in active heuristic mode, but I can tell you that the VORA Cyber Jacket v3 is selling out super fast!",
        "Neural node pinged! That matches my cognitive commerce model. Would you like me to guide you to our highest selling item?",
        "Understood! Let's check our local Dhaka telemetry. Everything is operating at 100% capacity. How else can I assist? 🌟",
        "A fascinating angle! My cognitive processors are fully tuned to your feedback. Let me know what you'd like to check next!",
        "System sync successful! The VORA network is thriving today. Did you know we processed over 1,400 secure deliveries in Banani today?",
        "Data received! I'm scanning our network for matching trends. You have full clearance, operator! ⚡",
        "My quantum core is vibrating! That's a futuristic way of looking at it. What's our next objective?",
        "Query acknowledged. I'm ready to route you to the Shop, Miner, or Reels feed at your command!"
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
      <div className="flex flex-col h-full w-full bg-dark-bg/20 select-none overflow-hidden relative">
        
        {/* Sidebar Header */}
        <div className="p-4 border-b border-glass-border/30 flex items-center justify-between bg-gradient-to-r from-brand-violet/10 to-transparent shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-brand-violet/20 flex items-center justify-center shadow-[0_0_12px_rgba(139,92,246,0.3)]">
              <Bot className="w-4 h-4 text-brand-cyan animate-pulse" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-white font-display uppercase tracking-wider">VORA AI Copilot</h3>
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="text-[9px] text-emerald-400/90 font-mono">Agent Active</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-brand-cyan animate-pulse shrink-0 hidden sm:inline" />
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
                    ? "bg-brand-violet/20 border-brand-violet/40 text-white rounded-br-sm shadow-[inset_0_0_10px_rgba(139,92,246,0.15)]" 
                    : "bg-glass border-glass-border text-white/90 rounded-bl-sm"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start animate-pulse">
              <div className="bg-glass border border-glass-border rounded-2xl rounded-bl-sm p-3 text-white/50 flex gap-1 items-center">
                <span className="w-1 h-1.5 rounded-full bg-brand-cyan animate-bounce" style={{ animationDelay: '0s' }} />
                <span className="w-1 h-1.5 rounded-full bg-brand-cyan animate-bounce" style={{ animationDelay: '0.2s' }} />
                <span className="w-1 h-1.5 rounded-full bg-brand-cyan animate-bounce" style={{ animationDelay: '0.4s' }} />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Futuristic Input Form */}
        <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-dark-bg/95 via-dark-bg/80 to-transparent z-10 shrink-0">
          <div className="relative flex items-center bg-background/80 backdrop-blur-md rounded-xl border border-glass-border focus-within:border-brand-violet/50 transition-colors shadow-lg">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ask VORA..."
              className="flex-1 bg-transparent border-none text-white text-xs px-4 py-3 focus:outline-none placeholder:text-white/30"
            />
            <div className="flex items-center gap-1 pr-2">
              <button 
                onClick={toggleListening}
                className={`p-2 rounded-lg transition-colors cursor-pointer ${isListening ? 'text-brand-pink bg-brand-pink/10 animate-pulse' : 'text-white/50 hover:text-white hover:bg-white/10'}`}
                title="Voice Input"
              >
                <Mic className="w-3.5 h-3.5" />
              </button>
              <button 
                onClick={handleSend}
                disabled={!input.trim()}
                className="p-2 rounded-lg text-brand-cyan hover:bg-brand-cyan/10 disabled:opacity-50 disabled:hover:bg-transparent transition-colors cursor-pointer"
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
            className="fixed right-6 w-full max-w-[350px] bg-dark-bg/85 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden z-50 lg:hidden"
          >
            {/* Header */}
            <div className="p-4 border-b border-white/10 flex items-center justify-between bg-gradient-to-r from-brand-violet/20 to-transparent shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-brand-violet/20 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-brand-cyan" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white font-display">VORA AI</h3>
                  <p className="text-xs text-white/50">Always here to help</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-white/50">
                <button onClick={() => setIsMinimized(!isMinimized)} className="hover:text-white transition-colors cursor-pointer">
                  {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
                </button>
                <button onClick={() => setIsOpen(false)} className="hover:text-white transition-colors cursor-pointer">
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
                            ? "bg-brand-violet text-white rounded-br-sm" 
                            : "bg-white/10 text-white/90 rounded-bl-sm"
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))}
                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="bg-white/10 rounded-2xl rounded-bl-sm p-3 text-white/50 flex gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-white/50 animate-bounce" />
                        <span className="w-1.5 h-1.5 rounded-full bg-white/50 animate-bounce" style={{ animationDelay: '0.2s' }} />
                        <span className="w-1.5 h-1.5 rounded-full bg-white/50 animate-bounce" style={{ animationDelay: '0.4s' }} />
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="p-3 border-t border-white/10 bg-dark-bg/50 shrink-0">
                  <div className="relative flex items-center bg-white/5 rounded-xl border border-white/10 focus-within:border-brand-violet/50 transition-colors">
                    <input
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleSend()}
                      placeholder="Ask VORA..."
                      className="flex-1 bg-transparent border-none text-white text-sm px-4 py-3 focus:outline-none placeholder:text-white/30"
                    />
                    <div className="flex items-center gap-1 pr-2">
                      <button 
                        onClick={toggleListening}
                        className={`p-2 rounded-lg transition-colors cursor-pointer ${isListening ? 'text-brand-pink bg-brand-pink/10 animate-pulse' : 'text-white/50 hover:text-white hover:bg-white/10'}`}
                      >
                        <Mic className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={handleSend}
                        disabled={!input.trim()}
                        className="p-2 rounded-lg text-brand-cyan hover:bg-brand-cyan/10 disabled:opacity-50 disabled:hover:bg-transparent transition-colors cursor-pointer"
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
