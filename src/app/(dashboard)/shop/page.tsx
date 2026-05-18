"use client";

import { BentoCard } from "@/components/ui/BentoCard";
import { Filter, Search, ShoppingCart, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/lib/store/useCartStore";
import { useSearchStore } from "@/lib/store/useSearchStore";

// Mock Product Data
const PRODUCTS = [
  {
    id: "prod-1",
    name: "NVIDIA RTX 5090 Founders Edition",
    price: 345000,
    category: "Hardware",
    rating: 4.9,
    reward: 500,
    image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800",
    inStock: true,
  },
  {
    id: "prod-2",
    name: "Quantum Mechanical Keyboard",
    price: 18500,
    category: "Accessories",
    rating: 4.8,
    reward: 50,
    image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=800",
    inStock: true,
  },
  {
    id: "prod-3",
    name: "VORA Pro Audio Interface",
    price: 42000,
    category: "Audio",
    rating: 4.7,
    reward: 120,
    image: "https://images.unsplash.com/photo-1590845947698-8924d7409b56?auto=format&fit=crop&q=80&w=800",
    inStock: false,
  },
  {
    id: "prod-4",
    name: "Neon Aesthetic Desk Mat",
    price: 3500,
    category: "Accessories",
    rating: 4.5,
    reward: 10,
    image: "https://images.unsplash.com/photo-1614624532983-4ce03382d63d?auto=format&fit=crop&q=80&w=800",
    inStock: true,
  },
  {
    id: "prod-5",
    name: "Herman Miller Embody",
    price: 185000,
    category: "Furniture",
    rating: 5.0,
    reward: 800,
    image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&q=80&w=800",
    inStock: true,
  },
  {
    id: "prod-6",
    name: "Cyberpunk Studio Monitors",
    price: 65000,
    category: "Audio",
    rating: 4.6,
    reward: 200,
    image: "https://images.unsplash.com/photo-1545127398-14699f92334b?auto=format&fit=crop&q=80&w=800",
    inStock: true,
  }
];

export default function ShopPage() {
  const addItem = useCartStore(state => state.addItem);
  const openSearch = useSearchStore(state => state.openSearch);

  const handleAddToCart = (e: React.MouseEvent, product: any) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      reward: product.reward
    });
  };

  return (
    <div className="w-full flex flex-col gap-6 animate-in fade-in duration-700">
      
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-foreground">The Bazaar</h1>
          <p className="text-muted text-sm mt-1">Premium hardware, tech, and exclusive drops.</p>
        </div>
        
        <div className="flex gap-3 w-full md:w-auto">
          <div 
            onClick={openSearch}
            className="relative flex-1 md:w-64 cursor-pointer group"
          >
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted group-hover:text-gold transition-colors" />
            <input 
              type="text" 
              readOnly
              placeholder="Search the bazaar..." 
              className="w-full bg-glass border border-glass-border rounded-xl py-2 pl-9 pr-4 text-sm cursor-pointer focus:outline-none transition-colors placeholder:text-muted"
            />
          </div>
          <button className="p-2.5 bg-glass border border-glass-border hover:border-gold/50 rounded-xl transition-colors">
            <Filter className="w-4 h-4 text-muted" />
          </button>
        </div>
      </div>

      {/* Categories Horizontal Scroll */}
      <div className="flex gap-2 overflow-x-auto pb-2 custom-scrollbar">
        {["All", "Hardware", "Audio", "Accessories", "Furniture", "Digital"].map((cat, i) => (
          <button 
            key={cat}
            className={`px-4 py-1.5 rounded-full text-sm whitespace-nowrap transition-all border ${
              i === 0 
                ? "bg-gold/10 text-gold border-gold/30" 
                : "bg-glass text-muted border-glass-border hover:border-gold/30 hover:text-foreground"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
        {PRODUCTS.map((product) => (
          <Link href={`/shop/product/${product.id}`} key={product.id} className="block group">
            <BentoCard className="h-full p-0 overflow-hidden flex flex-col hover:border-gold/40 transition-colors duration-300">
              
              {/* Product Image */}
              <div className="relative w-full aspect-square overflow-hidden bg-background/50">
                <Image 
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-60" />
                
                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                  <div className="bg-background/80 backdrop-blur-md border border-glass-border px-2 py-1 rounded-md flex items-center gap-1 text-[10px] font-bold text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    +{product.reward} PTS
                  </div>
                  {!product.inStock && (
                    <div className="bg-red-500/20 backdrop-blur-md border border-red-500/30 text-red-400 px-2 py-1 rounded-md text-[10px] font-bold uppercase">
                      Out of Stock
                    </div>
                  )}
                </div>
              </div>

              {/* Product Details */}
              <div className="p-4 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex justify-between items-start mb-1">
                    <p className="text-xs text-gold font-medium uppercase tracking-wider">{product.category}</p>
                    <div className="flex items-center gap-1 text-xs text-muted">
                      <Star className="w-3 h-3 text-gold fill-gold" />
                      {product.rating}
                    </div>
                  </div>
                  <h3 className="text-sm md:text-base font-semibold text-foreground leading-tight mb-2 group-hover:text-gold transition-colors">
                    {product.name}
                  </h3>
                </div>
                
                <div className="flex items-end justify-between mt-4">
                  <div>
                    <p className="text-xs text-muted mb-0.5">Price</p>
                    <p className="font-mono text-lg font-bold text-foreground">
                      ৳{product.price.toLocaleString()}
                    </p>
                  </div>
                  <button 
                    disabled={!product.inStock}
                    onClick={(e) => handleAddToCart(e, product)}
                    className="w-10 h-10 rounded-xl bg-glass border border-glass-border flex items-center justify-center hover:bg-gold/10 hover:border-gold/40 text-muted hover:text-gold transition-all disabled:opacity-50 disabled:cursor-not-allowed group/btn"
                  >
                    <ShoppingCart className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                  </button>
                </div>
              </div>

            </BentoCard>
          </Link>
        ))}
      </div>

    </div>
  );
}
