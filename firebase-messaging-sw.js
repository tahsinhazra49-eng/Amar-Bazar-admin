importScripts("https://www.gstatic.com/firebasejs/10.8.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.8.1/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyATb9iSNj0IKGiyNJvAIRZf2qwdeL6AvMw",
  authDomain: "test-93b32.firebaseapp.com",
  projectId: "test-93b32",
  storageBucket: "test-93b32.firebasestorage.app",
  messagingSenderId: "712531589314",
  appId: "1:712531589314:web:10f52459acce159d92e35b"
});

// notification payload থাকলে Firebase নিজেই ব্যাকগ্রাউন্ডে নোটিফিকেশন দেখায়
firebase.messaging();
