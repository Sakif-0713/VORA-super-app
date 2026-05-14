"use client";

import { useEffect, useRef, useState } from "react";
import { BentoCard } from "@/components/ui/BentoCard";
import { Heart, MessageCircle, Share2, Music2, User, Coins, Maximize2, Minimize2, ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const REELS = [
  {
    id: "reel-1",
    user: "cyber_vortex",
    caption: "The neural network is expanding. 🌐 #AI #VORA #Future",
    video: "https://cdn.pixabay.com/video/2026/02/22/336074_large.mp4",
    likes: "42.8k",
    comments: "1.2k",
    rewarded: false
  },
  {
    id: "reel-2",
    user: "neon_dhaka",
    caption: "Midnight in the hyper-city. 🌃 #Cyberpunk #VoraNoir",
    video: "https://cdn.pixabay.com/video/2025/06/19/286659_large.mp4",
    likes: "15.2k",
    comments: "643",
    rewarded: false
  },
  {
    id: "reel-3",
    user: "alpha_miner",
    caption: "Max efficiency reached. ⚡💎 #Mining #Crypto #Grind",
    video: "https://cdn.pixabay.com/video/2023/07/13/171391-845439656_large.mp4",
    likes: "89.4k",
    comments: "4.5k",
    rewarded: false
  }
];

export default function ReelsPage() {
  const [activeReel, setActiveReel] = useState(0);
  const [rewardClaimed, setRewardClaimed] = useState(false);
  const [watchProgress, setWatchProgress] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    // Reset reward when changing reel
    setRewardClaimed(false);
    setWatchProgress(0);
    
    // Play active video, pause others
    videoRefs.current.forEach((video, i) => {
      if (video) {
        if (i === activeReel) {
          video.play().catch(() => {});
        } else {
          video.pause();
          video.currentTime = 0;
        }
      }
    });

    // Simulated watch progress for reward
    const interval = setInterval(() => {
      setWatchProgress(prev => {
        if (prev >= 100) {
          if (!rewardClaimed) {
             setRewardClaimed(true);
             // In a real app, this would trigger a point addition
          }
          return 100;
        }
        return prev + 2; // ~10 seconds to fill
      });
    }, 200);

    return () => clearInterval(interval);
  }, [activeReel, rewardClaimed]);

  return (
    <div className={`w-full flex items-center justify-center animate-in fade-in duration-700 ${isFullscreen ? "fixed inset-0 z-[100] bg-black h-screen" : "h-[calc(100vh-100px)]"}`}>
      
      {/* Mobile-style Container */}
      <div className={`relative transition-all duration-500 overflow-hidden shadow-2xl flex flex-col ${
        isFullscreen 
          ? "w-full h-full rounded-0 border-0" 
          : "w-full max-w-[480px] h-[95%] rounded-[3rem] border-8 border-glass-border"
      } bg-black`}>
        
        {/* Progress Bar Top */}
        <div className={`absolute ${isFullscreen ? "top-10" : "top-6"} inset-x-6 z-30 flex gap-1.5 h-1`}>
          {REELS.map((_, i) => (
            <div key={i} className="flex-1 bg-white/20 rounded-full overflow-hidden">
              <div 
                className={`h-full bg-gold transition-all duration-300 ${i < activeReel ? 'w-full' : i === activeReel ? '' : 'w-0'}`} 
                style={i === activeReel ? { width: `${watchProgress}%` } : {}}
              />
            </div>
          ))}
        </div>

        {/* Top Controls Overlay */}
        <div className={`absolute ${isFullscreen ? "top-12" : "top-10"} right-6 z-30 flex items-center gap-4`}>
          <button 
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-2 bg-black/40 backdrop-blur-md rounded-full text-white hover:bg-black/60 transition-colors"
          >
            {isFullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
          </button>
        </div>

        {isFullscreen && (
          <button 
            onClick={() => setIsFullscreen(false)}
            className="absolute top-12 left-6 z-30 p-2 bg-black/40 backdrop-blur-md rounded-full text-white"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        )}

        {/* Reward Notification */}
        <AnimatePresence>
          {rewardClaimed && (
            <motion.div 
              initial={{ opacity: 0, y: -20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className={`absolute ${isFullscreen ? "top-20" : "top-12"} left-1/2 -translate-x-1/2 z-40 bg-gold/90 backdrop-blur-md text-white px-6 py-3 rounded-full font-bold text-sm flex items-center gap-3 shadow-[0_0_30px_rgba(112,0,255,0.6)] border border-white/20`}
            >
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center animate-bounce">
                <Coins className="w-5 h-5 text-white" />
              </div>
              <span>+5 VORA POINTS EARNED</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Video Scroller Container */}
        <div 
          className="flex-1 overflow-y-scroll snap-y snap-mandatory scrollbar-none relative"
          onScroll={(e) => {
            const container = e.currentTarget;
            const scrollPos = container.scrollTop;
            const index = Math.round(scrollPos / container.clientHeight);
            if (index !== activeReel) setActiveReel(index);
          }}
        >
          {REELS.map((reel, i) => (
            <div 
              key={reel.id}
              className="w-full h-full snap-start relative shrink-0"
            >
              <video 
                ref={el => { videoRefs.current[i] = el }}
                src={reel.video} 
                loop 
                muted
                playsInline
                className="w-full h-full object-cover"
                onClick={() => {
                  const v = videoRefs.current[i];
                  if (v) v.paused ? v.play() : v.pause();
                }}
              />
              
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/30 pointer-events-none" />

              {/* Reel Info */}
              <div className={`absolute ${isFullscreen ? "bottom-16" : "bottom-10"} left-6 right-20 z-20`}>
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-3 mb-4"
                >
                  <div className="w-12 h-12 rounded-full border-2 border-gold p-0.5 shadow-[0_0_15px_rgba(112,0,255,0.4)]">
                    <div className="w-full h-full rounded-full bg-glass flex items-center justify-center overflow-hidden">
                      <User className="w-6 h-6 text-gold" />
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-white text-base">@{reel.user}</span>
                    <span className="text-[10px] text-emerald-400 font-mono uppercase tracking-widest">Verified Creator</span>
                  </div>
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gold text-white text-[10px] font-bold px-4 py-1.5 rounded-full uppercase ml-2 shadow-lg shadow-gold/20"
                  >
                    Follow
                  </motion.button>
                </motion.div>
                
                <motion.p 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-white/95 text-base leading-relaxed mb-6 font-medium"
                >
                  {reel.caption}
                </motion.p>

                <div className="flex items-center gap-3 text-gold/80 bg-white/5 backdrop-blur-sm px-3 py-1.5 rounded-full w-fit">
                  <Music2 className="w-4 h-4 animate-spin-slow" />
                  <span className="text-xs font-semibold">Original AI Engine • {reel.user}</span>
                </div>
              </div>

              {/* Actions Right */}
              <div className={`absolute ${isFullscreen ? "bottom-20" : "bottom-12"} right-4 z-20 flex flex-col gap-8 items-center`}>
                <div className="flex flex-col items-center gap-2">
                  <motion.button 
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.9, rotate: -5 }}
                    className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center hover:bg-gold/20 transition-all border border-white/10 shadow-xl group"
                  >
                    <Heart className="w-7 h-7 text-white group-hover:text-ember transition-colors" />
                  </motion.button>
                  <span className="text-[11px] font-bold text-white shadow-sm">{reel.likes}</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <motion.button 
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center hover:bg-gold/20 transition-all border border-white/10 shadow-xl group"
                  >
                    <MessageCircle className="w-7 h-7 text-white" />
                  </motion.button>
                  <span className="text-[11px] font-bold text-white shadow-sm">{reel.comments}</span>
                </div>
                <motion.button 
                  whileHover={{ scale: 1.1, x: 3 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center hover:bg-gold/20 transition-all border border-white/10 shadow-xl group"
                >
                  <Share2 className="w-7 h-7 text-white" />
                </motion.button>
              </div>
            </div>
          ))}
        </div>

        {/* Scroll Hint */}
        <div className="absolute top-1/2 right-6 -translate-y-1/2 z-30 flex flex-col gap-2 opacity-50">
           <div className="w-1.5 h-12 bg-white/20 rounded-full relative overflow-hidden">
             <div className="absolute top-0 w-full bg-white rounded-full animate-bounce h-1/2" />
           </div>
        </div>

      </div>

      {/* Desktop Controls Info (Hidden in Fullscreen) */}
      {!isFullscreen && (
        <div className="hidden xl:flex flex-col gap-6 ml-12 max-w-xs animate-in slide-in-from-right duration-700">
          <BentoCard className="p-8 border-gold/20">
            <h3 className="font-bold text-foreground text-xl mb-3 flex items-center gap-3">
              <div className="p-2 bg-gold/10 rounded-xl">
                <Coins className="w-6 h-6 text-gold" />
              </div>
              VORA Rewards
            </h3>
            <p className="text-sm text-muted leading-relaxed font-medium">
              Maximize your earnings! Watch curated content for 10 seconds to earn $VORA points automatically. 
            </p>
            <div className="mt-6 p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-2xl flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Engine Active</span>
            </div>
          </BentoCard>
          
          <div className="flex flex-col gap-4">
            <button 
              onClick={() => setActiveReel(prev => Math.max(0, prev - 1))}
              disabled={activeReel === 0}
              className="w-full py-4 bg-glass border border-glass-border rounded-2xl text-xs font-bold text-muted hover:text-foreground hover:bg-glass/80 transition-all disabled:opacity-30 uppercase tracking-widest"
            >
              Previous Content
            </button>
            <button 
               onClick={() => setActiveReel(prev => Math.min(REELS.length - 1, prev + 1))}
               disabled={activeReel === REELS.length - 1}
               className="w-full py-5 bg-gradient-to-r from-gold to-ember text-white rounded-2xl text-sm font-bold shadow-xl shadow-gold/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-30 uppercase tracking-widest"
            >
              Next Viral Reel
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
