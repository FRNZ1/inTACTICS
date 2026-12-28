import { appStorage } from './appStorage';

/** Entries the app ships with that a Superadmin has hidden. Covers weapons, vehicles, gear and locker items. */
export function readHiddenIds(): string[] {
  try {
    const ids = JSON.parse(appStorage.getItem('INTACTICS_DELETED_BASE_WEAPONS') || '[]');
    return Array.isArray(ids) ? ids : [];
  } catch {
    return [];
  }
}

const readList = (key: string): any[] => {
  try {
    const list = JSON.parse(appStorage.getItem(key) || '[]');
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
};

/** Adds built-in entries that are missing in a saved list, unless they were deleted on purpose. */
export function withBuiltIns(saved: any[], builtIns: any[]): any[] {
  const known = new Set([...saved.map(entry => entry.id), ...readHiddenIds()]);
  return [...saved, ...builtIns.filter(entry => !known.has(entry.id))];
}

export const RON_LOCKER_KEY = 'INTACTICS_CUSTOM_LOCKER_ITEMS';
export const PUBG_LOCKER_KEY = 'INTACTICS_PUBG_CUSTOM_LOCKER_ITEMS';

/** Locker as shown: new entries first, edited built-in ones at their usual place, hidden ones left out. */
export function readLocker<T extends { id: string }>(key: string, builtIns: T[]): T[] {
  const saved: T[] = readList(key);
  const edited = new Map(saved.map(item => [item.id, item]));
  const builtInIds = new Set(builtIns.map(item => item.id));
  const hidden = new Set(readHiddenIds());
  return [
    ...saved.filter(item => !builtInIds.has(item.id)),
    ...builtIns.map(item => edited.get(item.id) ?? item),
  ].filter(item => !hidden.has(item.id));
}

export function saveLockerItem(key: string, item: { id: string }) {
  appStorage.setItem(key, JSON.stringify([item, ...readList(key).filter(entry => entry.id !== item.id)]));
}

export function removeLockerItem(key: string, id: string) {
  appStorage.setItem(key, JSON.stringify(readList(key).filter(entry => entry.id !== id)));
}
