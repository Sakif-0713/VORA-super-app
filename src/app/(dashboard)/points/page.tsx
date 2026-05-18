"use client";

import { useState } from "react";
import { BentoCard } from "@/components/ui/BentoCard";
import { Wallet, Sparkles, TrendingUp, ShieldCheck, Ticket, ArrowUpRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

const TRANSACTIONS = [
  { id: "tx-1", type: "Earned", source: "RTX 5090 Purchase Cashback", amount: 500, date: "May 17, 2026" },
  { id: "tx-2", type: "Earned", source: "Reels watch rewards", amount: 15, date: "May 16, 2026" },
  { id: "tx-3", type: "Earned", source: "Browser GPU Mining", amount: 120, date: "May 15, 2026" },
  { id: "tx-4", type: "Redeemed", source: "৳ 200 Discount Voucher", amount: -200, date: "May 12, 2026" },
  { id: "tx-5", type: "Earned", source: "Daily Login Bonus", amount: 10, date: "May 10, 2026" },
];

export default function PointsPage() {
  const [points, setPoints] = useState(1240);
  const [stakeAmount, setStakeAmount] = useState("");
  const [stakeTerm, setStakeTerm] = useState("90");
  const [stakingEstimate, setStakingEstimate] = useState<number | null>(null);
  const [redeemedCode, setRedeemedCode] = useState<string | null>(null);

  const calculateEstimate = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(stakeAmount);
    if (isNaN(amt) || amt <= 0 || amt > points) {
      alert("Please enter a valid amount within your points balance.");
      return;
    }

    let rate = 0.08; // 30 days
    if (stakeTerm === "90") rate = 0.12; // 90 days
    if (stakeTerm === "365") rate = 0.185; // 365 days

    const estimatedYield = amt * rate * (parseInt(stakeTerm) / 365);
    setStakingEstimate(Number(estimatedYield.toFixed(2)));
  };

  const handleRedeem = (cost: number, voucherName: string) => {
    if (points < cost) {
      alert("Insufficient points balance.");
      return;
    }
    setPoints(prev => prev - cost);
    const code = "VORA-" + Math.random().toString(36).substring(2, 8).toUpperCase();
    setRedeemedCode(`${voucherName} Unlocked! Code: ${code}`);
  };

  return (
    <div className="w-full flex flex-col gap-6 animate-in fade-in duration-700">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 text-gold mb-1">
            <Sparkles className="w-4 h-4 animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest font-mono">VORA Rewards System</span>
          </div>
          <h1 className="font-display text-4xl font-bold text-foreground">VORA Points Hub</h1>
          <p className="text-muted text-sm mt-1">Earn points through live streams, watch-to-earn reels, and active web mining.</p>
        </div>
        <Link href="/home">
          <button className="px-5 py-2.5 bg-glass border border-glass-border hover:border-gold/50 rounded-xl text-xs font-semibold text-muted hover:text-gold transition-colors">
            ← Back to Dashboard
          </button>
        </Link>
      </div>

      {/* Main stats layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Total Points Balance Hero */}
        <BentoCard className="md:col-span-2 p-8 relative overflow-hidden flex flex-col justify-between min-h-[240px]">
          <div className="absolute top-0 right-0 w-80 h-80 bg-gold/10 blur-[80px] rounded-full pointer-events-none animate-pulse" />
          
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gold/10 rounded-2xl border border-gold/20">
              <Wallet className="w-6 h-6 text-gold" />
            </div>
            <div>
              <p className="text-xs font-mono uppercase text-muted tracking-wider">Your Balance</p>
              <h2 className="text-lg font-bold text-foreground font-display">Dhaka Ecosystem Wallet</h2>
            </div>
          </div>

          <div className="mt-8">
            <span className="text-5xl md:text-6xl font-mono font-black tracking-tight text-white">
              {points.toLocaleString()} <span className="text-gold text-2xl font-bold font-display">PTS</span>
            </span>
            <p className="text-muted text-xs mt-2 font-medium flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Verified & Synchronized on RTDB Ledger
            </p>
          </div>
        </BentoCard>

        {/* Info card */}
        <BentoCard className="p-6 flex flex-col justify-between">
          <div>
            <h3 className="font-semibold text-lg mb-2">How to Earn</h3>
            <ul className="text-xs text-muted/80 flex flex-col gap-2">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                <strong>Buy & Receive:</strong> Earn cashback points on premium Bazaar purchases.
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan" />
                <strong>Mine Crypto:</strong> Keep the GPU Miner running to automatically gain PTS.
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-pink" />
                <strong>Watch Reels:</strong> Earn +5 PTS for every video watched to completion.
              </li>
            </ul>
          </div>
          <div className="pt-4 border-t border-glass-border">
            <Link href="/reels" className="text-xs text-gold font-bold hover:underline flex items-center gap-1">
              Start Watch & Earn Feed →
            </Link>
          </div>
        </BentoCard>

        {/* Staking Calculator */}
        <BentoCard className="md:col-span-2 p-6 flex flex-col gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-gold" />
              <h3 className="font-semibold text-lg">Ecosystem Points Staking</h3>
            </div>
            <p className="text-xs text-muted leading-relaxed">
              Lock your points inside our regional staking index to yield compounding returns. Choose your maturity term below:
            </p>
          </div>

          <form onSubmit={calculateEstimate} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] text-muted uppercase font-mono">Amount to Stake</label>
                <input 
                  type="number"
                  value={stakeAmount}
                  onChange={(e) => setStakeAmount(e.target.value)}
                  placeholder="e.g. 500" 
                  className="bg-glass border border-glass-border rounded-xl px-3 py-2.5 text-sm text-foreground focus:outline-none focus:border-gold/50"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] text-muted uppercase font-mono">Staking Term</label>
                <select 
                  value={stakeTerm}
                  onChange={(e) => setStakeTerm(e.target.value)}
                  className="bg-glass border border-glass-border rounded-xl px-3 py-2.5 text-sm text-foreground focus:outline-none focus:border-gold/50 cursor-pointer"
                >
                  <option value="30">30 Days (8.0% APY)</option>
                  <option value="90">90 Days (12.0% APY)</option>
                  <option value="365">365 Days (18.5% APY)</option>
                </select>
              </div>

              <div className="flex items-end">
                <button 
                  type="submit"
                  className="w-full bg-gold hover:bg-gold/90 text-white font-bold py-2.5 rounded-xl text-xs transition-all shadow-lg"
                >
                  Calculate Yield
                </button>
              </div>
            </div>
          </form>

          {stakingEstimate !== null && (
            <div className="bg-gold/5 border border-gold/20 p-4 rounded-xl flex items-center justify-between animate-in slide-in-from-top duration-300">
              <div>
                <p className="text-xs text-muted font-medium">Estimated Compound Yield</p>
                <p className="text-2xl font-mono font-bold text-gold mt-1">+{stakingEstimate} PTS</p>
              </div>
              <button 
                onClick={() => {
                  if (points < parseFloat(stakeAmount)) return;
                  setPoints(prev => prev - parseFloat(stakeAmount));
                  alert(`Staked ${stakeAmount} PTS successfully!`);
                  setStakingEstimate(null);
                  setStakeAmount("");
                }}
                className="bg-gradient-to-r from-gold to-ember text-white text-xs font-bold py-2 px-5 rounded-lg hover:opacity-90 transition-opacity"
              >
                Confirm Stake
              </button>
            </div>
          )}
        </BentoCard>

        {/* Voucher Store (Redemption) */}
        <BentoCard className="p-6 flex flex-col gap-4">
          <div className="flex items-center gap-2 mb-2">
            <Ticket className="w-5 h-5 text-gold" />
            <h3 className="font-semibold text-lg">Redeem Vouchers</h3>
          </div>
          
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between bg-glass border border-glass-border p-3 rounded-xl hover:border-gold/30 transition-colors">
              <div>
                <p className="text-xs font-bold text-foreground">৳ 200 Discount</p>
                <p className="text-[10px] text-muted mt-0.5">Costs 200 PTS</p>
              </div>
              <button 
                onClick={() => handleRedeem(200, "৳200 Discount")}
                className="px-3 py-1.5 bg-gold/10 hover:bg-gold/20 border border-gold/30 text-gold rounded-lg text-xs font-bold transition-all"
              >
                Redeem
              </button>
            </div>

            <div className="flex items-center justify-between bg-glass border border-glass-border p-3 rounded-xl hover:border-gold/30 transition-colors">
              <div>
                <p className="text-xs font-bold text-foreground">৳ 500 Discount</p>
                <p className="text-[10px] text-muted mt-0.5">Costs 500 PTS</p>
              </div>
              <button 
                onClick={() => handleRedeem(500, "৳500 Discount")}
                className="px-3 py-1.5 bg-gold/10 hover:bg-gold/20 border border-gold/30 text-gold rounded-lg text-xs font-bold transition-all"
              >
                Redeem
              </button>
            </div>
          </div>

          {redeemedCode && (
            <div className="mt-3 bg-emerald-500/10 border border-emerald-500/20 p-3 rounded-xl text-xs text-emerald-400 font-medium flex items-center gap-2 animate-pulse">
              <CheckCircle2 className="w-4 h-4" />
              <span>{redeemedCode}</span>
            </div>
          )}
        </BentoCard>

        {/* Ledger Transaction History */}
        <BentoCard className="md:col-span-3 p-6 flex flex-col gap-4">
          <h3 className="font-semibold text-lg">Points Ledger History</h3>
          <div className="overflow-x-auto w-full">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-glass-border text-muted uppercase font-mono tracking-wider">
                  <th className="pb-3">Source/Action</th>
                  <th className="pb-3">Type</th>
                  <th className="pb-3">Transaction Date</th>
                  <th className="pb-3 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-glass-border/30">
                {TRANSACTIONS.map((tx) => (
                  <tr key={tx.id} className="hover:bg-glass/10 transition-colors">
                    <td className="py-3 font-semibold text-foreground">{tx.source}</td>
                    <td className="py-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        tx.amount > 0 
                          ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400" 
                          : "bg-red-500/10 border border-red-500/20 text-red-400"
                      }`}>
                        {tx.type}
                      </span>
                    </td>
                    <td className="py-3 text-muted">{tx.date}</td>
                    <td className={`py-3 text-right font-mono font-bold ${tx.amount > 0 ? "text-emerald-400" : "text-red-400"}`}>
                      {tx.amount > 0 ? `+${tx.amount}` : tx.amount} PTS
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </BentoCard>

      </div>
    </div>
  );
}
