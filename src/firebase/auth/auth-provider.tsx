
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

// This provider no longer handles authentication logic. It simply provides a null user.
export function AuthProvider({ children }: { children: ReactNode }) {
  const user: User | null = null;
  const loading = false;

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
