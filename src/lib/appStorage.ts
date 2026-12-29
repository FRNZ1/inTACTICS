/**
 * Drop-in replacement for localStorage without its 5 MB limit.
 *
 * Everything is kept in memory for synchronous reads and written to IndexedDB in the background.
 * On the first start existing localStorage entries are copied over; the originals stay untouched.
 * Where IndexedDB is not available, localStorage keeps being used.
 */
const DB_NAME = 'intactics';
const STORE = 'kv';
const MOVED_MARK = 'INTACTICS_STORAGE_MOVED';
const OPEN_TIMEOUT_MS = 4000;

export type StorageMode = 'database' | 'browser' | 'memory';

let mode: StorageMode = 'memory';
let lostDatabase = false;
let db: IDBDatabase | null = null;
let onError: ((error: unknown) => void) | null = null;
const values = new Map<string, string>();
const dirty = new Set<string>();
let running: Promise<void> | null = null;
let failedWrite = false;

const asPromise = <T,>(request: IDBRequest<T>) =>
  new Promise<T>((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

function openDatabase() {
  return new Promise<IDBDatabase>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('IndexedDB did not answer')), OPEN_TIMEOUT_MS);
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE);
    request.onsuccess = () => { clearTimeout(timer); resolve(request.result); };
    request.onerror = () => { clearTimeout(timer); reject(request.error); };
  });
}

const finished = (tx: IDBTransaction) =>
  new Promise<void>((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error || new Error('Write was aborted'));
  });

function readBrowserStorage(): [string, string][] {
  return Array.from({ length: localStorage.length }, (_, i) => localStorage.key(i) as string)
    .filter(key => key !== MOVED_MARK)
    .map(key => [key, localStorage.getItem(key) as string]);
}

async function start() {
  let marked = false;
  try {
    marked = localStorage.getItem(MOVED_MARK) !== null;
  } catch {
    // Blocked storage, handled below.
  }
  try {
    db = await openDatabase();
    db.onversionchange = () => db?.close();
    const store = db.transaction(STORE, 'readonly').objectStore(STORE);
    const [keys, stored] = await Promise.all([asPromise(store.getAllKeys()), asPromise(store.getAll())]);
    keys.forEach((key, i) => values.set(String(key), stored[i]));
    mode = 'database';
    if (!values.has(MOVED_MARK)) {
      let old: [string, string][] = [];
      try {
        old = readBrowserStorage();
      } catch {
        // Nothing to bring along.
      }
      const tx = db.transaction(STORE, 'readwrite');
      const done = finished(tx);
      for (const [key, value] of [...old, [MOVED_MARK, String(Date.now())]]) {
        values.set(key, value);
        tx.objectStore(STORE).put(value, key);
      }
      await done;
      try {
        localStorage.setItem(MOVED_MARK, '1');
      } catch {
        // A full localStorage is no problem here.
      }
    }
  } catch {
    db = null;
    values.clear();
    lostDatabase = marked;
    try {
      readBrowserStorage().forEach(([key, value]) => values.set(key, value));
      mode = 'browser';
    } catch {
      mode = 'memory';
    }
  }
}

const channel = typeof BroadcastChannel === 'undefined' ? null : new BroadcastChannel('intactics-storage');

async function write() {
  while (dirty.size && db) {
    const keys = [...dirty];
    dirty.clear();
    try {
      const tx = db.transaction(STORE, 'readwrite');
      const done = finished(tx);
      const store = tx.objectStore(STORE);
      for (const key of keys) {
        const value = values.get(key);
        if (value === undefined) store.delete(key);
        else store.put(value, key);
      }
      await done;
      failedWrite = false;
      channel?.postMessage(keys);
    } catch (error) {
      // Stay marked, so that the next save or flush tries them again.
      keys.forEach(key => dirty.add(key));
      failedWrite = true;
      onError?.(error);
      return;
    }
  }
}

function schedule(key: string) {
  dirty.add(key);
  running ??= Promise.resolve().then(write).finally(() => { running = null; });
}

channel?.addEventListener('message', async event => {
  if (!db) return;
  const store = db.transaction(STORE, 'readonly').objectStore(STORE);
  const keys = (event.data as string[]).filter(key => !dirty.has(key));
  const fresh = await Promise.all(keys.map(key => asPromise(store.get(key))));
  keys.forEach((key, i) => (fresh[i] === undefined ? values.delete(key) : values.set(key, fresh[i])));
  window.dispatchEvent(new Event('storage'));
});

let onWrite: (key: string, before: string | null) => void = () => {};
/** Hears about every change made on this page, after it happened. */
export function onStorageWrite(listener: typeof onWrite) {
  onWrite = listener;
}

export const appStorage = {
  get length() {
    return values.size;
  },
  key(index: number): string | null {
    return [...values.keys()][index] ?? null;
  },
  getItem(key: string): string | null {
    return values.get(key) ?? null;
  },
  setItem(key: string, value: string) {
    const text = String(value);
    const before = values.get(key) ?? null;
    if (before === text) return;
    values.set(key, text);
    if (mode === 'database') schedule(key);
    else if (mode === 'browser') {
      try {
        localStorage.setItem(key, text);
      } catch (error) {
        onError?.(error);
        throw error;
      }
    }
    onWrite(key, before);
  },
  removeItem(key: string) {
    const before = values.get(key) ?? null;
    if (!values.delete(key)) return;
    if (mode === 'database') schedule(key);
    else if (mode === 'browser') localStorage.removeItem(key);
    onWrite(key, before);
  },
};

/** Waits until everything is on disk. Returns false when something could not be written. */
export async function flushStorage(): Promise<boolean> {
  if (mode === 'memory') return false;
  if (mode === 'browser') return true;
  if (dirty.size && !running) running = write().finally(() => { running = null; });
  while (running) await running;
  return !failedWrite;
}

export const getStorageInfo = () => ({ mode, lostDatabase });

/** Called whenever a change could not be written. */
export function onStorageError(handler: (error: unknown) => void) {
  onError = handler;
}

/** Asks the browser not to clear this data by itself when the disk gets full. */
export async function keepStorage(): Promise<boolean> {
  try {
    return (await navigator.storage.persisted()) || (await navigator.storage.persist());
  } catch {
    return false;
  }
}

await start();
