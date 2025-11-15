'use client';
import {
  createContext,
  useContext,
  useState,
  ReactNode,
} from 'react';
import {
  User as FirebaseUser,
} from 'firebase/auth';

interface User extends FirebaseUser {
  name?: string | null;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// This provider no longer handles authentication logic, but is kept for structure
// and to easily add back auth later if needed. It simply provides a null user.
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user] = useState<User | null>(null);
  const [loading] = useState(false);

  const value = { user, loading };
  
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
