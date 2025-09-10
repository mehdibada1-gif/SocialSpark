
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen } from 'lucide-react';

const learningModules = [
  {
    title: 'Introduction to Social Entrepreneurship',
    description: 'Understand the fundamentals of creating a venture for social good.',
  },
  {
    title: 'Identifying a Social Problem',
    description: 'Learn how to find and validate a problem that needs solving.',
  },
  {
    title: 'Developing Your Business Model',
    description: 'From non-profit to for-profit models, find what fits your mission.',
  },
  {
    title: 'Measuring Your Impact',
    description: 'Learn the key metrics and methods to track your social impact.',
  },
  {
    title: 'Funding Your Social Venture',
    description: 'Explore grants, impact investing, and other funding sources.',
  },
  {
    title: 'Marketing and Storytelling',
    description: 'Craft a compelling narrative to attract supporters and customers.',
  },
];

export default function LearnPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Learning Modules</h1>
        <p className="text-muted-foreground mt-1">
          Your journey to becoming a social entrepreneur starts here.
        </p>
      </div>

      <div className="space-y-6">
        {learningModules.map((module, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center gap-4">
               <BookOpen className="w-8 h-8 text-primary" />
               <CardTitle>{module.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{module.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
