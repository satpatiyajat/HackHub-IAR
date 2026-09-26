import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const rawConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

export const isFirebaseConfigured = Boolean(
  rawConfig.apiKey &&
  rawConfig.apiKey !== 'YOUR_API_KEY' &&
  rawConfig.projectId &&
  rawConfig.projectId !== 'YOUR_PROJECT_ID'
);

// Fallback config to prevent crash during initial setup and build
const effectiveConfig = isFirebaseConfigured
  ? rawConfig
  : {
      apiKey: "AIzaSyDummyKeyForBuildOnly123456789",
      authDomain: "hackhub-iar.firebaseapp.com",
      projectId: "hackhub-iar",
      storageBucket: "hackhub-iar.appspot.com",
      messagingSenderId: "1234567890",
      appId: "1:1234567890:web:abcdef123456"
    };

export const app = getApps().length > 0 ? getApp() : initializeApp(effectiveConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export const googleProvider = new GoogleAuthProvider();
// University domain restriction parameter for Google Workspace SSO
googleProvider.setCustomParameters({
  hd: 'iar.ac.in',
  prompt: 'select_account'
});
