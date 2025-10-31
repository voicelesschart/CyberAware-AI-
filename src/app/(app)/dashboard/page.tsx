'use client';

import { useState } from 'react';
import { useAuth } from '@/firebase/auth/auth-provider';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { UrlScanner } from '@/components/dashboard/url-scanner';
import { Learn } from '@/components/dashboard/learn';
import { Profile } from '@/components/dashboard/profile';
import { Loader2 } from 'lucide-react';

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const [activeTab, setActiveTab] = useState('scanner');
  const [totalScans, setTotalScans] = useState(0);
  const [lastScan, setLastScan] = useState(null);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    // This should ideally not happen if routes are protected, but as a fallback.
    return <div>Please log in to view the dashboard.</div>;
  }
  
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline glow-text">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, {user.name || user.email}.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="glow-border">
          <CardHeader>
            <CardTitle>Total Scans</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold text-primary">{totalScans}</p>
          </CardContent>
        </Card>
        <Card className="glow-border">
          <CardHeader>
            <CardTitle>Last Scan Result</CardTitle>
          </CardHeader>
          <CardContent>
            {lastScan ? (
              <div>
                <p className={`text-xl font-bold ${lastScan.status === 'Safe' ? 'text-green-400' : 'text-destructive'}`}>
                  {lastScan.status}
                </p>
                <p className="text-sm text-muted-foreground truncate">{lastScan.url}</p>
              </div>
            ) : (
              <p className="text-muted-foreground">No scans performed yet.</p>
            )}
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="scanner">🔍 URL Scanner</TabsTrigger>
          <TabsTrigger value="learn">📚 Learn</TabsTrigger>
          <TabsTrigger value="profile">👤 Profile</TabsTrigger>
        </TabsList>
        <TabsContent value="scanner">
          <UrlScanner 
            setTotalScans={setTotalScans} 
            setLastScan={setLastScan}
          />
        </TabsContent>
        <TabsContent value="learn">
          <Learn />
        </TabsContent>
        <TabsContent value="profile">
          <Profile setTotalScans={setTotalScans} setLastScan={setLastScan} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
