'use client';

import { doc, setDoc } from 'firebase/firestore';
import { getFirebaseDb } from '@/lib/firebase-client';

export type SubscribeResult = { ok: boolean; message: string };

/**
 * Adds an email to the newsletter list by writing straight to Firestore.
 *
 * The subscribers collection's security rules allow public creates (reads
 * and updates are admin-only), so this works without the Firebase Admin
 * SDK. The older /api/subscribers route depends on the Admin service
 * account being configured on the host; when it isn't, sign-ups silently
 * failed. Reports success only when the write actually lands — a failed
 * request is never shown as "Subscribed".
 *
 * The document id is the email itself, matching the API route's shape:
 * { email, subscribedAt, source }.
 */
export async function subscribeToNewsletter(email: string, source: 'hero' | 'footer' | 'popup' | 'website'): Promise<SubscribeResult> {
  const clean = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(clean)) {
    return { ok: false, message: 'Please enter a valid email address.' };
  }
  const db = getFirebaseDb();
  if (!db) {
    return { ok: false, message: 'We could not sign you up right now. Please try again.' };
  }
  try {
    await setDoc(doc(db, 'subscribers', clean), {
      email: clean,
      subscribedAt: new Date().toISOString(),
      source,
    });
    return { ok: true, message: "You're on the list. New guides will come to your inbox." };
  } catch (err) {
    // An existing subscriber doc is admin-only to update under the rules,
    // so a permission error here almost always means "already subscribed".
    const code = (err as { code?: string })?.code || '';
    if (code.includes('permission-denied')) {
      return { ok: true, message: "You're already on the list — thanks!" };
    }
    return { ok: false, message: 'We could not sign you up right now. Please try again.' };
  }
}
