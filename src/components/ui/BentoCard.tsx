"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BentoCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  onClick?: () => void;
  disableHoverEffect?: boolean;
}

export function BentoCard({ children, className, delay = 0, onClick, disableHoverEffect = false }: BentoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      whileHover={disableHoverEffect ? {} : { scale: 0.98, translateY: -2 }}
      onClick={onClick}
      className={cn(
        "relative overflow-hidden rounded-3xl bg-glass border border-glass-border p-4 md:p-5 shadow-xl shadow-purple-900/5 backdrop-blur-xl transition-all duration-300",
        !disableHoverEffect && "before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/20 dark:before:from-white/5 before:to-transparent before:opacity-0 hover:before:opacity-100 before:transition-opacity",
        onClick && "cursor-pointer",
        className
      )}
    >
      {/* Subtle inner glow */}
      <div className="absolute inset-0 rounded-3xl shadow-[inset_0_0_20px_rgba(255,255,255,0.05)] dark:shadow-[inset_0_0_20px_rgba(255,255,255,0.02)] pointer-events-none" />
      
      {/* Content wrapper */}
      <div className="relative z-10 h-full flex flex-col">
        {children}
      </div>
    </motion.div>
  );
}
