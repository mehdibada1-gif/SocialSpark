
'use client';

import { useAuth } from '@/hooks/use-auth';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  ArrowRight,
  BookOpen,
  FolderKanban,
  Lightbulb,
  MessageSquare,
  Users,
  Newspaper,
} from 'lucide-react';
import Link from 'next/link';
import { Loader2 } from 'lucide-react';

export default function Dashboard() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex justify-center items-center h-full">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold tracking-tighter">
          Welcome, {user?.displayName || 'SocialPreneur'}!
        </h1>
        <p className="text-muted-foreground">
          Your journey to becoming a social entrepreneur starts here.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle>AI Idea Refinement</CardTitle>
            <CardDescription>
              Get AI-powered feedback to strengthen your social venture concept.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-grow flex items-end">
            <Button asChild variant="secondary" className="w-full">
              <Link href="/idea-refinement">
                Refine My Idea <Lightbulb className="ml-2" />
              </Link>
            </Button>
          </CardContent>
        </Card>
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle>AI Pitch Review</CardTitle>
            <CardDescription>
              Let our AI analyze your pitch and provide actionable suggestions.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-grow flex items-end">
            <Button asChild variant="secondary" className="w-full">
              <Link href="/pitch-review">
                Review My Pitch <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Mentors</CardTitle>
              <Users className="h-6 w-6 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <Button asChild variant="outline" className="w-full">
              <Link href="/mentors">Find a Mentor</Link>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Community</CardTitle>
              <MessageSquare className="h-6 w-6 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <Button asChild variant="outline" className="w-full">
              <Link href="/community">Join Discussion</Link>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Projects</CardTitle>
              <FolderKanban className="h-6 w-6 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <Button asChild variant="outline" className="w-full">
              <Link href="/projects">My Projects</Link>
            </Button>
          </CardContent>
        </Card>
         <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Learning</CardTitle>
              <BookOpen className="h-6 w-6 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <Button asChild variant="outline" className="w-full">
              <Link href="/learn">Start Learning</Link>
            </Button>
          </CardContent>
        </Card>
         <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Articles</CardTitle>
              <Newspaper className="h-6 w-6 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <Button asChild variant="outline" className="w-full">
              <Link href="/articles">Read Articles</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
