import { appStorage, flushStorage } from './appStorage';
import { markAllUnsynced } from './cloudCatalog';

/** Everything a Superadmin can change. Accounts, logins and personal loadouts are left out on purpose. */
const CONTENT_KEYS = [
  'INTACTICS_SUPERADMIN_DRAFT',
  'INTACTICS_DELETED_BASE_MAPS',
  'INTACTICS_DELETED_BASE_WEAPONS',
  'INTACTICS_DELETED_BASE_ATTACHMENTS',
  'INTACTICS_DLCS_V3',
  'INTACTICS_CUSTOM_ARMOR',
  'INTACTICS_CUSTOM_HEADWEAR',
  'INTACTICS_CUSTOM_UTILITIES',
  'INTACTICS_CUSTOM_ATTACHMENTS',
  'INTACTICS_CUSTOM_LOCKER_ITEMS',
  'INTACTICS_PUBG_CUSTOM_LOCKER_ITEMS',
];
const CONTENT_PREFIXES = ['MAP_OVERRIDE_', 'MAP_TACTICAL_DRAWINGS_'];
const LAST_BACKUP_KEY = 'INTACTICS_LAST_BACKUP';

const isContentKey = (key: string) => CONTENT_KEYS.includes(key) || CONTENT_PREFIXES.some(prefix => key.startsWith(prefix));
const contentKeys = () => Array.from({ length: appStorage.length }, (_, i) => appStorage.key(i) as string).filter(isContentKey);

interface Backup {
  app: 'inTACTICS';
  version: 1;
  createdAt: string;
  entries: Record<string, string>;
}

export function downloadBackup() {
  const createdAt = new Date().toISOString();
  const backup: Backup = {
    app: 'inTACTICS',
    version: 1,
    createdAt,
    entries: Object.fromEntries(contentKeys().map(key => [key, appStorage.getItem(key) as string])),
  };
  const url = URL.createObjectURL(new Blob([JSON.stringify(backup)], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `intactics-sicherung-${createdAt.slice(0, 16).replace(/[T:]/g, '-')}.json`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
  appStorage.setItem(LAST_BACKUP_KEY, createdAt);
}

export const lastBackupAt = () => appStorage.getItem(LAST_BACKUP_KEY);

/** Checks a chosen file completely before anything is replaced. */
export async function readBackup(file: File): Promise<Backup> {
  const backup = JSON.parse(await file.text());
  if (backup?.app !== 'inTACTICS' || backup.version !== 1 || typeof backup.entries !== 'object' || !backup.entries) throw new Error('Not an inTACTICS backup');
  for (const [key, value] of Object.entries(backup.entries)) {
    if (!isContentKey(key) || typeof value !== 'string') throw new Error(`Unexpected entry ${key}`);
    JSON.parse(value);
  }
  return backup;
}

/** Replaces all edits with those from the backup. Reload the page afterwards. */
export async function restoreBackup(backup: Backup): Promise<boolean> {
  for (const key of contentKeys()) {
    appStorage.removeItem(key);
    if (key.startsWith('MAP_OVERRIDE_')) appStorage.removeItem(key.replace('MAP_OVERRIDE_', 'INTACTICS_MAP_DATA_'));
  }
  for (const [key, value] of Object.entries(backup.entries)) {
    appStorage.setItem(key, value);
    if (key.startsWith('MAP_OVERRIDE_')) appStorage.setItem(key.replace('MAP_OVERRIDE_', 'INTACTICS_MAP_DATA_'), value);
  }
  // The app keeps two more copies of the main list and merges all three on start.
  const main = backup.entries.INTACTICS_SUPERADMIN_DRAFT ?? '{}';
  appStorage.setItem('INTACTICS_SUPERADMIN_DRAFT', main);
  appStorage.setItem('INTACTICS_PUBLIC_PUBLISHED', main);
  appStorage.setItem('INTACTICS_CUSTOM_COLLECTIONS_BACKUP', main);
  markAllUnsynced();
  return flushStorage();
}
