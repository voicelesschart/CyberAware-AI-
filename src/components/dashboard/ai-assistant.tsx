
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Loader2, Sparkles } from 'lucide-react';
import { cyberHelper } from '@/ai/flows/cyber-helper-flow';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { ScrollArea } from '../ui/scroll-area';

const formSchema = z.object({
  prompt: z.string().min(10, {
    message: 'Please ask a more detailed question (at least 10 characters).',
  }),
});

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export function AiAssistant() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { prompt: '' },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    const userMessage: Message = { role: 'user', content: values.prompt };
    setMessages((prev) => [...prev, userMessage]);
    form.reset();

    try {
      const response = await cyberHelper(values.prompt);
      const assistantMessage: Message = {
        role: 'assistant',
        content: response,
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'AI Assistant Error',
        description:
          error.message || 'The assistant could not be reached.',
      });
      // Remove the user's message if the API fails
      setMessages((prev) => prev.slice(0, prev.length -1));
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-primary flex items-center gap-2">
          <Sparkles className="w-6 h-6" />
          AI Cybersecurity Assistant
        </CardTitle>
        <CardDescription>
          Ask me anything about cybersecurity. For example, "How can I recognize
          a phishing email?"
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <ScrollArea className="h-72 w-full rounded-md border p-4">
          <div className="space-y-4 pr-4">
            {messages.length === 0 && (
              <div className="flex h-full items-center justify-center text-muted-foreground">
                <p>No messages yet. Ask a question to start!</p>
              </div>
            )}
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex gap-2 ${
                  message.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-xs lg:max-w-md rounded-lg px-4 py-2 text-sm ${
                    message.role === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted'
                  }`}
                >
                  <p style={{ whiteSpace: 'pre-wrap' }}>{message.content}</p>
                </div>
              </div>
            ))}
             {loading && (
              <div className="flex justify-start">
                 <div className="max-w-xs lg:max-w-md rounded-lg px-4 py-2 bg-muted flex items-center">
                    <Loader2 className="w-5 h-5 animate-spin"/>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex items-start gap-2"
          >
            <FormField
              control={form.control}
              name="prompt"
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormControl>
                    <Textarea
                      placeholder="Ask the AI assistant a question..."
                      {...field}
                      className="text-base"
                      onKeyDown={(e) => {
                         if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            form.handleSubmit(onSubmit)();
                         }
                      }}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={loading} size="icon">
              <Sparkles className="h-4 w-4" />
               <span className="sr-only">Ask AI</span>
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
