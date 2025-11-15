
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/dashboard/scanner');
  }, [router]);

  return (
    <main className="flex-1 flex flex-col items-center justify-center p-4">
      <p>Redirecting to your dashboard...</p>
    </main>
  );
}
