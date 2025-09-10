
'use server';

import { getAuthInstance } from '@/lib/firebase';
import { sendPasswordResetEmail } from 'firebase/auth';

export async function sendPasswordResetAction(email: string) {
  try {
    // This action now uses the client-side SDK's send method,
    // which is the intended way to do this from a web app.
    // It must be called from a client component.
    await sendPasswordResetEmail(getAuthInstance(), email);
    return { success: true };
  } catch (error: any) {
    console.error('Error sending password reset email:', error);
    if (error.code === 'auth/user-not-found') {
      throw new Error('No user found with this email address.');
    }
    throw new Error('Failed to send password reset email.');
  }
}
