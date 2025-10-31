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
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../client';
import { useRouter, usePathname } from 'next/navigation';

interface User extends FirebaseUser {
  name?: string | null;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const userRef = doc(db, 'users', firebaseUser.uid);
        const userSnap = await getDoc(userRef);

        if (userSnap.exists()) {
          setUser({ ...firebaseUser, ...userSnap.data() });
        } else {
          // Create user document for anonymous user
          const newUser = {
            uid: firebaseUser.uid,
            name: 'Guest User',
            email: null,
            createdAt: serverTimestamp(),
            isAnonymous: true,
            total_scans: 0,
            recent_scans: [],
          };
          await setDoc(userRef, newUser);
          setUser({ ...firebaseUser, ...newUser });
        }
        setLoading(false);
      } else {
        // If no user, sign in anonymously
        signInAnonymously(auth).catch((error) => {
          console.error("Anonymous sign-in failed:", error);
          setLoading(false);
        });
      }
    });

    return () => unsubscribe();
  }, []);


  const signOut = async () => {
    // In this simplified setup, sign out doesn't do much,
    // as we immediately sign back in anonymously.
    // We can just clear the local state for a faster UI response.
    console.log("Signing out is disabled in this mode.");
  };

  const value = { user, loading, signOut };

  if (loading) {
     return (
      <div className="flex flex-col min-h-screen">
      <MainNav />
        <div className="flex-1 flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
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

function MainNav({ className, ...props }: React.HTMLAttributes<HTMLElement>) {
  return (
    <header
      className={
        'sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60'
      }
      {...props}
    >
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <div className="mr-4 flex w-full justify-between items-center">
        </div>
      </div>
    </header>
  );
}

// Add Loader2 component for loading state
function Loader2(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  );
}
