import { create } from 'zustand';
import { db } from '../firebase/config';
import { doc, updateDoc, increment } from 'firebase/firestore';

interface MiningState {
  isMining: boolean;
  hashRate: number;
  minedBalance: number;
  totalMinedSession: number;
  gpuStats: any | null;
  
  startMining: (stats: any) => void;
  stopMining: () => void;
  addMinedAmount: (amount: number) => void;
  syncToCloud: (userId: string) => Promise<void>;
}

export const useMiningStore = create<MiningState>((set, get) => ({
  isMining: false,
  hashRate: 0,
  minedBalance: 0,
  totalMinedSession: 0,
  gpuStats: null,

  startMining: (stats) => set({ 
    isMining: true, 
    hashRate: stats.hashRate, 
    gpuStats: stats 
  }),

  stopMining: () => set({ isMining: false, hashRate: 0 }),

  addMinedAmount: (amount) => set((state) => ({ 
    minedBalance: state.minedBalance + amount,
    totalMinedSession: state.totalMinedSession + amount
  })),

  syncToCloud: async (userId) => {
    const { minedBalance } = get();
    if (minedBalance <= 0) return;

    try {
      const userRef = doc(db, `users/${userId}/wallets`, "main");
      await updateDoc(userRef, {
        coinBalance: increment(minedBalance),
        totalMined: increment(minedBalance)
      });
      
      // Reset local pending balance after successful sync
      set({ minedBalance: 0 });
    } catch (error) {
      console.error("Sync mining error:", error);
    }
  }
}));
