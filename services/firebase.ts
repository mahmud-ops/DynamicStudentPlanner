import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getMessaging } from 'firebase/messaging';

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBuUliKNPmJGKplPwCavf0qzHHurmf3X_M",
  authDomain: "smartday-48d38.firebaseapp.com",
  projectId: "smartday-48d38",
  storageBucket: "smartday-48d38.firebasestorage.app",
  messagingSenderId: "859626017515",
  appId: "1:859626017515:android:af5e860c7dbf5c0aeca4ae"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

// Initialize Messaging (for push notifications)
export const messaging = getMessaging(app);

// Export the Firebase app instance
export const firebaseApp = app;
