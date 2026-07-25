"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const ParticleBackground = dynamic(() => import("./ParticleBackground").then(mod => mod.ParticleBackground), { ssr: false });

export function AppBackground() {
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Ensure hydration matches server
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="fixed inset-0 bg-background -z-50" />;

  const currentTheme = resolvedTheme || theme;

  return (
    <div className="fixed inset-0 -z-50 overflow-hidden pointer-events-none">
      <style jsx global>{`
        @keyframes slow-zoom {
          0% { transform: scale(1); }
          50% { transform: scale(1.05); }
          100% { transform: scale(1); }
        }
        .animate-slow-zoom {
          animation: slow-zoom 30s ease-in-out infinite;
        }
      `}</style>

      {/* Base Background Color */}
      <div className="absolute inset-0 bg-background transition-colors duration-700" />
      
      {/* Background Particles Canvas */}
      <ParticleBackground isDark={currentTheme === 'dark'} />
      <img
        src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2000&auto=format&fit=crop"
        alt=""
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 animate-slow-zoom ${
          currentTheme === 'dark' ? 'opacity-30' : 'opacity-0'
        }`}
      />

      {/* Light Mode Background Image */}
      <img
        src="https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=2000&auto=format&fit=crop"
        alt=""
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 animate-slow-zoom ${
          currentTheme === 'light' ? 'opacity-20' : 'opacity-0'
        }`}
      />

      {/* Vignette for depth */}
      <div className="absolute inset-0 bg-radial-[at_50%_50%] from-transparent via-transparent to-background/50" />
    </div>
  );
}
