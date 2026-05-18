"use client";

import { useState } from "react";
import { User, Eye, Heart, Share2, ShoppingBag, Send } from "lucide-react";
import { BentoCard } from "@/components/ui/BentoCard";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const MOCK_PRODUCTS = [
  { id: "1", name: "Cyberpunk Jacket", price: 4500, image: "https://images.unsplash.com/photo-1550639525-c97d455acf70?w=400&q=80" },
  { id: "2", name: "Neon Sneakers", price: 8900, image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&q=80" },
];

const MOCK_CHAT = [
  { user: "Alex_99", text: "Is the jacket waterproof?", isVip: true },
  { user: "SarahJ", text: "Need those sneakers rn 👟🔥", isVip: false },
  { user: "CyberNomad", text: "What sizes are available?", isVip: true },
];

export default function LiveCommercePage() {
  const [chat, setChat] = useState(MOCK_CHAT);
  const [input, setInput] = useState("");
  const [hearts, setHearts] = useState<{ id: number; x: number }[]>([]);

  const handleSend = () => {
    if (!input.trim()) return;
    setChat(prev => [...prev, { user: "You", text: input, isVip: true }]);
    setInput("");
  };

  const handleHeart = () => {
    const newHeart = { id: Date.now(), x: Math.random() * 40 - 20 };
    setHearts(prev => [...prev, newHeart]);
    setTimeout(() => {
      setHearts(prev => prev.filter(h => h.id !== newHeart.id));
    }, 2000);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] animate-in fade-in duration-700">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">VORA Live</h1>
          <p className="text-muted text-sm">Exclusive drops and real-time auctions</p>
        </div>
        <div className="flex items-center gap-2 bg-brand-pink/10 text-brand-pink px-3 py-1 rounded-full border border-brand-pink/20">
          <span className="w-2 h-2 rounded-full bg-brand-pink animate-pulse" />
          <span className="text-xs font-bold uppercase tracking-wider">LIVE NOW</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0">
        
        {/* Main Stream Area */}
        <BentoCard className="lg:col-span-2 relative overflow-hidden p-0 flex flex-col justify-end">
          {/* Mock Video Feed */}
          <Image 
            src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=1200"
            alt="Live Stream"
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/40 pointer-events-none" />

          {/* Stream Header */}
          <div className="absolute top-4 left-4 right-4 flex justify-between items-start z-10">
            <div className="flex items-center gap-3 bg-black/40 backdrop-blur-md rounded-full p-1 pr-4 border border-white/10">
              <div className="w-10 h-10 rounded-full bg-brand-violet overflow-hidden relative">
                 <Image src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80" alt="Host" fill sizes="40px" className="object-cover" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">Zara Neon</p>
                <p className="text-[10px] text-brand-cyan font-mono">Top Seller</p>
              </div>
              <button className="ml-2 bg-brand-pink hover:bg-brand-pink/80 text-white text-xs font-bold px-3 py-1 rounded-full transition-colors">
                Follow
              </button>
            </div>
            <div className="flex items-center gap-2 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
              <Eye className="w-4 h-4 text-white" />
              <span className="text-white text-sm font-mono font-bold">14.2K</span>
            </div>
          </div>

          {/* Floating Hearts */}
          <div className="absolute bottom-24 right-8 z-20 pointer-events-none">
            <AnimatePresence>
              {hearts.map(heart => (
                <motion.div
                  key={heart.id}
                  initial={{ opacity: 1, y: 0, x: 0, scale: 0.5 }}
                  animate={{ opacity: 0, y: -200, x: heart.x, scale: 1.5 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 2, ease: "easeOut" }}
                  className="absolute bottom-0 text-brand-pink"
                >
                  <Heart className="w-6 h-6 fill-current" />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Stream Actions */}
          <div className="relative z-10 p-4 flex justify-between items-end">
            {/* Featured Product Floating Card */}
            <div className="bg-black/60 backdrop-blur-md border border-brand-cyan/30 rounded-xl p-3 flex items-center gap-4 animate-in slide-in-from-left">
              <div className="w-16 h-16 rounded-lg bg-dark-bg relative overflow-hidden">
                <Image src={MOCK_PRODUCTS[0].image} alt="Product" fill sizes="64px" className="object-cover" />
              </div>
              <div>
                <p className="text-white font-bold text-sm">{MOCK_PRODUCTS[0].name}</p>
                <p className="text-brand-cyan font-mono font-bold">৳{MOCK_PRODUCTS[0].price.toLocaleString()}</p>
              </div>
              <button className="bg-brand-cyan hover:bg-brand-cyan/80 text-black p-2 rounded-lg transition-colors ml-2">
                <ShoppingBag className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col gap-3">
              <button className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-colors">
                <Share2 className="w-5 h-5" />
              </button>
              <button onClick={handleHeart} className="w-10 h-10 rounded-full bg-brand-pink/20 backdrop-blur-md border border-brand-pink/50 flex items-center justify-center text-brand-pink hover:bg-brand-pink/40 transition-colors">
                <Heart className="w-5 h-5" />
              </button>
            </div>
          </div>
        </BentoCard>

        {/* Live Chat & Products Panel */}
        <div className="flex flex-col gap-4 min-h-0">
          {/* Chat */}
          <BentoCard className="flex-1 flex flex-col p-0 overflow-hidden border-white/5">
            <div className="p-4 border-b border-white/5 bg-glass">
              <h3 className="text-sm font-bold text-foreground">Live Chat</h3>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4 flex flex-col justify-end custom-scrollbar bg-dark-bg/50">
              {chat.map((msg, idx) => (
                <div key={idx} className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-bold ${msg.isVip ? 'text-gold' : 'text-brand-cyan'}`}>
                      {msg.user}
                    </span>
                    {msg.isVip && <span className="text-[8px] bg-gold/20 text-gold px-1.5 py-0.5 rounded-sm uppercase tracking-wider">VIP</span>}
                  </div>
                  <p className="text-sm text-foreground/90">{msg.text}</p>
                </div>
              ))}
            </div>
            <div className="p-3 border-t border-white/5 bg-glass">
              <div className="flex items-center gap-2 bg-dark-bg rounded-xl p-1 border border-white/5">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Say something..."
                  className="flex-1 bg-transparent border-none text-sm px-3 focus:outline-none text-white"
                />
                <button onClick={handleSend} className="p-2 text-brand-cyan hover:bg-brand-cyan/10 rounded-lg transition-colors">
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </BentoCard>

          {/* In-Stream Products */}
          <BentoCard className="h-48 p-4 border-white/5 flex flex-col">
            <h3 className="text-xs font-bold text-muted uppercase tracking-widest mb-3">Products in stream</h3>
            <div className="flex-1 overflow-y-auto custom-scrollbar space-y-3 pr-2">
              {MOCK_PRODUCTS.map(prod => (
                <div key={prod.id} className="flex items-center gap-3 group cursor-pointer">
                  <div className="w-12 h-12 rounded-lg relative overflow-hidden bg-white/5 group-hover:ring-1 ring-brand-cyan transition-all">
                    <Image src={prod.image} alt={prod.name} fill sizes="48px" className="object-cover" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-foreground group-hover:text-brand-cyan transition-colors line-clamp-1">{prod.name}</p>
                    <p className="text-xs text-muted font-mono">৳{prod.price.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </BentoCard>
        </div>

      </div>
    </div>
  );
}
