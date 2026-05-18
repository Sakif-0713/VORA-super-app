"use client";

import { Navbar } from "@/components/layout/Navbar";
import { GlobalChatWindowRoot } from "@/components/chat/GlobalChatWindowRoot";
import { GlobalChat } from "@/components/chat/GlobalChat";
import { VoraCopilot } from "@/components/ui/VoraCopilot";
import { useChatStore } from "@/lib/store/useChatStore";
import { MessageCircle, Bot } from "lucide-react";
import { useEffect, useState } from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const {
    isLeftSidebarOpen,
    isRightSidebarOpen,
    setLeftSidebarOpen,
    setRightSidebarOpen,
  } = useChatStore();

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen flex flex-col bg-[#08080a]">
        <Navbar />
        <main className="flex-1 flex flex-col h-[calc(100vh-73px)] p-4 md:p-6">
          <div className="w-full max-w-7xl mx-auto flex-1 flex flex-col">
            {children}
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#08080a] selection:bg-gold/30">
      <Navbar />
      
      {/* Three-Panel Terminal Layout Frame */}
      <div className="flex-1 flex w-full relative overflow-hidden bg-gradient-to-b from-[#08080a] to-[#040405]">
        
        {/* LEFT COLUMN: Global Chat Sidebar (Docked) */}
        {isLeftSidebarOpen && (
          <aside className="w-[360px] shrink-0 border-r border-glass-border/20 bg-black/20 hidden xl:flex flex-col h-[calc(100vh-73px)] sticky top-[73px] overflow-hidden animate-in slide-in-from-left duration-300">
            <GlobalChat />
          </aside>
        )}

        {/* MIDDLE COLUMN: Core Page Content */}
        <main className="flex-1 flex flex-col h-[calc(100vh-73px)] overflow-y-auto custom-scrollbar p-4 md:p-6 overflow-x-hidden transition-all duration-300">
          <div className="w-full max-w-7xl mx-auto flex-1 flex flex-col">
            {children}
          </div>
        </main>

        {/* RIGHT COLUMN: VORA AI Chat Sidebar (Docked) */}
        {isRightSidebarOpen && (
          <aside className="w-[340px] shrink-0 border-l border-glass-border/20 bg-black/20 hidden lg:flex flex-col h-[calc(100vh-73px)] sticky top-[73px] overflow-hidden animate-in slide-in-from-right duration-300">
            <VoraCopilot isSidebar={true} />
          </aside>
        )}

      </div>

      {/* Floating edge triggers to reopen closed sidebars */}
      {!isLeftSidebarOpen && (
        <button
          onClick={() => setLeftSidebarOpen(true)}
          className="fixed left-0 top-1/2 -translate-y-1/2 z-[40] p-2 py-4 bg-[#0a0a0c]/90 border border-l-0 border-glass-border hover:border-gold/50 rounded-r-xl text-gold/80 hover:text-gold transition-all duration-200 shadow-[0_0_15px_rgba(245,166,35,0.15)] flex flex-col items-center justify-center gap-2 hover:pl-3 group shrink-0 cursor-pointer"
          title="Open Global Chat"
        >
          <MessageCircle className="w-4 h-4 text-gold animate-pulse" />
          <span className="text-[8px] font-bold uppercase tracking-widest font-mono [writing-mode:vertical-lr] scale-95 opacity-80 group-hover:opacity-100 transition-opacity">Chat</span>
        </button>
      )}

      {!isRightSidebarOpen && (
        <button
          onClick={() => setRightSidebarOpen(true)}
          className="fixed right-0 top-1/2 -translate-y-1/2 z-[40] p-2 py-4 bg-[#0a0a0c]/90 border border-r-0 border-glass-border hover:border-cyan/50 rounded-l-xl text-cyan/80 hover:text-cyan transition-all duration-200 shadow-[0_0_15px_rgba(0,209,255,0.15)] flex flex-col items-center justify-center gap-2 hover:pr-3 group shrink-0 cursor-pointer"
          title="Open VORA AI"
        >
          <Bot className="w-4 h-4 text-brand-cyan animate-pulse" />
          <span className="text-[8px] font-bold uppercase tracking-widest font-mono [writing-mode:vertical-lr] scale-95 opacity-80 group-hover:opacity-100 transition-opacity">AI</span>
        </button>
      )}
      
      {/* Floating window handles if popped out */}
      <GlobalChatWindowRoot />
    </div>
  );
}
