import type { Language } from './i18n';

export interface MenuEntry {
  id: string;
  label: string;
}

/** Areas of the Ready or Not loadout page, in the order of the overview. */
export const loadoutSections = (lang: Language): MenuEntry[] => [
  { id: 'headwear', label: lang === 'de' ? 'Kopfbedeckung' : 'Headwear' },
  { id: 'armory', label: lang === 'de' ? 'Waffen' : 'Armory' },
  { id: 'armor', label: lang === 'de' ? 'Westen' : 'Plates' },
  { id: 'utilities', label: lang === 'de' ? 'Ausrüstung' : 'Utilities' },
  { id: 'customization', label: lang === 'de' ? 'Skins / Spind' : 'Customization' },
];

/** Weapon chips carry "category/subcategory", because pistols and less-lethal are split once more. */
export const WEAPON_MENU: MenuEntry[] = [
  { id: 'Assault Rifle', label: 'Assault Rifle' },
  { id: 'Battle Rifle', label: 'Battle Rifle' },
  { id: 'PDW', label: 'PDW' },
  { id: 'Submachine Gun', label: 'Submachine Gun' },
  { id: 'Shotgun', label: 'Shotgun' },
  { id: 'Pistol/Pistol', label: 'Pistol' },
  { id: 'Pistol/Pistol-Less-Lethal', label: 'Less-Lethal Pistol' },
  { id: 'Less-Lethal/Less-Lethal', label: 'Less-Lethal' },
  { id: 'Less-Lethal/Launcher', label: 'Launcher' },
];

export const weaponMenuId = (category: string, pistolSub: string | null, lessLethalSub: string | null): string => {
  if (category === 'Pistol') return `Pistol/${pistolSub || 'Pistol'}`;
  if (category === 'Less-Lethal') return `Less-Lethal/${lessLethalSub || 'Less-Lethal'}`;
  return category;
};

export const headwearMenu = (lang: Language): MenuEntry[] => [
  { id: 'all', label: lang === 'de' ? 'Alle' : 'All' },
  { id: 'helmet', label: lang === 'de' ? 'Helme' : 'Helmets' },
  { id: 'nvg', label: 'NVG & GPNVG' },
  { id: 'mask', label: lang === 'de' ? 'Masken' : 'Masks' },
  { id: 'goggles', label: 'Antiflash Goggles' },
];

export const UTILITY_CATEGORIES = ['Throwable', 'Breaching', 'Long Tactical', 'Tactical Device'];

export const utilitiesMenu = (lang: Language): MenuEntry[] => [
  { id: 'all', label: lang === 'de' ? 'Alle' : 'All' },
  { id: 'Throwable', label: lang === 'de' ? 'Wurfmittel' : 'Throwables' },
  { id: 'Breaching', label: 'Breaching' },
  { id: 'Long Tactical', label: 'Long Tactical' },
  { id: 'Tactical Device', label: lang === 'de' ? 'Geräte' : 'Devices' },
];

export const APPAREL_CATEGORIES = [
  { id: 'shirts', label: 'Shirts', labelDe: 'Oberbekleidung / Shirts', icon: 'Shirt' },
  { id: 'pants', label: 'Pants', labelDe: 'Hosen / Pants', icon: 'Layers' },
  { id: 'gloves', label: 'Gloves', labelDe: 'Handschuhe', icon: 'Hand' },
  { id: 'boots', label: 'Boots', labelDe: 'Stiefel / Boots', icon: 'Footprints' },
  { id: 'belts', label: 'Belts', labelDe: 'Gürtel / Belts', icon: 'Shield' },
];

export const PERSONAL_CATEGORIES = [
  { id: 'tattoo', label: 'Tattoo', labelDe: 'Tätowierungen', icon: 'Feather' },
  { id: 'watch', label: 'Watch', labelDe: 'Uhren & Armbänder', icon: 'Clock' },
];

export const lockerMenu = (lang: Language): MenuEntry[] => [
  { id: 'all', label: lang === 'de' ? 'Alle' : 'All' },
  ...[...APPAREL_CATEGORIES, ...PERSONAL_CATEGORIES].map(c => ({ id: c.id, label: lang === 'de' ? c.labelDe : c.label })),
];
