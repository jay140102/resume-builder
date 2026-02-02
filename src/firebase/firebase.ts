import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Firebase configuration from google-services.json
const firebaseConfig = {
    apiKey: 'AIzaSyD3_cB6fAwPbK-5rAfKNnNvFxbj1hc8NLY',
    authDomain: 'resume-builder-64827.firebaseapp.com',
    projectId: 'resume-builder-64827',
    storageBucket: 'resume-builder-64827.firebasestorage.app',
    messagingSenderId: '772606108281',
    appId: '1:772606108281:android:a0393bcb428b80c8406aa8',
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

// Initialize services
export const auth = getAuth(app);
export const firestore = getFirestore(app);
export const storage = getStorage(app);
