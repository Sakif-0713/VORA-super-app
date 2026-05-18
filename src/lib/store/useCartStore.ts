import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase/config';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  reward: number;
}

interface CartState {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
  syncFromFirebase: (userId: string) => Promise<void>;
  syncToFirebase: () => Promise<void>;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      
      syncToFirebase: async () => {
        const userId = auth.currentUser?.uid;
        if (!userId) return;
        try {
          await setDoc(doc(db, `users/${userId}/cart`, "current"), {
            items: get().items,
            updatedAt: new Date().toISOString()
          });
        } catch (error) {
          console.error("Error syncing cart to Firebase:", error);
        }
      },

      syncFromFirebase: async (userId) => {
        try {
          const cartDoc = await getDoc(doc(db, `users/${userId}/cart`, "current"));
          const fbItems = cartDoc.exists() ? (cartDoc.data().items || []) : [];
          const localItems = get().items;
          
          // Merge local and Firebase items by ID
          const mergedMap = new Map<string, CartItem>();
          
          // 1. Add Firebase items first
          fbItems.forEach((item: CartItem) => {
            mergedMap.set(item.id, item);
          });
          
          // 2. Merge local items, keeping the maximum quantity or adding new ones
          localItems.forEach((localItem) => {
            const existing = mergedMap.get(localItem.id);
            if (existing) {
              mergedMap.set(localItem.id, {
                ...existing,
                quantity: Math.max(existing.quantity, localItem.quantity)
              });
            } else {
              mergedMap.set(localItem.id, localItem);
            }
          });
          
          const finalItems = Array.from(mergedMap.values());
          set({ items: finalItems });
          
          // Save the final merged list back to Firestore
          await setDoc(doc(db, `users/${userId}/cart`, "current"), {
            items: finalItems,
            updatedAt: new Date().toISOString()
          });
        } catch (error) {
          console.error("Error fetching cart from Firebase:", error);
        }
      },

      addItem: (newItem) => {
        const currentItems = get().items;
        const existingItem = currentItems.find(item => item.id === newItem.id);
        let updatedItems: CartItem[] = [];
        
        if (existingItem) {
          updatedItems = currentItems.map(item => 
            item.id === newItem.id 
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        } else {
          updatedItems = [...currentItems, { ...newItem, quantity: 1 }];
        }
        
        set({ items: updatedItems });
        get().syncToFirebase();
      },
      
      removeItem: (id) => {
        const updatedItems = get().items.filter(item => item.id !== id);
        set({ items: updatedItems });
        get().syncToFirebase();
      },
      
      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id);
          return;
        }
        const updatedItems = get().items.map(item => 
          item.id === id ? { ...item, quantity } : item
        );
        set({ items: updatedItems });
        get().syncToFirebase();
      },
      
      clearCart: () => {
        set({ items: [] });
        get().syncToFirebase();
      },
      
      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },
      
      getTotalPrice: () => {
        return get().items.reduce((total, item) => total + (item.price * item.quantity), 0);
      },
    }),
    {
      name: 'vora-cart-storage',
    }
  )
);
