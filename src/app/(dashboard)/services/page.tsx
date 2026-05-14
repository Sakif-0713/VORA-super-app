"use client";

import { BentoCard } from "@/components/ui/BentoCard";
import { Zap, Utensils, Bike, Package, ArrowRight, Wallet, History } from "lucide-react";
import Link from "next/link";

const SERVICES = [
  {
    id: "bills",
    title: "Bill Payments",
    desc: "Pay electricity, water, gas & internet bills instantly.",
    icon: <Zap className="w-6 h-6 text-cyan" />,
    color: "cyan",
    href: "/services/bills"
  },
  {
    id: "food",
    title: "Food Delivery",
    desc: "Order from the best restaurants in your local bazaar.",
    icon: <Utensils className="w-6 h-6 text-ember" />,
    color: "ember",
    href: "/services/food"
  },
  {
    id: "transport",
    title: "VORA Transport",
    desc: "Book a bike or car for fast city traversal.",
    icon: <Bike className="w-6 h-6 text-gold" />,
    color: "gold",
    href: "/services/transport"
  },
  {
    id: "parcel",
    title: "Parcel Delivery",
    desc: "Send items across the city with real-time tracking.",
    icon: <Package className="w-6 h-6 text-cyan" />,
    color: "cyan",
    href: "/services/parcel"
  }
];

export default function ServicesPage() {
  return (
    <div className="w-full flex flex-col gap-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-bold text-foreground">Quick Services</h1>
          <p className="text-muted text-sm mt-2 max-w-xl">
            Integrated lifestyle services powered by the VORA ecosystem. 
            Use your $VORA points or BDT to pay for everything in one place.
          </p>
        </div>
        
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-glass border border-glass-border px-4 py-2 rounded-xl text-xs font-bold text-muted hover:text-foreground transition-all">
            <History className="w-4 h-4" /> Service History
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SERVICES.map((service) => (
          <Link key={service.id} href={service.href} className="group">
            <BentoCard className="h-full p-8 flex flex-col justify-between hover:border-foreground/20 transition-all cursor-pointer group">
              <div className="flex justify-between items-start mb-6">
                <div className={`p-4 rounded-2xl bg-glass border border-glass-border group-hover:border-${service.color}/50 transition-colors`}>
                  {service.icon}
                </div>
                <div className="p-2 bg-glass border border-glass-border rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowRight className="w-4 h-4 text-muted" />
                </div>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-2">{service.title}</h3>
                <p className="text-muted text-sm leading-relaxed max-w-md">{service.desc}</p>
              </div>
              
              <div className="mt-8 pt-6 border-t border-glass-border flex items-center justify-between">
                <div className="flex items-center gap-2 text-[10px] font-bold text-gold uppercase tracking-wider">
                  <Wallet className="w-3 h-3" />
                  Supports VORA Points
                </div>
                <span className="text-xs font-bold text-foreground/40 group-hover:text-foreground transition-colors">Launch Service</span>
              </div>
            </BentoCard>
          </Link>
        ))}
      </div>

      {/* Featured Banner / Promo */}
      <BentoCard className="mt-4 bg-gradient-to-r from-gold/20 to-cyan/20 border-cyan/30 p-8 flex flex-col md:flex-row items-center gap-8 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan/10 blur-[100px] -mr-32 -mt-32" />
        <div className="relative z-10 flex-1">
          <span className="text-cyan text-[10px] font-bold uppercase tracking-[0.2em] mb-2 block">Flash Promo</span>
          <h2 className="text-3xl font-bold text-foreground mb-3">20% Cashback on first Bill Payment</h2>
          <p className="text-muted text-sm max-w-md">Pay your utility bills through VORA and get instant cashback in VORA Points to spend in the Bazaar.</p>
        </div>
        <button className="relative z-10 bg-foreground text-background font-bold px-8 py-4 rounded-2xl hover:scale-105 transition-transform">
          Claim Now
        </button>
      </BentoCard>
    </div>
  );
}
