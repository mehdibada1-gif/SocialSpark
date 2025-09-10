
'use server';

import { z } from 'zod';
import { getAuth } from 'firebase-admin/auth';
import { getAdminApp } from '@/lib/firebase-admin';
import { revalidatePath } from 'next/cache';

const UpdateProfileSchema = z.object({
  displayName: z.string().min(2, 'Name must be at least 2 characters.'),
  uid: z.string()
});

export async function updateProfileAction(
  values: z.infer<typeof UpdateProfileSchema>
) {

  const parsed = UpdateProfileSchema.safeParse(values);
  if (!parsed.success) {
    throw new Error('Invalid input.');
  }

  const { uid, displayName } = parsed.data;

  try {
    await getAuth(getAdminApp()).updateUser(uid, {
      displayName: displayName,
    });
    revalidatePath('/profile');
    return { success: true };
  } catch (error) {
    console.error('Error updating profile:', error);
    throw new Error('Failed to update profile.');
  }
}
