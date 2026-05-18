"use client";

import { useChatStore } from "@/lib/store/useChatStore";
import { GlobalChat } from "./GlobalChat";
import { useEffect, useState } from "react";

export function GlobalChatWindowRoot() {
  const isFloating = useChatStore((state) => state.isFloating);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !isFloating) return null;

  return <GlobalChat />;
}
