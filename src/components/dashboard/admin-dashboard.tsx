'use client';
import { useState, useEffect } from 'react';
import { collection, getDocs, query, orderBy, where, limit } from 'firebase/firestore';
import { BarChart, FileText, CheckCircle, AlertTriangle, Shield, Video, User } from 'lucide-react';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';

import { db } from '@/lib/firebase';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';

type Scan = { id: string; url: string; safe: boolean; checkedAt: { toDate: () => Date } };
type VideoLog = { id: string; videoTitle: string; };
type Feedback = { id: string; url: string; feedbackText: string; isSafe: boolean; };

const chartConfig = {
  safe: { label: 'Safe', color: 'hsl(var(--chart-2))' },
  unsafe: { label: 'Unsafe', color: 'hsl(var(--destructive))' },
};

export function AdminDashboard() {
  const [scans, setScans] = useState<Scan[]>([]);
  const [videoLogs, setVideoLogs] = useState<VideoLog[]>([]);
  const [feedback, setFeedback] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState(true);

  // This component is currently not rendered because auth is removed.
  // We can keep the code for future implementation of roles.
  // To re-enable, you would need a way to determine if a user is an admin.
  const isAdmin = false; 

  useEffect(() => {
    if (!isAdmin) {
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      setLoading(true);
      const scansSnapshot = await getDocs(query(collection(db, 'scans'), orderBy('checkedAt', 'desc')));
      setScans(scansSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Scan)));

      const videosSnapshot = await getDocs(collection(db, 'video_logs'));
      setVideoLogs(videosSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as VideoLog)));

      const feedbackSnapshot = await getDocs(query(collection(db, 'feedback'), where('needsAdminReview', '==', true), orderBy('submittedAt', 'desc'), limit(10)));
      setFeedback(feedbackSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Feedback)));
      
      setLoading(false);
    };

    fetchData();
  }, [isAdmin]);

  if (!isAdmin) {
    return null;
  }
  
  if (loading) {
    return <div>Loading admin data...</div>;
  }

  const safeCount = scans.filter(s => s.safe).length;
  const unsafeCount = scans.length - safeCount;
  const scansChartData = [{ name: 'Scans', safe: safeCount, unsafe: unsafeCount }];
  
  const videoCounts = videoLogs.reduce((acc, log) => {
    acc[log.videoTitle] = (acc[log.videoTitle] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const videoChartData = Object.entries(videoCounts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  return (
    <div className="space-y-8">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="glow-border"><CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2"><CardTitle className="text-sm font-medium">Total Scans</CardTitle><Shield className="h-4 w-4 text-muted-foreground" /></CardHeader><CardContent><div className="text-2xl font-bold">{scans.length}</div></CardContent></Card>
        <Card className="glow-border"><CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2"><CardTitle className="text-sm font-medium">Safe Links</CardTitle><CheckCircle className="h-4 w-4 text-green-500" /></CardHeader><CardContent><div className="text-2xl font-bold">{safeCount}</div></CardContent></Card>
        <Card className="glow-border"><CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2"><CardTitle className="text-sm font-medium">Unsafe Links</CardTitle><AlertTriangle className="h-4 w-4 text-red-500" /></CardHeader><CardContent><div className="text-2xl font-bold">{unsafeCount}</div></CardContent></Card>
        <Card className="glow-border"><CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2"><CardTitle className="text-sm font-medium">Videos Watched</CardTitle><Video className="h-4 w-4 text-muted-foreground" /></CardHeader><CardContent><div className="text-2xl font-bold">{videoLogs.length}</div></CardContent></Card>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <Card className="glow-border">
          <CardHeader><CardTitle className="font-headline">Link Scan Results</CardTitle></CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={scansChartData} layout="vertical" margin={{ left: 10, right: 10 }}>
                  <XAxis type="number" hide />
                  <YAxis type="category" dataKey="name" hide />
                  <Bar dataKey="safe" stackId="a" fill="var(--color-safe)" radius={[4, 4, 4, 4]} />
                  <Bar dataKey="unsafe" stackId="a" fill="var(--color-unsafe)" radius={[4, 4, 4, 4]} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card className="glow-border">
          <CardHeader><CardTitle className="font-headline">Most Watched Topics</CardTitle></CardHeader>
          <CardContent>
             <ChartContainer config={{ count: { label: 'Views', color: 'hsl(var(--primary))' }}} className="h-[250px] w-full">
               <ResponsiveContainer width="100%" height="100%">
                <BarChart data={videoChartData} margin={{ top: 20, right: 20, left: -20, bottom: 0 }}>
                  <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="hsl(var(--border) / 0.5)" />
                  <XAxis dataKey="name" tickLine={false} axisLine={false} tickMargin={8} tickFormatter={(value) => value.slice(0, 10) + '...'} />
                  <YAxis />
                  <Bar dataKey="count" fill="var(--color-count)" radius={4} />
                   <ChartTooltip content={<ChartTooltipContent />} />
                </BarChart>
               </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

       <div className="grid gap-8 md:grid-cols-2">
          <Card className="glow-border">
            <CardHeader><CardTitle className="font-headline">Recent Scans</CardTitle></CardHeader>
            <CardContent>
              <ScrollArea className="h-[300px]">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>URL</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {scans.slice(0, 20).map(scan => (
                      <TableRow key={scan.id}>
                        <TableCell className="max-w-[200px] truncate">{scan.url}</TableCell>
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
              </ScrollArea>
            </CardContent>
          </Card>
           <Card className="glow-border-purple border-secondary/50">
            <CardHeader><CardTitle className="font-headline text-secondary">Feedback for Review</CardTitle></CardHeader>
            <CardContent>
               <ScrollArea className="h-[300px]">
                {feedback.length > 0 ? (
                  <div className="space-y-4">
                  {feedback.map(item => (
                    <div key={item.id} className="p-3 rounded-md bg-muted/50 border border-border">
                        <p className="font-semibold truncate text-sm">{item.url}</p>
                        <p className="text-xs text-muted-foreground mt-1">{item.feedbackText}</p>
                         <Badge variant={item.isSafe ? 'default' : 'destructive'} className={`mt-2 ${item.isSafe ? 'bg-green-500/20 text-green-400 border-green-500/30' : ''}`}>
                            User says: {item.isSafe ? 'Safe' : 'Unsafe'}
                          </Badge>
                    </div>
                  ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full text-center">
                    <CheckCircle className="w-12 h-12 text-green-500" />
                    <p className="mt-2 font-semibold">All clear!</p>
                    <p className="text-sm text-muted-foreground">No feedback requires your review at this time.</p>
                  </div>
                )}
               </ScrollArea>
            </CardContent>
          </Card>
       </div>
    </div>
  );
}
