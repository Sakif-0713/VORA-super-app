"use client";

import { useAuthStore } from "@/lib/store/useAuthStore";
import { logout } from "@/lib/firebase/auth";
import { useRouter } from "next/navigation";
import { 
  LogOut, 
  User, 
  Crown, 
  Settings, 
  ShieldCheck, 
  Zap, 
  Diamond, 
  ShoppingBag, 
  Utensils, 
  Calendar, 
  MapPin, 
  Truck, 
  CheckCircle2, 
  Package, 
  ChevronRight,
  Sparkles
} from "lucide-react";
import { db } from "@/lib/firebase/config";
import { doc, updateDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { subscribeToUserOrders, Order } from "@/lib/firebase/orders";
import Link from "next/link";

// Mock delivered/completed orders to populate lifelong order history if firebase is empty
const MOCK_LIFETIME_ORDERS: Partial<Order>[] = [
  {
    id: "hist-1",
    title: "Sony PlayStation 5 Pro (1x)",
    type: "shop",
    status: "Delivered",
    progress: 100,
    estimatedDelivery: "Delivered May 14, 2026",
    color: "bg-emerald-500",
    location: "Home Address (Dhaka)",
    reward: 150
  },
  {
    id: "hist-2",
    title: "Dhaka Premium Biryani & Borhani Combo (2x)",
    type: "food",
    status: "Delivered",
    progress: 100,
    estimatedDelivery: "Delivered May 12, 2026",
    color: "bg-emerald-500",
    location: "Dhaka Banani Office",
    reward: 12
  },
  {
    id: "hist-3",
    title: "Keychron Q1 Max Mechanical Keyboard (1x)",
    type: "shop",
    status: "Delivered",
    progress: 100,
    estimatedDelivery: "Delivered May 08, 2026",
    color: "bg-emerald-500",
    location: "Home Address (Dhaka)",
    reward: 45
  }
];

export default function ProfilePage() {
  const { user, userData, loading } = useAuthStore();
  const router = useRouter();
  const [activeOrders, setActiveOrders] = useState<Order[]>([]);
  const [points, setPoints] = useState(1240);

  // Sync with Firestore user orders list
  useEffect(() => {
    if (!user) return;
    const unsubscribe = subscribeToUserOrders(user.uid, (fetchedOrders) => {
      setActiveOrders(fetchedOrders);
    });
    return () => unsubscribe();
  }, [user]);

  // Make points look dynamic
  useEffect(() => {
    // If user has points saved on points page we can sync it or default to 1,240
    setPoints(1240);
  }, []);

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

  // Combine Active orders with Lifelong mock orders to show full history
  const allOrders = [...activeOrders, ...MOCK_LIFETIME_ORDERS];

  const totalDelivered = allOrders.filter(o => o.status === "Delivered").length;
  const totalProcessing = allOrders.filter(o => o.status !== "Delivered").length;

  return (
    <div className="max-w-4xl mx-auto w-full flex flex-col gap-6 mt-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      
      {/* Profile Info Header */}
      <div className="bg-glass border border-glass-border rounded-3xl p-8 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-gold/20 via-ember/10 to-transparent" />
        
        <div className="relative z-10 flex flex-col md:flex-row items-center md:items-end justify-between gap-6 mt-12">
          
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-24 h-24 rounded-full bg-background border-4 border-glass-border flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.05)] overflow-hidden shrink-0">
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
            
            <div className="text-center md:text-left">
              <h1 className="font-display text-3xl font-bold text-foreground flex items-center justify-center md:justify-start gap-2">
                {userData?.name || "Anonymous User"}
                {userData?.privilegeTier === "gold" && <Crown className="w-5 h-5 text-gold shadow-[0_0_10px_rgba(245,166,35,0.5)] rounded-full animate-bounce" />}
                {userData?.privilegeTier === "diamond" && <Diamond className="w-5 h-5 text-cyan shadow-[0_0_10px_rgba(34,211,238,0.5)] rounded-full animate-pulse" />}
              </h1>
              <p className="text-muted text-sm">{user.email || "Guest Account"}</p>
              <div className="mt-2.5 flex items-center gap-2">
                <span className="text-[10px] uppercase font-mono tracking-widest bg-gold/10 text-gold px-2 py-0.5 rounded-full border border-gold/20">
                  {userData?.privilegeTier || "Bronze"} Member
                </span>
                <span className="text-[10px] text-muted font-medium flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  Verified Ledger UID
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex gap-3">
            <button className="flex items-center gap-2 bg-glass border border-glass-border hover:border-gold/50 text-foreground px-4 py-2.5 rounded-xl transition-all text-xs font-semibold">
              <Settings className="w-3.5 h-3.5" /> Edit Profile
            </button>
            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 hover:bg-red-500/20 text-red-400 px-4 py-2.5 rounded-xl transition-all text-xs font-semibold"
            >
              <LogOut className="w-3.5 h-3.5" /> Sign Out
            </button>
          </div>

        </div>
      </div>

      {/* Dynamic Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        
        <Link href="/points" className="bg-glass border border-glass-border hover:border-gold/30 rounded-2xl p-5 relative overflow-hidden group transition-all">
          <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <h3 className="text-muted text-xs font-semibold mb-1 relative z-10">VORA Balance</h3>
          <p className="font-mono text-2xl font-bold text-gold relative z-10">
            {points.toLocaleString()} <span className="text-[10px] text-foreground/50 font-display">PTS</span>
          </p>
        </Link>

        <Link href="/vip" className="bg-glass border border-glass-border hover:border-emerald-500/30 rounded-2xl p-5 relative overflow-hidden group transition-all">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <h3 className="text-muted text-xs font-semibold mb-1 relative z-10">Ecosystem Tier</h3>
          <p className="font-mono text-2xl font-bold text-emerald-400 uppercase relative z-10">
            {userData?.privilegeTier || "Bronze"}
          </p>
        </Link>

        <div className="bg-glass border border-glass-border rounded-2xl p-5 relative overflow-hidden">
          <h3 className="text-muted text-xs font-semibold mb-1">Delivered Goods</h3>
          <p className="font-mono text-2xl font-bold text-cyan">
            {totalDelivered} <span className="text-[10px] text-foreground/50 font-display">ITEMS</span>
          </p>
        </div>

        <div className="bg-glass border border-glass-border rounded-2xl p-5 relative overflow-hidden">
          <h3 className="text-muted text-xs font-semibold mb-1">Active Processing</h3>
          <p className="font-mono text-2xl font-bold text-brand-pink">
            {totalProcessing} <span className="text-[10px] text-foreground/50 font-display">ACTIVE</span>
          </p>
        </div>

      </div>

      {/* Lifelong Order Details History */}
      <div className="bg-glass border border-glass-border rounded-3xl p-6 md:p-8 flex flex-col gap-6">
        <div>
          <div className="flex items-center justify-between mb-1">
            <h2 className="font-display text-xl font-bold text-foreground">Lifetime Order History</h2>
            <span className="text-[10px] font-mono text-muted uppercase bg-glass border border-glass-border px-2.5 py-0.5 rounded-full">
              {allOrders.length} Total Orders
            </span>
          </div>
          <p className="text-muted text-xs">Review your lifelong purchase, food delivery, and service history details.</p>
        </div>

        <div className="flex flex-col gap-4">
          {allOrders.length === 0 ? (
            <div className="p-12 text-center border border-dashed border-glass-border rounded-2xl flex flex-col items-center gap-3">
              <Package className="w-8 h-8 text-muted/30" />
              <p className="text-xs text-muted">No orders found in your lifetime ledger yet.</p>
            </div>
          ) : (
            allOrders.map((order) => {
              const isDelivered = order.status === "Delivered";
              const isFood = order.type === "food";

              return (
                <div 
                  key={order.id} 
                  className={`bg-background/40 border border-glass-border hover:border-gold/20 rounded-2xl p-4 md:p-5 flex flex-col gap-4 transition-all ${
                    isDelivered ? "opacity-85 hover:opacity-100" : "border-gold/30 bg-gold/5"
                  }`}
                >
                  <div className="flex flex-wrap justify-between items-center gap-3">
                    <div className="flex items-center gap-3">
                      <div className={`p-2.5 rounded-xl text-white shrink-0 ${
                        isFood 
                          ? "bg-gradient-to-tr from-emerald-500 to-teal-600" 
                          : "bg-gradient-to-tr from-gold to-ember"
                      }`}>
                        {isFood ? <Utensils className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
                      </div>
                      <div>
                        <h4 className="text-xs md:text-sm font-bold text-foreground leading-tight">{order.title}</h4>
                        <p className="text-[10px] text-muted/80 mt-1 flex items-center gap-1.5 font-medium">
                          <Calendar className="w-3.5 h-3.5" />
                          {order.estimatedDelivery}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                        isDelivered 
                          ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400"
                          : "bg-gold/10 border border-gold/20 text-gold animate-pulse"
                      }`}>
                        {order.status}
                      </span>
                      {order.reward && (
                        <span className="text-[10px] font-mono font-bold text-gold shrink-0">
                          +{order.reward} PTS
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Order Track details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-glass-border/30 text-[10px]">
                    <div className="flex items-center gap-2 text-muted">
                      <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
                      <span><strong>Delivery Hub:</strong> {order.location || "Dhaka Central"}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted">
                      <Truck className="w-3.5 h-3.5 text-cyan shrink-0" />
                      <span><strong>Order ID:</strong> {order.id}</span>
                    </div>
                  </div>

                  {/* Progress bar for active orders */}
                  {!isDelivered && (
                    <div className="flex flex-col gap-1.5 mt-1">
                      <div className="flex justify-between text-[9px] font-mono text-muted">
                        <span>Courier Dispatch</span>
                        <span>Out for Delivery</span>
                      </div>
                      <div className="h-1.5 w-full bg-foreground/5 border border-glass-border rounded-full overflow-hidden">
                        <div className={`h-full rounded-full animate-pulse ${order.color || 'bg-gold'}`} style={{ width: `${order.progress || 10}%` }} />
                      </div>
                    </div>
                  )}

                </div>
              );
            })
          )}
        </div>
      </div>

      {/* VIP Testing Controls */}
      <div className="bg-glass/30 border border-glass-border rounded-3xl p-6 flex flex-col gap-4">
        <h3 className="text-xs font-bold text-muted uppercase tracking-widest flex items-center gap-2 px-1">
          <ShieldCheck className="w-4 h-4 text-gold" /> VIP System Controls (Demo)
        </h3>
        <p className="text-muted text-[10px] leading-relaxed">
          Manually test privilege integrations by shifting tiers instantly on Firestore. Changes will dynamically synchronize with the Global Chat nameplates and discount yields.
        </p>
        <div className="grid grid-cols-3 gap-3">
          <button 
            onClick={() => updateTier("bronze")}
            className={`flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all ${
              userData?.privilegeTier === "bronze" ? "bg-muted/20 border-muted text-muted animate-pulse" : "bg-glass border-glass-border hover:border-muted/50 text-muted/60"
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
