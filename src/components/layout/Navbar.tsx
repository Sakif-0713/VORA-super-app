"use client";

import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Bell, Wallet, User, Sun, Moon, Menu, ShoppingCart } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { useCartStore } from '@/lib/store/useCartStore';

export function Navbar() {
  const { theme, setTheme } = useTheme();
  const mounted = useCartStore(state => state.items) && true; // Trigger reactive update
  const cartItems = useCartStore(state => state.items);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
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
        
        <Link href="/shop" className="text-sm font-medium text-muted hover:text-gold transition-colors hidden md:block">
          The Bazaar
        </Link>
      </div>

      {/* Search Bar - Center (Desktop) */}
      <div className="hidden md:flex flex-1 max-w-xl mx-8 relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-4 w-4 text-muted group-focus-within:text-gold transition-colors" />
        </div>
        <input 
          type="text" 
          placeholder="Search products, food, or services (Press ⌘K)" 
          className="w-full bg-glass border border-glass-border rounded-full py-2.5 pl-11 pr-4 text-sm text-foreground focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/50 transition-all placeholder:text-muted"
        />
      </div>

      {/* Search Bar - Mobile Toggle */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute inset-0 bg-background/95 backdrop-blur-xl z-20 flex items-center px-4 md:hidden"
          >
            <div className="w-full relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-gold" />
              </div>
              <input 
                type="text" 
                autoFocus
                placeholder="Search..." 
                className="w-full bg-glass border border-gold/50 rounded-full py-2 pl-11 pr-10 text-sm text-foreground focus:outline-none"
              />
              <button 
                onClick={() => setIsSearchOpen(false)}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-muted hover:text-foreground text-xs"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Actions - Right */}
      <div className="flex items-center gap-3 sm:gap-4 z-10">
        <button 
          className="md:hidden w-9 h-9 rounded-full bg-glass border border-glass-border flex items-center justify-center hover:border-gold/50 transition-colors"
          onClick={() => setIsSearchOpen(true)}
        >
          <Search className="w-4 h-4 text-muted" />
        </button>

        <button 
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="w-9 h-9 rounded-full bg-glass border border-glass-border flex items-center justify-center hover:border-gold/50 transition-colors"
        >
          {mounted && theme === 'dark' ? (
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
        
        <div className="flex items-center gap-2 bg-glass border border-glass-border rounded-full py-1.5 px-3 sm:px-4 cursor-pointer hover:border-gold/50 transition-colors">
          <Wallet className="w-4 h-4 text-gold" />
          <span className="font-mono text-sm font-semibold">1,240 <span className="text-muted text-xs hidden sm:inline">PTS</span></span>
        </div>

        <Link href="/profile" className="w-9 h-9 rounded-full bg-glass border border-glass-border flex items-center justify-center hover:border-gold/50 transition-colors group">
          <User className="w-4 h-4 text-muted group-hover:text-gold transition-colors" />
        </Link>
      </div>
    </motion.nav>
  );
}
