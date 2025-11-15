'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { UrlScanner } from '@/components/dashboard/url-scanner';
import { Learn } from '@/components/dashboard/learn';
import { Profile } from '@/components/dashboard/profile';
import { AiAssistant } from '@/components/dashboard/ai-assistant';
import { Videos } from '@/components/dashboard/videos';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [totalScans, setTotalScans] = useState(0);
  const [lastScan, setLastScan] = useState<any>(null);

  // The onSnapshot logic was removed as it depended on a user.
  // totalScans and lastScan will remain at their initial values.
  // This can be replaced with non-user-specific analytics later if needed.

  return (
    <main className="flex-1 flex flex-col p-4 sm:p-6 lg:p-8">
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold font-headline glow-text">
            CyberAware AI
          </h1>
          <p className="text-muted-foreground">
            Your AI-powered guide to digital safety.
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="dashboard">🚀 Dashboard</TabsTrigger>
            <TabsTrigger value="scanner">🔍 URL Scanner</TabsTrigger>
            <TabsTrigger value="assistant">🤖 AI Assistant</TabsTrigger>
            <TabsTrigger value="learning">📚 Learning Hub</TabsTrigger>
            <TabsTrigger value="profile">👤 Profile</TabsTrigger>
          </TabsList>
          
          <TabsContent value="dashboard" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="glow-border">
                <CardHeader>
                  <CardTitle>Total Scans</CardTitle>
                  <CardDescription>The number of URLs you've scanned.</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-4xl font-bold text-primary">{totalScans}</p>
                </CardContent>
              </Card>
              <Card className="glow-border">
                <CardHeader>
                  <CardTitle>Last Scan Result</CardTitle>
                  <CardDescription>The result from your most recent scan.</CardDescription>
                </CardHeader>
                <CardContent>
                  {lastScan ? (
                    <div>
                      <p
                        className={`text-xl font-bold ${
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
             <p className="text-center text-muted-foreground pt-4">Welcome, Guest. Select a tab to get started.</p>
          </TabsContent>

          <TabsContent value="scanner">
            <UrlScanner setTotalScans={setTotalScans} setLastScan={setLastScan} />
          </TabsContent>

          <TabsContent value="assistant">
            <AiAssistant />
          </TabsContent>
          
          <TabsContent value="learning" className="space-y-4">
             <Learn />
             <Videos />
          </TabsContent>

          <TabsContent value="profile">
            <Profile totalScans={totalScans} />
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}
