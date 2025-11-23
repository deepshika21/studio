import { initializeApp, getApps, FirebaseApp } from "firebase/app";
import { getPerformance, FirebasePerformance } from "firebase/performance";
import { getAnalytics, isSupported, Analytics } from "firebase/analytics";

const firebaseConfig = {
  "projectId": "studio-4986765876-8a500",
  "appId": "1:454450987034:web:b863a3e01df38566d191a3",
  "apiKey": "AIzaSyCqHcJ4jpcDZz5mwvoi1zHDJSKkCXh-kGI",
  "authDomain": "studio-4986765876-8a500.firebaseapp.com",
  "storageBucket": "studio-4986765876-8a500.appspot.com",
  "messagingSenderId": "454450987034"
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
