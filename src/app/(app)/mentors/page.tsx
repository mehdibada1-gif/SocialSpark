
'use client';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Loader2, Search } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { getMentors } from './actions';
import { useToast } from '@/hooks/use-toast';

type Mentor = {
  id: string;
  name: string;
  title: string;
  avatar: string;
  bio: string;
  skills: string[];
  imageHint?: string;
};

export default function MentorsPage() {
  const { toast } = useToast();
  const [mentors, setMentors] = useState<Mentor[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchMentors() {
      setIsLoading(true);
      try {
        const fetchedMentors = await getMentors();
        setMentors(fetchedMentors as Mentor[]);
      } catch (error) {
        toast({
            variant: 'destructive',
            title: 'Error fetching mentors',
            description: 'Could not load mentors from the database.'
        })
      } finally {
        setIsLoading(false);
      }
    }
    fetchMentors();
  }, [toast]);


  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Find a Mentor</h1>
          <p className="text-muted-foreground mt-1">
            Connect with experienced social entrepreneurs for guidance.
          </p>
        </div>
        <Button asChild>
          <Link href="/mentors/new">Become a Mentor</Link>
        </Button>
      </div>

      <div className="relative w-full max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input placeholder="Search by name, skill, or industry..." className="pl-10" />
      </div>
      
      {isLoading && (
        <div className="flex justify-center items-center h-48">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      )}

      {!isLoading && mentors.length === 0 && (
          <Card className="text-center py-12">
              <CardContent>
                  <h3 className="text-xl font-semibold">No Mentors Yet</h3>
                  <p className="text-muted-foreground mt-2 mb-4">Be the first one to become a mentor!</p>
                   <Button asChild>
                      <Link href="/mentors/new">
                        Become a Mentor
                      </Link>
                    </Button>
              </CardContent>
          </Card>
      )}

      {!isLoading && mentors.length > 0 && (
        <div className="grid gap-6">
            {mentors.map((mentor) => (
            <Card key={mentor.id} className="flex flex-col">
                <CardHeader className="items-center text-center">
                <Avatar className="w-24 h-24 mb-4">
                    <AvatarImage src={mentor.avatar} alt={mentor.name} data-ai-hint={mentor.imageHint} />
                    <AvatarFallback>{mentor.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <CardTitle>{mentor.name}</CardTitle>
                <CardDescription>{mentor.title}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow text-center">
                <p className="text-sm text-muted-foreground mb-4">{mentor.bio}</p>
                <div className="flex flex-wrap justify-center gap-2">
                    {mentor.skills.map((skill) => (
                    <Badge key={skill} variant="secondary">{skill}</Badge>
                    ))}
                </div>
                </CardContent>
                <CardFooter>
                <Button className="w-full">Connect</Button>
                </CardFooter>
            </Card>
            ))}
        </div>
      )}
    </div>
  );
}
