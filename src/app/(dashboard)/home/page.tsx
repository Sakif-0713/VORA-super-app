import { BentoCard } from "@/components/ui/BentoCard";
import { ShoppingBag, Cpu, Zap, Film, Crown, Activity, ArrowRight, Sparkles, Package } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { EcosystemConsole } from "@/components/home/EcosystemConsole";

export default function HomePage() {
  return (
    <div className="w-full flex flex-col gap-4">
      {/* Featured Banner */}
      <BentoCard delay={0} className="md:col-span-4 group p-6 md:p-10 relative overflow-hidden">
        {/* Subtle Background Glow */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-gold/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-ember/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="flex items-center gap-3 mb-6">
          <Sparkles className="w-5 h-5 text-gold animate-pulse" />
          <h3 className="text-lg font-semibold tracking-tight uppercase text-muted/80">Ecosystem Hub</h3>
          <div className="ml-auto flex items-center gap-2 bg-cyan/10 border border-cyan/20 px-3 py-1 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse"></span>
            <span className="text-[10px] font-mono text-cyan uppercase tracking-widest">System Online</span>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
          <div className="flex-1 text-center md:text-left">
            <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-4 leading-tight">
              Welcome to the <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-ember">VORA</span>
            </h1>
            <p className="text-muted text-sm md:text-lg font-medium max-w-2xl leading-relaxed mx-auto md:mx-0">
              Explore premium products, mine crypto, and connect with the global ecosystem. 
              Your high-end gateway to the Bazaar Noir.
            </p>
          </div>
          
          <div className="flex flex-col items-center md:items-end gap-3 min-w-[240px]">
            <Link href="/shop" className="w-full">
              <button className="w-full bg-gradient-to-r from-gold to-ember hover:opacity-90 text-white font-bold py-5 px-10 rounded-2xl transition-all shadow-2xl shadow-gold/30 flex items-center justify-center gap-3 group text-lg">
                Explore Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <div className="flex items-center gap-4 text-[10px] font-mono text-muted uppercase tracking-[0.2em]">
              <span>Status: Active</span>
              <span className="w-1 h-1 bg-muted rounded-full" />
              <span>Priority: High</span>
            </div>
          </div>
        </div>
      </BentoCard>

      {/* Main Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[160px]">
        
        {/* Shop Now */}
        <Link href="/shop" className="md:col-span-1 block">
          <BentoCard delay={0.1} className="h-full group hover:border-gold/50 cursor-pointer">
            <div className="flex justify-between items-start mb-3">
              <div className="p-2.5 bg-gold/10 rounded-2xl group-hover:bg-gold/20 transition-colors">
                <ShoppingBag className="w-5 h-5 text-gold" />
              </div>
            </div>
            <h3 className="text-lg font-semibold tracking-tight mb-1">Shop Now</h3>
            <p className="text-muted text-xs md:text-sm">Discover premium goods & gear.</p>
          </BentoCard>
        </Link>

        {/* GPU Miner */}
        <Link href="/mine" className="md:col-span-1 block">
          <BentoCard delay={0.2} className="h-full group hover:border-cyan/50 cursor-pointer">
            <div className="flex justify-between items-start mb-3">
              <div className="p-2.5 bg-cyan/10 rounded-2xl group-hover:bg-cyan/20 transition-colors">
                <Cpu className="w-5 h-5 text-cyan" />
              </div>
              <span className="text-[10px] font-mono text-cyan bg-cyan/10 px-2 py-0.5 rounded-full animate-pulse border border-cyan/30">ACTIVE</span>
            </div>
            <h3 className="text-lg font-semibold tracking-tight mb-1">Mining Engine</h3>
            <p className="text-muted text-xs md:text-sm">Your GPU is earning VORA coins.</p>
          </BentoCard>
        </Link>

        {/* Services */}
        <Link href="/services" className="md:col-span-1 block">
          <BentoCard delay={0.3} className="h-full group hover:border-gold/50 cursor-pointer">
            <div className="flex justify-between items-start mb-3">
              <div className="p-2.5 bg-gold/10 rounded-2xl group-hover:bg-gold/20 transition-colors">
                <Zap className="w-5 h-5 text-gold" />
              </div>
            </div>
            <h3 className="text-lg font-semibold tracking-tight mb-1">Quick Services</h3>
            <p className="text-muted text-xs md:text-sm">Food, transport & bills.</p>
          </BentoCard>
        </Link>

        {/* Reels */}
        <Link href="/reels" className="md:col-span-1 block">
          <BentoCard delay={0.4} className="h-full group hover:border-ember/50 cursor-pointer">
            <div className="flex justify-between items-start mb-3">
              <div className="p-2.5 bg-ember/10 rounded-2xl group-hover:bg-ember/20 transition-colors">
                <Film className="w-5 h-5 text-ember" />
              </div>
              <span className="text-[10px] font-bold text-ember bg-ember/10 px-2 py-0.5 rounded-full border border-ember/30">+5 PTS</span>
            </div>
            <h3 className="text-lg font-semibold tracking-tight mb-1">Reels Feed</h3>
            <p className="text-muted text-xs md:text-sm">Watch & earn rewards.</p>
          </BentoCard>
        </Link>

        {/* System Console Card */}
        <BentoCard delay={0.5} className="md:col-span-2 row-span-2 flex flex-col group p-4 md:p-5">
          <EcosystemConsole />
        </BentoCard>

        {/* Live Coin Ticker */}
        <Link href="/market" className="md:col-span-2 block">
          <BentoCard delay={0.6} className="h-full group hover:border-gold/50 cursor-pointer">
            <div className="flex items-center gap-3 mb-4">
              <Activity className="w-5 h-5 text-muted group-hover:text-gold transition-colors animate-pulse" />
              <h3 className="text-lg font-semibold tracking-tight">Live Market</h3>
              <span className="text-[10px] text-muted font-mono ml-auto group-hover:text-gold transition-colors flex items-center gap-1">Detailed Chart <ArrowRight className="w-3 h-3" /></span>
            </div>
            <div className="flex items-center justify-between mt-4">
              <div>
                <p className="text-3xl md:text-4xl font-mono font-bold text-gold mb-1">$VORA</p>
                <p className="text-cyan font-mono text-xs md:text-sm flex items-center gap-1">
                  <span className="inline-block w-2 h-2 bg-cyan rounded-full animate-pulse"></span>
                  +2.4% (24h)
                </p>
              </div>
              <div className="text-right">
                <p className="text-2xl md:text-3xl font-mono text-foreground mb-1">৳ 12.45</p>
                <p className="text-muted font-mono text-xs md:text-sm">Vol: 1.2M</p>
              </div>
            </div>
          </BentoCard>
        </Link>

        {/* VIP Privileges */}
        <Link href="/vip" className="md:col-span-1 block">
          <BentoCard delay={0.7} className="h-full group hover:border-gold/50 cursor-pointer">
            <div className="flex items-center gap-3 mb-3">
              <Crown className="w-5 h-5 text-gold group-hover:scale-110 transition-transform" />
              <h3 className="text-lg font-semibold tracking-tight text-gold">VIP Tiers</h3>
            </div>
            <p className="text-[10px] text-muted mb-2 tracking-tight">450 pts to Gold Tier</p>
            <div className="h-1.5 w-full bg-foreground/5 border border-glass-border rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-ember to-gold w-3/4 rounded-full relative animate-pulse" />
            </div>
          </BentoCard>
        </Link>

        {/* My Orders / Tracking */}
        <Link href="/orders" className="md:col-span-1 block">
          <BentoCard delay={0.8} className="h-full group hover:border-gold/50 cursor-pointer">
            <div className="flex justify-between items-start mb-3">
              <div className="p-2.5 bg-gold/10 rounded-2xl group-hover:bg-gold/20 transition-colors">
                <Package className="w-5 h-5 text-gold" />
              </div>
              <span className="text-[10px] font-mono text-gold bg-gold/10 px-2 py-0.5 rounded-full border border-gold/30">3 ACTIVE</span>
            </div>
            <h3 className="text-lg font-semibold tracking-tight mb-1">My Orders</h3>
            <p className="text-muted text-xs">Track your active deliveries.</p>
          </BentoCard>
        </Link>

      </div>
    </div>
  );
}
