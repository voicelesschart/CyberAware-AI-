'use client';
import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';
import {
  onAuthStateChanged,
  User as FirebaseUser,
  signInAnonymously,
} from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../client';
import { Loader2 } from 'lucide-react';

interface User extends FirebaseUser {
  name?: string | null;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        // User is signed in, see docs for a list of available properties
        // https://firebase.google.com/docs/reference/js/firebase.User
        setUser(firebaseUser);
        setLoading(false);
      } else {
        // If no user, sign in anonymously
        try {
          const userCredential = await signInAnonymously(auth);
          const anonUser = userCredential.user;
          const userRef = doc(db, 'users', anonUser.uid);
          // Create a document for the anonymous user if it doesn't exist
          await setDoc(userRef, {
            uid: anonUser.uid,
            name: 'Anonymous Guest',
            email: null,
            createdAt: serverTimestamp(),
            isAnonymous: true,
            total_scans: 0,
            recent_scans: [],
          }, { merge: true });
          setUser(anonUser);
        } catch (error) {
           console.error("Anonymous sign-in failed:", error);
        } finally {
            setLoading(false);
        }
      }
    });

    return () => unsubscribe();
  }, []);

  const value = { user, loading };
  
  if (loading) {
     return (
      <div className="flex h-screen w-full items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }
  
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
