import type { Language } from './i18n';
import type { MenuEntry } from './loadoutMenu';
import { PUBG_CATEGORY_GROUPS } from '../data/Armory/pubg_customization';

/** Filter of the PUBG locker. Owned by the page, because the floating bottom menu switches it too. */
export interface PubgLockerFilter {
  group: string;
  category: string;
  level: number | 'all';
}

export const EMPTY_LOCKER_FILTER: PubgLockerFilter = { group: 'all', category: 'all', level: 'all' };

const ALL = (lang: Language): MenuEntry => ({ id: 'all', label: lang === 'de' ? 'Alle' : 'All' });

export const PUBG_LOCATIONS = [
  'Pochinki', 'Bootcamp', 'Pecado', 'Castle', 'Yasnaya Polyana',
  'Paradise Resort', 'Ripton', 'Tin Long Garden', 'Oasis', 'Military Base', 'Ruins', 'Dino Land',
];

export const PUBG_MAP_SIZES = ['8x8 km', '6x6 km', '4x4 km', '3x3 km', '2x2 km', '1x1 km'];

export const PUBG_MAP_NAMES = ['Erangel', 'Miramar', 'Sanhok', 'Vikendi', 'Taego', 'Deston', 'Rondo', 'Karakin', 'Paramo', 'Haven'];

export const pubgSizeMenu = (lang: Language): MenuEntry[] => [
  { id: 'ALL', label: lang === 'de' ? 'Alle Größen' : 'All sizes' },
  ...PUBG_MAP_SIZES.map(size => ({ id: size, label: size })),
];

export const pubgLocationMenu = (lang: Language): MenuEntry[] => [
  { id: '', label: lang === 'de' ? 'Alle Orte' : 'All locations' },
  ...PUBG_LOCATIONS.map(name => ({ id: name, label: name })),
];

export const PUBG_WEAPON_CATEGORIES = ['AR', 'DMR', 'SMG', 'LMG', 'SR', 'Shotgun', 'Handgun', 'Melee', 'Throwable', 'ETC', 'Gear', 'Healing', 'Attachment'];

export const pubgWeaponMenu = (lang: Language): MenuEntry[] => [
  { id: 'ALL', label: lang === 'de' ? 'Alle' : 'All' },
  ...PUBG_WEAPON_CATEGORIES.map(cat => ({ id: cat, label: cat })),
];

export const pubgVehicleMenu = (lang: Language): MenuEntry[] => [
  { id: 'ALL', label: lang === 'de' ? 'Alle' : 'All' },
  { id: 'Land', label: 'Land' },
  { id: 'Wasser', label: lang === 'de' ? 'Wasser' : 'Water' },
  { id: 'Luft', label: lang === 'de' ? 'Luft' : 'Air' },
];

export const pubgMapMenu = (lang: Language): MenuEntry[] => [
  { id: 'ALL', label: lang === 'de' ? 'Alle Karten' : 'All maps' },
  ...PUBG_MAP_NAMES.map(name => ({ id: name, label: name })),
];

export const pubgLockerGroupMenu = (lang: Language): MenuEntry[] => [
  ALL(lang),
  ...PUBG_CATEGORY_GROUPS.map(g => ({ id: g.id, label: lang === 'de' ? g.labelDe : g.label })),
];

/** Subcategories of a group, without the "(Lvl 1-3)" suffix, because the levels get their own row. */
export const pubgLockerCategoryMenu = (group: string, lang: Language): MenuEntry[] => [
  ALL(lang),
  ...(PUBG_CATEGORY_GROUPS.find(g => g.id === group)?.subcategories ?? []).map(s => ({
    id: s.id,
    label: (lang === 'de' ? s.labelDe : s.label).replace(/\s*\([^)]*1-3\)$/, ''),
  })),
];

export const lockerHasLevels = ({ group, category }: PubgLockerFilter): boolean =>
  group === 'equip' && ['all', 'helmet', 'vest', 'backpack'].includes(category);

export const pubgLevelMenu = (lang: Language): MenuEntry[] => [
  { id: 'all', label: lang === 'de' ? 'Alle Stufen' : 'All levels' },
  ...[1, 2, 3].map(l => ({ id: String(l), label: `Level ${l}` })),
];
