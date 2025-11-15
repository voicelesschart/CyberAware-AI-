
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { UrlScanner } from '@/components/dashboard/url-scanner';
import { Learn } from '@/components/dashboard/learn';
import { Profile } from '@/components/dashboard/profile';
import { AiAssistant } from '@/components/dashboard/ai-assistant';
import { Videos } from '@/components/dashboard/videos';

export default function HomePage() {
  const [totalScans, setTotalScans] = useState(0);
  const [lastScan, setLastScan] = useState<any>(null);

  return (
    <main className="flex-1 flex flex-col p-4 sm:p-6 lg:p-8">
      <div className="w-full space-y-8">
        <header className="space-y-2">
          <h1 className="text-4xl font-bold font-headline glow-text tracking-wider">
            CyberAware AI Dashboard
          </h1>
          <p className="text-muted-foreground text-lg">
            Your AI-powered guide to digital safety. Scan. Learn. Protect.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Column */}
          <div className="lg:col-span-2 space-y-6">
            <UrlScanner setTotalScans={setTotalScans} setLastScan={setLastScan} />
            <AiAssistant />
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            <Profile totalScans={totalScans} />
            <Card className="glow-border">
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

        {/* Full-width sections */}
        <div className="space-y-6 pt-6">
           <Learn />
           <Videos />
        </div>

      </div>
    </main>
  );
}
