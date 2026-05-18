"use client";

import { BentoCard } from "@/components/ui/BentoCard";
import { Search, Filter, Star, Clock, ShoppingBag, Plus, Minus } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const RESTAURANTS = [
  {
    id: "rest-1",
    name: "Noir Sushi Bar",
    cuisine: "Japanese",
    rating: 4.9,
    time: "20-30 min",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=800",
    featured: true
  },
  {
    id: "rest-2",
    name: "The Golden Burger",
    cuisine: "American",
    rating: 4.7,
    time: "15-25 min",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800",
    featured: false
  },
  {
    id: "rest-3",
    name: "Terracotta Kitchen",
    cuisine: "Bengali Fusion",
    rating: 4.8,
    time: "30-45 min",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800",
    featured: false
  }
];

export default function FoodServicePage() {
  const [cart, setCart] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredRestaurants = RESTAURANTS.filter(rest => 
    rest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    rest.cuisine.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full flex flex-col gap-8 animate-in fade-in duration-700">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="font-display text-4xl font-bold text-foreground">Food Delivery</h1>
          <p className="text-muted text-sm mt-1">Gourmet meals delivered to your doorstep.</p>
        </div>
        
        <div className="flex gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search restaurants..." 
              className="w-full bg-glass border border-glass-border rounded-xl py-2 pl-9 pr-4 text-sm focus:outline-none focus:border-gold/50 transition-colors"
            />
          </div>
          <button className="p-2.5 bg-glass border border-glass-border rounded-xl hover:border-gold/50 transition-colors">
            <Filter className="w-4 h-4 text-muted" />
          </button>
        </div>
      </div>

      {/* Featured Restaurant */}
      <BentoCard className="md:col-span-3 min-h-[300px] p-0 overflow-hidden relative group border-0 shadow-2xl">
        <Image 
          src={RESTAURANTS[0].image}
          alt={RESTAURANTS[0].name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 100vw"
          className="object-cover group-hover:scale-105 transition-transform duration-1000 opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent" />
        
        <div className="relative z-10 h-full flex flex-col justify-end p-8 md:p-12 max-w-xl">
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-gold text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">Top Rated</span>
            <div className="flex items-center gap-1 text-gold">
              <Star className="w-3 h-3 fill-gold" />
              <span className="text-xs font-bold">{RESTAURANTS[0].rating}</span>
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">{RESTAURANTS[0].name}</h2>
          <p className="text-foreground/80 text-sm mb-6 leading-relaxed">Experience the finest sushi in the city, prepared with traditional warmth and served with VORA precision.</p>
          <button className="w-fit bg-gold hover:bg-gold/90 text-white font-bold py-3 px-8 rounded-full transition-all flex items-center gap-2">
            View Menu <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </BentoCard>

      {/* Restaurant Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRestaurants.map((rest) => (
          <BentoCard key={rest.id} className="p-0 overflow-hidden group hover:border-gold/40 transition-colors cursor-pointer">
            <div className="relative aspect-video">
              <Image src={rest.image} alt={rest.name} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
              <div className="absolute top-3 right-3 bg-background/80 backdrop-blur-md px-2 py-1 rounded-lg text-[10px] font-bold text-foreground flex items-center gap-1 border border-glass-border">
                <Clock className="w-3 h-3 text-gold" />
                {rest.time}
              </div>
            </div>
            <div className="p-5">
              <div className="flex justify-between items-start mb-1">
                <h3 className="text-lg font-bold text-foreground group-hover:text-gold transition-colors">{rest.name}</h3>
                <div className="flex items-center gap-1 text-gold">
                  <Star className="w-3 h-3 fill-gold" />
                  <span className="text-xs font-bold">{rest.rating}</span>
                </div>
              </div>
              <p className="text-xs text-muted mb-4">{rest.cuisine}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-400 uppercase tracking-wider bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20">
                  Free Delivery
                </div>
                <button className="p-2 rounded-lg bg-glass border border-glass-border hover:border-gold/50 text-muted hover:text-gold transition-all">
                  <ShoppingBag className="w-4 h-4" />
                </button>
              </div>
            </div>
          </BentoCard>
        ))}
      </div>

    </div>
  );
}

function ArrowRight(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}
