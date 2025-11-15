
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useAuth } from '@/firebase';
import { setDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { doc } from 'firebase/firestore';
import { db } from '@/firebase/client';
import { useEffect, useState } from 'react';
import { useCollection } from '@/firebase/firestore/use-collection';
import { collection, query, where } from 'firebase/firestore';
import { useMemoFirebase } from '@/firebase';

export default function DashboardPage() {
    const { user } = useAuth();
    
    // Memoize the query to prevent re-renders
    const scansQuery = useMemoFirebase(() => {
        if (!user) return null;
        return query(collection(db, 'scans'), where('userId', '==', user.uid));
    }, [user]);

    const { data: scans } = useCollection(scansQuery);
    
    const lastScan = scans && scans.length > 0 ? scans.sort((a, b) => new Date(b.scannedAt).getTime() - new Date(a.scannedAt).getTime())[0] : null;

  return (
    <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:col-span-2">
         <header className="space-y-2 mb-4">
            <h1 className="text-4xl font-bold font-headline glow-text tracking-wider">
                Dashboard
            </h1>
            <p className="text-muted-foreground text-lg">
                Welcome to your CyberAware AI dashboard, {user?.email || 'user'}.
            </p>
        </header>
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
        <Card className="sm:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className='font-headline text-primary'>Welcome to CyberAware AI</CardTitle>
            <CardDescription className="max-w-lg text-balance leading-relaxed">
              Your AI-powered guide to digital safety. Use the tools on the left to scan suspicious links, ask our AI assistant for help, and learn how to protect yourself online.
            </CardDescription>
          </CardHeader>
        </Card>
         <Card>
            <CardHeader>
                <CardTitle>Total Scans</CardTitle>
                 <CardDescription>The number of URLs you've scanned.</CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-4xl font-bold">{scans?.length || 0}</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle>Last Scan Result</CardTitle>
                 <CardDescription>The result from your most recent scan.</CardDescription>
            </CardHeader>
            <CardContent>
            {lastScan ? (
                <div>
                <p
                    className={`text-2xl font-bold ${
                    lastScan.status === 'Safe'
                        ? 'text-green-400'
                        : lastScan.status === 'Suspicious'
                        ? 'text-yellow-400'
                        : 'text-destructive'
                    }`}
                >
                    {lastScan.status}
                </p>
                <p className="text-sm text-muted-foreground truncate">
                    {lastScan.url}
                </p>
                </div>
            ) : (
                <p className="text-muted-foreground">No scans performed yet.</p>
            )}
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
