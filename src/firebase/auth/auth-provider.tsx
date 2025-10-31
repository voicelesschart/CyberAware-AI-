'use client';
import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

// A static guest user object.
const guestUser = {
  uid: 'guest_user_12345',
  email: 'guest@example.com',
  name: 'Guest',
};

interface User {
  uid: string;
  email: string | null;
  name: string | null;
  photoURL?: string | null;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);


export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(guestUser);
  const [loading, setLoading] = useState(false); // Set to false as we are not fetching auth state

  // No real auth logic is needed anymore. We just provide the static guest user.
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
