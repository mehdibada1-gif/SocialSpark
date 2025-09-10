
import * as admin from 'firebase-admin';

// This guard prevents the Admin SDK from being imported on the client.
if (typeof window !== 'undefined') {
  throw new Error('Firebase Admin SDK should not be imported on the client.');
}

let app: admin.app.App;

/**
 * Initializes and returns the Firebase Admin App instance using a singleton pattern.
 * This ensures the app is initialized only once, making it safe for serverless environments.
 */
export function getAdminApp(): admin.app.App {
  if (app) {
    return app;
  }

  // Check if the app is already initialized (e.g., by another function or in a previous invocation).
  if (admin.apps.length > 0) {
    app = admin.app();
    return app;
  }

  const serviceAccount = {
    projectId: process.env.FIREBASE_PROJECT_ID,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    // The private key needs to have its newlines restored from the environment variable.
    privateKey: (process.env.FIREBASE_PRIVATE_KEY || '').replace(/\\n/g, '\n'),
  };
  
  // Ensure all credentials are present before attempting to initialize.
  if (!serviceAccount.projectId || !serviceAccount.clientEmail || !serviceAccount.privateKey) {
     // Throw a descriptive error if credentials are not configured.
    throw new Error('Firebase Admin SDK service account credentials are not fully configured in environment variables.');
  }
  
  try {
    app = admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
  } catch (error: any) {
    // If initialization fails because the app already exists, return the existing app.
    if (error.code === 'app/duplicate-app') {
      app = admin.app();
      return app;
    }
    // Re-throw other initialization errors.
    throw error;
  }

  return app;
}

/**
 * Returns the Firestore database instance from the initialized Admin App.
 */
export function adminDb(): admin.firestore.Firestore {
  return getAdminApp().firestore();
};
