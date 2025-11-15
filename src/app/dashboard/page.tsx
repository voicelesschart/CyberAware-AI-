
'use client';

import { UrlScanner } from '@/components/dashboard/url-scanner';
import { Profile } from '@/components/dashboard/profile';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useState } from 'react';

export default function ScannerPage() {
    const [totalScans, setTotalScans] = useState(0);
    const [lastScan, setLastScan] = useState<any>(null);

  return (
    <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:col-span-2">
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
        <Card className="sm:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className='font-headline text-primary'>Welcome to CyberAware AI</CardTitle>
            <CardDescription className="max-w-lg text-balance leading-relaxed">
              Your AI-powered guide to digital safety. Use the tools on the left to scan suspicious links, ask our AI assistant for help, and learn how to protect yourself online.
            </CardDescription>
          </CardHeader>
        </Card>
        <Profile totalScans={totalScans} />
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
      <UrlScanner setTotalScans={setTotalScans} setLastScan={setLastScan} />
    </div>
  );
}
