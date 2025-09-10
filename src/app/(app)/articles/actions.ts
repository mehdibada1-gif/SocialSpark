
'use server';

import { z } from 'zod';
import Parser from 'rss-parser';

const ArticleSchema = z.object({
  title: z.string(),
  link: z.string().url(),
  description: z.string(),
  pubDate: z.string(),
  creator: z.string(),
});

export type Article = z.infer<typeof ArticleSchema>;

const parser = new Parser();

export async function getArticlesAction(): Promise<Article[]> {
  try {
    // This is the default feed. You can replace this URL with another RSS feed.
    const RSS_URL = 'https://rss.nytimes.com/services/xml/rss/nyt/HomePage.xml';
    
    const feed = await parser.parseURL(RSS_URL);

    if (!feed.items) {
      return [];
    }

    const articles: Article[] = feed.items
      .map(item => {
        try {
          const article = {
            title: item.title || 'No title',
            link: item.link || '',
            description: item.contentSnippet || item.content || 'No description available.',
            pubDate: item.pubDate ? new Date(item.pubDate).toLocaleDateString() : 'N/A',
            creator: item.creator || 'Unknown Author',
          };
          
          if (!article.link || !z.string().url().safeParse(article.link).success) {
            return null;
          }

          article.description = article.description.replace(/<[^>]*>?/gm, '');

          return ArticleSchema.parse(article);
        } catch (e) {
          console.error("Failed to parse an article item:", item.title, e);
          return null;
        }
      })
      .filter((article): article is Article => article !== null);
      
    return articles;

  } catch (error) {
    console.error("Error fetching or parsing RSS feed:", error);
    throw new Error("Could not fetch articles. Please check the RSS feed URL and format.");
  }
}
