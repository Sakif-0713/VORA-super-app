"use client";

import { BentoCard } from "@/components/ui/BentoCard";
import { Package, Truck, Utensils, Clock, CheckCircle2, MapPin, MessageSquare, Phone, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Order, subscribeToUserOrders } from "@/lib/firebase/orders";
import { useAuthStore } from "@/lib/store/useAuthStore";

export default function OrdersPage() {
  const { user } = useAuthStore();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    const unsubscribe = subscribeToUserOrders(user.uid, (fetchedOrders) => {
      setOrders(fetchedOrders);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  if (loading) {
    return (
      <div className="w-full h-[60vh] flex flex-col items-center justify-center gap-4">
        <Loader2 className="w-10 h-10 text-gold animate-spin" />
        <p className="text-muted font-display font-medium tracking-widest animate-pulse">SYNCING VORA ECOSYSTEM...</p>
      </div>
    );
  }

  const activeOrdersCount = orders.length;
  const inProgressCount = orders.filter(o => o.progress < 100).length;
  const deliveredCount = orders.filter(o => o.progress >= 100).length;

  const getIcon = (type: string) => {
    switch (type) {
      case 'food': return <Utensils className="w-5 h-5" />;
      case 'transport': return <Truck className="w-5 h-5" />;
      default: return <Package className="w-5 h-5" />;
    }
  };

  return (
    <div className="w-full flex flex-col gap-8 animate-in fade-in duration-700">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-foreground">Real-time Tracking</h1>
          <p className="text-muted text-sm mt-1">Monitor all your active VORA services in one place.</p>
        </div>
        {!user && (
          <div className="px-4 py-2 bg-ember/10 border border-ember/20 rounded-xl text-xs font-bold text-ember animate-pulse">
            PLEASE SIGN IN TO TRACK YOUR ORDERS
          </div>
        )}
      </div>

      {/* Active Orders List */}
      <div className="flex flex-col gap-6">
        {orders.length === 0 ? (
          <BentoCard className="p-12 flex flex-col items-center justify-center border-dashed border-gold/20">
            <Package className="w-12 h-12 text-muted mb-4 opacity-20" />
            <p className="text-muted font-medium">No active services or orders found.</p>
            <p className="text-[10px] text-muted/50 uppercase tracking-widest mt-2">Start exploring the ecosystem to see them here.</p>
          </BentoCard>
        ) : (
          orders.map((order, idx) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <BentoCard className="p-0 overflow-hidden border-gold/10 hover:border-gold/30 transition-colors">
                <div className="flex flex-col md:flex-row">
                  
                  {/* Status Column */}
                  <div className={`md:w-64 p-6 ${order.color}/10 border-b md:border-b-0 md:border-r border-gold/10 flex flex-col justify-between`}>
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-xl ${order.color} text-white shadow-lg`}>
                        {getIcon(order.type)}
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-muted uppercase tracking-widest">{order.type}</p>
                        <p className="font-bold text-foreground uppercase truncate w-32">{order.id.slice(0, 8)}</p>
                      </div>
                    </div>
                    
                    <div className="mt-6">
                      <div className="flex items-center gap-2 mb-2">
                        <Clock className="w-4 h-4 text-gold" />
                        <span className="text-xs font-semibold text-foreground uppercase tracking-wider">Estimated</span>
                      </div>
                      <p className="text-xl font-bold text-gold">{order.estimatedDelivery}</p>
                    </div>
                  </div>

                  {/* Tracking Progress Column */}
                  <div className="flex-1 p-6 flex flex-col justify-center">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-bold text-lg text-foreground">{order.title}</h3>
                        <div className="flex items-center gap-1.5 mt-1 text-gold font-bold text-[10px] uppercase tracking-wider">
                          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
                          Earned {order.reward || 150} VORA PTS
                        </div>
                      </div>
                      <div className="px-3 py-1 bg-glass border border-gold/20 rounded-full text-[10px] font-bold text-gold uppercase tracking-widest">
                        {order.status}
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="relative h-2 bg-glass rounded-full overflow-hidden mb-8">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${order.progress}%` }}
                        className={`absolute top-0 left-0 h-full ${order.color} shadow-[0_0_15px_rgba(112,0,255,0.4)]`}
                      />
                    </div>

                    {/* Steps Timeline */}
                    <div className="flex justify-between relative px-2">
                      {[0, 1, 2, 3].map((i) => (
                        <div key={i} className="flex flex-col items-center gap-2 z-10">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center border-2 ${
                            (i * 33.33) <= order.progress 
                              ? `${order.color} border-transparent text-white` 
                              : "bg-background border-glass-border text-muted"
                          } transition-colors duration-500`}>
                            <CheckCircle2 className="w-4 h-4" />
                          </div>
                        </div>
                      ))}
                      {/* Background line for steps */}
                      <div className="absolute top-3 left-6 right-6 h-[2px] bg-glass-border -z-0" />
                    </div>
                  </div>

                  {/* Actions Column */}
                  <div className="p-6 bg-background/50 border-t md:border-t-0 md:border-l border-gold/10 flex flex-col gap-3 justify-center">
                    <button className="flex items-center justify-center gap-2 w-full py-3 bg-glass border border-glass-border rounded-xl text-xs font-bold text-foreground hover:bg-gold/10 hover:border-gold/30 transition-all group">
                      <MessageSquare className="w-4 h-4 text-gold group-hover:scale-110 transition-transform" />
                      CHAT WITH AGENT
                    </button>
                    <button className="flex items-center justify-center gap-2 w-full py-3 bg-glass border border-glass-border rounded-xl text-xs font-bold text-foreground hover:bg-gold/10 hover:border-gold/30 transition-all group">
                      <Phone className="w-4 h-4 text-gold group-hover:scale-110 transition-transform" />
                      CALL SUPPORT
                    </button>
                    <div className="mt-2 p-3 bg-white/5 rounded-xl border border-white/5 flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-muted mt-0.5" />
                      <div>
                        <p className="text-[10px] font-bold text-muted uppercase">Current Location</p>
                        <p className="text-[11px] font-medium text-foreground/80">{order.location}</p>
                      </div>
                    </div>
                  </div>

                </div>
              </BentoCard>
            </motion.div>
          ))
        )}
      </div>

      {/* Stats/Summary Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <BentoCard className="p-6 border-cyan/20">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-cyan/10 rounded-2xl">
              <Package className="w-6 h-6 text-cyan" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground tracking-tight">{activeOrdersCount}</p>
              <p className="text-xs text-muted font-medium uppercase">Total Orders</p>
            </div>
          </div>
        </BentoCard>
        <BentoCard className="p-6 border-gold/20">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gold/10 rounded-2xl">
              <Clock className="w-6 h-6 text-gold" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground tracking-tight">{inProgressCount}</p>
              <p className="text-xs text-muted font-medium uppercase">In Progress</p>
            </div>
          </div>
        </BentoCard>
        <BentoCard className="p-6 border-ember/20">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-ember/10 rounded-2xl">
              <CheckCircle2 className="w-6 h-6 text-ember" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground tracking-tight">{deliveredCount}</p>
              <p className="text-xs text-muted font-medium uppercase">Delivered</p>
            </div>
          </div>
        </BentoCard>
      </div>

    </div>
  );
}
