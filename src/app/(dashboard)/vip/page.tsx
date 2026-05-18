"use client";

import { BentoCard } from "@/components/ui/BentoCard";
import { Crown, Sparkles, Shield, Gift, Zap, Percent, Star, ChevronRight } from "lucide-react";
import Link from "next/link";

const TIERS = [
  {
    name: "Bronze Tier",
    ptsRequired: "0 - 499 PTS",
    color: "from-amber-700 via-amber-600 to-amber-800",
    shadow: "shadow-amber-500/10",
    perks: [
      "Access to The Bazaar Noir",
      "Accumulate base VORA points",
      "Standard courier shipping"
    ],
    status: "Completed"
  },
  {
    name: "Silver Tier",
    ptsRequired: "500 - 999 PTS",
    color: "from-slate-400 via-slate-300 to-slate-500",
    shadow: "shadow-slate-500/10",
    perks: [
      "5% extra points on Bazaar purchases",
      "Access to exclusive live commerce streams",
      "Priority customer service"
    ],
    status: "Completed"
  },
  {
    name: "Gold Tier",
    ptsRequired: "1,000 - 2,499 PTS",
    color: "from-yellow-600 via-amber-500 to-yellow-500",
    shadow: "shadow-gold/30",
    perks: [
      "10% extra points on all shopping",
      "Exclusive chat nameplate styling in Global Hub",
      "Free priority delivery in Dhaka metropolitan",
      "Staking APY booster (+2.5% rate bonus)"
    ],
    status: "Active Tier"
  },
  {
    name: "Diamond Tier",
    ptsRequired: "2,500+ PTS",
    color: "from-cyan via-sky-400 to-indigo-500",
    shadow: "shadow-cyan/30",
    perks: [
      "20% extra points on all items",
      "Holographic nameplate and crown inside chat",
      "Access to ultra-exclusive premium product drops",
      "Custom account manager & zero swap fees"
    ],
    status: "Locked"
  }
];

export default function VipPage() {
  return (
    <div className="w-full flex flex-col gap-6 animate-in fade-in duration-700">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 text-gold mb-1">
            <Crown className="w-4 h-4 animate-bounce" />
            <span className="text-xs font-bold uppercase tracking-widest font-mono">Ecosystem Privilege Tiers</span>
          </div>
          <h1 className="font-display text-4xl font-bold text-foreground">VORA VIP Tiers</h1>
          <p className="text-muted text-sm mt-1">Unlock high-end rewards, special status icons, priority dispatch, and extra trading power.</p>
        </div>
        <Link href="/home">
          <button className="px-5 py-2.5 bg-glass border border-glass-border hover:border-gold/50 rounded-xl text-xs font-semibold text-muted hover:text-gold transition-colors">
            ← Back to Dashboard
          </button>
        </Link>
      </div>

      {/* Grid of VIP Privilege Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {TIERS.map((tier) => {
          const isActive = tier.status === "Active Tier";
          const isCompleted = tier.status === "Completed";
          const isLocked = tier.status === "Locked";

          return (
            <BentoCard 
              key={tier.name}
              className={`p-6 flex flex-col justify-between overflow-hidden relative min-h-[360px] border transition-all duration-500 ${
                isActive 
                  ? "border-gold/60 bg-gradient-to-b from-gold/5 to-transparent scale-[1.03] shadow-[0_0_25px_rgba(245,166,35,0.2)]" 
                  : isCompleted 
                    ? "border-glass-border opacity-70 hover:opacity-90"
                    : "border-glass-border opacity-50 hover:opacity-70"
              }`}
            >
              {/* Card Header Background Glow */}
              <div className={`absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br ${tier.color} blur-[60px] opacity-20 pointer-events-none`} />

              <div>
                {/* Status Badges */}
                <div className="flex justify-between items-start mb-6">
                  <span className="text-[10px] font-mono text-muted uppercase tracking-wider">{tier.ptsRequired}</span>
                  {isActive && (
                    <span className="bg-gold text-white text-[9px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider animate-pulse shadow-[0_0_8px_rgba(245,166,35,0.4)]">
                      Current Tier
                    </span>
                  )}
                  {isCompleted && (
                    <span className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[9px] font-black px-2 py-0.5 rounded uppercase tracking-wider">
                      Unlocked
                    </span>
                  )}
                  {isLocked && (
                    <span className="bg-glass border border-glass-border text-muted text-[9px] font-black px-2 py-0.5 rounded uppercase tracking-wider">
                      Locked
                    </span>
                  )}
                </div>

                {/* Card Title */}
                <h3 className={`text-2xl font-bold font-display tracking-tight bg-clip-text text-transparent bg-gradient-to-r ${tier.color} mb-4`}>
                  {tier.name}
                </h3>

                {/* Perk Items */}
                <ul className="flex flex-col gap-3">
                  {tier.perks.map((perk, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-muted/95 leading-relaxed">
                      <ChevronRight className="w-3.5 h-3.5 mt-0.5 text-gold shrink-0" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Holographic Mockup Image/Graphics at bottom */}
              <div className="mt-8 pt-4 border-t border-glass-border/30 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Shield className={`w-4 h-4 ${isActive ? "text-gold animate-pulse" : "text-muted"}`} />
                  <span className="text-[10px] font-semibold text-muted">VORA Authenticator</span>
                </div>
                {isActive && (
                  <span className="text-[10px] font-mono text-gold flex items-center gap-1">
                    Gold Status Active <Sparkles className="w-3 h-3 animate-spin" />
                  </span>
                )}
              </div>
            </BentoCard>
          );
        })}
      </div>

      {/* Comparisons and Leveling Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Core details */}
        <BentoCard className="md:col-span-2 p-6 flex flex-col gap-4">
          <h3 className="text-lg font-semibold tracking-tight">Privilege Compounding Rates</h3>
          <p className="text-xs text-muted leading-relaxed">
            As you transact on the VORA platform, watch streams, and keep your mining rig operational, your points balance accumulates. Upgrading tiers is automatic: once your total points threshold crosses into a tier limit, your status changes in the Global Chat nameplate styling and database configurations instantly.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-2">
            <div className="bg-glass border border-glass-border p-3.5 rounded-2xl flex flex-col gap-1.5 text-center">
              <Percent className="w-5 h-5 text-gold mx-auto" />
              <span className="text-[10px] text-muted font-semibold">Base Bonus</span>
              <span className="text-sm font-bold font-mono text-foreground">+10% Gold</span>
            </div>
            <div className="bg-glass border border-glass-border p-3.5 rounded-2xl flex flex-col gap-1.5 text-center">
              <Gift className="w-5 h-5 text-gold mx-auto" />
              <span className="text-[10px] text-muted font-semibold">Priority Delivery</span>
              <span className="text-sm font-bold font-mono text-foreground">Free (Dhaka)</span>
            </div>
            <div className="bg-glass border border-glass-border p-3.5 rounded-2xl flex flex-col gap-1.5 text-center">
              <Zap className="w-5 h-5 text-gold mx-auto" />
              <span className="text-[10px] text-muted font-semibold">Staking Yield</span>
              <span className="text-sm font-bold font-mono text-foreground">+2.50% APY</span>
            </div>
            <div className="bg-glass border border-glass-border p-3.5 rounded-2xl flex flex-col gap-1.5 text-center">
              <Star className="w-5 h-5 text-gold mx-auto" />
              <span className="text-[10px] text-muted font-semibold">Chat Badges</span>
              <span className="text-sm font-bold font-mono text-foreground">Gold Title</span>
            </div>
          </div>
        </BentoCard>

        {/* Progress Card */}
        <BentoCard className="p-6 flex flex-col justify-between">
          <div>
            <h3 className="font-semibold text-lg mb-2">Next Tier Milestones</h3>
            <p className="text-xs text-muted leading-relaxed mb-4">
              You are currently sitting at **1,240 PTS** (Gold VIP). You need **1,260 PTS** more to lock in the absolute elite status: **Diamond Tier**.
            </p>
            <div className="flex justify-between text-[10px] font-mono text-muted mb-1.5">
              <span>Gold Tier (1,000)</span>
              <span>Diamond Tier (2,500)</span>
            </div>
            <div className="h-2 w-full bg-foreground/5 border border-glass-border rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-yellow-500 to-cyan w-1/3 rounded-full animate-pulse" />
            </div>
          </div>
          <div className="pt-4 border-t border-glass-border mt-4">
            <Link href="/points" className="text-xs text-gold font-bold hover:underline flex items-center gap-1">
              Convert Points & Compound Now →
            </Link>
          </div>
        </BentoCard>

      </div>
    </div>
  );
}
