import { appStorage } from './appStorage';
// --- PERMANENT OPERATOR ACCOUNT VAULT ---
// Guarantees accounts created with username & password are NEVER automatically deleted
// Persists synchronously to localStorage and asynchronously to IndexedDB

export interface StoredUserAccount {
  username: string;
  /** Only in records from older versions. */
  password?: string;
  passwordHash?: string;
  pbUrl?: string | null;
  mapProgress?: Record<string, any>;
  globalStandardLoadout?: any;
  userMapLoadouts?: Record<string, any>;
  loadoutPresets?: any;
  userAttachments?: Record<string, any>;
  userObjectives?: Record<string, any>;
  userBlueprints?: Record<string, any>;
  friends?: string[];
  inbox?: any[];
  joinedSquads?: string[];
  createdAt?: number;
  lastLoginAt?: number;
}

const PRIMARY_KEY = 'INTACTICS_USER_DB_V2';
const BACKUP_KEY = 'INTACTICS_PERMANENT_ACCOUNTS_VAULT';
const DB_NAME = 'intactics_persistent_vault';
const STORE_NAME = 'operator_accounts';

export const SUPERADMIN_DEFAULT_ACCOUNT: StoredUserAccount = {
  username: 'superadminfortac',
  pbUrl: null,
  mapProgress: {},
  friends: [],
  inbox: [],
  joinedSquads: []
};

// Open IndexedDB database
const openAccountDB = (): Promise<IDBDatabase | null> => {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      resolve(null);
      return;
    }
    try {
      const request = window.indexedDB.open(DB_NAME, 1);
      request.onupgradeneeded = (event: any) => {
        const db = event.target.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'username' });
        }
      };
      request.onsuccess = (event: any) => {
        resolve(event.target.result);
      };
      request.onerror = () => {
        resolve(null);
      };
    } catch (_) {
      resolve(null);
    }
  });
};

// Low-level read from localStorage with multi-key fallback
export const getStoredAccountsSync = (): Record<string, StoredUserAccount> => {
  let accounts: Record<string, StoredUserAccount> = {};

  try {
    const rawPrimary = appStorage.getItem(PRIMARY_KEY);
    if (rawPrimary) {
      const parsed = JSON.parse(rawPrimary);
      if (parsed && typeof parsed === 'object') {
        accounts = { ...accounts, ...parsed };
      }
    }
  } catch (e) {
    console.warn('Error reading primary accounts DB:', e);
  }

  try {
    const rawBackup = appStorage.getItem(BACKUP_KEY);
    if (rawBackup) {
      const parsedBackup = JSON.parse(rawBackup);
      if (parsedBackup && typeof parsedBackup === 'object') {
        // Merge without losing data
        accounts = { ...parsedBackup, ...accounts };
      }
    }
  } catch (e) {
    console.warn('Error reading backup accounts vault:', e);
  }

  // Ensure superadmin is always available
  if (!accounts['superadminfortac']) {
    accounts['superadminfortac'] = { ...SUPERADMIN_DEFAULT_ACCOUNT };
  } else {
    delete accounts['superadminfortac'].password;
  }

  return accounts;
};

// Low-level write to localStorage & IndexedDB
export const saveStoredAccountsSync = (accounts: Record<string, StoredUserAccount>) => {
  try {
    // Never allow losing existing users by merging with what's currently in storage
    const current = getStoredAccountsSync();
    const merged = { ...current, ...accounts };

    // Ensure superadmin account remains intact
    if (!merged['superadminfortac']) {
      merged['superadminfortac'] = { ...SUPERADMIN_DEFAULT_ACCOUNT };
    }

    const jsonStr = JSON.stringify(merged);
    appStorage.setItem(PRIMARY_KEY, jsonStr);
    appStorage.setItem(BACKUP_KEY, jsonStr);

    // Save asynchronously to IndexedDB for permanent durability
    openAccountDB().then((db) => {
      if (!db) return;
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        Object.values(merged).forEach((acc) => {
          if (acc && acc.username) {
            store.put(acc);
          }
        });
      } catch (err) {
        console.warn('IndexedDB write error:', err);
      }
    });
  } catch (e) {
    console.error('Error saving accounts:', e);
  }
};

// Hydrate accounts from IndexedDB on startup (recovers accounts even if browser storage was partially cleared)
export const initPermanentAccountsVault = async (): Promise<Record<string, StoredUserAccount>> => {
  const syncAccounts = getStoredAccountsSync();
  const db = await openAccountDB();
  if (!db) {
    saveStoredAccountsSync(syncAccounts);
    return syncAccounts;
  }

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();

      req.onsuccess = () => {
        const idbAccounts: StoredUserAccount[] = req.result || [];
        const merged = { ...syncAccounts };

        idbAccounts.forEach((acc) => {
          if (acc && acc.username) {
            const clean = acc.username.trim().toLowerCase();
            // Preserve account data
            merged[clean] = { ...acc, ...(merged[clean] || {}) };
          }
        });

        // Save back merged accounts to all stores
        saveStoredAccountsSync(merged);
        resolve(merged);
      };

      req.onerror = () => {
        saveStoredAccountsSync(syncAccounts);
        resolve(syncAccounts);
      };
    } catch (_) {
      saveStoredAccountsSync(syncAccounts);
      resolve(syncAccounts);
    }
  });
};
