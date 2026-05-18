"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, ShoppingCart, Star, ShieldCheck, Truck, RefreshCw, Loader2, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { BentoCard } from "@/components/ui/BentoCard";
import { Product3DViewer } from "@/components/shop/Product3DViewer";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "@/lib/firebase/config";
import { useAuthStore } from "@/lib/store/useAuthStore";
import { useCartStore } from "@/lib/store/useCartStore";

// Mock Product Data (Shared with shop page for consistency)
const PRODUCTS = [
  {
    id: "prod-1",
    name: "NVIDIA RTX 5090 Founders Edition",
    price: 345000,
    category: "Hardware",
    rating: 4.9,
    reviews: 124,
    reward: 500,
    description: "The ultimate GPU for the VORA ecosystem. Experience unprecedented performance with the latest Blackwell architecture. Optimized for high-speed crypto mining and ultra-realistic 3D rendering.",
    image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800",
    inStock: true,
    has3D: true,
    specs: {
      "VRAM": "32GB GDDR7",
      "Architecture": "Blackwell",
      "Core Clock": "2.5GHz",
      "TDP": "450W"
    }
  },
  {
    id: "prod-2",
    name: "Quantum Mechanical Keyboard",
    price: 18500,
    category: "Accessories",
    rating: 4.8,
    reviews: 86,
    reward: 50,
    description: "Ultra-responsive mechanical switches with customizable RGB lighting and premium build quality.",
    image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=800",
    inStock: true,
    has3D: false,
    specs: {
      "Switch Type": "Optical Blue",
      "Layout": "TKL (80%)",
      "Connectivity": "USB-C / 2.4GHz",
      "Battery": "4000mAh"
    }
  },
  // ... rest of products would follow same pattern
];

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuthStore();
  const addItem = useCartStore(state => state.addItem);
  const [isPurchasing, setIsPurchasing] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const [show3D, setShow3D] = useState(false);
  const id = params.id as string;

  const product = PRODUCTS.find(p => p.id === id) || PRODUCTS[0]; // Default to first for demo

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      reward: product.reward
    });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleBuyNow = async () => {
    if (!user) {
      router.push("/login");
      return;
    }

    setIsPurchasing(true);
    try {
      const orderData = {
        userId: user.uid,
        type: 'shop',
        title: product.name,
        status: "Processing",
        progress: 10,
        estimatedDelivery: "3-5 Business Days",
        color: "bg-gold",
        location: "Warehouse",
        createdAt: serverTimestamp()
      };

      await addDoc(collection(db, "orders"), orderData);
      router.push("/orders");
    } catch (error) {
      console.error("Purchase error:", error);
      alert("Something went wrong with your order. Please try again.");
    } finally {
      setIsPurchasing(false);
    }
  };

  return (
    <div className="w-full flex flex-col gap-8 animate-in fade-in duration-700 pb-12">
      
      {/* Back Button */}
      <button 
        onClick={() => router.back()}
        className="flex items-center gap-2 text-muted hover:text-gold transition-colors w-fit group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        <span className="text-sm font-medium">Back to the Bazaar</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
        
        {/* Product Visuals */}
        <div className="flex flex-col gap-4">
          <BentoCard className="p-0 aspect-square relative overflow-hidden group border-gold/20">
             {show3D ? (
               <Product3DViewer />
             ) : (
               <>
                  <Image 
                    src={product.image}
                    alt={product.name}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                 <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent pointer-events-none" />
               </>
             )}
             
             {/* 3D Label Placeholder */}
             {product.has3D && (
               <button 
                 onClick={() => setShow3D(!show3D)}
                 className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-background/80 backdrop-blur-md border border-glass-border hover:border-gold/50 px-4 py-2 rounded-full text-xs font-bold text-gold shadow-xl flex items-center gap-2 transition-colors z-20"
               >
                  <span className={`w-2 h-2 rounded-full bg-gold ${show3D ? 'animate-none' : 'animate-ping'}`} />
                  {show3D ? "EXIT 3D VIEW" : "ENTER 3D VIEW"}
               </button>
             )}
          </BentoCard>
          
          {/* Thumbnails Placeholder */}
          <div className="grid grid-cols-4 gap-4">
             {[1,2,3,4].map((i) => (
               <BentoCard key={i} className="p-0 aspect-square relative overflow-hidden cursor-pointer hover:border-gold/50 transition-colors">
                  <Image src={product.image} alt="thumb" fill sizes="100px" className="object-cover opacity-50 hover:opacity-100 transition-opacity" />
               </BentoCard>
             ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col gap-6">
          <div>
            <p className="text-gold text-sm font-bold uppercase tracking-widest mb-2">{product.category}</p>
            <h1 className="font-display text-4xl font-bold text-foreground mb-4 leading-tight">
              {product.name}
            </h1>
            
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-1.5">
                <div className="flex text-gold">
                  {[1,2,3,4,5].map(i => <Star key={i} className={`w-4 h-4 ${i <= Math.floor(product.rating) ? 'fill-gold' : ''}`} />)}
                </div>
                <span className="text-sm font-medium text-foreground">{product.rating}</span>
                <span className="text-sm text-muted">({product.reviews} reviews)</span>
              </div>
              <div className="h-4 w-px bg-glass-border" />
              <div className="text-emerald-400 text-sm font-bold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                +{product.reward} VORA PTS
              </div>
            </div>
          </div>

          <div className="bg-glass border border-glass-border rounded-3xl p-6 flex flex-col gap-4">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-mono font-bold text-foreground">৳{product.price.toLocaleString()}</span>
              <span className="text-muted text-sm line-through">৳{(product.price * 1.1).toLocaleString()}</span>
            </div>
            
            <p className="text-foreground/80 leading-relaxed text-base">
              {product.description}
            </p>

            <div className="grid grid-cols-2 gap-4 my-2">
              {Object.entries(product.specs).map(([key, val]) => (
                <div key={key} className="flex flex-col gap-1">
                  <span className="text-[10px] text-muted uppercase font-bold tracking-widest">{key}</span>
                  <span className="text-sm text-foreground font-medium">{val}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <button 
                onClick={handleAddToCart}
                className={`flex-1 border font-bold py-4 rounded-2xl transition-all flex items-center justify-center gap-2 ${
                  addedToCart 
                    ? "bg-emerald-500/10 border-emerald-500/50 text-emerald-400" 
                    : "bg-glass border-glass-border hover:bg-gold/10 hover:border-gold/30 text-foreground"
                }`}
              >
                {addedToCart ? (
                  <>
                    <CheckCircle2 className="w-5 h-5" />
                    Added to Cart
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-5 h-5" />
                    Add to Cart
                  </>
                )}
              </button>
              <button 
                onClick={handleBuyNow}
                disabled={isPurchasing}
                className="flex-1 bg-gradient-to-r from-gold to-ember hover:opacity-90 text-white font-bold py-4 rounded-2xl transition-all shadow-[0_0_30px_rgba(245,166,35,0.2)] disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isPurchasing ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  "Buy Now"
                )}
              </button>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-3 gap-4">
            <div className="flex flex-col items-center gap-2 text-center p-4 bg-glass border border-glass-border rounded-2xl">
              <ShieldCheck className="w-6 h-6 text-gold" />
              <span className="text-[10px] font-bold text-muted uppercase">Verified Authentic</span>
            </div>
            <div className="flex flex-col items-center gap-2 text-center p-4 bg-glass border border-glass-border rounded-2xl">
              <Truck className="w-6 h-6 text-gold" />
              <span className="text-[10px] font-bold text-muted uppercase">Global Shipping</span>
            </div>
            <div className="flex flex-col items-center gap-2 text-center p-4 bg-glass border border-glass-border rounded-2xl">
              <RefreshCw className="w-6 h-6 text-gold" />
              <span className="text-[10px] font-bold text-muted uppercase">7-Day Returns</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
