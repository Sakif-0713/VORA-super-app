"use client";

import { MiningDashboard } from "@/components/mining/MiningDashboard";

export default function MiningPage() {
  return (
    <div className="w-full flex flex-col gap-8 animate-in fade-in duration-700">
      <div>
        <h1 className="font-display text-4xl font-bold text-foreground">Crypto Mining Engine</h1>
        <p className="text-muted text-sm mt-2 max-w-2xl">
          Contribute your device's computational power to the VORA Decentralized Network and earn $VORA coins. 
          Your earnings are synced to your cloud wallet every 30 seconds.
        </p>
      </div>

      <MiningDashboard />
      
      {/* Informational Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
        <div className="p-6 bg-glass border border-glass-border rounded-3xl">
          <h4 className="font-bold text-sm mb-2 text-foreground">How it works</h4>
          <p className="text-xs text-muted leading-relaxed">
            We use WebGL-based computational kernels to process network validations directly in your browser. 
            No software installation required.
          </p>
        </div>
        <div className="p-6 bg-glass border border-glass-border rounded-3xl">
          <h4 className="font-bold text-sm mb-2 text-foreground">Payouts</h4>
          <p className="text-xs text-muted leading-relaxed">
            Earnings are calculated per validated hash. High-tier GPUs (RTX 30 series and above) earn significantly more.
          </p>
        </div>
        <div className="p-6 bg-glass border border-glass-border rounded-3xl">
          <h4 className="font-bold text-sm mb-2 text-foreground">Sustainability</h4>
          <p className="text-xs text-muted leading-relaxed">
            VORA uses a Proof-of-Engagement algorithm that is 99% more energy-efficient than traditional Bitcoin mining.
          </p>
        </div>
      </div>
    </div>
  );
}
