// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
export const firebaseConfig = {
    apiKey: "put_your_credentials",
    authDomain: "put_your_credentials",
    projectId: "put_your_credentials",
    storageBucket: "put_your_credentials",
    messagingSenderId: "put_your_credentials",
    appId: "put_your_credentials"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
