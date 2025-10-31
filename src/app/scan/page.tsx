'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Loader2, CheckCircle, AlertTriangle, Send } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/use-auth';
import { scanUrl, submitUrlFeedback } from './actions';

const formSchema = z.object({
  url: z.string().url({ message: 'Please enter a valid URL.' }),
});

const feedbackSchema = z.object({
  feedbackText: z.string().min(10, { message: 'Please provide at least 10 characters of feedback.' }),
  isSafe: z.boolean(),
});

type ScanResult = {
  safe: boolean;
  message: string;
} | null;

export default function ScanPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [scanResult, setScanResult] = useState<ScanResult>(null);
  const [scannedUrl, setScannedUrl] = useState('');
  const [feedbackLoading, setFeedbackLoading] = useState(false);
  const [showFeedbackForm, setShowFeedbackForm] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { url: '' },
  });

  const feedbackForm = useForm<z.infer<typeof feedbackSchema>>({
    resolver: zodResolver(feedbackSchema),
    defaultValues: { feedbackText: '', isSafe: false },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setScanResult(null);
    setShowFeedbackForm(false);
    setScannedUrl(values.url);
    try {
      const result = await scanUrl(values.url, user?.uid || 'guest');
      setScanResult(result);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error Scanning URL',
        description: 'Could not connect to the scanning service. Please try again later.',
      });
    } finally {
      setLoading(false);
    }
  }

  async function onFeedbackSubmit(values: z.infer<typeof feedbackSchema>) {
    setFeedbackLoading(true);
    try {
        await submitUrlFeedback({
            url: scannedUrl,
            feedbackText: values.feedbackText,
            isSafe: values.isSafe,
            userId: user?.uid || 'guest'
        });
        toast({ title: "Feedback submitted!", description: "Thank you for helping improve CyberAware AI." });
        setShowFeedbackForm(false);
    } catch (error) {
        toast({
            variant: "destructive",
            title: "Error Submitting Feedback",
            description: "Something went wrong. Please try again."
        });
    } finally {
        setFeedbackLoading(false);
    }
  }

  return (
    <div className="space-y-8">
       <div>
        <h1 className="text-3xl font-bold font-headline glow-text">Link Scanner</h1>
        <p className="text-muted-foreground">Stay safe by checking links before you click.</p>
      </div>

      <Card className="glow-border max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="font-headline">Scan a URL</CardTitle>
          <CardDescription>
            Paste a link below to check if it&apos;s safe to visit.
          </CardDescription>
        </CardHeader>
        <CardContent>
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
                        className="text-lg p-6"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={loading} className="w-full text-lg py-6">
                {loading && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
                Scan Now
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {scanResult && (
        <Card className={`max-w-2xl mx-auto ${scanResult.safe ? 'border-green-500/50' : 'border-destructive/50'}`}>
          <CardHeader className="text-center">
            {scanResult.safe ? (
              <CheckCircle className="mx-auto h-12 w-12 text-green-500" />
            ) : (
              <AlertTriangle className="mx-auto h-12 w-12 text-destructive" />
            )}
            <CardTitle className={`font-headline text-2xl ${scanResult.safe ? 'text-green-400' : 'text-destructive'}`}>
              {scanResult.safe ? 'Link is Safe' : 'Warning: Suspicious Link'}
            </CardTitle>
            <CardDescription>{scanResult.message}</CardDescription>
          </CardHeader>
          <CardContent className="text-center">
             <p className="text-sm text-muted-foreground">Disagree with the result?</p>
             <Button variant="link" onClick={() => setShowFeedbackForm(!showFeedbackForm)}>
                {showFeedbackForm ? 'Cancel' : 'Submit Feedback'}
             </Button>
          </CardContent>
        </Card>
      )}

      {showFeedbackForm && (
         <Card className="max-w-2xl mx-auto glow-border-purple border-secondary/50">
             <CardHeader>
                <CardTitle className="font-headline text-secondary">Submit Feedback</CardTitle>
                <CardDescription>Your feedback helps us improve our detection accuracy.</CardDescription>
             </CardHeader>
             <CardContent>
                 <Form {...feedbackForm}>
                    <form onSubmit={feedbackForm.handleSubmit(onFeedbackSubmit)} className="space-y-4">
                        <p className="text-sm font-semibold">For URL: <span className="font-normal text-muted-foreground truncate">{scannedUrl}</span></p>
                        <p className="text-sm font-semibold">Do you think this URL is safe or unsafe?</p>
                        <div className="flex gap-4">
                            <Button type="button" variant={feedbackForm.watch('isSafe') ? "secondary" : "outline"} onClick={() => feedbackForm.setValue('isSafe', true)}>Safe</Button>
                            <Button type="button" variant={!feedbackForm.watch('isSafe') ? "destructive" : "outline"} onClick={() => feedbackForm.setValue('isSafe', false)}>Unsafe</Button>
                        </div>
                        <FormField
                            control={feedbackForm.control}
                            name="feedbackText"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Reason for your feedback:</FormLabel>
                                    <FormControl>
                                        <Textarea placeholder="e.g., This is my personal website and I know it's safe." {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <Button type="submit" disabled={feedbackLoading} variant="secondary" className="w-full">
                            {feedbackLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
                            Send Feedback
                        </Button>
                    </form>
                </Form>
             </CardContent>
         </Card>
      )}

    </div>
  );
}
