import { 
  signInWithPopup, 
  GoogleAuthProvider, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signInAnonymously,
  updateProfile,
  signOut as firebaseSignOut
} from "firebase/auth";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "./config";

const googleProvider = new GoogleAuthProvider();

export const syncUserToFirestore = async (user: any, additionalData: any = {}) => {
  if (!user) return;
  const userRef = doc(db, "users", user.uid);
  const snapshot = await getDoc(userRef);

  if (!snapshot.exists()) {
    const { email, displayName, photoURL, isAnonymous } = user;
    const createdAt = serverTimestamp();

    try {
      await setDoc(userRef, {
        name: displayName || additionalData.name || (isAnonymous ? "Guest" : "Anonymous User"),
        email: email || null,
        avatar: photoURL || null,
        role: isAnonymous ? "guest" : "user",
        privilegeTier: "bronze",
        isAnonymous,
        createdAt,
        ...additionalData
      });
      
      // Initialize an empty wallet for the ecosystem
      await setDoc(doc(db, `users/${user.uid}/wallets`, "main"), {
        balance: 0,
        coinBalance: 0,
        totalMined: 0,
        gpuTier: "none"
      });
      
    } catch (error) {
      console.error("Error creating user document", error);
    }
  }
};

export const loginWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    await syncUserToFirestore(result.user);
    return result.user;
  } catch (error) {
    console.error("Google Auth Error:", error);
    throw error;
  }
};

export const registerWithEmail = async (email: string, password: string, name: string) => {
  try {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(result.user, { displayName: name });
    await syncUserToFirestore(result.user, { name });
    return result.user;
  } catch (error) {
    console.error("Registration Error:", error);
    throw error;
  }
};

export const loginWithEmail = async (email: string, password: string) => {
  try {
    const result = await signInWithEmailAndPassword(auth, email, password);
    await syncUserToFirestore(result.user); 
    return result.user;
  } catch (error) {
    console.error("Login Error:", error);
    throw error;
  }
};

export const loginAsGuest = async () => {
  try {
    const result = await signInAnonymously(auth);
    await syncUserToFirestore(result.user);
    return result.user;
  } catch (error) {
    console.error("Guest Auth Error:", error);
    throw error;
  }
};

export const logout = async () => {
  return firebaseSignOut(auth);
};
