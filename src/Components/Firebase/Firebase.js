// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getStorage } from "firebase/storage";
import { getFirestore, collection, getDocs } from "firebase/firestore";

// Your Firebase credentials
const firebaseConfig = {
  apiKey: "AIzaSyBHKwduewzXU96SlUWspiGf2CEeqkOXwyc",
  authDomain: "olxclone-5c00c.firebaseapp.com",
  projectId: "olxclone-5c00c",
  storageBucket: "olxclone-5c00c.firebasestorage.app",
  messagingSenderId: "423468958965",
  appId: "1:423468958965:web:c629a43d46ea9fe24631bc"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Services
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const storage = getStorage(app);
const fireStore = getFirestore(app);
const db = getFirestore(app);

// Example Firestore fetch function
const fetchFromFirestore = async () => {
  try {
    const productsCollection = collection(fireStore, 'products');
    const productSnapshot = await getDocs(productsCollection);
    return productSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));
  } catch (error) {
    console.error("Error fetching products from Firestore:", error);
    return [];
  }
};

export { auth,db, provider, storage, fireStore, fetchFromFirestore,firebaseConfig };
