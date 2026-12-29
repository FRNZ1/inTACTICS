import { RON_MARKER_POSITIONS, RON_PLACES } from '../data/Maps/ron_markers.js';

type Entry = [number, number, number, number, Record<string, { x: number; y: number }>?];

export type PlaceKind = 'up' | 'down' | 'upDown' | 'keyCard' | 'password' | 'pc' | 'phone' | 'entrance' | 'camera' | 'light' | 'hidden' | 'door' | 'charge' | 'speaker';
export interface Place { floor: number; x: number; y: number; kind: PlaceKind }

export const PLACE_NAMES: Record<PlaceKind, { de: string; en: string }> = {
  up: { de: 'Treppe nach oben', en: 'Stairs up' },
  down: { de: 'Treppe nach unten', en: 'Stairs down' },
  upDown: { de: 'Treppe nach oben und unten', en: 'Stairs up and down' },
  keyCard: { de: 'Mögliche Schlüsselkarte', en: 'Possible key card' },
  password: { de: 'Mögliches Admin-Passwort', en: 'Possible admin password' },
  pc: { de: 'Möglicher PC mit Zugangscode', en: 'Possible PC with access code' },
  phone: { de: 'Klingelndes Telefon', en: 'Ringing phone' },
  entrance: { de: 'Zugang durch kaputtes Fenster', en: 'Way in through broken window' },
  camera: { de: 'Zugriff auf Überwachungskameras', en: 'Access to security cameras' },
  light: { de: 'Schalter für das Licht im Gebäude', en: 'Switch for the building lights' },
  hidden: { de: 'Versteckter Raum', en: 'Hidden room' },
  door: { de: 'Magnettür', en: 'Magnetic door' },
  charge: { de: 'Mit C2 sprengbar', en: 'Can be breached with C2' },
  speaker: { de: 'Lautsprecher', en: 'Speaker' },
};

const near = (a: unknown, b: number) => a !== undefined && a !== null && a !== '' && Math.abs(Number(a) - b) < 0.02;

/** Objectives without a known place were once put at made-up positions. */
function isMadeUp(item: any, mapId: string) {
  const index = String(item?.id ?? '').startsWith(`ron_obj_${mapId}_`) ? Number(item.id.slice(`ron_obj_${mapId}_`.length)) : NaN;
  return index >= 0 && !item.planPos && near(item.x, 35 + ((index * 20) % 50)) && near(item.y, 30 + ((index * 18) % 50));
}

function correct(item: any, mapId: string, entries: Record<string, Entry>) {
  if (isMadeUp(item, mapId)) {
    const { x: _x, y: _y, ...rest } = item;
    return { ...rest, placed: false };
  }
  const entry = entries[item?.id];
  if (!entry) return item;
  const [oldX, oldY, x, y, planPos] = entry;
  const isOld = near(item.x, oldX) && near(item.y, oldY);
  // Anything else was moved by hand and stays where it is.
  if (!isOld && !(near(item.x, x) && near(item.y, y))) return item;
  const needsPlaces = planPos && Object.keys(planPos).some((name) => !item.planPos?.[name]);
  if (item.x === x && item.y === y && !needsPlaces) return item;
  return { ...item, x, y, ...(planPos ? { planPos: { ...planPos, ...item.planPos } } : {}) };
}

/** Puts built-in markers to their right place, also in maps saved in the browser or the cloud before. */
export function correctMarkers<T extends Record<string, any>>(map: T): T {
  const entries = (RON_MARKER_POSITIONS as unknown as Record<string, Record<string, Entry>>)[map?.id];
  if (!entries) return map;
  let changed: Record<string, any> | null = null;
  for (const field of ['entryPoints', 'mapObjectivesDetails']) {
    if (!Array.isArray(map[field])) continue;
    const list = map[field].map((item: any) => correct(item, map.id, entries));
    if (list.some((item: any, index: number) => item !== map[field][index])) changed = { ...(changed || map), [field]: list };
  }
  return (changed as T) || map;
}

export const getPlaces = (mapId: string | undefined, floor: number): Place[] =>
  (((RON_PLACES as unknown as Record<string, [number, number, number, PlaceKind][]>)[mapId || '']) || [])
    .filter((place) => place[0] === floor)
    .map(([, x, y, kind]) => ({ floor, x, y, kind }));
