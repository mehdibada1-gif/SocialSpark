
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Presentation, MessageCircle, Loader2 } from 'lucide-react';
import { pitchReviewAction } from './actions';
import type { AIPoweredPitchReviewOutput } from '@/ai/flows/ai-powered-pitch-review';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  projectProposal: z.string().min(50, 'Your pitch needs to be at least 50 characters for a useful review.'),
});

export default function PitchReviewPage() {
  const [result, setResult] = useState<AIPoweredPitchReviewOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      projectProposal: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
      const res = await pitchReviewAction(values);
      setResult(res);
    } catch (e: any) {
      toast({
        variant: 'destructive',
        title: 'Error Reviewing Pitch',
        description: e.message || 'An unexpected error occurred.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">AI Pitch Review</h1>
        <p className="text-muted-foreground mt-1">
          Get targeted, automated feedback on your project proposal.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>PitchPad</CardTitle>
          <CardDescription>
            Paste your project proposal, business model, or go-to-market plan below.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="projectProposal"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Pitch</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., Our project aims to solve... by providing... Our target market is... and our business model is..."
                        rows={10}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Reviewing...
                  </>
                ) : (
                  'Review My Pitch'
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {result && (
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold tracking-tight">Feedback</h2>
          <Card>
            <CardHeader className="flex flex-row items-center gap-4">
              <MessageCircle className="w-8 h-8 text-primary" />
              <CardTitle>Actionable Feedback & Tips</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="whitespace-pre-wrap leading-relaxed">{result.feedback}</p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
