// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged } from "firebase/auth";
import { getFirestore, doc, setDoc } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    // apiKey: "AIzaSyBcEw0b3PMOmeFy7miOAs5fnqVi0zgZKf4",
    // authDomain: "react-assignment-smit.firebaseapp.com",
    // projectId: "react-assignment-smit",
    // storageBucket: "react-assignment-smit.firebasestorage.app",
    // messagingSenderId: "248907976277",
    // appId: "1:248907976277:web:dcb818c30b6ab2c0370edc",
    // measurementId: "G-K1LKG7MK4T"
    apiKey: "AIzaSyBcEw0b3PMOmeFy7miOAs5fnqVi0zgZKf4",
    authDomain: "react-assignment-smit.firebaseapp.com",
    projectId: "react-assignment-smit",
    storageBucket: "react-assignment-smit.firebasestorage.app",
    messagingSenderId: "248907976277",
    appId: "1:248907976277:web:dcb818c30b6ab2c0370edc",
    measurementId: "G-K1LKG7MK4T"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, getFirestore, doc, setDoc }