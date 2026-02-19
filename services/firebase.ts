import { initializeApp } from 'firebase/app';

// Placeholder Firebase configuration
const firebaseConfig = {
    apiKey: "PLACEHOLDER_API_KEY",
    authDomain: "placeholder-project.firebaseapp.com",
    projectId: "placeholder-project",
    storageBucket: "placeholder-project.appspot.com",
    messagingSenderId: "1234567890",
    appId: "1:1234567890:web:abcdef123456"
};

// Initialize Firebase
export const firebaseApp = initializeApp(firebaseConfig);

console.log('Firebase initialized with placeholder config');
