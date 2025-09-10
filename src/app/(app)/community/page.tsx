
'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { ThumbsUp, MessageSquare, Loader2 } from 'lucide-react';
import Image from 'next/image';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form';
import { createPostAction, getPosts, toggleLikeAction, addCommentAction, getComments, getLikedPostsForUser } from './actions';
import { useEffect, useState, useTransition, useCallback } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/use-auth';
import {
  Collapsible,
  CollapsibleContent,
} from '@/components/ui/collapsible';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

const postFormSchema = z.object({
  content: z.string().min(5, 'Post must be at least 5 characters.'),
});

const commentFormSchema = z.object({
  content: z.string().min(1, 'Comment cannot be empty.'),
});

type Post = {
  id: string;
  author: string;
  avatar: string;
  handle: string;
  time: string;
  content: string;
  likes: number;
  comments: number;
  image?: string;
  imageHint?: string;
  hasLiked?: boolean;
};

type Comment = {
  id: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  time: string;
}

function NewPostForm({ onPostCreated }: { onPostCreated: () => void }) {
  const { toast } = useToast();
  const { user } = useAuth();
  const form = useForm<z.infer<typeof postFormSchema>>({
    resolver: zodResolver(postFormSchema),
    defaultValues: { content: '' },
  });
  const { isSubmitting } = form.formState;

  async function onSubmit(values: z.infer<typeof postFormSchema>) {
    if (!user) {
      toast({ variant: 'destructive', title: 'You must be logged in to post.' });
      return;
    }
    try {
      await createPostAction({ 
        ...values,
        authorId: user.uid,
        authorName: user.displayName || 'Anonymous',
        authorAvatar: user.photoURL || undefined,
      });
      form.reset();
      onPostCreated();
      toast({ title: 'Success!', description: 'Your post has been created.' });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error creating post',
        description: error instanceof Error ? error.message : 'An unknown error occurred.',
      });
    }
  }

  return (
    <Card className="mb-6">
      <CardContent className="p-4">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex gap-4">
            <Avatar>
              <AvatarImage
                src={user?.photoURL || `https://picsum.photos/seed/${user?.uid}/100/100`}
                alt="Your avatar"
              />
              <AvatarFallback>{user?.displayName?.charAt(0) || 'U'}</AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-2">
              <FormField
                control={form.control}
                name="content"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Textarea placeholder="Share an idea or ask a question..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex justify-end">
                <Button type="submit" disabled={isSubmitting || !user}>
                  {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Post
                </Button>
              </div>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

function PostCard({ post, onUpdate }: { post: Post, onUpdate: () => void }) {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [comments, setComments] = useState<Comment[]>([]);
  const [showComments, setShowComments] = useState(false);
  const [isLoadingComments, setIsLoadingComments] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);


  const form = useForm<z.infer<typeof commentFormSchema>>({
    resolver: zodResolver(commentFormSchema),
    defaultValues: { content: '' },
  });

  const handleLike = () => {
    if (!user) return;
    startTransition(async () => {
      try {
        await toggleLikeAction(post.id, user.uid);
        onUpdate();
      } catch (error) {
        toast({ variant: 'destructive', title: 'Error', description: 'Failed to like post.'});
      }
    });
  };
  
  const fetchComments = useCallback(async () => {
    setIsLoadingComments(true);
    try {
      const fetchedComments = await getComments(post.id);
      setComments(fetchedComments as Comment[]);
      if (!showComments) {
          setShowComments(true);
      }
    } catch (error) {
      toast({ variant: 'destructive', title: 'Error', description: 'Failed to fetch comments.'});
    } finally {
      setIsLoadingComments(false);
    }
  }, [post.id, toast, showComments]);

  const toggleComments = () => {
      if(showComments) {
          setShowComments(false);
      } else {
          fetchComments();
      }
  }


  async function onCommentSubmit(values: z.infer<typeof commentFormSchema>) {
    if (!user) return;
    startTransition(async () => {
      try {
        await addCommentAction({
          ...values,
          postId: post.id,
          authorId: user.uid,
          authorName: user.displayName || 'Anonymous',
          authorAvatar: user.photoURL || undefined,
        });
        form.reset();
        await fetchComments();
        onUpdate();
      } catch(e) {
        toast({ variant: 'destructive', title: 'Error', description: 'Failed to add comment.'});
      }
    });
  }

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex gap-4">
          <Avatar>
            <AvatarImage src={post.avatar} alt={post.author} data-ai-hint="person face" />
            <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="font-semibold">{post.author}</span>
              <span className="text-sm text-muted-foreground">{post.handle}</span>
              <span className="text-sm text-muted-foreground">·</span>
              <span className="text-sm text-muted-foreground">
                {isClient ? post.time : '...'}
              </span>
            </div>
            <p className="mt-2 text-foreground/90">{post.content}</p>
            {post.image && (
              <div className="mt-4 rounded-lg overflow-hidden border">
                <Image
                  src={post.image}
                  alt="Post image"
                  width={600}
                  height={400}
                  className="object-cover"
                  data-ai-hint={post.imageHint}
                />
              </div>
            )}
            <div className="mt-4 flex justify-between text-muted-foreground">
              <Button
                variant="ghost"
                size="sm"
                className="flex items-center gap-2"
                onClick={handleLike}
                disabled={!user || isPending}
              >
                <ThumbsUp className={cn("h-4 w-4", post.hasLiked && "fill-current text-primary")} />
                <span>{post.likes}</span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="flex items-center gap-2"
                onClick={toggleComments}
              >
                <MessageSquare className="h-4 w-4" />
                <span>{post.comments}</span>
              </Button>
            </div>

            <Collapsible open={showComments} onOpenChange={setShowComments}>
              <CollapsibleContent className="mt-4 space-y-4">
                {isLoadingComments ? <Loader2 className="h-5 w-5 animate-spin"/> : (
                  <>
                  {comments.map(comment => (
                    <div key={comment.id} className="flex gap-3">
                        <Avatar className="h-8 w-8">
                            <AvatarImage src={comment.authorAvatar} alt={comment.authorName} />
                            <AvatarFallback>{comment.authorName.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 text-sm bg-secondary p-3 rounded-lg">
                            <div className="flex items-baseline gap-2">
                                <span className="font-semibold">{comment.authorName}</span>
                                <span className="text-xs text-muted-foreground">{comment.time}</span>
                            </div>
                            <p className="mt-1">{comment.content}</p>
                        </div>
                    </div>
                  ))}
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onCommentSubmit)} className="flex gap-3 items-start">
                      <Avatar>
                        <AvatarImage src={user?.photoURL || `https://picsum.photos/seed/${user?.uid}/100/100`} />
                        <AvatarFallback>{user?.displayName?.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 space-y-2">
                        <FormField
                          control={form.control}
                          name="content"
                          render={({ field }) => (
                            <FormItem>
                              <FormControl>
                                <Input placeholder="Write a comment..." {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      <Button type="submit" size="sm" disabled={!user || isPending}>
                        {isPending ? <Loader2 className="h-4 w-4 animate-spin"/> : "Comment"}
                      </Button>
                    </form>
                  </Form>
                  </>
                )}
              </CollapsibleContent>
            </Collapsible>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}


export default function CommunityPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();
  const { user } = useAuth();

  const fetchPosts = useCallback(async () => {
    setIsLoading(true);
    try {
      const fetchedPosts = await getPosts();
      
      if (user) {
        const likedPostIds = await getLikedPostsForUser(user.uid);
        const postsWithLikes = fetchedPosts.map(post => ({
            ...post,
            hasLiked: likedPostIds.has(post.id),
        }));
        setPosts(postsWithLikes as Post[]);
      } else {
        setPosts(fetchedPosts as Post[]);
      }

    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error fetching posts',
        description: 'Could not load posts from the database.',
      });
    } finally {
      setIsLoading(false);
    }
  }, [user, toast]);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold tracking-tight mb-6">
        Community Board
      </h1>

      {user && <NewPostForm onPostCreated={fetchPosts} />}
      
      {isLoading && (
        <div className="flex justify-center items-center h-48">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      )}

      {!isLoading && (
        <div className="space-y-6">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} onUpdate={fetchPosts} />
          ))}
        </div>
      )}
    </div>
  );
}
