import { create } from "zustand";

interface ChatState {
  isFloating: boolean;
  isFullScreen: boolean;
  position: { x: number; y: number };
  size: { width: number; height: number };
  isLeftSidebarOpen: boolean;
  isRightSidebarOpen: boolean;
  setFloating: (floating: boolean) => void;
  setFullScreen: (fullscreen: boolean) => void;
  setPosition: (position: { x: number; y: number }) => void;
  setSize: (size: { width: number; height: number }) => void;
  setLeftSidebarOpen: (open: boolean) => void;
  setRightSidebarOpen: (open: boolean) => void;
}

export const useChatStore = create<ChatState>((set) => ({
  isFloating: false,
  isFullScreen: false,
  position: { x: 200, y: 150 },
  size: { width: 420, height: 550 },
  isLeftSidebarOpen: true,
  isRightSidebarOpen: true,
  setFloating: (isFloating) => set({ isFloating }),
  setFullScreen: (isFullScreen) => set({ isFullScreen }),
  setPosition: (position) => set({ position }),
  setSize: (size) => set({ size }),
  setLeftSidebarOpen: (isLeftSidebarOpen) => set({ isLeftSidebarOpen }),
  setRightSidebarOpen: (isRightSidebarOpen) => set({ isRightSidebarOpen }),
}));
