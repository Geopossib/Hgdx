// ====================== FIREBASE CONFIG ======================
// REPLACE WITH YOUR OWN VALUES
const firebaseConfig = {
    apiKey:            "AIzaSyxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
    authDomain:        "your-project.firebaseapp.com",
    projectId:         "your-project",
    storageBucket:     "your-project.appspot.com",
    messagingSenderId: "123456789",
    appId:             "1:123456789:web:xxxxxxxxxxxxxxxx"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

const auth     = firebase.auth();
const db       = firebase.firestore();
const storage  = firebase.storage();

// Admin email — change this!
const ADMIN_EMAIL = "admin@gdxtechbuild.com";

// Make them globally accessible
window.auth    = auth;
window.db      = db;
window.storage = storage;
window.ADMIN_EMAIL = ADMIN_EMAIL;