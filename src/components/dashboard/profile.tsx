'use client';

import { useEffect } from 'react';
import { useAuth } from '@/firebase/auth/auth-provider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '@/firebase/client';
import { Loader2 } from 'lucide-react';

export function Profile({ setTotalScans, setLastScan }) {
  const { user, loading, logout } = useAuth();

  useEffect(() => {
    if (user?.uid) {
      const unsub = onSnapshot(doc(db, "users", user.uid), (doc) => {
        if (doc.exists()) {
          const data = doc.data();
          setTotalScans(data.total_scans || 0);
          if (data.recent_scans && data.recent_scans.length > 0) {
            setLastScan(data.recent_scans[0]);
          } else {
            setLastScan(null);
          }
        }
      });
      return () => unsub();
    }
  }, [user, setTotalScans, setLastScan]);


  if (loading) {
    return <div className="flex justify-center items-center p-8"><Loader2 className="w-8 h-8 animate-spin text-primary"/></div>;
  }

  if (!user) {
    return <div>User not found.</div>;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-primary">User Profile</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Name</p>
          <p className="font-semibold">{user.name || 'Not set'}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-muted-foreground">Email</p>
          <p className="font-semibold">{user.email}</p>
        </div>
        <Button onClick={logout} variant="destructive">
          Logout
        </Button>
      </CardContent>
    </Card>
  );
}
