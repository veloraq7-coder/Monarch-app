// src/firebase/config.js
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDyx7vR0wLY0-RUwBYEmypt15vqxlVXXds",
  authDomain: "monarch-dev-6ea9c.firebaseapp.com",
  projectId: "monarch-dev-6ea9c",
  storageBucket: "monarch-dev-6ea9c.firebasestorage.app",
  messagingSenderId: "83464544091",
  appId: "1:83464544091:web:a073d59451d3166d28447e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
