"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, 
  Cpu, 
  ShoppingCart, 
  Tv, 
  Play, 
  Compass, 
  User, 
  Zap, 
  Utensils, 
  Bike, 
  Package, 
  CornerDownLeft, 
  X,
  Sparkles,
  ArrowUpRight
} from "lucide-react";
import { useSearchStore } from "@/lib/store/useSearchStore";

// Search Index Item Definition
interface SearchItem {
  id: string;
  title: string;
  subtitle: string;
  category: "Products" | "Services" | "Navigation";
  badge?: string;
  url: string;
  keywords: string[];
}

// Complete Search database representing the whole VORA Super App ecosystem
const SEARCHABLE_ITEMS: SearchItem[] = [
  // Products
  {
    id: "prod-1",
    title: "NVIDIA RTX 5090 Founders Edition",
    subtitle: "Premium hardware - Hardware GPU",
    category: "Products",
    badge: "৳345,000",
    url: "/shop",
    keywords: ["nvidia", "rtx", "5090", "gpu", "card", "hardware", "founders", "bazaar", "graphics"],
  },
  {
    id: "prod-2",
    title: "Quantum Mechanical Keyboard",
    subtitle: "Premium hardware - Accessories",
    category: "Products",
    badge: "৳18,500",
    url: "/shop",
    keywords: ["quantum", "mechanical", "keyboard", "accessories", "keycap", "bazaar"],
  },
  {
    id: "prod-3",
    title: "VORA Pro Audio Interface",
    subtitle: "Premium hardware - Audio recording",
    category: "Products",
    badge: "৳42,000",
    url: "/shop",
    keywords: ["audio", "interface", "sound", "recording", "studio", "bazaar"],
  },
  {
    id: "prod-4",
    title: "Neon Aesthetic Desk Mat",
    subtitle: "Premium hardware - Accessories",
    category: "Products",
    badge: "৳3,500",
    url: "/shop",
    keywords: ["neon", "aesthetic", "desk", "mat", "pad", "accessories", "bazaar"],
  },
  {
    id: "prod-5",
    title: "Herman Miller Embody",
    subtitle: "Premium hardware - Furniture",
    category: "Products",
    badge: "৳185,000",
    url: "/shop",
    keywords: ["herman", "miller", "embody", "chair", "furniture", "ergonomic", "bazaar"],
  },
  {
    id: "prod-6",
    title: "Cyberpunk Studio Monitors",
    subtitle: "Premium hardware - Audio speakers",
    category: "Products",
    badge: "৳65,000",
    url: "/shop",
    keywords: ["cyberpunk", "studio", "monitors", "audio", "speakers", "bazaar"],
  },

  // Services
  {
    id: "srv-bills",
    title: "Utility Bill Payments",
    subtitle: "Pay electricity, gas, water, or internet instantly",
    category: "Services",
    badge: "Quick Service",
    url: "/services",
    keywords: ["bill", "payment", "electricity", "water", "utility", "gas", "internet", "desco", "wasa", "card"],
  },
  {
    id: "srv-food",
    title: "Food Delivery",
    subtitle: "Order local meals from nearby bazaar restaurants",
    category: "Services",
    badge: "Quick Service",
    url: "/services",
    keywords: ["food", "delivery", "restaurant", "lunch", "dinner", "eat", "order", "bazaar", "hungry"],
  },
  {
    id: "srv-transport",
    title: "VORA Transport",
    subtitle: "Fast city traversal - Rent a bike or car",
    category: "Services",
    badge: "Quick Service",
    url: "/services",
    keywords: ["transport", "bike", "ride", "car", "travel", "uber", "pathao", "moto", "city"],
  },
  {
    id: "srv-parcel",
    title: "Parcel Delivery",
    subtitle: "Send items across Dhaka with real-time tracking",
    category: "Services",
    badge: "Quick Service",
    url: "/services",
    keywords: ["parcel", "delivery", "send", "courier", "package", "track", "shipment"],
  },

  // Navigations / Actions
  {
    id: "nav-home",
    title: "Dashboard Home",
    subtitle: "Go to VORA main bento grid dashboard",
    category: "Navigation",
    badge: "App Link",
    url: "/home",
    keywords: ["dashboard", "home", "main", "vora", "feed", "overview"],
  },
  {
    id: "nav-shop",
    title: "The Bazaar (E-Commerce)",
    subtitle: "Browse premium hardware, tech, and exclusive drops",
    category: "Navigation",
    badge: "App Link",
    url: "/shop",
    keywords: ["shop", "bazaar", "buy", "store", "product", "purchase", "shopping", "ecommerce"],
  },
  {
    id: "nav-live",
    title: "Live Commerce",
    subtitle: "Watch live commerce streams and buy products in real-time",
    category: "Navigation",
    badge: "App Link",
    url: "/live",
    keywords: ["live", "stream", "commerce", "video", "broadcast", "shop", "interactive"],
  },
  {
    id: "nav-reels",
    title: "Reels Feed (Earn Points)",
    subtitle: "Watch vertical short videos and earn VORA rewards",
    category: "Navigation",
    badge: "App Link",
    url: "/reels",
    keywords: ["reels", "feed", "reward", "video", "watch", "points", "tiktok", "shorts", "earning"],
  },
  {
    id: "nav-mine",
    title: "Crypto Mining Rig",
    subtitle: "Mine $VORA tokens in real-time from your browser",
    category: "Navigation",
    badge: "App Link",
    url: "/mine",
    keywords: ["crypto", "mining", "rig", "token", "vora", "earn", "hashrate", "blocks", "bitcoin"],
  },
  {
    id: "nav-cart",
    title: "Shopping Cart",
    subtitle: "View your current items in the bazaar shopping cart",
    category: "Navigation",
    badge: "App Link",
    url: "/cart",
    keywords: ["cart", "shopping", "checkout", "items", "buy", "bazaar"],
  },
  {
    id: "nav-orders",
    title: "Order History & Tracking",
    subtitle: "Track current and past order status with delivery map",
    category: "Navigation",
    badge: "App Link",
    url: "/orders",
    keywords: ["orders", "history", "tracking", "status", "purchases", "delivered"],
  },
  {
    id: "nav-profile",
    title: "User Profile & Security",
    subtitle: "Manage your user settings, points, and wallet security",
    category: "Navigation",
    badge: "App Link",
    url: "/profile",
    keywords: ["profile", "settings", "wallet", "user", "security", "logout", "account"],
  }
];

export function GlobalSearch() {
  const router = useRouter();
  const { isOpen, closeSearch, toggleSearch } = useSearchStore();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchItem[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  
  const modalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsContainerRef = useRef<HTMLDivElement>(null);

  // 1. Listen for global keyboard shortcuts (Ctrl+K, Cmd+K, Esc)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        toggleSearch();
      } else if (e.key === "Escape" && isOpen) {
        e.preventDefault();
        closeSearch();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, toggleSearch, closeSearch]);

  // 2. Focus input automatically when search opens
  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 80);
      // Disable background scrolling when modal is open
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [isOpen]);

  // 3. Process search query with keyword matching
  useEffect(() => {
    if (!query.trim()) {
      // Default / Recent items when query is empty
      setResults(SEARCHABLE_ITEMS.slice(0, 5));
      return;
    }

    const cleanQuery = query.toLowerCase().trim();
    const filtered = SEARCHABLE_ITEMS.filter((item) => {
      const matchTitle = item.title.toLowerCase().includes(cleanQuery);
      const matchSubtitle = item.subtitle.toLowerCase().includes(cleanQuery);
      const matchCategory = item.category.toLowerCase().includes(cleanQuery);
      const matchKeyword = item.keywords.some((kw) => kw.includes(cleanQuery));

      return matchTitle || matchSubtitle || matchCategory || matchKeyword;
    });

    setResults(filtered);
    setSelectedIndex(0);
  }, [query]);

  // 4. Handle Arrow key & Enter key navigation inside search results
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (results.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + results.length) % results.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      handleSelect(results[selectedIndex]);
    }
  };

  // Scroll active result into view if keyboard navigation goes out of view
  useEffect(() => {
    if (resultsContainerRef.current) {
      const activeElement = resultsContainerRef.current.children[selectedIndex] as HTMLElement;
      if (activeElement) {
        const container = resultsContainerRef.current;
        const containerTop = container.scrollTop;
        const containerBottom = containerTop + container.clientHeight;
        const elemTop = activeElement.offsetTop;
        const elemBottom = elemTop + activeElement.clientHeight;

        if (elemTop < containerTop) {
          container.scrollTop = elemTop;
        } else if (elemBottom > containerBottom) {
          container.scrollTop = elemBottom - container.clientHeight;
        }
      }
    }
  }, [selectedIndex]);

  const handleSelect = (item: SearchItem) => {
    closeSearch();
    router.push(item.url);
  };

  // 5. Get descriptive icon for search result items
  const getItemIcon = (item: SearchItem) => {
    if (item.category === "Products") {
      if (item.keywords.includes("gpu") || item.keywords.includes("audio")) return <Cpu className="w-5 h-5 text-gold" />;
      return <ShoppingCart className="w-5 h-5 text-gold" />;
    }
    if (item.category === "Services") {
      if (item.keywords.includes("food")) return <Utensils className="w-5 h-5 text-ember" />;
      if (item.keywords.includes("transport")) return <Bike className="w-5 h-5 text-gold" />;
      if (item.keywords.includes("parcel")) return <Package className="w-5 h-5 text-cyan" />;
      return <Zap className="w-5 h-5 text-cyan" />;
    }
    // Navigation items
    if (item.id.includes("live")) return <Tv className="w-5 h-5 text-brand-pink" />;
    if (item.id.includes("reels")) return <Play className="w-5 h-5 text-amber" />;
    if (item.id.includes("profile")) return <User className="w-5 h-5 text-muted" />;
    return <Compass className="w-5 h-5 text-cyan" />;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[10vh] px-4 md:px-0">
          {/* Blur Backdrop overlay */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeSearch}
            className="fixed inset-0 bg-background/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            ref={modalRef}
            className="relative w-full max-w-2xl bg-background border border-glass-border/80 shadow-[0_0_50px_rgba(112,0,255,0.15)] rounded-2xl overflow-hidden flex flex-col z-10"
          >
            {/* Header / Search input bar */}
            <div className="flex items-center px-4 border-b border-glass-border py-4 relative group">
              <Search className="w-5 h-5 text-muted group-focus-within:text-gold mr-3 transition-colors shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search products, services, or navigate VORA..."
                className="w-full bg-transparent text-foreground placeholder:text-muted/70 outline-none text-base border-none focus:ring-0 pr-10"
              />
              {query && (
                <button 
                  onClick={() => setQuery("")}
                  className="absolute right-12 p-1 hover:bg-glass rounded-full text-muted hover:text-foreground transition-colors shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <kbd className="absolute right-4 hidden sm:flex items-center gap-0.5 pointer-events-none select-none rounded border border-glass-border bg-glass px-1.5 font-mono text-[10px] font-medium text-muted">
                ESC
              </kbd>
            </div>

            {/* Content list */}
            <div 
              ref={resultsContainerRef}
              className="max-h-[380px] overflow-y-auto p-2 flex flex-col gap-1 custom-scrollbar"
            >
              {results.length > 0 ? (
                results.map((item, idx) => {
                  const isSelected = idx === selectedIndex;
                  return (
                    <div
                      key={item.id}
                      onClick={() => handleSelect(item)}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`w-full flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all border ${
                        isSelected 
                          ? "bg-glass border-gold/30 shadow-[inset_0_0_12px_rgba(112,0,255,0.05)]" 
                          : "bg-transparent border-transparent hover:border-glass-border"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {/* Icon */}
                        <div className={`p-2 rounded-xl border transition-colors ${
                          isSelected ? "bg-background border-gold/30" : "bg-glass border-glass-border"
                        }`}>
                          {getItemIcon(item)}
                        </div>

                        {/* Title and subtitle */}
                        <div className="min-w-0">
                          <h4 className={`text-sm font-semibold truncate transition-colors ${
                            isSelected ? "text-gold" : "text-foreground"
                          }`}>
                            {item.title}
                          </h4>
                          <p className="text-xs text-muted truncate mt-0.5">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>

                      {/* Badges / Navigation hints */}
                      <div className="flex items-center gap-2 shrink-0">
                        {item.badge && (
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                            item.category === "Products" 
                              ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                              : item.category === "Services"
                              ? "bg-cyan/10 text-cyan border-cyan/20"
                              : "bg-gold/10 text-gold border-gold/20"
                          }`}>
                            {item.badge}
                          </span>
                        )}
                        
                        {isSelected ? (
                          <motion.span 
                            initial={{ x: -2, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            className="flex items-center gap-1 text-[10px] font-bold text-gold uppercase tracking-wider pl-1"
                          >
                            Enter <CornerDownLeft className="w-3 h-3" />
                          </motion.span>
                        ) : (
                          <ArrowUpRight className="w-4 h-4 text-muted/40 group-hover:text-muted" />
                        )}
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="py-12 flex flex-col items-center justify-center text-center">
                  <div className="p-4 rounded-full bg-glass border border-glass-border mb-3">
                    <Sparkles className="w-6 h-6 text-muted" />
                  </div>
                  <h4 className="text-sm font-semibold text-foreground">No matches found</h4>
                  <p className="text-xs text-muted mt-1 max-w-[260px]">
                    No search results for &ldquo;{query}&rdquo;. Check spelling or search a different category.
                  </p>
                </div>
              )}
            </div>

            {/* Footer / Shortcuts Help */}
            <div className="flex items-center justify-between px-4 py-3 bg-glass border-t border-glass-border text-[10px] text-muted font-medium select-none">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1">
                  <kbd className="bg-background border border-glass-border px-1.5 py-0.5 rounded font-mono">↑↓</kbd> Select
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="bg-background border border-glass-border px-1.5 py-0.5 rounded font-mono">Enter</kbd> Open
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="bg-background border border-glass-border px-1.5 py-0.5 rounded font-mono">Esc</kbd> Close
                </span>
              </div>
              <div className="flex items-center gap-1 text-gold/80 font-bold">
                <Sparkles className="w-3 h-3 text-gold fill-gold" /> VORA Global Search
              </div>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
