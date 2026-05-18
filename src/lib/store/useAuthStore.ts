import { create } from 'zustand';
import { User, onAuthStateChanged } from 'firebase/auth';
import { auth, db } from '../firebase/config';
import { doc, onSnapshot } from 'firebase/firestore';
import { useCartStore } from './useCartStore';

interface AuthState {
  user: User | null;
  userData: any | null;
  loading: boolean;
  initialized: boolean;
  initAuth: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  userData: null,
  loading: true,
  initialized: false,
  
  initAuth: () => {
    if (get().initialized) return;
    
    set({ initialized: true });
    
    onAuthStateChanged(auth, (user) => {
      if (user) {
        set({ user, loading: false });
        
        // Sync cart from Firebase upon successful login
        useCartStore.getState().syncFromFirebase(user.uid);
        
        // Listen to live updates on the user's Firestore document
        const unsubscribe = onSnapshot(doc(db, "users", user.uid), (docSnap) => {
          if (docSnap.exists()) {
            set({ userData: docSnap.data() });
          }
        });
        
        // Note: in a production app with logout, you'd want to store and call this unsubscribe function
      } else {
        set({ user: null, userData: null, loading: false });
      }
    });
  }
}));
