import { appStorage, onStorageWrite } from './appStorage';

/**
 * Everything a player sets, saves or changes, kept separately for each account.
 *
 * The keys below belong to the account that is signed in. Signing in or out puts them aside and brings those of the
 * next account back. `personalCloud.ts` copies them to the Google account.
 */
export const PROGRESS = 'MY_PROGRESS_';
export const MAP_LOADOUT = 'MY_MAPLOADOUT_';
export const OBJECTIVES = 'MY_OBJECTIVES_';
export const REPORTS_KEY = 'INTACTICS_MY_REPORTS';
const SKETCHES_KEY = 'INTACTICS_SKETCHES_DB_V1';
const MAX_REPORTS = 50;

const PER_MAP = [PROGRESS, MAP_LOADOUT, OBJECTIVES, 'DRAFT_ROUTE_', 'DRAFT_PLANS_'];
const SINGLE = [REPORTS_KEY, SKETCHES_KEY, 'INTACTICS_PUBG_EQUIPPED_SKINS', 'INTACTICS_EQUIPPED_CUSTOMIZATION'];
/** Stay as they are when the next account has no choice of its own. */
const SETTINGS = ['INTACTICS_LANGUAGE', 'INTACTICS_RON_WEAPON_SORT', 'INTACTICS_PUBG_WEAPON_SORT'];

const OWNER_KEY = 'PERSONAL_OWNER';
const TIMES_KEY = 'PERSONAL_TIMES';
const asideKey = (owner: string) => `PERSONAL_ASIDE_${owner || '@guest'}`;
const CHANGE_EVENT = 'intactics-personal';

/** Time of entries that no account has claimed yet. Whatever the account already holds goes first. */
export const UNCLAIMED = 1;

type Times = Record<string, number>;
interface Aside { values: Record<string, string>; times: Times; }

const read = <T,>(key: string, fallback: T): T => {
  try { return JSON.parse(appStorage.getItem(key) || '') ?? fallback; } catch { return fallback; }
};

/** Name of the account the current values belong to, empty for someone who is not signed in. */
export const personalOwner = () => appStorage.getItem(OWNER_KEY) || '';
const isShared = (key: string) => SINGLE.includes(key) || SETTINGS.includes(key) || PER_MAP.some(prefix => key.startsWith(prefix));
const isPreference = (key: string) => key.startsWith('MAP_PREFS_USER_');
/** These carry the name of the account in the key and never have to move. */
const isNamed = (key: string, owner: string) => Boolean(owner) && (key.startsWith(`MAP_PREFS_USER_${owner}_`) || key === `ACTIVESQUAD_ID_${owner}`);
export const isPersonal = (key: string) => isShared(key) || isNamed(key, personalOwner());

const allKeys = () => Array.from({ length: appStorage.length }, (_, i) => appStorage.key(i) as string);
export const personalKeys = () => [...new Set([...allKeys().filter(isPersonal), ...Object.keys(personalTimes())])];

export const personalTimes = () => read<Times>(TIMES_KEY, {});
export const personalTime = (key: string) => personalTimes()[key] || (appStorage.getItem(key) === null ? 0 : UNCLAIMED);
export const setPersonalTime = (key: string, time: number) => appStorage.setItem(TIMES_KEY, JSON.stringify({ ...personalTimes(), [key]: time }));

// --- Changes ---

let isQuiet = false;
let isCloudKnown = false;
/** Until the account has answered once, opening a map must not replace its stored view settings. */
export const setCloudKnown = (known: boolean) => { isCloudKnown = known; };

let onLocalChange: (key: string) => void = () => {};
export const setLocalChangeHandler = (handler: (key: string) => void) => { onLocalChange = handler; };

onStorageWrite((key, before) => {
  if (isQuiet || !isPersonal(key)) return;
  const isFirstView = isPreference(key) && !isCloudKnown && before === null;
  setPersonalTime(key, isFirstView ? UNCLAIMED : Math.max(Date.now(), personalTime(key) + 1));
  onLocalChange(key);
});

const quietly = (work: () => void) => {
  isQuiet = true;
  try { work(); } finally { isQuiet = false; }
};

const put = (key: string, value: string | null) => (value === null ? appStorage.removeItem(key) : appStorage.setItem(key, value));

/** Takes over a value from the account. */
export const putPersonal = (key: string, value: string | null, time: number) => quietly(() => {
  put(key, value);
  setPersonalTime(key, time);
});

export const announcePersonal = () => window.dispatchEvent(new Event(CHANGE_EVENT));
/** Runs when values were exchanged from outside: another account, device or tab. */
export function onPersonalChange(listener: () => void) {
  window.addEventListener(CHANGE_EVENT, listener);
  window.addEventListener('storage', listener);
  return () => {
    window.removeEventListener(CHANGE_EVENT, listener);
    window.removeEventListener('storage', listener);
  };
}

// --- Entries per map ---

export function readEntries(prefix: string): Record<string, any> {
  return Object.fromEntries(allKeys().filter(key => key.startsWith(prefix)).map(key => [key.slice(prefix.length), read<any>(key, null)]).filter(([, value]) => value));
}

/** Only entries that really changed are written, so each map keeps its own time. */
export function saveEntries(prefix: string, entries: Record<string, any>) {
  Object.entries(entries).forEach(([id, value]) => value && appStorage.setItem(prefix + id, JSON.stringify(value)));
}

// --- Lists that are joined instead of replaced ---

const joinById = (a: any[], b: any[]) => [...new Map([...a, ...b].map(item => [item.id, item])).values()];

/** Joins two versions where both sides may hold something of their own. Returns null when one has to win. */
export function joinPersonal(key: string, mine: string | null, theirs: string | null, isMineUnclaimed: boolean): string | null {
  if (mine === null || theirs === null) return null;
  try {
    if (key === REPORTS_KEY) {
      return JSON.stringify(joinById(JSON.parse(mine), JSON.parse(theirs)).sort((a, b) => b.at - a.at || (a.id < b.id ? 1 : -1)).slice(0, MAX_REPORTS));
    }
    if (key === SKETCHES_KEY && isMineUnclaimed) {
      const [a, b] = [JSON.parse(mine), JSON.parse(theirs)];
      return JSON.stringify(Object.fromEntries([...new Set([...Object.keys(b), ...Object.keys(a)])].map(id => [id, joinById(a[id] || [], b[id] || [])])));
    }
  } catch {
    // A broken value never wins over a readable one.
  }
  return null;
}

export const addReport = (report: { id: string; at: number; [field: string]: any }) =>
  appStorage.setItem(REPORTS_KEY, JSON.stringify([report, ...read<any[]>(REPORTS_KEY, [])].slice(0, MAX_REPORTS)));
export const readReports = () => read<any[]>(REPORTS_KEY, []);

// --- Changing the account ---

/** What older versions kept in the account record. */
function importRecord(record: any) {
  const parts: [string, any][] = [[PROGRESS, record?.mapProgress], [MAP_LOADOUT, record?.userMapLoadouts], [OBJECTIVES, record?.userObjectives]];
  parts.forEach(([prefix, entries]) => Object.entries(entries || {}).forEach(([id, value]) => {
    if (value) putPersonal(prefix + id, JSON.stringify(value), UNCLAIMED);
  }));
}

/**
 * Brings the values of this account to the front. An account that signs in here for the first time
 * takes along what was made before signing in.
 */
export function switchPersonalOwner(username: string | null, record?: any) {
  const next = (username || '').toLowerCase();
  const isFirstStart = appStorage.getItem(OWNER_KEY) === null;
  const current = personalOwner();
  if (!isFirstStart && next === current) return;

  if (isFirstStart) {
    appStorage.setItem(OWNER_KEY, next);
    importRecord(record);
    return;
  }

  const live = allKeys().filter(isShared);
  const stored = read<Aside | null>(asideKey(next), null);
  const isTakingAlong = !stored && !current;
  if (isTakingAlong) {
    appStorage.setItem(TIMES_KEY, '{}');
  } else {
    const aside: Aside = { values: Object.fromEntries(live.map(key => [key, appStorage.getItem(key) as string])), times: personalTimes() };
    appStorage.setItem(asideKey(current), JSON.stringify(aside));
    quietly(() => {
      live.filter(key => !SETTINGS.includes(key)).forEach(key => appStorage.removeItem(key));
      Object.entries(stored?.values || {}).forEach(([key, value]) => appStorage.setItem(key, value));
    });
    appStorage.setItem(TIMES_KEY, JSON.stringify(stored?.times || {}));
  }
  appStorage.setItem(OWNER_KEY, next);
  if (!stored) importRecord(record);
  announcePersonal();
}

/** A new account must not inherit from a deleted one with the same name. */
export const forgetPersonal = (username: string) => appStorage.removeItem(asideKey(username.toLowerCase()));
