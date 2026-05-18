"use client";

import { BentoCard } from "@/components/ui/BentoCard";
import { useCartStore } from "@/lib/store/useCartStore";
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight, CreditCard, Loader2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase/config";
import { useAuthStore } from "@/lib/store/useAuthStore";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function CartPage() {
  const { items, updateQuantity, removeItem, getTotalPrice, getTotalItems, clearCart } = useCartStore();
  const { user } = useAuthStore();
  const router = useRouter();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleCheckout = async () => {
    if (!user) {
      router.push("/login");
      return;
    }

    setIsProcessing(true);
    try {
      // Create orders for all items in the bag
      const orderPromises = items.map(item => {
        const orderData = {
          userId: user.uid,
          type: 'shop',
          title: `${item.name} (${item.quantity}x)`,
          status: "Order Placed",
          progress: 5,
          estimatedDelivery: "3-7 Business Days",
          color: "bg-cyan",
          location: "Central Hub",
          createdAt: serverTimestamp(),
          reward: item.reward * item.quantity
        };
        return addDoc(collection(db, "orders"), orderData);
      });

      await Promise.all(orderPromises);
      clearCart();
      router.push("/orders");
    } catch (error) {
      console.error("Checkout error:", error);
      alert("Checkout failed. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="w-full h-[60vh] flex flex-col items-center justify-center gap-6 animate-in fade-in duration-700">
        <div className="w-20 h-20 rounded-full bg-glass border border-glass-border flex items-center justify-center">
          <ShoppingBag className="w-10 h-10 text-muted/30" />
        </div>
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-2">Your bag is empty</h2>
          <p className="text-muted text-sm max-w-xs mx-auto">Looks like you haven't added anything to the bazaar bag yet.</p>
        </div>
        <Link 
          href="/shop"
          className="bg-gold text-white px-8 py-3 rounded-2xl font-bold hover:opacity-90 transition-all shadow-lg shadow-gold/20 flex items-center gap-2"
        >
          Start Shopping
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col gap-8 animate-in fade-in duration-700 pb-20">
      <div>
        <h1 className="font-display text-3xl font-bold text-foreground">Shopping Bag</h1>
        <p className="text-muted text-sm mt-1">Review your items and proceed to secure checkout.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Items List */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
              >
                <BentoCard className="p-4 md:p-6 flex gap-4 md:gap-6 border-gold/10">
                  <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-2xl overflow-hidden bg-background shrink-0 border border-glass-border">
                    <Image src={item.image} alt={item.name} fill sizes="(max-width: 768px) 100px, 128px" className="object-cover" />
                  </div>
                  
                  <div className="flex-1 flex flex-col justify-between py-1">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <h3 className="font-bold text-foreground text-sm md:text-base leading-tight">{item.name}</h3>
                        <p className="text-gold text-xs font-bold mt-1">+{item.reward * item.quantity} VORA PTS</p>
                      </div>
                      <button 
                        onClick={() => removeItem(item.id)}
                        className="p-2 text-muted hover:text-ember transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex justify-between items-center mt-4">
                      <div className="flex items-center gap-3 bg-background/50 border border-glass-border rounded-xl p-1">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-glass text-muted hover:text-foreground transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-mono font-bold text-sm min-w-[20px] text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-glass text-muted hover:text-foreground transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <p className="font-mono font-bold text-lg text-foreground">
                        ৳{(item.price * item.quantity).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </BentoCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Summary Card */}
        <div className="lg:col-span-1">
          <BentoCard className="p-6 sticky top-24 border-gold/20 bg-gold/5">
            <h3 className="font-bold text-xl text-foreground mb-6">Order Summary</h3>
            
            <div className="flex flex-col gap-4 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-muted">Subtotal ({getTotalItems()} items)</span>
                <span className="font-mono text-foreground">৳{getTotalPrice().toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted">Shipping</span>
                <span className="text-emerald-400 font-bold uppercase text-[10px] tracking-widest bg-emerald-400/10 px-2 py-0.5 rounded">Free</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted">VORA Rewards</span>
                <span className="text-gold font-bold">+{items.reduce((acc, item) => acc + (item.reward * item.quantity), 0)} PTS</span>
              </div>
              <div className="h-px bg-glass-border my-2" />
              <div className="flex justify-between items-baseline">
                <span className="font-bold text-foreground">Total</span>
                <span className="text-2xl font-mono font-black text-gold">৳{getTotalPrice().toLocaleString()}</span>
              </div>
            </div>

            <button 
              onClick={handleCheckout}
              disabled={isProcessing}
              className="w-full bg-gradient-to-r from-gold to-ember text-white font-bold py-4 rounded-2xl shadow-xl shadow-gold/20 hover:opacity-90 transition-all flex items-center justify-center gap-3 group disabled:opacity-50"
            >
              {isProcessing ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <CreditCard className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  Checkout Securely
                </>
              )}
            </button>

            <div className="mt-6 flex flex-col gap-3">
               <div className="flex items-center gap-3 text-[10px] font-bold text-muted uppercase tracking-widest">
                  <div className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
                  VORA Secure Protocol Active
               </div>
               <p className="text-[10px] text-muted/60 leading-relaxed">
                  By proceeding, you agree to the VORA Global Launch terms of service. All transactions are encrypted via quantum-safe protocols.
               </p>
            </div>
          </BentoCard>
        </div>

      </div>
    </div>
  );
}
