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
  signOut as firebaseSignOut,
} from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../client';
import { Loader2 } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';

interface User extends FirebaseUser {
  name?: string | null;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const publicRoutes = ['/login', '/signup'];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const userRef = doc(db, 'users', firebaseUser.uid);
        const userSnap = await getDoc(userRef);

        if (userSnap.exists()) {
          setUser({ ...firebaseUser, ...userSnap.data() });
        } else {
          // This case handles users who signed up but didn't get a firestore doc created,
          // for instance, if they used Google Sign-In for the first time.
          const newUser = {
            uid: firebaseUser.uid,
            name: firebaseUser.displayName,
            email: firebaseUser.email,
            createdAt: serverTimestamp(),
            isAnonymous: false,
            total_scans: 0,
            recent_scans: [],
          };
          await setDoc(userRef, newUser, { merge: true });
          setUser({ ...firebaseUser, ...newUser });
        }
        setLoading(false);
        if (publicRoutes.includes(pathname)) {
          router.push('/');
        }
      } else {
        setUser(null);
        setLoading(false);
        if (!publicRoutes.includes(pathname)) {
          router.push('/login');
        }
      }
    });

    return () => unsubscribe();
  }, [pathname, router]);


  const signOut = async () => {
    await firebaseSignOut(auth);
    router.push('/login');
  };

  const value = { user, loading, signOut };
  
  const isPublicRoute = publicRoutes.includes(pathname);

  if (loading || (!user && !isPublicRoute)) {
     return (
      <div className="flex h-screen w-full items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }
  
  if (user && isPublicRoute) {
     router.push('/');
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
