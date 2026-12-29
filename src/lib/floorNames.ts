import { RON_PLANS } from '../data/Maps/ron_plans.js';

/**
 * The floors keep the names of readyormaps as keys (plans, markers and saved maps rely on them).
 * This is what the player reads: the name printed on the original plan of the game, where it has one.
 */
const PRINTED: Record<string, Record<string, string>> = {
  ron_23mb: { 'Ground Floor': 'First Floor', 'First Floor': 'Second Floor', 'Second Floor': 'Third Floor' },
  ron_spider: { 'Ground Floor': 'First Floor' },
  ron_ides: { 'Ground Floor': 'Penthouse Floor' },
  ron_ends: { 'First Floor': 'Second Floor', 'Second Floor': 'Third Floor' },
  ron_valley: { Underground: 'Basement', 'Ground Floor': 'First Floor', 'First Floor': 'Second Floor', 'Second Floor': 'Third Floor' },
  ron_elephant: { 'Ground Floor': 'First Floor', 'First Floor': 'Second Floor' },
  ron_relapse: { 'Ground Floor': 'First Floor', 'First Floor': 'Second Floor', 'Second Floor': 'Third Floor' },
  ron_dorms: { 'First Floor': 'Top Floor' },
  ron_lawmaker: { 'Ground Floor': 'First Floor', 'First Floor': 'Second Floor', 'Second Floor': 'Third Floor' },
  ron_mirage: { 'Sun Deck': 'Pilot Deck' },
  ron_leviathan: { 'Ground Floor': 'Lower Level', 'First Floor': 'Middle Level', 'Second Floor': 'Top Level' },
  ron_hunger: { 'Ground Floor': 'First Floor', 'First Floor': 'Second Floor' },
  ron_stolen_valor: { Basement: 'Basement Level', 'Ground Floor': 'First Level', 'First Floor': 'Second Level' },
};

/** From the bottom to the top. */
const HEIGHT = [
  'Engineering Deck', 'Underground', 'Basement', 'Vault', 'Lower Deck', 'Ground Floor', 'Middle Deck', 'First Floor', 'Upper Deck',
  'Second Floor', 'Sun Deck', '19th Floor', '20th Floor', '21st Floor', '22nd Floor', 'Roof',
];

const isBuiltIn = (map: any) => Boolean(map?.id && (RON_PLANS as Record<string, unknown>)[map.id]);

export function getFloorLabel(map: any, index: number): string {
  const floor = map?.blueprints?.[index];
  return floor?.label || PRINTED[map?.id]?.[floor?.name] || floor?.name || `Floor ${index + 1}`;
}

/** New name of a floor. Built-in floors keep their key, otherwise they would lose their plans and markers. */
export const renameFloor = (map: any, floor: any, name: string) =>
  isBuiltIn(map) && (RON_PLANS as any)[map.id][floor.name] ? { ...floor, label: name } : { ...floor, name };

/** True if the floors have a known height. Then their order is fixed. */
export const hasFixedFloorOrder = (map: any) =>
  isBuiltIn(map) && (map.blueprints || []).every((floor: any) => HEIGHT.includes(floor?.name));

/** Indexes of the floors from the bottom to the top. */
export function getFloorOrder(map: any): number[] {
  const indexes = (map?.blueprints || []).map((_: unknown, index: number) => index);
  if (!hasFixedFloorOrder(map)) return indexes;
  const height = (index: number) => HEIGHT.indexOf(map.blueprints[index].name);
  return indexes.sort((a: number, b: number) => height(a) - height(b));
}
