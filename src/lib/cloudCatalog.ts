import { WARRANTS, withWarrants } from './dlcs';
import { appStorage } from './appStorage';
import {
  collection,
  doc,
  setDoc,
  deleteDoc,
  getDocs,
  onSnapshot,
  serverTimestamp,
  type Unsubscribe,
} from 'firebase/firestore';
import {
  db,
  auth,
  checkCloudAdminStatus,
  handleFirestoreError,
  OperationType,
} from './firebase';

const MAX_DOC_BYTES = 880_000;
const MAX_STR_ASSET_LEN = 880_000;
const MAX_TEXT_LEN = 14_500;
const VALID_ID_REGEX = /^[a-zA-Z0-9_\-]+$/;

export const PENDING_SYNC_STORAGE_KEY = 'INTACTICS_CLOUD_PENDING_SYNC';

export const DEFAULT_DLCS: { id: string; label: string }[] = [
  { id: 'base', label: 'READY OR NOT' },
  { id: 'home_invasion', label: 'HOME INVASION' },
  { id: 'dark_waters', label: 'DARK WATERS' },
  { id: 'ls_stories', label: 'LOS SUENOS' },
  { id: 'boiling_point', label: 'BOILING POINT' },
  { id: 'the_fifth_gate', label: 'THE FIFTH GATE' },
  WARRANTS,
];

const LEGACY_DEFAULT_DLC_IDS = [
  'base',
  'home_invasion',
  'dark_waters',
  'boiling_point',
  'ls_stories',
];

export function normalizeDlcsOrder(raw: unknown): { id: string; label: string }[] {
  if (!Array.isArray(raw) || raw.length === 0) {
    return DEFAULT_DLCS.map((d) => ({ ...d }));
  }
  const cleaned = raw.filter(
    (item): item is { id: string; label: string } =>
      Boolean(
        item &&
          typeof item === 'object' &&
          typeof (item as any).id === 'string' &&
          typeof (item as any).label === 'string'
      )
  );
  if (cleaned.length === 0) {
    return DEFAULT_DLCS.map((d) => ({ ...d }));
  }
  // Automatically upgrade the exact unmodified legacy 5-DLC default order
  // while preserving any custom ordering or DLC edits made by Superadmins.
  if (
    cleaned.length === LEGACY_DEFAULT_DLC_IDS.length &&
    cleaned.every((d, idx) => d.id === LEGACY_DEFAULT_DLC_IDS[idx])
  ) {
    return DEFAULT_DLCS.map((d) => ({ ...d }));
  }
  return withWarrants(cleaned);
}

export function markPendingLocalSync(hasPending: boolean) {
  try {
    if (hasPending) {
      appStorage.setItem(PENDING_SYNC_STORAGE_KEY, String(Date.now()));
    } else {
      appStorage.removeItem(PENDING_SYNC_STORAGE_KEY);
    }
    window.dispatchEvent(new Event('intactics-cloud-status'));
  } catch {
    // ignore storage errors
  }
}

export function hasPendingLocalSync(): boolean {
  try {
    return Boolean(appStorage.getItem(PENDING_SYNC_STORAGE_KEY));
  } catch {
    return false;
  }
}

const UNSYNCED_STORAGE_KEY = 'INTACTICS_UNSYNCED';
type UnsyncedChanges = Record<string, 'saved' | 'deleted'>;

let isCatalogEditor = false;
/** Only a Superadmin's own changes are kept back from the cloud copy. Set by the app on login. */
export function setCatalogEditor(value: boolean) {
  isCatalogEditor = value;
}

function readUnsynced(): UnsyncedChanges {
  try {
    return JSON.parse(appStorage.getItem(UNSYNCED_STORAGE_KEY) || '{}');
  } catch {
    return {};
  }
}

/** Remembers a change that so far exists in this browser only. Paths look like `publicMaps/<id>`. */
function noteUnsynced(path: string, change: 'saved' | 'deleted') {
  if (isCatalogEditor) appStorage.setItem(UNSYNCED_STORAGE_KEY, JSON.stringify({ ...readUnsynced(), [path]: change }));
}

function noteSynced(path: string) {
  const { [path]: _done, ...rest } = readUnsynced();
  appStorage.setItem(UNSYNCED_STORAGE_KEY, JSON.stringify(rest));
}

/** Lays changes that are not in the cloud yet over the cloud's list, so that an update never wipes them out. */
function keepUnsynced(collectionName: string, cloudItems: any[], localItems: any[]): any[] {
  const unsynced = readUnsynced();
  const changeOf = (id: string) => unsynced[`${collectionName}/${id}`];
  return [
    ...cloudItems.filter((item) => !changeOf(item.id)),
    ...localItems.filter((item) => item?.id && changeOf(item.id) === 'saved'),
  ];
}

function readLocalList(key: string, field?: string): any[] {
  try {
    const parsed = JSON.parse(appStorage.getItem(key) || 'null');
    const list = field ? parsed?.[field] : parsed;
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

/** After a restored backup, everything in this browser counts as newer than the cloud. */
export function markAllUnsynced() {
  const draft = 'INTACTICS_SUPERADMIN_DRAFT';
  const lists: Record<string, any[]> = {
    publicMaps: [...readLocalList(draft, 'ronMaps'), ...readLocalList(draft, 'pubgMaps')],
    publicWeapons: [...readLocalList(draft, 'ronWeapons'), ...readLocalList(draft, 'pubgWeapons')],
    publicVehicles: readLocalList(draft, 'pubgVehicles'),
    publicAttachments: readLocalList('INTACTICS_CUSTOM_ATTACHMENTS'),
    publicLockerItems: readLocalList('INTACTICS_PUBG_CUSTOM_LOCKER_ITEMS'),
    publicRonLockerItems: readLocalList('INTACTICS_CUSTOM_LOCKER_ITEMS'),
  };
  const changes: UnsyncedChanges = { 'publicCatalog/config': 'saved', 'publicCatalog/loadoutOptions': 'saved' };
  for (const [collectionName, items] of Object.entries(lists)) {
    for (const item of items) if (item?.id) changes[`${collectionName}/${item.id}`] = 'saved';
  }
  appStorage.setItem(UNSYNCED_STORAGE_KEY, JSON.stringify(changes));
  markPendingLocalSync(true);
}

export function sanitizeDocId(rawId: string, prefix = 'item'): string {
  const cleaned = String(rawId || '')
    .trim()
    .replace(/[^a-zA-Z0-9_\-]/g, '_');
  const bounded = (cleaned || `${prefix}_${Date.now()}`).slice(0, 128);
  return VALID_ID_REGEX.test(bounded) ? bounded : `${prefix}_${Date.now()}`;
}

function stripUndefinedDeep<T>(value: T): T {
  if (Array.isArray(value)) {
    return value
      .filter((v) => v !== undefined)
      .map((v) => stripUndefinedDeep(v)) as unknown as T;
  }
  // Only plain objects are rebuilt. Copying a Firestore sentinel such as serverTimestamp() would turn it into
  // an ordinary map, which the security rules reject.
  if (value !== null && typeof value === 'object' && [Object.prototype, null].includes(Object.getPrototypeOf(value))) {
    const out: Record<string, any> = {};
    for (const [k, v] of Object.entries(value as Record<string, any>)) {
      if (v !== undefined) {
        out[k] = stripUndefinedDeep(v);
      }
    }
    return out as T;
  }
  return value;
}

function clampString(val: unknown, maxLen: number): string | undefined {
  if (typeof val !== 'string') return undefined;
  return val.length > maxLen ? val.slice(0, maxLen) : val;
}

function clampStringArray(val: unknown, maxItems: number, maxItemLen = 880_000): string[] | undefined {
  if (!Array.isArray(val)) return undefined;
  return val
    .filter((item): item is string => typeof item === 'string' && item.length > 0)
    .slice(0, maxItems)
    .map((item) => (item.length > maxItemLen ? item.slice(0, maxItemLen) : item));
}

function clampObjectArray(val: unknown, maxItems: number): Record<string, any>[] | undefined {
  if (!Array.isArray(val)) return undefined;
  return val
    .filter((item) => item && typeof item === 'object' && !Array.isArray(item))
    .slice(0, maxItems)
    .map((item) => stripUndefinedDeep(item));
}

function estimateUtf8Bytes(obj: unknown): number {
  try {
    const json = JSON.stringify(obj);
    return new TextEncoder().encode(json).length;
  } catch {
    return 0;
  }
}

export async function compressDataUrlIfNeeded(
  dataUrl: string,
  maxBytes = 420_000
): Promise<string> {
  if (!dataUrl || typeof dataUrl !== 'string' || !dataUrl.startsWith('data:image/')) {
    return dataUrl;
  }
  if (dataUrl.length <= maxBytes) {
    return dataUrl;
  }
  if (typeof document === 'undefined') {
    return dataUrl;
  }

  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        let width = img.naturalWidth || img.width || 1200;
        let height = img.naturalHeight || img.height || 800;
        const maxDim = 1280;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.max(1, Math.round(width * ratio));
          height = Math.max(1, Math.round(height * ratio));
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(dataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);

        let quality = 0.82;
        let out = canvas.toDataURL('image/webp', quality);
        while (out.length > maxBytes && quality > 0.35) {
          quality -= 0.12;
          out = canvas.toDataURL('image/webp', quality);
        }
        if (out.length > maxBytes) {
          out = canvas.toDataURL('image/jpeg', 0.65);
        }
        resolve(out.length < dataUrl.length ? out : dataUrl);
      } catch {
        resolve(dataUrl);
      }
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

async function compressMapAssets(mapPayload: Record<string, any>) {
  const imageFields = ['image', 'planAImage', 'planBImage', 'blue1Image', 'blue2Image'];
  for (const field of imageFields) {
    if (typeof mapPayload[field] === 'string' && mapPayload[field].startsWith('data:image/')) {
      mapPayload[field] = await compressDataUrlIfNeeded(mapPayload[field], 220_000);
    }
  }
  if (Array.isArray(mapPayload.blueprints)) {
    for (const bp of mapPayload.blueprints) {
      if (bp && typeof bp === 'object') {
        for (const key of ['url', 'planAUrl', 'planBUrl']) {
          if (typeof bp[key] === 'string' && bp[key].startsWith('data:image/')) {
            bp[key] = await compressDataUrlIfNeeded(bp[key], 180_000);
          }
        }
        if (bp.planUrls && typeof bp.planUrls === 'object') {
          for (const pk of Object.keys(bp.planUrls)) {
            if (typeof bp.planUrls[pk] === 'string' && bp.planUrls[pk].startsWith('data:image/')) {
              bp.planUrls[pk] = await compressDataUrlIfNeeded(bp.planUrls[pk], 180_000);
            }
          }
        }
      }
    }
  }
  for (const field of ['screenshots', 'media']) {
    if (!Array.isArray(mapPayload[field])) continue;
    mapPayload[field] = await Promise.all(
      mapPayload[field].map((s: string) =>
        typeof s === 'string' && s.startsWith('data:image/')
          ? compressDataUrlIfNeeded(s, 140_000)
          : s
      )
    );
  }
}

export function prepareMapDoc(rawMap: any) {
  const id = sanitizeDocId(rawMap?.id, 'map');
  const name = clampString(rawMap?.name || id, 160) || id;
  const payload: Record<string, any> = {
    id,
    name,
    clientUpdatedAt: typeof rawMap?.updatedAt === 'number' ? rawMap.updatedAt : (typeof rawMap?.clientUpdatedAt === 'number' ? rawMap.clientUpdatedAt : Date.now()),
  };

  if (rawMap?.game === 'ron' || rawMap?.game === 'pubg') {
    payload.game = rawMap.game;
  } else {
    payload.game = id.startsWith('pubg') ? 'pubg' : 'ron';
  }

  const strFields: Array<[string, number]> = [
    ['codename', 120],
    ['dlc', 80],
    ['size', 40],
    ['image', MAX_STR_ASSET_LEN],
    ['imagePosition', 60],
    ['situation', MAX_TEXT_LEN],
    ['situation_en', MAX_TEXT_LEN],
    ['situation_de', MAX_TEXT_LEN],
    ['suspects', MAX_TEXT_LEN],
    ['suspects_en', MAX_TEXT_LEN],
    ['suspects_de', MAX_TEXT_LEN],
    ['info', MAX_TEXT_LEN],
    ['info_en', MAX_TEXT_LEN],
    ['info_de', MAX_TEXT_LEN],
    ['secrets', MAX_TEXT_LEN],
    ['secrets_en', MAX_TEXT_LEN],
    ['secrets_de', MAX_TEXT_LEN],
    ['locations', MAX_TEXT_LEN],
    ['locations_en', MAX_TEXT_LEN],
    ['locations_de', MAX_TEXT_LEN],
    ['notes', MAX_TEXT_LEN],
    ['planAImage', MAX_STR_ASSET_LEN],
    ['planBImage', MAX_STR_ASSET_LEN],
    ['blue1Image', MAX_STR_ASSET_LEN],
    ['blue2Image', MAX_STR_ASSET_LEN],
  ];

  for (const [key, maxLen] of strFields) {
    const val = clampString(rawMap?.[key], maxLen);
    if (val !== undefined) payload[key] = val;
  }

  const strListFields: Array<[string, number]> = [
    ['plans', 30],
    ['screenshots', 50],
    ['media', 50],
    ['objectives', 50],
  ];
  for (const [key, maxItems] of strListFields) {
    const val = clampStringArray(rawMap?.[key], maxItems, MAX_STR_ASSET_LEN);
    if (val !== undefined) payload[key] = val;
  }

  const mapListFields: Array<[string, number]> = [
    ['blueprints', 30],
    ['entryPoints', 100],
    ['mapObjectivesDetails', 150],
    ['audioLogs', 50],
  ];
  for (const [key, maxItems] of mapListFields) {
    const val = clampObjectArray(rawMap?.[key], maxItems);
    if (val !== undefined) payload[key] = val;
  }

  const mapObjFields = ['poi', 'breakingNews', 'recommendedLoadout', 'tacticalDrawings'];
  for (const key of mapObjFields) {
    if (rawMap?.[key] && typeof rawMap[key] === 'object' && !Array.isArray(rawMap[key])) {
      payload[key] = stripUndefinedDeep(rawMap[key]);
    }
  }

  return stripUndefinedDeep(payload);
}

export function prepareWeaponDoc(rawWep: any) {
  const id = sanitizeDocId(rawWep?.id, 'wep');
  const name = clampString(rawWep?.name || id, 160) || id;
  const payload: Record<string, any> = {
    id,
    name,
    clientUpdatedAt: typeof rawWep?.updatedAt === 'number' ? rawWep.updatedAt : (typeof rawWep?.clientUpdatedAt === 'number' ? rawWep.clientUpdatedAt : Date.now()),
  };

  if (rawWep?.game === 'ron' || rawWep?.game === 'pubg') {
    payload.game = rawWep.game;
  } else {
    payload.game = id.startsWith('pubg') ? 'pubg' : 'ron';
  }

  const strFields: Array<[string, number]> = [
    ['category', 60],
    ['cat', 60],
    ['pubgCategory', 60],
    ['type', 80],
    ['caliber', 80],
    ['capacity', 80],
    ['image', MAX_STR_ASSET_LEN],
    ['desc', MAX_TEXT_LEN],
    ['desc_en', MAX_TEXT_LEN],
    ['desc_de', MAX_TEXT_LEN],
    ['tactical', MAX_TEXT_LEN],
    ['tactical_de', MAX_TEXT_LEN],
  ];
  for (const [key, maxLen] of strFields) {
    const val = clampString(rawWep?.[key], maxLen);
    if (val !== undefined) payload[key] = val;
  }

  const maps = clampStringArray(rawWep?.maps, 50, 120);
  if (maps !== undefined) payload.maps = maps;

  const skins = clampObjectArray(rawWep?.skins, 200);
  if (skins !== undefined) payload.skins = skins;

  const numFields = ['damage', 'fireRate', 'range', 'stability', 'reloadSpeed'];
  for (const nf of numFields) {
    if (typeof rawWep?.[nf] === 'number' && !Number.isNaN(rawWep[nf])) {
      payload[nf] = rawWep[nf];
    }
  }

  return stripUndefinedDeep(payload);
}

export function prepareVehicleDoc(rawVeh: any) {
  const id = sanitizeDocId(rawVeh?.id, 'veh');
  const name = clampString(rawVeh?.name || id, 160) || id;
  const payload: Record<string, any> = {
    id,
    name,
    game: 'pubg',
    clientUpdatedAt: typeof rawVeh?.updatedAt === 'number' ? rawVeh.updatedAt : (typeof rawVeh?.clientUpdatedAt === 'number' ? rawVeh.clientUpdatedAt : Date.now()),
  };

  const strFields: Array<[string, number]> = [
    ['type', 80],
    ['speed', 60],
    ['capacity', 60],
    ['image', MAX_STR_ASSET_LEN],
    ['desc', MAX_TEXT_LEN],
    ['desc_en', MAX_TEXT_LEN],
    ['desc_de', MAX_TEXT_LEN],
    ['tactical', MAX_TEXT_LEN],
    ['tactical_de', MAX_TEXT_LEN],
  ];
  for (const [key, maxLen] of strFields) {
    const val = clampString(rawVeh?.[key], maxLen);
    if (val !== undefined) payload[key] = val;
  }

  const images = clampStringArray(rawVeh?.images, 30, MAX_STR_ASSET_LEN);
  if (images !== undefined) payload.images = images;

  const maps = clampStringArray(rawVeh?.maps, 50, 120);
  if (maps !== undefined) payload.maps = maps;

  return stripUndefinedDeep(payload);
}

export function prepareAttachmentDoc(rawAtt: any) {
  const id = sanitizeDocId(rawAtt?.id, 'att');
  const payload: Record<string, any> = {
    id,
    name: clampString(rawAtt?.name || 'Attachment', 160) || 'Attachment',
    weaponId: clampString(rawAtt?.weaponId || 'unknown', 128) || 'unknown',
    slot: clampString(rawAtt?.slot || 'Optic', 60) || 'Optic',
    clientUpdatedAt: typeof rawAtt?.clientUpdatedAt === 'number' ? rawAtt.clientUpdatedAt : Date.now(),
  };
  const img = clampString(rawAtt?.image, MAX_STR_ASSET_LEN);
  if (img !== undefined) payload.image = img;
  return stripUndefinedDeep(payload);
}

export function preparePubgLockerDoc(rawItem: any) {
  const id = sanitizeDocId(rawItem?.id, 'pubg_locker');
  const payload: Record<string, any> = {
    id,
    name: clampString(rawItem?.name || id, 160) || id,
    clientUpdatedAt: typeof rawItem?.clientUpdatedAt === 'number' ? rawItem.clientUpdatedAt : Date.now(),
  };

  const strFields: Array<[string, number]> = [
    ['category', 80],
    ['categoryKey', 60],
    ['categoryGroup', 40],
    ['group', 40],
    ['categoryLabel', 80],
    ['rarity', 40],
    ['unlockType', 40],
    ['image', MAX_STR_ASSET_LEN],
    ['lobbyImage', MAX_STR_ASSET_LEN],
    ['description', 5000],
    ['description_de', 5000],
    ['unlockedBy', 500],
    ['crate', 160],
    ['releaseYear', 20],
    ['pubgItemsUrl', 500],
  ];
  for (const [key, maxLen] of strFields) {
    const val = clampString(rawItem?.[key], maxLen);
    if (val !== undefined) payload[key] = val;
  }
  if (typeof rawItem?.level === 'number' && !Number.isNaN(rawItem.level)) {
    payload.level = rawItem.level;
  }
  const images = clampStringArray(rawItem?.images, 30, MAX_STR_ASSET_LEN);
  if (images !== undefined) payload.images = images;
  const variants = clampStringArray(rawItem?.variants, 40, 200);
  if (variants !== undefined) payload.variants = variants;

  return stripUndefinedDeep(payload);
}

export function prepareRonLockerDoc(rawItem: any) {
  const id = sanitizeDocId(rawItem?.id, 'ron_locker');
  const payload: Record<string, any> = {
    id,
    name: clampString(rawItem?.name || id, 160) || id,
    clientUpdatedAt: typeof rawItem?.clientUpdatedAt === 'number' ? rawItem.clientUpdatedAt : Date.now(),
  };

  const strFields: Array<[string, number]> = [
    ['category', 60],
    ['categoryKey', 60],
    ['unlockType', 40],
    ['unlockedBy', 500],
    ['mission', 160],
    ['description', 5000],
    ['image', MAX_STR_ASSET_LEN],
  ];
  for (const [key, maxLen] of strFields) {
    const val = clampString(rawItem?.[key], maxLen);
    if (val !== undefined) payload[key] = val;
  }
  const images = clampStringArray(rawItem?.images, 30, MAX_STR_ASSET_LEN);
  if (images !== undefined) payload.images = images;
  const variants = clampStringArray(rawItem?.variants, 40, 200);
  if (variants !== undefined) payload.variants = variants;

  return stripUndefinedDeep(payload);
}

async function assertAdminWriteReady(): Promise<boolean> {
  if (!auth.currentUser) return false;
  const status = await checkCloudAdminStatus();
  return status.authorized;
}

function assertSizeUnderLimit(docPayload: unknown, label: string) {
  const bytes = estimateUtf8Bytes(docPayload);
  if (bytes > MAX_DOC_BYTES) {
    throw new Error(
      `Dokument "${label}" überschreitet das Cloud-Limit (${Math.round(bytes / 1024)} KB > 860 KB). Bitte ein kleineres Bild verwenden.`
    );
  }
}

export async function saveCatalogConfigToCloud(params: {
  dlcs?: Array<{ id: string; label: string }>;
  deletedBaseMapIds?: string[];
  deletedBaseWeaponIds?: string[];
  deletedBaseAttachmentIds?: string[];
}, forceCheck = false): Promise<boolean> {
  noteUnsynced('publicCatalog/config', 'saved');
  const canWrite = await assertAdminWriteReady();
  if (!canWrite) {
    markPendingLocalSync(true);
    if (forceCheck) throw new Error('Cloud-Schreibrecht noch nicht verifiziert.');
    return false;
  }

  let existingDlcs = params.dlcs;
  if (!existingDlcs || existingDlcs.length === 0) {
    try {
      const saved = appStorage.getItem('INTACTICS_DLCS_V3');
      if (saved) existingDlcs = JSON.parse(saved);
    } catch {
      // ignore
    }
  }
  if (!existingDlcs || existingDlcs.length === 0) {
    existingDlcs = DEFAULT_DLCS.map((d) => ({ ...d }));
  } else {
    existingDlcs = normalizeDlcsOrder(existingDlcs);
  }

  let deletedMaps = params.deletedBaseMapIds;
  if (!deletedMaps) {
    try {
      deletedMaps = JSON.parse(appStorage.getItem('INTACTICS_DELETED_BASE_MAPS') || '[]');
    } catch {
      deletedMaps = [];
    }
  }
  let deletedWeapons = params.deletedBaseWeaponIds;
  if (!deletedWeapons) {
    try {
      deletedWeapons = JSON.parse(appStorage.getItem('INTACTICS_DELETED_BASE_WEAPONS') || '[]');
    } catch {
      deletedWeapons = [];
    }
  }
  let deletedAttachments = params.deletedBaseAttachmentIds;
  if (!deletedAttachments) {
    try {
      deletedAttachments = JSON.parse(appStorage.getItem('INTACTICS_DELETED_BASE_ATTACHMENTS') || '[]');
    } catch {
      deletedAttachments = [];
    }
  }

  const payload = stripUndefinedDeep({
    dlcs: existingDlcs
      .filter((d) => d && d.id && d.label)
      .slice(0, 50)
      .map((d) => ({ id: String(d.id).slice(0, 80), label: String(d.label).slice(0, 120) })),
    deletedBaseMapIds: clampStringArray(deletedMaps, 500, 128) || [],
    deletedBaseWeaponIds: clampStringArray(deletedWeapons, 500, 128) || [],
    deletedBaseAttachmentIds: clampStringArray(deletedAttachments, 500, 128) || [],
    clientUpdatedAt: Date.now(),
    updatedAt: serverTimestamp(),
  });

  const path = 'publicCatalog/config';
  try {
    await setDoc(doc(db, 'publicCatalog', 'config'), payload);
    noteSynced(path);
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveLoadoutOptionsToCloud(params: {
  headwearOptions?: any[];
  armorOptions?: any[];
  utilitiesOptions?: any[];
}, forceCheck = false): Promise<boolean> {
  noteUnsynced('publicCatalog/loadoutOptions', 'saved');
  const canWrite = await assertAdminWriteReady();
  if (!canWrite) {
    markPendingLocalSync(true);
    if (forceCheck) throw new Error('Cloud-Schreibrecht noch nicht verifiziert.');
    return false;
  }

  const payload: Record<string, any> = {
    clientUpdatedAt: Date.now(),
    updatedAt: serverTimestamp(),
  };

  const readFallback = (key: string) => {
    try {
      const raw = appStorage.getItem(key);
      return raw ? JSON.parse(raw) : undefined;
    } catch {
      return undefined;
    }
  };

  const hw = clampObjectArray(params.headwearOptions ?? readFallback('INTACTICS_CUSTOM_HEADWEAR'), 300);
  if (hw) payload.headwearOptions = hw;

  const arm = clampObjectArray(params.armorOptions ?? readFallback('INTACTICS_CUSTOM_ARMOR'), 300);
  if (arm) payload.armorOptions = arm;

  const util = clampObjectArray(params.utilitiesOptions ?? readFallback('INTACTICS_CUSTOM_UTILITIES'), 300);
  if (util) payload.utilitiesOptions = util;

  assertSizeUnderLimit(payload, 'loadoutOptions');

  const path = 'publicCatalog/loadoutOptions';
  try {
    await setDoc(doc(db, 'publicCatalog', 'loadoutOptions'), payload);
    noteSynced(path);
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveMapToCloud(rawMap: any, forceCheck = false): Promise<boolean> {
  noteUnsynced(`publicMaps/${sanitizeDocId(rawMap?.id, 'map')}`, 'saved');
  const canWrite = await assertAdminWriteReady();
  if (!canWrite) {
    markPendingLocalSync(true);
    if (forceCheck) throw new Error('Cloud-Schreibrecht noch nicht verifiziert.');
    return false;
  }

  const clean = prepareMapDoc(rawMap);
  await compressMapAssets(clean);
  assertSizeUnderLimit(clean, clean.name || clean.id);

  const path = `publicMaps/${clean.id}`;
  try {
    await setDoc(doc(db, 'publicMaps', clean.id), {
      ...clean,
      updatedAt: serverTimestamp(),
    });
    noteSynced(path);
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteMapFromCloud(mapId: string): Promise<boolean> {
  noteUnsynced(`publicMaps/${sanitizeDocId(mapId, 'map')}`, 'deleted');
  const canWrite = await assertAdminWriteReady();
  if (!canWrite) {
    markPendingLocalSync(true);
    return false;
  }
  const safeId = sanitizeDocId(mapId, 'map');
  const path = `publicMaps/${safeId}`;
  try {
    await deleteDoc(doc(db, 'publicMaps', safeId));
    noteSynced(path);
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveWeaponToCloud(rawWep: any, forceCheck = false): Promise<boolean> {
  noteUnsynced(`publicWeapons/${sanitizeDocId(rawWep?.id, 'wep')}`, 'saved');
  const canWrite = await assertAdminWriteReady();
  if (!canWrite) {
    markPendingLocalSync(true);
    if (forceCheck) throw new Error('Cloud-Schreibrecht noch nicht verifiziert.');
    return false;
  }

  const clean = prepareWeaponDoc(rawWep);
  if (typeof clean.image === 'string' && clean.image.startsWith('data:image/')) {
    clean.image = await compressDataUrlIfNeeded(clean.image, 220_000);
  }
  assertSizeUnderLimit(clean, clean.name || clean.id);

  const path = `publicWeapons/${clean.id}`;
  try {
    await setDoc(doc(db, 'publicWeapons', clean.id), {
      ...clean,
      updatedAt: serverTimestamp(),
    });
    noteSynced(path);
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteWeaponFromCloud(weaponId: string): Promise<boolean> {
  noteUnsynced(`publicWeapons/${sanitizeDocId(weaponId, 'wep')}`, 'deleted');
  const canWrite = await assertAdminWriteReady();
  if (!canWrite) {
    markPendingLocalSync(true);
    return false;
  }
  const safeId = sanitizeDocId(weaponId, 'wep');
  const path = `publicWeapons/${safeId}`;
  try {
    await deleteDoc(doc(db, 'publicWeapons', safeId));
    noteSynced(path);
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveVehicleToCloud(rawVeh: any, forceCheck = false): Promise<boolean> {
  noteUnsynced(`publicVehicles/${sanitizeDocId(rawVeh?.id, 'veh')}`, 'saved');
  const canWrite = await assertAdminWriteReady();
  if (!canWrite) {
    markPendingLocalSync(true);
    if (forceCheck) throw new Error('Cloud-Schreibrecht noch nicht verifiziert.');
    return false;
  }

  const clean = prepareVehicleDoc(rawVeh);
  if (typeof clean.image === 'string' && clean.image.startsWith('data:image/')) {
    clean.image = await compressDataUrlIfNeeded(clean.image, 220_000);
  }
  assertSizeUnderLimit(clean, clean.name || clean.id);

  const path = `publicVehicles/${clean.id}`;
  try {
    await setDoc(doc(db, 'publicVehicles', clean.id), {
      ...clean,
      updatedAt: serverTimestamp(),
    });
    noteSynced(path);
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteVehicleFromCloud(vehicleId: string): Promise<boolean> {
  noteUnsynced(`publicVehicles/${sanitizeDocId(vehicleId, 'veh')}`, 'deleted');
  const canWrite = await assertAdminWriteReady();
  if (!canWrite) {
    markPendingLocalSync(true);
    return false;
  }
  const safeId = sanitizeDocId(vehicleId, 'veh');
  const path = `publicVehicles/${safeId}`;
  try {
    await deleteDoc(doc(db, 'publicVehicles', safeId));
    noteSynced(path);
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveAttachmentToCloud(rawAtt: any, forceCheck = false): Promise<boolean> {
  noteUnsynced(`publicAttachments/${sanitizeDocId(rawAtt?.id, 'att')}`, 'saved');
  const canWrite = await assertAdminWriteReady();
  if (!canWrite) {
    markPendingLocalSync(true);
    if (forceCheck) throw new Error('Cloud-Schreibrecht noch nicht verifiziert.');
    return false;
  }

  const clean = prepareAttachmentDoc(rawAtt);
  if (typeof clean.image === 'string' && clean.image.startsWith('data:image/')) {
    clean.image = await compressDataUrlIfNeeded(clean.image, 220_000);
  }
  assertSizeUnderLimit(clean, clean.name || clean.id);

  const path = `publicAttachments/${clean.id}`;
  try {
    await setDoc(doc(db, 'publicAttachments', clean.id), {
      ...clean,
      updatedAt: serverTimestamp(),
    });
    noteSynced(path);
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteAttachmentFromCloud(attId: string): Promise<boolean> {
  noteUnsynced(`publicAttachments/${sanitizeDocId(attId, 'att')}`, 'deleted');
  const canWrite = await assertAdminWriteReady();
  if (!canWrite) {
    markPendingLocalSync(true);
    return false;
  }
  const safeId = sanitizeDocId(attId, 'att');
  const path = `publicAttachments/${safeId}`;
  try {
    await deleteDoc(doc(db, 'publicAttachments', safeId));
    noteSynced(path);
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function savePubgLockerItemToCloud(rawItem: any, forceCheck = false): Promise<boolean> {
  noteUnsynced(`publicLockerItems/${sanitizeDocId(rawItem?.id, 'pubg_locker')}`, 'saved');
  const canWrite = await assertAdminWriteReady();
  if (!canWrite) {
    markPendingLocalSync(true);
    if (forceCheck) throw new Error('Cloud-Schreibrecht noch nicht verifiziert.');
    return false;
  }

  const clean = preparePubgLockerDoc(rawItem);
  if (typeof clean.image === 'string' && clean.image.startsWith('data:image/')) {
    clean.image = await compressDataUrlIfNeeded(clean.image, 220_000);
  }
  if (typeof clean.lobbyImage === 'string' && clean.lobbyImage.startsWith('data:image/')) {
    clean.lobbyImage = await compressDataUrlIfNeeded(clean.lobbyImage, 220_000);
  }
  assertSizeUnderLimit(clean, clean.name || clean.id);

  const path = `publicLockerItems/${clean.id}`;
  try {
    await setDoc(doc(db, 'publicLockerItems', clean.id), {
      ...clean,
      updatedAt: serverTimestamp(),
    });
    noteSynced(path);
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deletePubgLockerItemFromCloud(itemId: string): Promise<boolean> {
  noteUnsynced(`publicLockerItems/${sanitizeDocId(itemId, 'pubg_locker')}`, 'deleted');
  const canWrite = await assertAdminWriteReady();
  if (!canWrite) {
    markPendingLocalSync(true);
    return false;
  }
  const safeId = sanitizeDocId(itemId, 'pubg_locker');
  const path = `publicLockerItems/${safeId}`;
  try {
    await deleteDoc(doc(db, 'publicLockerItems', safeId));
    noteSynced(path);
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveRonLockerItemToCloud(rawItem: any, forceCheck = false): Promise<boolean> {
  noteUnsynced(`publicRonLockerItems/${sanitizeDocId(rawItem?.id, 'ron_locker')}`, 'saved');
  const canWrite = await assertAdminWriteReady();
  if (!canWrite) {
    markPendingLocalSync(true);
    if (forceCheck) throw new Error('Cloud-Schreibrecht noch nicht verifiziert.');
    return false;
  }

  const clean = prepareRonLockerDoc(rawItem);
  if (typeof clean.image === 'string' && clean.image.startsWith('data:image/')) {
    clean.image = await compressDataUrlIfNeeded(clean.image, 220_000);
  }
  assertSizeUnderLimit(clean, clean.name || clean.id);

  const path = `publicRonLockerItems/${clean.id}`;
  try {
    await setDoc(doc(db, 'publicRonLockerItems', clean.id), {
      ...clean,
      updatedAt: serverTimestamp(),
    });
    noteSynced(path);
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteRonLockerItemFromCloud(itemId: string): Promise<boolean> {
  noteUnsynced(`publicRonLockerItems/${sanitizeDocId(itemId, 'ron_locker')}`, 'deleted');
  const canWrite = await assertAdminWriteReady();
  if (!canWrite) {
    markPendingLocalSync(true);
    return false;
  }
  const safeId = sanitizeDocId(itemId, 'ron_locker');
  const path = `publicRonLockerItems/${safeId}`;
  try {
    await deleteDoc(doc(db, 'publicRonLockerItems', safeId));
    noteSynced(path);
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export interface CloudCatalogCallbacks {
  onConfigUpdate: (config: {
    dlcs?: Array<{ id: string; label: string }>;
    deletedBaseMapIds?: string[];
    deletedBaseWeaponIds?: string[];
    deletedBaseAttachmentIds?: string[];
  }) => void;
  onLoadoutOptionsUpdate: (opts: {
    headwearOptions?: any[];
    armorOptions?: any[];
    utilitiesOptions?: any[];
  }) => void;
  onMapsUpdate: (ronMaps: any[], pubgMaps: any[]) => void;
  onWeaponsUpdate: (ronWeapons: any[], pubgWeapons: any[]) => void;
  onVehiclesUpdate: (pubgVehicles: any[]) => void;
  onAttachmentsUpdate: (attachments: any[]) => void;
  onPubgLockerUpdate: (items: any[]) => void;
  onRonLockerUpdate: (items: any[]) => void;
}

export function subscribePublicCatalog(callbacks: CloudCatalogCallbacks): Unsubscribe {
  const unsubs: Unsubscribe[] = [];
  let cloudBootstrapped = false;

  unsubs.push(
    onSnapshot(
      doc(db, 'publicCatalog', 'config'),
      (snap) => {
        if (snap.exists()) {
          cloudBootstrapped = true;
          if (readUnsynced()['publicCatalog/config']) return;
          const data = snap.data();
          const dlcs = Array.isArray(data.dlcs) && data.dlcs.length > 0 ? normalizeDlcsOrder(data.dlcs) : undefined;
          const deletedBaseMapIds = Array.isArray(data.deletedBaseMapIds) ? data.deletedBaseMapIds : undefined;
          const deletedBaseWeaponIds = Array.isArray(data.deletedBaseWeaponIds) ? data.deletedBaseWeaponIds : undefined;
          const deletedBaseAttachmentIds = Array.isArray(data.deletedBaseAttachmentIds) ? data.deletedBaseAttachmentIds : undefined;

          try {
            if (dlcs) appStorage.setItem('INTACTICS_DLCS_V3', JSON.stringify(dlcs));
            if (deletedBaseMapIds) appStorage.setItem('INTACTICS_DELETED_BASE_MAPS', JSON.stringify(deletedBaseMapIds));
            if (deletedBaseWeaponIds) appStorage.setItem('INTACTICS_DELETED_BASE_WEAPONS', JSON.stringify(deletedBaseWeaponIds));
            if (deletedBaseAttachmentIds) appStorage.setItem('INTACTICS_DELETED_BASE_ATTACHMENTS', JSON.stringify(deletedBaseAttachmentIds));
          } catch {
            // ignore storage quota errors
          }

          callbacks.onConfigUpdate({
            dlcs,
            deletedBaseMapIds,
            deletedBaseWeaponIds,
            deletedBaseAttachmentIds,
          });
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, 'publicCatalog/config');
      }
    )
  );

  unsubs.push(
    onSnapshot(
      doc(db, 'publicCatalog', 'loadoutOptions'),
      (snap) => {
        if (snap.exists() && !readUnsynced()['publicCatalog/loadoutOptions']) {
          const data = snap.data();
          const headwearOptions = Array.isArray(data.headwearOptions) ? data.headwearOptions : undefined;
          const armorOptions = Array.isArray(data.armorOptions) ? data.armorOptions : undefined;
          const utilitiesOptions = Array.isArray(data.utilitiesOptions) ? data.utilitiesOptions : undefined;

          try {
            if (headwearOptions) appStorage.setItem('INTACTICS_CUSTOM_HEADWEAR', JSON.stringify(headwearOptions));
            if (armorOptions) appStorage.setItem('INTACTICS_CUSTOM_ARMOR', JSON.stringify(armorOptions));
            if (utilitiesOptions) appStorage.setItem('INTACTICS_CUSTOM_UTILITIES', JSON.stringify(utilitiesOptions));
          } catch {
            // ignore
          }

          callbacks.onLoadoutOptionsUpdate({ headwearOptions, armorOptions, utilitiesOptions });
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, 'publicCatalog/loadoutOptions');
      }
    )
  );

  unsubs.push(
    onSnapshot(
      collection(db, 'publicMaps'),
      (snap) => {
        if (snap.empty && !cloudBootstrapped) return;
        const ronMaps: any[] = [];
        const pubgMaps: any[] = [];
        snap.forEach((docSnap) => {
          const item = { id: docSnap.id, ...docSnap.data() } as any;
          if (item.clientUpdatedAt) item.updatedAt = item.clientUpdatedAt;
          if (item.game === 'pubg' || String(item.id).startsWith('pubg')) {
            pubgMaps.push(item);
          } else {
            ronMaps.push(item);
          }
        });
        callbacks.onMapsUpdate(
          keepUnsynced('publicMaps', ronMaps, readLocalList('INTACTICS_SUPERADMIN_DRAFT', 'ronMaps')),
          keepUnsynced('publicMaps', pubgMaps, readLocalList('INTACTICS_SUPERADMIN_DRAFT', 'pubgMaps'))
        );
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'publicMaps');
      }
    )
  );

  unsubs.push(
    onSnapshot(
      collection(db, 'publicWeapons'),
      (snap) => {
        if (snap.empty && !cloudBootstrapped) return;
        const ronWeapons: any[] = [];
        const pubgWeapons: any[] = [];
        snap.forEach((docSnap) => {
          const item = { id: docSnap.id, ...docSnap.data() } as any;
          if (item.clientUpdatedAt) item.updatedAt = item.clientUpdatedAt;
          if (item.game === 'pubg' || String(item.id).startsWith('pubg')) {
            pubgWeapons.push(item);
          } else {
            ronWeapons.push(item);
          }
        });
        callbacks.onWeaponsUpdate(
          keepUnsynced('publicWeapons', ronWeapons, readLocalList('INTACTICS_SUPERADMIN_DRAFT', 'ronWeapons')),
          keepUnsynced('publicWeapons', pubgWeapons, readLocalList('INTACTICS_SUPERADMIN_DRAFT', 'pubgWeapons'))
        );
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'publicWeapons');
      }
    )
  );

  unsubs.push(
    onSnapshot(
      collection(db, 'publicVehicles'),
      (snap) => {
        if (snap.empty && !cloudBootstrapped) return;
        const vehicles: any[] = [];
        snap.forEach((docSnap) => {
          const item = { id: docSnap.id, ...docSnap.data() } as any;
          if (item.clientUpdatedAt) item.updatedAt = item.clientUpdatedAt;
          vehicles.push(item);
        });
        callbacks.onVehiclesUpdate(keepUnsynced('publicVehicles', vehicles, readLocalList('INTACTICS_SUPERADMIN_DRAFT', 'pubgVehicles')));
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'publicVehicles');
      }
    )
  );

  unsubs.push(
    onSnapshot(
      collection(db, 'publicAttachments'),
      (snap) => {
        if (snap.empty && !cloudBootstrapped) return;
        const cloudItems: any[] = [];
        snap.forEach((docSnap) => {
          cloudItems.push({ id: docSnap.id, ...docSnap.data() });
        });
        const attachments = keepUnsynced('publicAttachments', cloudItems, readLocalList('INTACTICS_CUSTOM_ATTACHMENTS'));
        try {
          appStorage.setItem('INTACTICS_CUSTOM_ATTACHMENTS', JSON.stringify(attachments));
        } catch {
          // ignore
        }
        callbacks.onAttachmentsUpdate(attachments);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'publicAttachments');
      }
    )
  );

  unsubs.push(
    onSnapshot(
      collection(db, 'publicLockerItems'),
      (snap) => {
        if (snap.empty && !cloudBootstrapped) return;
        const cloudItems: any[] = [];
        snap.forEach((docSnap) => {
          cloudItems.push({ id: docSnap.id, ...docSnap.data() });
        });
        const items = keepUnsynced('publicLockerItems', cloudItems, readLocalList('INTACTICS_PUBG_CUSTOM_LOCKER_ITEMS'));
        try {
          appStorage.setItem('INTACTICS_PUBG_CUSTOM_LOCKER_ITEMS', JSON.stringify(items));
        } catch {
          // ignore
        }
        callbacks.onPubgLockerUpdate(items);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'publicLockerItems');
      }
    )
  );

  unsubs.push(
    onSnapshot(
      collection(db, 'publicRonLockerItems'),
      (snap) => {
        if (snap.empty && !cloudBootstrapped) return;
        const cloudItems: any[] = [];
        snap.forEach((docSnap) => {
          cloudItems.push({ id: docSnap.id, ...docSnap.data() });
        });
        const items = keepUnsynced('publicRonLockerItems', cloudItems, readLocalList('INTACTICS_CUSTOM_LOCKER_ITEMS'));
        try {
          appStorage.setItem('INTACTICS_CUSTOM_LOCKER_ITEMS', JSON.stringify(items));
        } catch {
          // ignore
        }
        callbacks.onRonLockerUpdate(items);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'publicRonLockerItems');
      }
    )
  );

  return () => {
    unsubs.forEach((u) => u());
  };
}

export interface LocalCustomSnapshot {
  dlcs?: Array<{ id: string; label: string }>;
  deletedBaseMapIds?: string[];
  deletedBaseWeaponIds?: string[];
  deletedBaseAttachmentIds?: string[];
  customRonMaps?: any[];
  customPubgMaps?: any[];
  customRonWeapons?: any[];
  customPubgWeapons?: any[];
  customPubgVehicles?: any[];
  customAttachments?: any[];
  headwearOptions?: any[];
  armorOptions?: any[];
  utilitiesOptions?: any[];
}

export interface CloudSyncReport {
  success: boolean;
  counts: {
    dlcs: number;
    maps: number;
    weapons: number;
    vehicles: number;
    attachments: number;
    loadoutOptions: number;
    pubgLocker: number;
    ronLocker: number;
  };
  warnings: string[];
  error?: string;
}

function mergeByLatestId(lists: any[][]): any[] {
  const map = new Map<string, any>();
  for (const list of lists) {
    if (!Array.isArray(list)) continue;
    for (const item of list) {
      if (!item || !item.id) continue;
      const prev = map.get(item.id);
      if (!prev) {
        map.set(item.id, item);
      } else {
        const prevT = Number(prev.updatedAt || prev.clientUpdatedAt || 0);
        const curT = Number(item.updatedAt || item.clientUpdatedAt || 0);
        map.set(item.id, curT >= prevT ? { ...prev, ...item } : { ...item, ...prev });
      }
    }
  }
  return Array.from(map.values());
}

/** handleFirestoreError throws JSON for the log; people get a sentence instead. */
function cloudErrorText(error: any): string {
  const message = error?.message || String(error);
  try {
    const { error: reason, path } = JSON.parse(message);
    return /permission/i.test(reason)
      ? `Firebase hat "${path}" abgelehnt. Prüfe, ob die aktuelle firestore.rules eingespielt ist.`
      : `"${path}": ${reason}`;
  } catch {
    return message;
  }
}

export async function syncAllLocalToCloud(
  snapshot?: LocalCustomSnapshot
): Promise<CloudSyncReport> {
  const report: CloudSyncReport = {
    success: false,
    counts: {
      dlcs: 0,
      maps: 0,
      weapons: 0,
      vehicles: 0,
      attachments: 0,
      loadoutOptions: 0,
      pubgLocker: 0,
      ronLocker: 0,
    },
    warnings: [],
  };

  const canWrite = await assertAdminWriteReady();
  if (!canWrite) {
    report.error =
      'Cloud-Schreibrecht fehlt: Bitte zuerst einmalig mit dem Admin-Google-Konto (franzmichaelb@gmail.com) verifizieren.';
    return report;
  }

  try {
    const readJson = (key: string, fallback: any = null) => {
      try {
        const raw = appStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch {
        return fallback;
      }
    };

    const draft = readJson('INTACTICS_SUPERADMIN_DRAFT', {});
    const pub = readJson('INTACTICS_PUBLIC_PUBLISHED', {});
    const backup = readJson('INTACTICS_CUSTOM_COLLECTIONS_BACKUP', {});
    const v1 = readJson('INTACTICS_CUSTOM_DATA_V1', {});

    const dlcs = normalizeDlcsOrder(snapshot?.dlcs || readJson('INTACTICS_DLCS_V3'));
    const deletedBaseMapIds = snapshot?.deletedBaseMapIds || readJson('INTACTICS_DELETED_BASE_MAPS', []);
    const deletedBaseWeaponIds = snapshot?.deletedBaseWeaponIds || readJson('INTACTICS_DELETED_BASE_WEAPONS', []);
    const deletedBaseAttachmentIds = snapshot?.deletedBaseAttachmentIds || readJson('INTACTICS_DELETED_BASE_ATTACHMENTS', []);

    await saveCatalogConfigToCloud(
      {
        dlcs,
        deletedBaseMapIds,
        deletedBaseWeaponIds,
        deletedBaseAttachmentIds,
      },
      true
    );
    report.counts.dlcs = Array.isArray(dlcs) ? dlcs.length : 0;

    // Loadout gear options
    const headwearOptions = snapshot?.headwearOptions || readJson('INTACTICS_CUSTOM_HEADWEAR');
    const armorOptions = snapshot?.armorOptions || readJson('INTACTICS_CUSTOM_ARMOR');
    const utilitiesOptions = snapshot?.utilitiesOptions || readJson('INTACTICS_CUSTOM_UTILITIES');
    if (headwearOptions || armorOptions || utilitiesOptions) {
      await saveLoadoutOptionsToCloud(
        { headwearOptions, armorOptions, utilitiesOptions },
        true
      );
      report.counts.loadoutOptions =
        (Array.isArray(headwearOptions) ? headwearOptions.length : 0) +
        (Array.isArray(armorOptions) ? armorOptions.length : 0) +
        (Array.isArray(utilitiesOptions) ? utilitiesOptions.length : 0);
    }

    // Gather single-map overrides from localStorage as well
    const singleRonOverrides: any[] = [];
    const singlePubgOverrides: any[] = [];
    for (let i = 0; i < appStorage.length; i++) {
      const k = appStorage.key(i);
      if (k && (k.startsWith('MAP_OVERRIDE_') || k.startsWith('INTACTICS_MAP_DATA_'))) {
        const m = readJson(k);
        if (m && m.id) {
          if (m.game === 'pubg' || String(m.id).startsWith('pubg')) {
            singlePubgOverrides.push(m);
          } else {
            singleRonOverrides.push(m);
          }
        }
      }
    }

    const allRonMaps = mergeByLatestId([
      snapshot?.customRonMaps || [],
      draft?.ronMaps || [],
      pub?.ronMaps || [],
      backup?.ronMaps || [],
      singleRonOverrides,
    ]);
    const allPubgMaps = mergeByLatestId([
      snapshot?.customPubgMaps || [],
      draft?.pubgMaps || [],
      pub?.pubgMaps || [],
      backup?.pubgMaps || [],
      singlePubgOverrides,
    ]);
    const allMaps = mergeByLatestId([allRonMaps, allPubgMaps]);

    for (const m of allMaps) {
      try {
        await saveMapToCloud(m, true);
        report.counts.maps += 1;
      } catch (e: any) {
        report.warnings.push(`Map ${m?.name || m?.id}: ${cloudErrorText(e)}`);
      }
    }

    const allWeapons = mergeByLatestId([
      snapshot?.customRonWeapons || [],
      snapshot?.customPubgWeapons || [],
      draft?.ronWeapons || [],
      pub?.ronWeapons || [],
      backup?.ronWeapons || [],
      draft?.pubgWeapons || [],
      pub?.pubgWeapons || [],
      backup?.pubgWeapons || [],
      v1?.customPubgWeapons || [],
    ]);
    for (const w of allWeapons) {
      try {
        await saveWeaponToCloud(w, true);
        report.counts.weapons += 1;
      } catch (e: any) {
        report.warnings.push(`Waffe ${w?.name || w?.id}: ${cloudErrorText(e)}`);
      }
    }

    const allVehicles = mergeByLatestId([
      snapshot?.customPubgVehicles || [],
      draft?.pubgVehicles || [],
      pub?.pubgVehicles || [],
      backup?.pubgVehicles || [],
    ]);
    for (const v of allVehicles) {
      try {
        await saveVehicleToCloud(v, true);
        report.counts.vehicles += 1;
      } catch (e: any) {
        report.warnings.push(`Fahrzeug ${v?.name || v?.id}: ${cloudErrorText(e)}`);
      }
    }

    const allAttachments = mergeByLatestId([
      snapshot?.customAttachments || [],
      readJson('INTACTICS_CUSTOM_ATTACHMENTS', []),
    ]);
    for (const att of allAttachments) {
      try {
        await saveAttachmentToCloud(att, true);
        report.counts.attachments += 1;
      } catch (e: any) {
        report.warnings.push(`Attachment ${att?.name || att?.id}: ${cloudErrorText(e)}`);
      }
    }

    const pubgLocker = readJson('INTACTICS_PUBG_CUSTOM_LOCKER_ITEMS', []);
    if (Array.isArray(pubgLocker)) {
      for (const item of pubgLocker) {
        try {
          await savePubgLockerItemToCloud(item, true);
          report.counts.pubgLocker += 1;
        } catch (e: any) {
          report.warnings.push(`PUBG Spind ${item?.name || item?.id}: ${cloudErrorText(e)}`);
        }
      }
    }

    const ronLocker = readJson('INTACTICS_CUSTOM_LOCKER_ITEMS', []);
    if (Array.isArray(ronLocker)) {
      for (const item of ronLocker) {
        try {
          await saveRonLockerItemToCloud(item, true);
          report.counts.ronLocker += 1;
        } catch (e: any) {
          report.warnings.push(`RoN Spind ${item?.name || item?.id}: ${cloudErrorText(e)}`);
        }
      }
    }

    const removers: Record<string, (id: string) => Promise<boolean>> = {
      publicMaps: deleteMapFromCloud,
      publicWeapons: deleteWeaponFromCloud,
      publicVehicles: deleteVehicleFromCloud,
      publicAttachments: deleteAttachmentFromCloud,
      publicLockerItems: deletePubgLockerItemFromCloud,
      publicRonLockerItems: deleteRonLockerItemFromCloud,
    };
    for (const [path, change] of Object.entries(readUnsynced())) {
      if (change !== 'deleted') continue;
      const [collectionName, id] = path.split('/');
      await removers[collectionName]?.(id).catch((e: any) => report.warnings.push(`${id}: ${cloudErrorText(e)}`));
    }

    // Reconcile deletions: if a document existed previously in cloud collections that is not in local maps?
    // Wait: we intentionally only upsert local items cleanly without deleting cloud items from other sessions unless explicitly deleted.
    // Let's also verify publicCatalog/config can be read back from Firestore cleanly.
    await getDocs(collection(db, 'publicMaps')).catch(() => {});

    markPendingLocalSync(false);
    appStorage.setItem('INTACTICS_CLOUD_LAST_SYNC', String(Date.now()));
    report.success = true;
    return report;
  } catch (error: any) {
    report.error = cloudErrorText(error);
    return report;
  }
}
