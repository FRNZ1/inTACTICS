import { RON_ATTACHMENTS } from '../data/Armory/ron_attachments.js';
import { RON_FITTING_ITEMS, RON_WEAPON_FITTINGS } from '../data/Armory/ron_weapon_fittings.js';

export interface Fitting {
  id: string;
  name: string;
  name_de?: string;
  slot?: string;
  effects?: string[];
  image?: string;
  weaponId?: string;
}

/** What the player mounted on one weapon. Only ids, so that it can be stored in the account. */
export interface WeaponSetup {
  Optics?: string | null;
  Muzzle?: string | null;
  Underbarrel?: string | null;
  Overbarrel?: string[];
  Miscellaneous?: string | null;
  Illuminator?: string | null;
}

export const GUNSMITH_SLOTS = ['Optic', 'Muzzle', 'Underbarrel', 'Overbarrel', 'Miscellaneous', 'Illuminator'] as const;
export type GunsmithSlot = typeof GUNSMITH_SLOTS[number];

export const SLOT_NAMES: Record<GunsmithSlot, { de: string; en: string }> = {
  Optic: { de: 'Visier', en: 'Optic' },
  Muzzle: { de: 'Mündung', en: 'Muzzle' },
  Underbarrel: { de: 'Unterlauf', en: 'Underbarrel' },
  Overbarrel: { de: 'Oberlauf', en: 'Overbarrel' },
  Miscellaneous: { de: 'Sonstiges', en: 'Miscellaneous' },
  Illuminator: { de: 'Licht', en: 'Light' },
};

export const EFFECTS: Record<string, { de: string; en: string; isGood?: boolean }> = {
  'ads+': { de: 'Schneller im Visier', en: 'Faster aiming', isGood: true },
  'ads-': { de: 'Langsamer im Visier', en: 'Slower aiming', isGood: false },
  'recV+': { de: 'Weniger Rückstoß nach oben', en: 'Less vertical recoil', isGood: true },
  'recV-': { de: 'Mehr Rückstoß nach oben', en: 'More vertical recoil', isGood: false },
  'recH+': { de: 'Weniger Rückstoß zur Seite', en: 'Less horizontal recoil', isGood: true },
  'recH-': { de: 'Mehr Rückstoß zur Seite', en: 'More horizontal recoil', isGood: false },
  'acc+': { de: 'Genauer', en: 'More accurate', isGood: true },
  'flash+': { de: 'Weniger Mündungsfeuer', en: 'Less muzzle flash', isGood: true },
  flash0: { de: 'Kein Mündungsfeuer', en: 'No muzzle flash', isGood: true },
  silent: { de: 'Schallgedämpft', en: 'Suppressed', isGood: true },
  zoom: { de: 'Vergrößerung', en: 'Magnification' },
  light: { de: 'Licht für dunkle Räume', en: 'Light for dark rooms' },
  laser: { de: 'Laser, für alle sichtbar', en: 'Laser, visible to everyone' },
  irlaser: { de: 'Laser nur mit Nachtsicht sichtbar', en: 'Laser only visible with night vision' },
};

const ITEMS = new Map<string, Fitting>((RON_FITTING_ITEMS as Fitting[]).map(item => [item.id, item]));
const FITTINGS = RON_WEAPON_FITTINGS as Record<string, { slots: Partial<Record<GunsmithSlot, string[]>>; like?: string }>;

const isPubg = (weaponId: string) => weaponId.startsWith('pubg');

/** Attachments that can be mounted in a slot of this weapon, without those of the superadmin. */
export function fittingsFor(weaponId: string, slot: GunsmithSlot): Fitting[] {
  const known = FITTINGS[weaponId];
  if (known) return (known.slots[slot] || []).map(id => ITEMS.get(id)).filter(Boolean) as Fitting[];
  if (isPubg(weaponId)) return ((RON_ATTACHMENTS as any)[slot] || []) as Fitting[];
  // A weapon added by the superadmin: everything is offered.
  return [...ITEMS.values()].filter(item => item.slot === slot);
}

/** Name of the weapon whose list is used, because the game's own list was not available. */
export const estimatedFrom = (weaponId: string): string | undefined => FITTINGS[weaponId]?.like;

export const fittingName = (item: Fitting, language: string) => (language === 'de' && item.name_de) || item.name;

const idOf = (value: any): string | null => (!value ? null : typeof value === 'object' ? value.id || null : value);

/** The mounted attachment per slot. Ids that do not fit the weapon (from older versions) are left out. */
export function mountedFittings(weaponId: string, setup: any, custom: any[] = []): Partial<Record<GunsmithSlot, Fitting>> {
  const result: Partial<Record<GunsmithSlot, Fitting>> = {};
  if (!setup) return result;
  const own = custom.filter(item => item.weaponId === weaponId);
  GUNSMITH_SLOTS.forEach(slot => {
    const raw = slot === 'Optic' ? setup.Optics ?? setup.Optic : setup[slot];
    const ids = (Array.isArray(raw) ? raw : [raw]).map(idOf).filter(Boolean);
    const options = [...fittingsFor(weaponId, slot), ...own.filter(item => item.slot === slot)];
    const found = ids.map(id => options.find(option => option.id === id)).find(Boolean);
    if (found) result[slot] = found;
  });
  return result;
}

export function toSetup(mounted: Partial<Record<GunsmithSlot, Fitting>>): WeaponSetup {
  return {
    Optics: mounted.Optic?.id || null,
    Muzzle: mounted.Muzzle?.id || null,
    Underbarrel: mounted.Underbarrel?.id || null,
    Overbarrel: mounted.Overbarrel ? [mounted.Overbarrel.id] : [],
    Miscellaneous: mounted.Miscellaneous?.id || null,
    Illuminator: mounted.Illuminator?.id || null,
  };
}

/** The mounted attachments in one line, empty for the weapon as issued. */
export const describeSetup = (weaponId: string, setup: any, language: string, custom: any[] = []) =>
  Object.values(mountedFittings(weaponId, setup, custom)).map(item => fittingName(item, language)).join(', ');
