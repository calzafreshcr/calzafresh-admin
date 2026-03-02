import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAX5wiCh_1MULhbJG80dokGY4VU5gIsgIe",
  authDomain: "calzafresh-admin.firebaseapp.com",
  projectId: "calzafresh-admin",
  storageBucket: "calzafresh-admin.firebasestorage.app",
  messagingSenderId: "1059710897448",
  appId: "1:1059710897448:web:94a43c1ed6d3df3c4d41d"
};

const app = initializeApp(firebaseConfig);

// 🔥 Firestore
export const db = getFirestore(app);

export default app;
