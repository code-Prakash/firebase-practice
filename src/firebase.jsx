import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyAPi8karScGc1OXGXWbV9SnuRUS4pNQiRA",
  authDomain: "fir-project-971e3.firebaseapp.com",
  projectId: "fir-project-971e3",
  storageBucket: "fir-project-971e3.firebasestorage.app",
  messagingSenderId: "857414289254",
  appId: "1:857414289254:web:876c188d21283d8578eaa7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app;