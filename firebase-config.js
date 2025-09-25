// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAgCXuh_Hf_TmTSByFPI0K2vGZ4AhultuE",
  authDomain: "texxon-cheats.firebaseapp.com",
  databaseURL: "https://texxon-cheats-default-rtdb.firebaseio.com",
  projectId: "texxon-cheats",
  storageBucket: "texxon-cheats.firebasestorage.app",
  messagingSenderId: "325770975377",
  appId: "1:325770975377:web:b297bf888792cb45c80730",
  measurementId: "G-DDDTGL7DRD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };