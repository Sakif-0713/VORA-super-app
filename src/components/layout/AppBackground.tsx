"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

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
      
      {/* Dark Mode Background Image */}
      <img
        src="/neon_abstract_bg_dark.png"
        alt=""
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 animate-slow-zoom ${
          currentTheme === 'dark' ? 'opacity-40' : 'opacity-0'
        }`}
      />

      {/* Light Mode Background Image */}
      <img
        src="/neon_speed_bg_light.png"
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
