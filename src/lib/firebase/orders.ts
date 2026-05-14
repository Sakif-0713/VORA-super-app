import { 
  collection, 
  query, 
  where, 
  onSnapshot, 
  orderBy,
  Timestamp 
} from "firebase/firestore";
import { db } from "./config";

export interface Order {
  id: string;
  userId: string;
  type: 'shop' | 'food' | 'transport' | 'bill';
  title: string;
  status: string;
  progress: number;
  estimatedDelivery: string;
  color: string;
  location: string;
  createdAt: Timestamp;
  reward?: number;
}

export function subscribeToUserOrders(userId: string, callback: (orders: Order[]) => void) {
  const ordersRef = collection(db, "orders");
  const q = query(
    ordersRef, 
    where("userId", "==", userId)
  );

  return onSnapshot(q, 
    (snapshot) => {
      const orders = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Order[];
      // Manual sort if needed to avoid index issues
      orders.sort((a, b) => b.createdAt?.toMillis() - a.createdAt?.toMillis());
      callback(orders);
    },
    (error) => {
      console.error("Firestore Orders Error:", error);
    }
  );
}
