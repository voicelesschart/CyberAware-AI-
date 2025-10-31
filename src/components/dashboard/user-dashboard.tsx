'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { collection, getDocs, query, orderBy, where, limit } from 'firebase/firestore';
import { ScanLine, Video, BotMessageSquare } from 'lucide-react';

import { useAuth } from '@/hooks/use-auth';
import { db } from '@/lib/firebase';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';

type Scan = { id: string; url: string; safe: boolean; checkedAt: { toDate: () => Date } };

export function UserDashboard() {
  const { user, userData } = useAuth();
  const [scans, setScans] = useState<Scan[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (userData?.role === 'admin' || !user) {
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      setLoading(true);
      const scansSnapshot = await getDocs(query(collection(db, 'scans'), where('userId', '==', user.uid), orderBy('checkedAt', 'desc'), limit(50)));
      setScans(scansSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Scan)));
      setLoading(false);
    };

    fetchData();
  }, [user, userData]);

  if (userData?.role === 'admin') {
    return null;
  }

  if (loading) {
    return <div>Loading your data...</div>;
  }
  
  return (
    <div className="space-y-8">
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="glow-border hover:border-primary transition-all">
          <Link href="/scan">
            <CardHeader><CardTitle className="flex items-center gap-2 font-headline"><ScanLine className="w-5 h-5"/>Scan a Link</CardTitle></CardHeader>
            <CardContent><p className="text-muted-foreground text-sm">Check any URL for threats before you click.</p></CardContent>
          </Link>
        </Card>
        <Card className="glow-border hover:border-primary transition-all">
          <Link href="/videos">
            <CardHeader><CardTitle className="flex items-center gap-2 font-headline"><Video className="w-5 h-5"/>Learn Cybersecurity</CardTitle></CardHeader>
            <CardContent><p className="text-muted-foreground text-sm">Watch expert videos to boost your online safety skills.</p></CardContent>
          </Link>
        </Card>
         <Card className="glow-border hover:border-primary transition-all">
          <Link href="/chatbot">
            <CardHeader><CardTitle className="flex items-center gap-2 font-headline"><BotMessageSquare className="w-5 h-5"/>Ask AI Guide</CardTitle></CardHeader>
            <CardContent><p className="text-muted-foreground text-sm">Get instant answers to your cybersecurity questions.</p></CardContent>
          </Link>
        </Card>
      </div>

      <Card className="glow-border">
        <CardHeader>
          <CardTitle className="font-headline">Your Recent Scans</CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[400px]">
            {scans.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>URL</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {scans.map(scan => (
                    <TableRow key={scan.id}>
                      <TableCell className="max-w-[200px] md:max-w-md truncate">{scan.url}</TableCell>
                      <TableCell>
                        <Badge variant={scan.safe ? 'default' : 'destructive'} className={scan.safe ? 'bg-green-500/20 text-green-400 border-green-500/30' : ''}>
                          {scan.safe ? 'Safe' : 'Unsafe'}
                        </Badge>
                      </TableCell>
                      <TableCell>{scan.checkedAt.toDate().toLocaleDateString()}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
                <div className="flex flex-col items-center justify-center h-full text-center py-10">
                    <ScanLine className="w-12 h-12 text-muted-foreground" />
                    <p className="mt-4 font-semibold">No scans yet</p>
                    <p className="text-sm text-muted-foreground">Scan a link to see your history here.</p>
                    <Button asChild className="mt-4"><Link href="/scan">Scan First Link</Link></Button>
                </div>
            )}
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
}
