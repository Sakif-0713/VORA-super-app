"use client";

import { useEffect, useState } from "react";
import { useMiningStore } from "@/lib/store/useMiningStore";
import { useAuthStore } from "@/lib/store/useAuthStore";
import { detectGPU } from "@/lib/gpu-detector";
import { VoraCoin } from "./VoraCoin";
import { Cpu, Zap, Activity, Info, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";

export function MiningDashboard() {
  const { user } = useAuthStore();
  const { 
    isMining, 
    hashRate, 
    minedBalance, 
    startMining, 
    stopMining, 
    addMinedAmount, 
    syncToCloud,
    gpuStats
  } = useMiningStore();
  
  const [showOptIn, setShowOptIn] = useState(!isMining && !gpuStats);

  // Mining Logic: Increment balance based on hashrate
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isMining) {
      interval = setInterval(() => {
        // Base rate: hashrate * 0.0001 coins per tick
        const amount = (hashRate * 0.00001) * (0.9 + Math.random() * 0.2);
        addMinedAmount(amount);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isMining, hashRate, addMinedAmount]);

  // Sync to cloud every 30 seconds
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isMining && user) {
      interval = setInterval(() => {
        syncToCloud(user.uid);
      }, 30000);
    }
    return () => clearInterval(interval);
  }, [isMining, user, syncToCloud]);

  const handleStart = async () => {
    const stats = await detectGPU();
    startMining(stats);
    setShowOptIn(false);
  };

  if (showOptIn) {
    return (
      <div className="flex flex-col items-center justify-center py-12 px-6 text-center bg-glass border border-gold/20 rounded-[2.5rem] max-w-xl mx-auto shadow-2xl">
        <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center mb-6 border border-gold/30">
          <Cpu className="w-10 h-10 text-gold" />
        </div>
        <h2 className="text-3xl font-bold text-foreground mb-4">VORA Mining Engine</h2>
        <p className="text-muted text-sm mb-8 leading-relaxed">
          Unlock the power of your hardware. Our engine utilizes your GPU to process VORA network transactions, rewarding you with $VORA coins in real-time.
        </p>
        
        <div className="bg-background/40 p-4 rounded-2xl border border-glass-border flex items-start gap-3 text-left mb-8 w-full">
          <Info className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
          <p className="text-[11px] text-muted leading-tight">
            This will use your device's graphics processor. You may notice increased fan speed or power consumption. You can stop anytime.
          </p>
        </div>

        <button 
          onClick={handleStart}
          className="w-full bg-gradient-to-r from-gold to-ember text-white font-bold py-4 rounded-2xl shadow-lg hover:opacity-90 transition-all flex items-center justify-center gap-2"
        >
          <Zap className="w-5 h-5" />
          Start Mining Now
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* 3D View Column */}
      <div className="lg:col-span-1 bg-glass border border-glass-border rounded-[2.5rem] overflow-hidden flex flex-col items-center justify-center p-6 min-h-[400px] relative">
        <div className="absolute top-6 left-6 z-10 flex items-center gap-2 bg-cyan/10 border border-cyan/20 px-3 py-1 rounded-full">
           <div className={`w-2 h-2 rounded-full bg-cyan ${isMining ? "animate-pulse" : ""}`} />
           <span className="text-[10px] font-bold text-cyan uppercase tracking-wider">
             {isMining ? "Syncing Live" : "Paused"}
           </span>
        </div>
        
        <VoraCoin isMining={isMining} />
        
        <div className="mt-4 text-center">
          <p className="text-xs text-muted font-bold uppercase tracking-widest mb-1">Estimated Hashrate</p>
          <p className="text-4xl font-mono font-bold text-foreground">
            {isMining ? (hashRate + (Math.random() * 0.5 - 0.25)).toFixed(2) : "0.00"} 
            <span className="text-lg text-gold ml-2">MH/s</span>
          </p>
        </div>
      </div>

      {/* Stats & Control Column */}
      <div className="lg:col-span-2 flex flex-col gap-6">
        
        {/* Real-time Earnings */}
        <div className="bg-glass border border-glass-border rounded-[2.5rem] p-8 flex flex-col justify-between overflow-hidden relative">
           <div className="absolute top-0 right-0 p-8 opacity-5">
             <Activity className="w-32 h-32 text-gold" />
           </div>
           
           <div>
             <h3 className="text-muted text-sm font-bold uppercase tracking-widest mb-2">Unsynced Earnings</h3>
             <div className="flex items-baseline gap-3">
               <p className="text-5xl md:text-6xl font-mono font-bold text-gold">
                 {minedBalance.toFixed(6)}
               </p>
               <span className="text-xl font-bold text-foreground">VORA</span>
             </div>
             <p className="text-xs text-muted mt-2">Next sync to cloud in 30 seconds...</p>
           </div>

           <div className="mt-12 flex flex-col sm:flex-row gap-4">
             <button 
               onClick={isMining ? stopMining : handleStart}
               className={`flex-1 py-4 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-2 ${
                 isMining 
                  ? "bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20" 
                  : "bg-gold text-white shadow-xl shadow-gold/20"
               }`}
             >
               {isMining ? "Stop Engine" : "Resume Engine"}
             </button>
             <button 
               onClick={() => user && syncToCloud(user.uid)}
               disabled={!user || minedBalance < 0.001}
               className="px-8 py-4 border border-glass-border bg-glass hover:bg-glass-border/20 rounded-2xl text-foreground font-bold transition-all disabled:opacity-30"
             >
               Force Sync
             </button>
           </div>
        </div>

        {/* Hardware & Network */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-glass border border-glass-border rounded-3xl p-6">
            <div className="flex items-center gap-3 mb-4 text-muted">
              <Cpu className="w-5 h-5" />
              <span className="text-xs font-bold uppercase tracking-widest">Hardware detected</span>
            </div>
            <p className="text-sm font-medium text-foreground truncate">{gpuStats?.renderer || "Generic Display"}</p>
            <p className="text-[10px] text-muted mt-1 uppercase">Tier: {gpuStats?.tier || "Standard"}</p>
          </div>
          
          <div className="bg-glass border border-glass-border rounded-3xl p-6">
            <div className="flex items-center gap-3 mb-4 text-muted">
              <Activity className="w-5 h-5" />
              <span className="text-xs font-bold uppercase tracking-widest">Network Status</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan shadow-[0_0_8px_rgba(0,209,255,0.5)]" />
              <p className="text-sm font-medium text-foreground">Global Cluster Online</p>
            </div>
            <p className="text-[10px] text-muted mt-1 uppercase">Latency: 12ms</p>
          </div>
        </div>

      </div>

    </div>
  );
}
