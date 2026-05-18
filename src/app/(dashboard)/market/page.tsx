"use client";

import { useEffect, useState } from "react";
import { BentoCard } from "@/components/ui/BentoCard";
import { Activity, ArrowUpRight, TrendingUp, DollarSign, Wallet, RefreshCw, BarChart2, Zap } from "lucide-react";
import Link from "next/link";

export default function MarketPage() {
  const [voraPrice, setVoraPrice] = useState(1.25);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [recentTicks, setRecentTicks] = useState<number[]>([]);
  const targetPrice = 12.45;

  // Cool increasing animation on start
  useEffect(() => {
    let startTimestamp: number | null = null;
    const duration = 1200; // 1.2s animation

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Easing out quadratic
      const easeProgress = progress * (2 - progress);
      const current = 1.25 + (targetPrice - 1.25) * easeProgress;
      setVoraPrice(Number(current.toFixed(2)));

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setHasLoaded(true);
      }
    };

    window.requestAnimationFrame(step);
  }, []);

  // Real-time micro-fluctuations after loading
  useEffect(() => {
    if (!hasLoaded) return;

    const interval = setInterval(() => {
      setVoraPrice(prev => {
        const change = (Math.random() - 0.48) * 0.08; // slight upward bias
        const nextPrice = Number((prev + change).toFixed(2));
        setRecentTicks(ticks => [...ticks.slice(-8), nextPrice]);
        return nextPrice;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [hasLoaded]);

  // Graph Data points (SVG path coordinates for visual chart)
  const chartPoints = [
    { x: 0, y: 180, val: "৳ 4.10", label: "00:00" },
    { x: 100, y: 150, val: "৳ 6.20", label: "04:00" },
    { x: 200, y: 160, val: "৳ 5.80", label: "08:00" },
    { x: 300, y: 110, val: "৳ 8.50", label: "12:00" },
    { x: 400, y: 90, val: "৳ 10.12", label: "16:00" },
    { x: 500, y: 50, val: "৳ 11.45", label: "20:00" },
    { x: 600, y: 35, val: "৳ 12.45", label: "Current" },
  ];

  const svgPath = chartPoints.reduce(
    (acc, point, index) => (index === 0 ? `M ${point.x} ${point.y}` : `${acc} L ${point.x} ${point.y}`),
    ""
  );

  const fillPath = `${svgPath} L 600 220 L 0 220 Z`;

  return (
    <div className="w-full flex flex-col gap-6 animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 text-cyan mb-1">
            <Activity className="w-4 h-4 animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest font-mono">Live Crypto Exchange</span>
          </div>
          <h1 className="font-display text-4xl font-bold text-foreground">VORA Market</h1>
          <p className="text-muted text-sm mt-1">Real-time asset value, statistics, and Dhaka regional supply indexes.</p>
        </div>
        <Link href="/home">
          <button className="px-5 py-2.5 bg-glass border border-glass-border hover:border-gold/50 rounded-xl text-xs font-semibold text-muted hover:text-gold transition-colors">
            ← Back to Dashboard
          </button>
        </Link>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Animated Value Hero */}
        <BentoCard className="md:col-span-2 p-6 flex flex-col justify-between overflow-hidden relative min-h-[220px]">
          <div className="absolute top-0 right-0 w-80 h-80 bg-gold/5 blur-[80px] rounded-full pointer-events-none" />
          
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-semibold text-muted uppercase tracking-wider">Asset Token</p>
              <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gold to-ember mt-1">$VORA Coin</h2>
            </div>
            <div className="bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full text-xs font-bold text-emerald-400 flex items-center gap-1.5 animate-pulse">
              <TrendingUp className="w-3.5 h-3.5" />
              Live Feed Active
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-baseline gap-x-6 gap-y-2 z-10">
            <div className="flex flex-col">
              <span className="text-xs text-muted font-medium mb-1">Current Exchange Rate</span>
              <div className="flex items-center gap-3">
                <span className="text-5xl md:text-6xl font-mono font-black tracking-tight text-white animate-pulse">
                  ৳ {voraPrice}
                </span>
                <span className="text-cyan font-mono text-sm font-bold bg-cyan/10 border border-cyan/20 px-2 py-0.5 rounded flex items-center gap-0.5 h-fit">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                  +2.40%
                </span>
              </div>
            </div>
            {recentTicks.length > 0 && (
              <div className="flex flex-col">
                <span className="text-[10px] text-muted uppercase font-mono mb-1">Exchange Ticks</span>
                <div className="flex gap-1.5 items-end h-8">
                  {recentTicks.map((tick, i) => (
                    <div 
                      key={i} 
                      style={{ height: `${Math.min(Math.max((tick - 10) * 15, 4), 32)}px` }}
                      className="w-2.5 bg-cyan/40 hover:bg-cyan rounded-sm transition-all"
                      title={`৳ ${tick}`}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </BentoCard>

        {/* Quick Trade Info */}
        <BentoCard className="p-6 flex flex-col justify-between border-glass-border">
          <div className="flex items-center gap-2 mb-4">
            <Zap className="w-4 h-4 text-gold" />
            <h3 className="font-semibold text-lg">Ecosystem Staking</h3>
          </div>
          <p className="text-xs text-muted leading-relaxed mb-6">
            Stake your accumulated points or swap them directly to **$VORA** coins instantly. Swapping is processed locally inside Dhaka for zero network fees.
          </p>
          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-center bg-glass border border-glass-border p-3 rounded-xl">
              <span className="text-xs text-muted">Staking APY</span>
              <span className="text-sm font-mono font-bold text-gold">14.80% APY</span>
            </div>
            <div className="flex justify-between items-center bg-glass border border-glass-border p-3 rounded-xl">
              <span className="text-xs text-muted">Supply Index</span>
              <span className="text-sm font-mono font-bold text-cyan">Healthy</span>
            </div>
          </div>
        </BentoCard>

        {/* The Graph */}
        <BentoCard className="md:col-span-3 p-6 flex flex-col gap-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <BarChart2 className="w-5 h-5 text-muted" />
              <h3 className="text-lg font-semibold tracking-tight">Interactive Price Chart (24h)</h3>
            </div>
            <div className="flex gap-2">
              {["1H", "24H", "1W", "1M"].map((tab) => (
                <button 
                  key={tab}
                  className={`px-3 py-1 text-xs font-semibold rounded-lg border transition-all ${
                    tab === "24H" 
                      ? "bg-gold/10 border-gold/30 text-gold" 
                      : "bg-glass border-glass-border text-muted hover:border-muted/30"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* SVG Animated Glowing Chart Area */}
          <div className="w-full relative bg-glass/20 border border-glass-border rounded-2xl p-4 overflow-hidden h-[240px]">
            {/* Ambient Chart Glowing Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-gold/5 via-transparent to-transparent pointer-events-none" />
            
            <svg 
              viewBox="0 0 600 220" 
              className="w-full h-full overflow-visible"
              preserveAspectRatio="none"
            >
              {/* Gridlines */}
              <line x1="0" y1="50" x2="600" y2="50" stroke="rgba(255,255,255,0.03)" strokeDasharray="3,3" />
              <line x1="0" y1="100" x2="600" y2="100" stroke="rgba(255,255,255,0.03)" strokeDasharray="3,3" />
              <line x1="0" y1="150" x2="600" y2="150" stroke="rgba(255,255,255,0.03)" strokeDasharray="3,3" />

              {/* Shaded Area Under Line */}
              <path 
                d={fillPath} 
                fill="url(#chartGradient)"
                opacity="0.15"
                className="animate-pulse"
              />

              {/* Glowing Outline Path */}
              <path 
                d={svgPath} 
                fill="none" 
                stroke="url(#lineGradient)" 
                strokeWidth="3.5" 
                strokeLinecap="round"
                className="animate-in fade-in slide-in-from-left duration-1000"
              />

              {/* Glow filter definition */}
              <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f5a623" />
                  <stop offset="100%" stopColor="#f5a623" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#f5a623" />
                  <stop offset="70%" stopColor="#f5a623" />
                  <stop offset="100%" stopColor="#00d1ff" />
                </linearGradient>
              </defs>

              {/* Glowing cursors on node point keys */}
              {chartPoints.map((pt, i) => (
                <g key={i} className="group/node cursor-pointer">
                  <circle 
                    cx={pt.x} 
                    cy={pt.y} 
                    r="4" 
                    fill={i === chartPoints.length - 1 ? "#00d1ff" : "#f5a623"} 
                    className="shadow-2xl transition-all group-hover/node:r-6" 
                  />
                  <circle 
                    cx={pt.x} 
                    cy={pt.y} 
                    r="12" 
                    fill="none" 
                    stroke={i === chartPoints.length - 1 ? "#00d1ff" : "#f5a623"} 
                    strokeWidth="1.5" 
                    className="animate-ping opacity-30" 
                  />
                </g>
              ))}
            </svg>

            {/* Simulated tooltips floating inside container */}
            <div className="absolute bottom-4 left-4 right-4 flex justify-between text-[10px] font-mono text-muted/60 border-t border-glass-border/30 pt-2 select-none">
              <span>00:00 Dhaka Standard</span>
              <span>12:00 Market High</span>
              <span>Live Updates Live</span>
            </div>
          </div>
        </BentoCard>

        {/* Market Stats Grid */}
        <BentoCard className="p-5 flex flex-col justify-between">
          <span className="text-[10px] font-mono uppercase text-muted tracking-wider">Trading Volume (24h)</span>
          <p className="text-2xl font-mono font-bold text-foreground mt-1">৳ 14,845,900</p>
          <div className="h-1 w-full bg-glass border border-glass-border rounded-full overflow-hidden mt-3">
            <div className="h-full bg-gold w-3/4" />
          </div>
        </BentoCard>

        <BentoCard className="p-5 flex flex-col justify-between">
          <span className="text-[10px] font-mono uppercase text-muted tracking-wider">Hashrate Index</span>
          <p className="text-2xl font-mono font-bold text-cyan mt-1">48.2 TH/s</p>
          <div className="h-1 w-full bg-glass border border-glass-border rounded-full overflow-hidden mt-3">
            <div className="h-full bg-cyan w-1/2" />
          </div>
        </BentoCard>

        <BentoCard className="p-5 flex flex-col justify-between">
          <span className="text-[10px] font-mono uppercase text-muted tracking-wider">Token Circulating Supply</span>
          <p className="text-2xl font-mono font-bold text-foreground mt-1">12,400,000 $VORA</p>
          <div className="h-1 w-full bg-glass border border-glass-border rounded-full overflow-hidden mt-3">
            <div className="h-full bg-gradient-to-r from-ember to-gold w-4/5" />
          </div>
        </BentoCard>

      </div>
    </div>
  );
}
