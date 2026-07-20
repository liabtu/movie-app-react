// საჭირო მოდულების იმპორტი Firebase SDK-დან
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// პროექტის კონფიგურაცია
const firebaseConfig = {
  apiKey: "AIzaSyCCM38fsSxr7d3d7M8Ul2NQx87xPGTcy5c",
  authDomain: "moviege-plus.firebaseapp.com",
  projectId: "moviege-plus",
  storageBucket: "moviege-plus.firebasestorage.app",
  messagingSenderId: "41349464116",
  appId: "1:41349464116:web:2aee4b8d9032f963f38a61",
  measurementId: "G-GW2MRTXT8K"
};

// ინიციალიზაცია
const app = initializeApp(firebaseConfig);

// ავტორიზაციისა და მონაცემთა ბაზის სერვისების ექსპორტი
export const auth = getAuth(app);
export const db = getFirestore(app);