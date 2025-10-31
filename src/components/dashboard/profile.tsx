'use client';

import { useAuth } from '@/firebase/auth/auth-provider';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';
import { Button } from '../ui/button';
import { useRouter } from 'next/navigation';

export function Profile({ totalScans }: { totalScans: number }) {
  const { user, loading, signOut } = useAuth();
  const router = useRouter();

  const handleSignOut = async () => {
    await signOut();
    router.push('/');
  };


  if (loading) {
    return <div className="flex justify-center items-center p-8"><Loader2 className="w-8 h-8 animate-spin text-primary"/></div>;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-primary">User Profile</CardTitle>
        <CardDescription>View your profile details and activity.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Name</p>
          <p className="font-semibold">{user?.name || 'Not set'}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-muted-foreground">Email</p>
          <p className="font-semibold">{user?.email || 'N/A'}</p>
        </div>
         <div>
          <p className="text-sm font-medium text-muted-foreground">Total Scans</p>
          <p className="font-semibold">{totalScans}</p>
        </div>
         <Button variant="destructive" onClick={handleSignOut} className="w-full">
          Sign Out
        </Button>
      </CardContent>
    </Card>
  );
}
