import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getFunctions } from 'firebase/functions';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'demo-api-key',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'demo.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'demo-project',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'demo-project.appspot.com',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '123456789',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || 'demo-app-id',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const functions = getFunctions(app);

// Initialize Google Auth Provider
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  prompt: 'select_account'
});

// Enable emulators in development
if (import.meta.env.DEV && !import.meta.env.VITE_USE_PRODUCTION) {
  try {
    // Connect to emulators
    import('firebase/auth').then(({ connectAuthEmulator }) => {
      try {
        connectAuthEmulator(auth, 'http://localhost:9099', { disableWarnings: true });
      } catch (e) {
        console.log('Auth emulator already connected');
      }
    });

    import('firebase/firestore').then(({ connectFirestoreEmulator }) => {
      try {
        connectFirestoreEmulator(db, 'localhost', 8080);
      } catch (e) {
        console.log('Firestore emulator already connected');
      }
    });

    import('firebase/storage').then(({ connectStorageEmulator }) => {
      try {
        connectStorageEmulator(storage, 'localhost', 9199);
      } catch (e) {
        console.log('Storage emulator already connected');
      }
    });

    import('firebase/functions').then(({ connectFunctionsEmulator }) => {
      try {
        connectFunctionsEmulator(functions, 'localhost', 5001);
      } catch (e) {
        console.log('Functions emulator already connected');
      }
    });

    console.log('🔧 Using Firebase Emulators');
  } catch (error) {
    console.error('Error connecting to emulators:', error);
  }
}

export default app;
