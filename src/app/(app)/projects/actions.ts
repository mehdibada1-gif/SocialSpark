
'use server';

import { z } from 'zod';
import { adminDb } from '@/lib/firebase-admin';
import { revalidatePath } from 'next/cache';

const ProjectSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters.'),
  description: z.string().min(10, 'Description must be at least 10 characters.'),
  stage: z.string(),
  imageUrl: z.string().url().optional(),
  ownerId: z.string(),
});

export async function createProjectAction(values: z.infer<typeof ProjectSchema>) {
    const parsed = ProjectSchema.safeParse(values);
    if (!parsed.success) {
        throw new Error('Invalid input.');
    }

    try {
        const { ownerId, title } = parsed.data;
        await adminDb().collection('projects').add({
            ...parsed.data,
            imageUrl: parsed.data.imageUrl || `https://picsum.photos/seed/${ownerId}${title}/600/400`,
            progress: 0,
            createdAt: new Date().toISOString(),
        });
        revalidatePath('/projects');
    } catch (error) {
        console.error('Error creating project:', error);
        throw new Error('Failed to create project in the database.');
    }
}

export async function getProjects(userId: string) {
    if (!userId) return [];
    
    try {
        const projectsSnapshot = await adminDb().collection('projects')
            .where('ownerId', '==', userId)
            .orderBy('createdAt', 'desc')
            .get();
        
        return projectsSnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
        }));

    } catch (error) {
        console.error("Error fetching projects:", error);
        throw new Error("Failed to fetch projects from the database.");
    }
}
