import { initializeApp, getApps, FirebaseApp } from "firebase/app";
import { getPerformance, FirebasePerformance } from "firebase/performance";
import { getAnalytics, isSupported, Analytics } from "firebase/analytics";

// --- IMPORTANT ---
// The following configuration is a placeholder.
// You must replace it with your own Firebase project's configuration
// to enable Firebase services in your application.
// You can find your configuration in the Firebase console:
// Project settings > General > Your apps > Firebase SDK snippet > Config
const firebaseConfig = {
  apiKey: "AIzaSy...your-api-key",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "your-sender-id",
  appId: "your-app-id",
  measurementId: "G-your-measurement-id"
};

// Initialize Firebase
let app: FirebaseApp;
const apps = getApps();
if (!apps.length) {
  app = initializeApp(firebaseConfig);
} else {
  app = apps[0];
}

let perf: FirebasePerformance | undefined;
let analytics: Analytics | undefined;

if (typeof window !== 'undefined') {
  // These services are only available in the browser
  perf = getPerformance(app);
  
  isSupported().then((supported) => {
    if (supported) {
      // Crashlytics data is sent via Google Analytics
      analytics = getAnalytics(app);
    }
  });
}

export { app, perf, analytics };
