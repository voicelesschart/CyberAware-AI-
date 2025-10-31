'use client';
import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { 
    onAuthStateChanged, 
    signOut, 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword,
    GoogleAuthProvider,
    signInWithPopup,
    User as FirebaseUser
} from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '@/firebase/client';
import { useRouter } from 'next/navigation';

interface User {
  uid: string;
  email: string | null;
  name: string | null;
  photoURL?: string | null;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signup: (email: string, password: string, name: string) => Promise<any>;
  login: (email: string, password: string) => Promise<any>;
  logout: () => Promise<void>;
  googleSignIn: () => Promise<any>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Helper function to set a cookie
function setCookie(name: string, value: string, days: number) {
    let expires = "";
    if (days) {
        const date = new Date();
        date.setTime(date.getTime() + (days*24*60*60*1000));
        expires = "; expires=" + date.toUTCString();
    }
    document.cookie = name + "=" + (value || "")  + expires + "; path=/";
}

// Helper function to erase a cookie
function eraseCookie(name: string) {   
    document.cookie = name+'=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;';
}


async function createUserProfileDocument(firebaseUser: FirebaseUser, additionalData: { name?: string } = {}) {
  const userRef = doc(db, 'users', firebaseUser.uid);
  const snapshot = await getDoc(userRef);

  if (!snapshot.exists()) {
    const { email, displayName, photoURL } = firebaseUser;
    const createdAt = serverTimestamp();
    try {
      await setDoc(userRef, {
        name: additionalData.name || displayName || 'User',
        email,
        createdAt,
        total_scans: 0,
        recent_scans: [],
      });
    } catch (error) {
      console.error("Error creating user document", error);
    }
  }
  return userRef;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const userRef = await getDoc(doc(db, "users", firebaseUser.uid));
        const token = await firebaseUser.getIdToken();
        setCookie('auth-token', token, 1);
        if (userRef.exists()) {
          setUser({
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            name: userRef.data().name,
          });
        } else {
            // This handles Google sign-in user creation on first login
            await createUserProfileDocument(firebaseUser);
            const newUserRef = await getDoc(doc(db, "users", firebaseUser.uid));
            if(newUserRef.exists()){
                 setUser({
                    uid: firebaseUser.uid,
                    email: firebaseUser.email,
                    name: newUserRef.data().name,
                });
            }
        }
      } else {
        setUser(null);
        eraseCookie('auth-token');
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);
  
  const signup = async (email: string, password: string, name: string) => {
      const { user: firebaseUser } = await createUserWithEmailAndPassword(auth, email, password);
      await createUserProfileDocument(firebaseUser, { name });
      return firebaseUser;
  };

  const login = (email: string, password: string) => {
      return signInWithEmailAndPassword(auth, email, password);
  };
  
  const googleSignIn = async () => {
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);
    await createUserProfileDocument(result.user);
    return result;
  };

  const logout = async () => {
    await signOut(auth);
    router.push('/login');
  };


  const value = { user, loading, signup, login, logout, googleSignIn };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
