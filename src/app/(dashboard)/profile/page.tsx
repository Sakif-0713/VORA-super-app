"use client";

import { useAuthStore } from "@/lib/store/useAuthStore";
import { logout } from "@/lib/firebase/auth";
import { useRouter } from "next/navigation";
import { LogOut, User, Crown, Settings, ShieldCheck, Zap, Diamond } from "lucide-react";
import { db } from "@/lib/firebase/config";
import { doc, updateDoc } from "firebase/firestore";
import { useEffect } from "react";

export default function ProfilePage() {
  const { user, userData, loading } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return <div className="p-8 text-muted animate-pulse">Loading profile...</div>;
  }

  const handleLogout = async () => {
    await logout();
    router.push("/login");
  };

  const updateTier = async (tier: string) => {
    if (!user) return;
    try {
      await updateDoc(doc(db, "users", user.uid), {
        privilegeTier: tier
      });
    } catch (err) {
      console.error("Error updating tier:", err);
    }
  };

  return (
    <div className="max-w-2xl mx-auto w-full flex flex-col gap-6 mt-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="bg-glass border border-glass-border rounded-3xl p-8 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-gold/20 via-ember/10 to-transparent" />
        
        <div className="relative z-10 flex flex-col items-center mt-12">
          <div className="w-24 h-24 rounded-full bg-background border-4 border-glass-border flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.05)] mb-4 overflow-hidden">
            {userData?.avatar ? (
              <img 
                src={userData.avatar} 
                alt="Avatar" 
                className="w-full h-full object-cover" 
                referrerPolicy="no-referrer"
              />
            ) : (
              <User className="w-10 h-10 text-muted" />
            )}
          </div>
          
          <h1 className="font-display text-3xl font-bold text-foreground flex items-center gap-2">
            {userData?.name || "Anonymous User"}
            {userData?.privilegeTier === "gold" && <Crown className="w-5 h-5 text-gold shadow-[0_0_10px_rgba(245,166,35,0.5)] rounded-full" />}
          </h1>
          <p className="text-muted mb-6">{user.email || "Guest Account"}</p>
          
          <div className="flex gap-4">
            <button className="flex items-center gap-2 bg-glass border border-glass-border hover:border-gold/50 text-foreground px-4 py-2 rounded-xl transition-all text-sm">
              <Settings className="w-4 h-4" /> Edit Profile
            </button>
            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 hover:bg-red-500/20 text-red-400 px-4 py-2 rounded-xl transition-all text-sm"
            >
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-glass border border-glass-border rounded-2xl p-6 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <h3 className="text-muted text-sm mb-1 relative z-10">VORA Points</h3>
          <p className="font-mono text-2xl font-bold text-gold relative z-10">0 <span className="text-sm text-foreground/50">PTS</span></p>
        </div>
        <div className="bg-glass border border-glass-border rounded-2xl p-6 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <h3 className="text-muted text-sm mb-1 relative z-10">Privilege Tier</h3>
          <p className="font-mono text-2xl font-bold text-emerald-400 uppercase relative z-10">{userData?.privilegeTier || "Bronze"}</p>
        </div>
      </div>

      {/* VIP Testing Controls */}
      <div className="bg-glass/30 border border-glass-border rounded-3xl p-6 flex flex-col gap-4">
        <h3 className="text-sm font-bold text-muted uppercase tracking-widest flex items-center gap-2 px-1">
          <ShieldCheck className="w-4 h-4" /> VIP System Controls (Demo)
        </h3>
        <div className="grid grid-cols-3 gap-3">
          <button 
            onClick={() => updateTier("bronze")}
            className={`flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all ${
              userData?.privilegeTier === "bronze" ? "bg-muted/20 border-muted text-muted" : "bg-glass border-glass-border hover:border-muted/50 text-muted/60"
            }`}
          >
            <User className="w-5 h-5" />
            <span className="text-[10px] font-bold">BRONZE</span>
          </button>
          <button 
            onClick={() => updateTier("gold")}
            className={`flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all ${
              userData?.privilegeTier === "gold" ? "bg-gold/20 border-gold text-gold" : "bg-glass border-glass-border hover:border-gold/50 text-gold/60"
            }`}
          >
            <Zap className="w-5 h-5" />
            <span className="text-[10px] font-bold">GOLD VIP</span>
          </button>
          <button 
            onClick={() => updateTier("diamond")}
            className={`flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all ${
              userData?.privilegeTier === "diamond" ? "bg-cyan/20 border-cyan text-cyan" : "bg-glass border-glass-border hover:border-cyan/50 text-cyan/60"
            }`}
          >
            <Diamond className="w-5 h-5" />
            <span className="text-[10px] font-bold">DIAMOND VIP</span>
          </button>
        </div>
      </div>
    </div>
  );
}
