"use client";

import { useChatStore } from "@/lib/store/useChatStore";
import { Terminal, Lock, ArrowUpRight } from "lucide-react";

export function EcosystemConsole() {
  const { isFloating, setFloating } = useChatStore();

  return (
    <div className="flex-1 flex flex-col h-full justify-between select-none">
      
      {/* Console Header */}
      <div className="flex items-center justify-between pb-3 border-b border-glass-border mb-3 shrink-0">
        <div className="flex items-center gap-2">
          <Terminal className="w-5 h-5 text-gold animate-pulse" />
          <h3 className="text-sm font-bold tracking-wider uppercase text-foreground font-display">System Console</h3>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse shadow-[0_0_8px_rgba(0,209,255,0.8)]"></span>
          <span className="text-[9px] font-mono text-cyan uppercase tracking-widest">LIVE DATA FEED</span>
        </div>
      </div>

      {/* Main Console Stats Body */}
      <div className="flex-1 flex flex-col justify-center gap-3 py-2">
        <div className="grid grid-cols-2 gap-2 text-[10px] md:text-xs">
          
          <div className="p-3 rounded-xl bg-glass border border-glass-border/30 hover:border-gold/30 transition-colors flex flex-col justify-between">
            <span className="text-muted uppercase tracking-wider font-mono text-[9px]">VORA Nodes</span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-lg font-bold text-foreground font-mono">12</span>
              <span className="text-emerald-400 font-mono text-[9px] font-bold">Active</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-glass border border-glass-border/30 hover:border-cyan/30 transition-colors flex flex-col justify-between">
            <span className="text-muted uppercase tracking-wider font-mono text-[9px]">GPU Miner Rate</span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-lg font-bold text-cyan font-mono">34.8</span>
              <span className="text-cyan/60 font-mono text-[9px]">MH/s</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-glass border border-glass-border/30 hover:border-ember/30 transition-colors flex flex-col justify-between">
            <span className="text-muted uppercase tracking-wider font-mono text-[9px]">Network TPS</span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-lg font-bold text-ember font-mono">2.41</span>
              <span className="text-muted font-mono text-[9px]">txn/s</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-glass border border-glass-border/30 hover:border-gold/30 transition-colors flex flex-col justify-between">
            <span className="text-muted uppercase tracking-wider font-mono text-[9px]">Security Status</span>
            <div className="flex items-center gap-1.5 mt-1">
              <Lock className="w-3.5 h-3.5 text-gold" />
              <span className="text-xs font-bold text-gold font-mono uppercase tracking-wider">SECURE</span>
            </div>
          </div>

        </div>
      </div>

      {/* Action Footer */}
      <div className="pt-3 border-t border-glass-border shrink-0 mt-3 flex items-center justify-between">
        <span className="text-[10px] text-muted font-mono">Chat Room: {isFloating ? "Floating" : "Docked Left"}</span>
        <button
          onClick={() => setFloating(!isFloating)}
          className="text-[10px] font-bold uppercase tracking-wider bg-gold/10 hover:bg-gold/20 text-gold border border-gold/30 px-3 py-1.5 rounded-lg transition-all flex items-center gap-1 cursor-pointer"
        >
          {isFloating ? "Dock Chat" : "Pop Out Chat"}
          <ArrowUpRight className="w-3 h-3" />
        </button>
      </div>

    </div>
  );
}
