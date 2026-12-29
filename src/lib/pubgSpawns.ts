/**
 * Where PUBG weapons can be found, as of update 44.2 (December 2026).
 * Sources: patch notes on pubg.com, compared with weapon statistics from played matches.
 */
export type SpawnKind = 'world' | 'crate' | 'removed' | 'lobby';

export const ALL_SPAWN_MAPS = ['Erangel', 'Miramar', 'Sanhok', 'Vikendi', 'Taego', 'Deston', 'Rondo', 'Karakin', 'Paramo', 'Haven'];

const ONLY_ON: Record<string, string[]> = {
  pubg_qbz: ['Sanhok', 'Rondo'],
  pubg_g36c: ['Vikendi'],
  pubg_k2: ['Taego'],
  pubg_js9: ['Rondo'],
  pubg_win94: ['Karakin'],
  pubg_throw_sticky: ['Karakin'],
  pubg_mp9: ['Deston'],
  pubg_o12: ['Deston'],
  pubg_panzerfaust: ['Miramar', 'Karakin', 'Paramo', 'Haven'],
};
const CRATE = ['pubg_awm', 'pubg_mk14', 'pubg_groza', 'pubg_p90', 'pubg_mg3', 'pubg_dbs', 'pubg_famas', 'pubg_lynx'];
const REMOVED = [
  'pubg_mosin', 'pubg_r45', 'pubg_dp28', 'pubg_bizon', 'pubg_p1911', 'pubg_qbu',
  'pubg_throw_decoy', 'pubg_throw_spiketrap', 'pubg_att_upper_thermal_4x', 'pubg_att_lower_angledforegrip', 'pubg_att_upper_canted_sight',
];
const LOBBY = ['pubg_throw_apple', 'pubg_throw_snowball'];
const UNSURE = ['pubg_mp9', 'pubg_o12', 'pubg_panzerfaust', 'pubg_skorpion', 'pubg_deagle', 'pubg_m79', 'pubg_mortar'];

const mapsOf = (id: string) => (REMOVED.includes(id) || LOBBY.includes(id) ? [] : ONLY_ON[id] || ALL_SPAWN_MAPS);
const isSame = (a: string[], b: string[]) => a.length === b.length && a.every(name => b.includes(name));

/** Replaces the maps of the first version. A list that the superadmin changed by hand stays. */
export function withSpawnMaps<T extends { id: string; maps?: string[] }>(weapon: T, builtIn?: { maps?: string[] }): T {
  if (!builtIn) return weapon;
  const isUntouched = !weapon.maps || isSame(weapon.maps, builtIn.maps || []);
  return isUntouched ? { ...weapon, maps: mapsOf(weapon.id) } : weapon;
}

export interface Spawn { kind: SpawnKind; maps: string[]; isEverywhere: boolean; isUnsure: boolean }

export function getSpawn(weapon: { id: string; maps?: string[] }): Spawn {
  const maps = weapon.maps || [];
  const isListed = isSame(maps, mapsOf(weapon.id));
  const kind: SpawnKind = !isListed ? 'world'
    : CRATE.includes(weapon.id) ? 'crate' : REMOVED.includes(weapon.id) ? 'removed' : LOBBY.includes(weapon.id) ? 'lobby' : 'world';
  return { kind, maps, isEverywhere: ALL_SPAWN_MAPS.every(name => maps.includes(name)), isUnsure: isListed && UNSURE.includes(weapon.id) };
}

/** Where to find it, in short words for the cards. */
export function spawnLabels(weapon: { id: string; maps?: string[] }, language: string): string[] {
  const de = language === 'de';
  const { kind, maps, isEverywhere } = getSpawn(weapon);
  if (kind === 'removed') return [de ? 'Zurzeit nicht mehr im Spiel' : 'Currently not in the game'];
  if (kind === 'lobby') return [de ? 'Nur auf der Startinsel' : 'Only on the starting island'];
  if (kind === 'crate') return [de ? 'Nur im Care Package' : 'Care package only', ...(isEverywhere ? [de ? 'Alle Karten' : 'All maps'] : maps)];
  if (isEverywhere) return [de ? 'Alle Karten' : 'All maps'];
  return maps.length ? maps : [de ? 'Unbekannt' : 'Unknown'];
}

/** What is special about a map: weapons that not every map has. */
export const isSpecialFor = (weapon: { id: string; maps?: string[] }, map: string) => {
  const spawn = getSpawn(weapon);
  return spawn.kind === 'world' && !spawn.isEverywhere && spawn.maps.includes(map);
};
