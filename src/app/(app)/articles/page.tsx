
'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, ExternalLink, Rss } from 'lucide-react';
import { getArticlesAction, type Article } from './actions';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function ArticlesPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    async function fetchArticles() {
      setIsLoading(true);
      setError(null);
      try {
        const fetchedArticles = await getArticlesAction();
        setArticles(fetchedArticles);
      } catch (e: any) {
        setError(e.message);
        toast({
          variant: 'destructive',
          title: 'Error fetching articles',
          description: e.message || 'An unknown error occurred.',
        });
      } finally {
        setIsLoading(false);
      }
    }

    fetchArticles();
  }, [toast]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Latest Articles</h1>
        <p className="text-muted-foreground mt-1">
          Stay up-to-date with the latest news and insights.
        </p>
      </div>

      {isLoading && (
        <div className="flex justify-center items-center h-48">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      )}

      {error && (
        <Alert variant="destructive">
          <Rss className="h-4 w-4" />
          <AlertTitle>Failed to Load Feed</AlertTitle>
          <AlertDescription>
            <p>{error}</p>
            <p className="mt-2 text-xs">Please ensure the RSS feed URL in `src/app/(app)/articles/actions.ts` is correct.</p>
          </AlertDescription>
        </Alert>
      )}

      {!isLoading && !error && (
        <div className="space-y-6">
          {articles.map((article, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle>{article.title}</CardTitle>
                <CardDescription>
                  By {article.creator} on {article.pubDate}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground line-clamp-3">{article.description}</p>
              </CardContent>
              <div className="p-6 pt-0">
                 <Button asChild variant="secondary" className="w-full">
                  <a href={article.link} target="_blank" rel="noopener noreferrer">
                    Read Full Article
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
