
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Loader2, CheckCircle, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { scanUrl as scanUrlAction } from '@/app/actions';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { collection } from 'firebase/firestore';
import { db } from '@/firebase/client';

const formSchema = z.object({
  url: z.string().url({ message: 'Please enter a valid URL.' }),
});

type ScanResult = {
  status: 'Safe' | 'Suspicious' | 'Malicious';
  reason: string;
} | null;


export function UrlScanner() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [scanResult, setScanResult] = useState<ScanResult>(null);
  
  // Placeholder user. In a real app, this would come from an auth hook.
  const user = null;

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { url: '' },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setScanResult(null);
    try {
      const result = await scanUrlAction(values.url);
      setScanResult(result);
      
      // The user check will now always be false, so no write will be attempted.
      if (user) {
        const newScan = {
          userId: user.uid,
          url: values.url,
          status: result.status,
          reason: result.reason,
          scannedAt: new Date().toISOString(),
        };
        const scansCollection = collection(db, 'scans');
        addDocumentNonBlocking(scansCollection, newScan);
      }

      toast({ title: 'Scan complete!', description: result.reason });
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error Scanning URL',
        description: error.message || 'An unexpected error occurred.',
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-primary">URL Scanner</CardTitle>
        <CardDescription>
          Paste a link below and our AI will check if it's safe to visit.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="url"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input
                      placeholder="https://example.com"
                      {...field}
                      className="text-base"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={loading} className="w-full">
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Scan Now
            </Button>
          </form>
        </Form>

        {scanResult && (
          <Card className={`mt-4 ${scanResult.status === 'Safe' ? 'border-green-500/50' : 'border-destructive/50'}`}>
            <CardHeader className="text-center">
              {scanResult.status === 'Safe' ? (
                <CheckCircle className="mx-auto h-10 w-10 text-green-500" />
              ) : (
                <AlertTriangle className="mx-auto h-10 w-10 text-destructive" />
              )}
              <CardTitle className={`font-headline text-xl ${scanResult.status === 'Safe' ? 'text-green-400' : 'text-destructive'}`}>
                {scanResult.status}
              </CardTitle>
              <CardDescription>{scanResult.reason}</CardDescription>
            </CardHeader>
          </Card>
        )}
      </CardContent>
    </Card>
  );
}
