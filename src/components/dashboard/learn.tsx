'use client';
import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getTips } from '@/app/(app)/dashboard/actions';
import { Loader2 } from 'lucide-react';

type Tip = {
  id: string;
  title: string;
  content: string;
  category: string;
};

export function Learn() {
  const [tips, setTips] = useState<Tip[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTips() {
      try {
        const fetchedTips = await getTips();
        setTips(fetchedTips);
      } catch (error) {
        console.error('Failed to fetch tips:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchTips();
  }, []);

  if (loading) {
    return <div className="flex justify-center items-center p-8"><Loader2 className="w-8 h-8 animate-spin text-primary"/></div>;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-primary">Cybersecurity Tips</CardTitle>
        <CardDescription>Browse our collection of tips to stay safe online.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {tips.length > 0 ? (
          tips.map((tip) => (
            <Card key={tip.id} className="bg-muted/50 border-primary/20 hover:border-primary transition-all">
              <CardHeader>
                <CardTitle className="text-lg glow-text-purple">{tip.title}</CardTitle>
                <CardDescription className="!text-xs bg-secondary/10 text-secondary-foreground py-1 px-2 rounded-full self-start">{tip.category}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{tip.content}</p>
              </CardContent>
            </Card>
          ))
        ) : (
          <p className="text-muted-foreground col-span-full text-center">No tips available at the moment.</p>
        )}
      </CardContent>
    </Card>
  );
}
