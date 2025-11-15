
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/firebase'; // Use the correct hook
import { Loader2 } from 'lucide-react';

export default function HomePage() {
  const router = useRouter();
  const { user, isUserLoading } = useUser();

  useEffect(() => {
    if (!isUserLoading) {
      if (user) {
        router.replace('/dashboard');
      } else {
        router.replace('/login');
      }
    }
  }, [user, isUserLoading, router]);

  return (
    <main className="flex-1 flex flex-col items-center justify-center p-4">
      <Loader2 className="w-8 h-8 animate-spin text-primary mb-4"/>
      <p>Loading your experience...</p>
    </main>
  );
}
