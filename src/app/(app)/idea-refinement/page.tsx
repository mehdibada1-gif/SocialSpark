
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
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb, AlertTriangle, Book, Loader2 } from 'lucide-react';
import { refineIdeaAction } from './actions';
import type { RefineIdeaOutput } from '@/ai/flows/ai-powered-idea-refinement';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  ideaDescription: z.string().min(20, 'Please provide a more detailed idea description (at least 20 characters).'),
  targetAudience: z.string().min(10, 'Please describe your target audience (at least 10 characters).'),
  problemStatement: z.string().min(20, 'Please elaborate on the problem you\'re solving (at least 20 characters).'),
});

export default function IdeaRefinementPage() {
  const [result, setResult] = useState<RefineIdeaOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      ideaDescription: '',
      targetAudience: '',
      problemStatement: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
      const res = await refineIdeaAction(values);
      setResult(res);
    } catch (e: any) {
      toast({
        variant: 'destructive',
        title: 'Error Refining Idea',
        description: e.message || 'An unexpected error occurred.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">AI Idea Refinement</h1>
        <p className="text-muted-foreground mt-1">
          Get AI-powered feedback to strengthen your social venture concept.
        </p>
      </div>

      <Card>
        <CardContent className="p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="ideaDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Idea Description</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Describe your social venture idea in detail. What is it? How does it work?"
                        rows={5}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="targetAudience"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Target Audience</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Who are you trying to help or serve?"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="problemStatement"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Problem Statement</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="What specific social or environmental problem are you solving?"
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
                    Analyzing...
                  </>
                ) : (
                  'Refine My Idea'
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {result && (
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold tracking-tight">Analysis Results</h2>
          <Card>
            <CardHeader className="flex flex-row items-center gap-4">
              <Lightbulb className="w-8 h-8 text-primary" />
              <CardTitle>Suggestions for Improvement</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="whitespace-pre-wrap">{result.suggestions}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center gap-4">
              <AlertTriangle className="w-8 h-8 text-destructive" />
              <CardTitle>Potential Problems</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="whitespace-pre-wrap">{result.potentialProblems}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center gap-4">
              <Book className="w-8 h-8 text-primary" />
              <CardTitle>Helpful Resources</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="whitespace-pre-wrap">{result.resources}</p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
