
'use client';

import { useEffect } from 'react';
import { useAuth } from '@/firebase';

export function AuthListener() {
  const { auth, isUserLoading } = useAuth();

  useEffect(() => {
    const unsubscribe = auth.onIdTokenChanged(async (user) => {
      if (user) {
        const token = await user.getIdToken();
        // Send the token to your server to create a session cookie.
        await fetch('/api/auth/session', {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain' },
          body: token,
        });
      } else {
        // User is signed out. Clear the session cookie.
         await fetch('/api/auth/session-clear', {
          method: 'POST',
        });
      }
    });

    return () => unsubscribe();
  }, [auth]);

  return null;
}
