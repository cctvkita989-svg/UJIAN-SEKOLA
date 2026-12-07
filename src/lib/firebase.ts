import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { initializeFirestore, getFirestore, doc, getDocFromServer, setLogLevel } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);

// Prevent @firebase/firestore's internal OnlineStateTracker from emitting console.error
// on transient offline/Watch reconnect blips in an offline-capable CBT environment.
// Explicit application-level Firestore errors are still surfaced via handleFirestoreError.
setLogLevel('silent');

// Use initializeFirestore with experimentalAutoDetectLongPolling (must NOT be combined with
// experimentalForceLongPolling, which throws INVALID_ARGUMENT in Firestore SDK v13)
// so Firestore uses modern streaming transport and only falls back to long-polling behind buffering proxies.
let firestoreDb;
try {
  firestoreDb = initializeFirestore(
    app,
    typeof window !== 'undefined'
      ? {
          experimentalAutoDetectLongPolling: true,
        }
      : {},
    firebaseConfig.firestoreDatabaseId || undefined
  );
} catch (err) {
  console.warn('[Firebase] initializeFirestore fallback:', err);
  firestoreDb = firebaseConfig.firestoreDatabaseId
    ? getFirestore(app, firebaseConfig.firestoreDatabaseId)
    : getFirestore(app);
}

export const db = firestoreDb;

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Test connection on boot as required by skill guidelines
export async function testFirestoreConnection(): Promise<boolean> {
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return false;
  }
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    console.log('[Firebase] Connected to Firestore successfully.');
    return true;
  } catch (error) {
    if (
      error instanceof Error &&
      (error.message.includes('the client is offline') ||
        error.message.includes('unavailable'))
    ) {
      console.warn('[Firebase] Client is offline or database temporarily unavailable.');
    }
    return false;
  }
}

// Run test connection at most once per day per browser to avoid 800+ extra server reads per session
try {
  if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
    const todayKey = new Date().toISOString().slice(0, 10);
    if (localStorage.getItem('educbt_fs_ping_date') !== todayKey) {
      localStorage.setItem('educbt_fs_ping_date', todayKey);
      testFirestoreConnection().catch(() => {});
    }
  }
} catch {}

