
'use server';

import { z } from 'zod';
import { adminDb } from '@/lib/firebase-admin';
import { revalidatePath } from 'next/cache';

const MentorSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  title: z.string().min(5, 'Title must be at least 5 characters long.'),
  bio: z.string().min(20, 'Bio must be at least 20 characters long.'),
  skills: z.array(z.string()).min(1, 'Please list at least one skill.'),
  avatar: z.string().url(),
  userId: z.string(),
});

export async function createMentorAction(values: z.infer<typeof MentorSchema>) {
    const parsed = MentorSchema.safeParse(values);
    if (!parsed.success) {
        throw new Error('Invalid input.');
    }

    try {
        await adminDb().collection('mentors').add({
            ...parsed.data,
            createdAt: new Date().toISOString(),
        });
        revalidatePath('/mentors');
    } catch (error) {
        console.error('Error creating mentor:', error);
        throw new Error('Failed to create mentor in the database.');
    }
}

export async function getMentors() {
    try {
        const mentorsSnapshot = await adminDb().collection('mentors').orderBy('createdAt', 'desc').get();
        
        return mentorsSnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
        }));

    } catch (error) {
        console.error("Error fetching mentors:", error);
        throw new Error("Failed to fetch mentors from the database.");
    }
}
