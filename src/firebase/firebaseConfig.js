import { initializeApp } from "firebase/app";

const firebaseConfig = {
  // Firebase configuration
   apiKey: "AIzaSyDQAniLPM3hpnclww1ELZKAxGQCDF057oU",
  authDomain: "chat-app-3c6b7.firebaseapp.com",
  projectId: "chat-app-3c6b7",
  storageBucket: "chat-app-3c6b7.firebasestorage.app",
  messagingSenderId: "730041075399",
  appId: "1:730041075399:web:bdcc7b6577871352fa20e2",
  measurementId: "G-W4YW0WX7L8"
};

const app = initializeApp(firebaseConfig);

export default app;

//!initializeApp(firebaseConfig);---means-->Connect my React application to this Firebase project.