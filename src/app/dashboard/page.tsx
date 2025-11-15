
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useMemo, useState, useEffect } from 'react';
import { collection, query, where } from 'firebase/firestore';
import { db } from '@/firebase/client';
import { useCollection } from '@/firebase/firestore/use-collection';
import { useMemoFirebase } from '@/firebase';


export default function DashboardPage() {
    
    // This is a placeholder for where user data could be used if re-introduced
    const user = null; 
    
    // The query is now conditional and will be null, resulting in no data being fetched.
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
                Welcome to your CyberAware AI dashboard.
            </p>
        </header>
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
        <Card className="sm:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className='font-headline text-primary'>Welcome to CyberAware AI</CardTitle>
            <CardDescription className="max-w-lg text-balance leading-relaxed italic">
              "The weakest link in cybersecurity is human error, and the strongest defense is awareness."
              <br/><br/>
              Use the tools on the left to get started.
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
