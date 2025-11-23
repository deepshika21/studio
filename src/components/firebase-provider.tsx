"use client";

import { useEffect } from 'react';
// By importing from '@/lib/firebase', we trigger the initialization code.
import { app } from '@/lib/firebase';

export function FirebaseProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // This effect runs on the client after hydration,
    // ensuring Firebase services are ready.
    if (app) {
      console.log("Firebase initialized.");
    }
  }, []);

  return <>{children}</>;
}
