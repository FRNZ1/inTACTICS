import { initializeApp, type FirebaseApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithCredential,
  connectAuthEmulator,
  signInWithEmailAndPassword,
  signOut,
  type Auth,
  type User
} from 'firebase/auth';
import {
  getFirestore,
  connectFirestoreEmulator,
  doc,
  getDoc,
  getDocFromServer,
  type Firestore
} from 'firebase/firestore';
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

export const ADMIN_EMAIL = 'franzmichaelb@gmail.com';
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
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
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
  email: string | null;
  emailVerified: boolean;
  method: 'google' | 'admin_doc' | null;
}

export async function checkCloudAdminStatus(userOverride?: User | null): Promise<CloudAdminStatus> {
  const user = userOverride !== undefined ? userOverride : auth.currentUser;
  if (!user) {
    return { authorized: false, uid: null, email: null, emailVerified: false, method: null };
  }

  if (
    user.email &&
    user.email.toLowerCase() === ADMIN_EMAIL.toLowerCase() &&
    user.emailVerified === true
  ) {
    return {
      authorized: true,
      uid: user.uid,
      email: user.email,
      emailVerified: true,
      method: 'google',
    };
  }

  try {
    const adminSnap = await getDoc(doc(db, 'admins', user.uid));
    if (adminSnap.exists() && adminSnap.data()?.role === 'superadmin') {
      return {
        authorized: true,
        uid: user.uid,
        email: user.email || null,
        emailVerified: Boolean(user.emailVerified),
        method: 'admin_doc',
      };
    }
  } catch {
    // Non-admin or unauthenticated read ignored cleanly
  }

  return {
    authorized: false,
    uid: user.uid,
    email: user.email || null,
    emailVerified: Boolean(user.emailVerified),
    method: null,
  };
}

export function isQuickAdminWriteReady(): boolean {
  const user = auth.currentUser;
  if (!user) return false;
  return Boolean(
    user.email &&
      user.email.toLowerCase() === ADMIN_EMAIL.toLowerCase() &&
      user.emailVerified === true
  );
}

export async function verifyCloudAdminWithGoogle(): Promise<{
  success: boolean;
  status: CloudAdminStatus;
  message: string;
}> {
  try {
    const cred = await signInWithGooglePopup();
    const status = await checkCloudAdminStatus(cred.user);
    if (!status.authorized) {
      await signOut(auth).catch(() => {});
      return {
        success: false,
        status: { authorized: false, uid: null, email: cred.user.email || null, emailVerified: false, method: null },
        message: `Das Konto "${cred.user.email || 'Unbekannt'}" hat keine Superadmin-Schreibrechte. Bitte melde dich mit ${ADMIN_EMAIL} an.`,
      };
    }
    return {
      success: true,
      status,
      message: `Cloud-Schreibrecht aktiviert (${status.email || status.uid}).`,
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

export async function attemptSuperadminEmailAuth(password: string): Promise<boolean> {
  try {
    const cred = await signInWithEmailAndPassword(auth, 'superadminfortac@intactics.user', password);
    const status = await checkCloudAdminStatus(cred.user);
    return status.authorized;
  } catch {
    return false;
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
