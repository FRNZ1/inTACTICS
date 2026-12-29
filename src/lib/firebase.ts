import { initializeApp, type FirebaseApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithCredential,
  connectAuthEmulator,
  onAuthStateChanged,
  signOut,
  type Auth,
  type User
} from 'firebase/auth';
import {
  getFirestore,
  connectFirestoreEmulator,
  doc,
  deleteDoc,
  getDoc,
  getDocFromServer,
  type Firestore
} from 'firebase/firestore';
import { appStorage } from './appStorage';
import firebaseConfig from '../../firebase-applet-config.json';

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

export const FIREBASE_CONSOLE_AUTH_URL = `https://console.firebase.google.com/project/${firebaseConfig.projectId}/authentication/providers`;
export const FIREBASE_CONSOLE_DB_URL = `https://console.firebase.google.com/project/${firebaseConfig.projectId}/firestore/databases/${firebaseConfig.firestoreDatabaseId}/data`;

/** `vite build --mode emulator`: everything runs against the local Firebase emulators, never the real project. */
const isEmulated = import.meta.env.MODE === 'emulator';

const app: FirebaseApp = initializeApp(isEmulated ? { ...firebaseConfig, projectId: 'demo-intactics' } : firebaseConfig);
export const db: Firestore = isEmulated ? getFirestore(app) : getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth: Auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

if (isEmulated) {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
  connectFirestoreEmulator(db, '127.0.0.1', 8099);
}

/** Google sign-in. The emulator has no Google window, there `localStorage.emulatorUser` names the account. */
export const signInWithGooglePopup = () => {
  if (!isEmulated) return signInWithPopup(auth, googleProvider);
  const name = localStorage.getItem('emulatorUser') || 'tester';
  return signInWithCredential(auth, GoogleAuthProvider.credential(JSON.stringify({ sub: name, email: `${name}@example.com`, email_verified: true })));
};

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      emailVerified: auth.currentUser?.emailVerified,
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

let connectionTested = false;
export async function testConnection(): Promise<boolean> {
  if (connectionTested) return true;
  connectionTested = true;
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    return true;
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration (Firestore client is offline).');
    } else {
      console.warn('Firestore connection probe note:', error instanceof Error ? error.message : error);
    }
    return false;
  }
}

testConnection();

export interface CloudAdminStatus {
  authorized: boolean;
  uid: string | null;
}

/** Fired once it is known whether the connected Google account is the superadmin's. */
export const ADMIN_EVENT = 'intactics-admin';
const REMEMBERED_ADMIN = 'INTACTICS_ADMIN_UID';
const ADMIN_ANSWER_TIME = 8000;
let adminUid: string | null = null;

/**
 * Asks the database, so that neither an address nor a password has to be in this public code.
 * Only the superadmin may delete in `admins`. The entry does not exist, so nothing is ever deleted.
 */
async function askForAdminRights(user: User): Promise<boolean> {
  const refused = 'refused';
  const answer = await Promise.race([
    deleteDoc(doc(db, 'admins', 'rights-check')).then(() => true, error => (error?.code === 'permission-denied' ? refused : null)),
    new Promise<null>(resolve => setTimeout(() => resolve(null), ADMIN_ANSWER_TIME)),
  ]);
  if (answer === true) appStorage.setItem(REMEMBERED_ADMIN, user.uid);
  if (answer === refused && appStorage.getItem(REMEMBERED_ADMIN) === user.uid) appStorage.removeItem(REMEMBERED_ADMIN);
  // Without an answer (offline) the last known one counts. The rules decide about every write anyway.
  return answer === null ? appStorage.getItem(REMEMBERED_ADMIN) === user.uid : answer === true;
}

let lastCheck: { uid: string; result: Promise<boolean> } | null = null;
export async function checkCloudAdminStatus(userOverride?: User | null): Promise<CloudAdminStatus> {
  const user = userOverride !== undefined ? userOverride : auth.currentUser;
  if (!user?.emailVerified) return { authorized: false, uid: user?.uid || null };
  if (lastCheck?.uid !== user.uid) lastCheck = { uid: user.uid, result: askForAdminRights(user) };
  const authorized = await lastCheck.result;
  if (auth.currentUser?.uid === user.uid) {
    const isNew = adminUid !== (authorized ? user.uid : null);
    adminUid = authorized ? user.uid : null;
    if (!authorized) lastCheck = null;
    if (isNew) window.dispatchEvent(new Event(ADMIN_EVENT));
  }
  return { authorized, uid: user.uid };
}
onAuthStateChanged(auth, user => {
  if (user) checkCloudAdminStatus(user);
  else {
    adminUid = null;
    lastCheck = null;
    window.dispatchEvent(new Event(ADMIN_EVENT));
  }
});

export const isQuickAdminWriteReady = (): boolean => Boolean(auth.currentUser && auth.currentUser.uid === adminUid);

export async function verifyCloudAdminWithGoogle(): Promise<{
  success: boolean;
  status: CloudAdminStatus;
  message: string;
}> {
  try {
    const user = isQuickAdminWriteReady() ? auth.currentUser! : (await signInWithGooglePopup()).user;
    const status = await checkCloudAdminStatus(user);
    if (!status.authorized) {
      await signOut(auth).catch(() => {});
      return {
        success: false,
        status: { authorized: false, uid: null },
        message: 'Dieses Google-Konto hat keine Superadmin-Rechte.',
      };
    }
    return {
      success: true,
      status,
      message: 'Cloud-Schreibrecht aktiviert.',
    };
  } catch (error: any) {
    const code = error?.code || '';
    if (code === 'auth/popup-closed-by-user') {
      return {
        success: false,
        status: await checkCloudAdminStatus(),
        message: 'Anmeldefenster wurde geschlossen.',
      };
    }
    if (code === 'auth/popup-blocked') {
      return {
        success: false,
        status: await checkCloudAdminStatus(),
        message: 'Popup wurde vom Browser blockiert. Bitte Popups für diese Seite erlauben.',
      };
    }
    return {
      success: false,
      status: await checkCloudAdminStatus(),
      message: error?.message || 'Cloud-Verifizierung fehlgeschlagen.',
    };
  }
}

export async function signOutCloudAuth(): Promise<void> {
  try {
    await signOut(auth);
  } catch {
    // Ignore sign-out errors
  }
}

export { firebaseConfig };
