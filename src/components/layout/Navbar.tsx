"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Search, Bell, Wallet, User, Sun, Moon, Menu, ShoppingCart, ChevronDown, ShoppingBag, Film, Cpu, Activity, Utensils, TrendingUp, Crown, Package } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { useCartStore } from '@/lib/store/useCartStore';
import { useSearchStore } from '@/lib/store/useSearchStore';

export function Navbar() {
  const { theme, setTheme } = useTheme();
  const cartItems = useCartStore(state => state.items);
  const openSearch = useSearchStore(state => state.openSearch);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => setIsMounted(true), []);

  const totalQuantity = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="sticky top-0 z-50 w-full backdrop-blur-xl bg-background/80 border-b border-glass-border px-4 md:px-6 py-4 flex items-center justify-between"
    >
      {/* Brand & Main Nav */}
      <div className="flex items-center gap-8 z-10">
        <Link href="/home" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-gold to-ember flex items-center justify-center shadow-[0_0_15px_rgba(245,166,35,0.4)]">
            <span className="font-display font-bold text-white text-lg">V</span>
          </div>
          <span className="font-display font-bold text-xl tracking-wider text-foreground hidden sm:block">VORA</span>
        </Link>

        {/* Ecosystem Hover Menu */}
        <div className="relative group/menu hidden md:block">
          <button className="text-sm font-medium text-muted hover:text-gold transition-colors flex items-center gap-1.5 py-1 focus:outline-none">
            Ecosystem Services
            <ChevronDown className="w-3.5 h-3.5 group-hover/menu:rotate-180 transition-transform duration-300 text-muted/60" />
          </button>

          {/* Expanded Mega Dropdown panel */}
          <div className="absolute top-full left-0 pt-3 w-[580px] scale-95 opacity-0 pointer-events-none group-hover/menu:scale-100 group-hover/menu:opacity-100 group-hover/menu:pointer-events-auto transition-all duration-300 origin-top-left z-[70]">
            <div className="bg-background/95 backdrop-blur-2xl border border-glass-border rounded-2xl shadow-[0_30px_70px_rgba(0,0,0,0.6)] p-5 grid grid-cols-2 gap-4 border-gold/10">

              {/* Column 1: Core E-Commerce */}
              <div className="flex flex-col gap-3">
                <span className="text-[10px] font-mono uppercase tracking-wider text-gold font-bold">Commerce & Media</span>

                <Link href="/shop" className="flex gap-3 p-2.5 rounded-xl hover:bg-glass border border-transparent hover:border-glass-border transition-all group/item">
                  <div className="p-2 bg-gold/10 rounded-lg text-gold shrink-0">
                    <ShoppingBag className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-foreground group-hover/item:text-gold transition-colors flex items-center gap-1.5">
                      The Bazaar Noir
                      <span className="text-[8px] bg-gold/20 text-gold px-1 rounded">HOT</span>
                    </div>
                    <p className="text-[10px] text-muted mt-0.5">Shop high-end hardware & drops</p>
                  </div>
                </Link>

                <Link href="/reels" className="flex gap-3 p-2.5 rounded-xl hover:bg-glass border border-transparent hover:border-glass-border transition-all group/item">
                  <div className="p-2 bg-ember/10 rounded-lg text-ember shrink-0">
                    <Film className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-foreground group-hover/item:text-ember transition-colors flex items-center gap-1.5">
                      Interactive Reels
                      <span className="text-[8px] bg-emerald-500/10 text-emerald-400 px-1 rounded">+5 PTS</span>
                    </div>
                    <p className="text-[10px] text-muted mt-0.5">Watch videos and claim rewards</p>
                  </div>
                </Link>

                <Link href="/live" className="flex gap-3 p-2.5 rounded-xl hover:bg-glass border border-transparent hover:border-glass-border transition-all group/item">
                  <div className="p-2 bg-brand-pink/10 rounded-lg text-brand-pink shrink-0">
                    <Activity className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-foreground group-hover/item:text-brand-pink transition-colors flex items-center gap-1.5">
                      Live Commerce
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-pink animate-pulse" />
                    </div>
                    <p className="text-[10px] text-muted mt-0.5">Interact with live seller streams</p>
                  </div>
                </Link>
              </div>

              {/* Column 2: Crypto & Utility */}
              <div className="flex flex-col gap-3">
                <span className="text-[10px] font-mono uppercase tracking-wider text-cyan font-bold">Engines & Services</span>

                <Link href="/mine" className="flex gap-3 p-2.5 rounded-xl hover:bg-glass border border-transparent hover:border-glass-border transition-all group/item">
                  <div className="p-2 bg-cyan/10 rounded-lg text-cyan shrink-0">
                    <Cpu className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-foreground group-hover/item:text-cyan transition-colors flex items-center gap-1.5">
                      GPU Cloud Mining
                      <span className="text-[8px] bg-cyan/20 text-cyan px-1 rounded font-mono">ACTIVE</span>
                    </div>
                    <p className="text-[10px] text-muted mt-0.5">Earn VORA coins on idle GPU power</p>
                  </div>
                </Link>

                <Link href="/services/food" className="flex gap-3 p-2.5 rounded-xl hover:bg-glass border border-transparent hover:border-glass-border transition-all group/item">
                  <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400 shrink-0">
                    <Utensils className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-foreground group-hover/item:text-emerald-400 transition-colors flex items-center gap-1.5">
                      Food Delivery
                      <span className="text-[8px] text-emerald-400 bg-emerald-500/10 px-1 rounded">FREE</span>
                    </div>
                    <p className="text-[10px] text-muted mt-0.5">Gourmet meals delivered locally</p>
                  </div>
                </Link>

                <Link href="/market" className="flex gap-3 p-2.5 rounded-xl hover:bg-glass border border-transparent hover:border-glass-border transition-all group/item">
                  <div className="p-2 bg-yellow-500/10 rounded-lg text-yellow-500 shrink-0">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-foreground group-hover/item:text-yellow-500 transition-colors">
                      $VORA Live Market
                    </div>
                    <p className="text-[10px] text-muted mt-0.5">Track statistics & APY compounding</p>
                  </div>
                </Link>
              </div>

              {/* Bottom panel: System Info */}
              <div className="col-span-2 pt-3 border-t border-glass-border flex justify-between items-center text-[9px] text-muted font-mono uppercase tracking-wider">
                <span className="flex items-center gap-1.5"><Crown className="w-3 h-3 text-gold" /> Gold Tier Benefits Applied</span>
                <span>Regional Hub: Dhaka (Active)</span>
              </div>

            </div>
          </div>
        </div>

        <Link href="/shop" className="text-sm font-medium text-muted hover:text-gold transition-colors hidden md:block">
          The Bazaar
        </Link>
      </div>

      {/* Search Bar - Center (Desktop) */}
      <div
        onClick={openSearch}
        className="hidden md:flex flex-1 max-w-xl mx-8 relative group cursor-pointer"
      >
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-4 w-4 text-muted group-hover:text-gold transition-colors" />
        </div>
        <input
          type="text"
          readOnly
          placeholder="Search products, food, or services..."
          className="w-full bg-glass border border-glass-border rounded-full py-2.5 pl-11 pr-16 text-sm text-foreground focus:outline-none cursor-pointer transition-all placeholder:text-muted"
        />
        <kbd className="absolute right-4 top-1/2 -translate-y-1/2 hidden sm:flex items-center gap-0.5 pointer-events-none select-none rounded border border-glass-border bg-background px-1.5 font-mono text-[10px] font-medium text-muted">
          ⌘K
        </kbd>
      </div>

      {/* Actions - Right */}
      <div className="flex items-center gap-3 sm:gap-4 z-10">
        <button
          className="md:hidden w-9 h-9 rounded-full bg-glass border border-glass-border flex items-center justify-center hover:border-gold/50 transition-colors"
          onClick={openSearch}
        >
          <Search className="w-4 h-4 text-muted" />
        </button>

        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="w-9 h-9 rounded-full bg-glass border border-glass-border flex items-center justify-center hover:border-gold/50 transition-colors"
        >
          {isMounted && theme === 'dark' ? (
            <Sun className="w-4 h-4 text-gold" />
          ) : (
            <Moon className="w-4 h-4 text-muted" />
          )}
        </button>

        <Link href="/cart" className="text-muted hover:text-foreground transition-colors relative">
          <ShoppingCart className="w-5 h-5" />
          {isMounted && totalQuantity > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              key={totalQuantity}
              className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] bg-gold text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-background px-1"
            >
              {totalQuantity}
            </motion.span>
          )}
        </Link>

        <button className="text-muted hover:text-foreground transition-colors relative hidden sm:block">
          <Bell className="w-5 h-5" />
          <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-ember rounded-full animate-pulse border-2 border-background"></span>
        </button>

        <Link href="/points" className="flex items-center gap-2 bg-glass border border-glass-border rounded-full py-1.5 px-3 sm:px-4 cursor-pointer hover:border-gold/50 transition-colors">
          <Wallet className="w-4 h-4 text-gold" />
          <span className="font-mono text-sm font-semibold">1,240 <span className="text-muted text-xs hidden sm:inline">PTS</span></span>
        </Link>

        <Link href="/profile" className="w-9 h-9 rounded-full bg-glass border border-glass-border flex items-center justify-center hover:border-gold/50 transition-colors group">
          <User className="w-4 h-4 text-muted group-hover:text-gold transition-colors" />
        </Link>
      </div>
    </motion.nav>
  )
}
