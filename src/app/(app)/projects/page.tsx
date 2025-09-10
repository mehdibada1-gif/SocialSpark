
'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { PlusCircle, Loader2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { getProjects } from './actions';
import { useAuth } from '@/hooks/use-auth';
import { useToast } from '@/hooks/use-toast';

type Project = {
    id: string;
    title: string;
    description: string;
    stage: string;
    progress: number;
    imageUrl: string;
    imageHint?: string;
};

export default function ProjectsPage() {
    const { user } = useAuth();
    const { toast } = useToast();
    const [projects, setProjects] = useState<Project[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function fetchProjects() {
            if (!user) {
              setIsLoading(false);
              return;
            };
            setIsLoading(true);
            try {
                const userProjects = await getProjects(user.uid);
                setProjects(userProjects as Project[]);
            } catch (error) {
                toast({
                    variant: 'destructive',
                    title: 'Error fetching projects',
                    description: 'Could not load your projects.'
                })
            } finally {
                setIsLoading(false);
            }
        }

        if (user) {
          fetchProjects();
        } else {
          setIsLoading(false);
        }

    }, [user, toast]);


  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Projects</h1>
          <p className="text-muted-foreground mt-1">
            Track your social ventures from idea to launch.
          </p>
        </div>
        <Button asChild>
          <Link href="/projects/new">
            <PlusCircle className="mr-2 h-4 w-4" />
            New Project
          </Link>
        </Button>
      </div>
      
      {isLoading && (
        <div className="flex justify-center items-center h-48">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      )}

      {!isLoading && projects.length === 0 && (
          <Card className="text-center py-12">
              <CardContent>
                  <h3 className="text-xl font-semibold">No Projects Yet</h3>
                  <p className="text-muted-foreground mt-2 mb-4">Click "New Project" to get started.</p>
                   <Button asChild>
                      <Link href="/projects/new">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        New Project
                      </Link>
                    </Button>
              </CardContent>
          </Card>
      )}

      {!isLoading && projects.length > 0 && (
        <div className="grid gap-6">
            {projects.map((project) => (
            <Card key={project.id} className="overflow-hidden flex flex-col">
                <div className="relative h-48 w-full">
                <Image
                    src={project.imageUrl || 'https://picsum.photos/600/400'}
                    alt={project.title}
                    fill
                    className="object-cover"
                    data-ai-hint={project.imageHint || 'project image'}
                />
                </div>
                <CardHeader>
                <div className="flex justify-between items-start">
                    <CardTitle>{project.title}</CardTitle>
                    <Badge variant="outline">{project.stage}</Badge>
                </div>
                <CardDescription className="pt-2">{project.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                <div className="space-y-2">
                    <div className="flex justify-between text-sm text-muted-foreground">
                        <span>Progress</span>
                        <span>{project.progress}%</span>
                    </div>
                    <Progress value={project.progress} />
                </div>
                </CardContent>
                <CardFooter>
                <Button variant="secondary" className="w-full">View Project</Button>
                </CardFooter>
            </Card>
            ))}
        </div>
      )}
    </div>
  );
}
