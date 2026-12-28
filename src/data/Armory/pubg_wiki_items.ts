import rows from './pubg_wiki_items.json';
import type { PubgCategoryGroup, PubgCustomizationItem } from './pubg_customization';

type Row = [name: string, key: string, group: string, level: number, rarity: string, crate: string, dropRate: string, image: string];

const LABELS: Record<string, string> = {
  "helmet": "Helmets",
  "vest": "Vests & Armor",
  "backpack": "Backpacks",
  "belt": "Belts",
  "parachute": "Parachutes",
  "outer": "Outerwear",
  "torso": "Shirts & Tops",
  "legs": "Pants & Skirts",
  "feet": "Shoes & Boots",
  "hands": "Gloves",
  "head": "Hats & Headwear",
  "mask": "Masks & Facewear",
  "eyes": "Glasses & Eyewear",
  "crate": "Weapon & Gear Crates",
  "sets": "Costume Sets",
  "keys": "Crate Keys",
  "hair": "Hairstyles",
  "face": "Faces & Models",
  "makeup": "Makeup & Warpaint",
  "emotes": "Emotes & Dances",
  "vehicle": "Vehicle Skins",
  "emblem": "Clan Emblems",
  "charms": "Weapon Charms",
  "lobby": "Lobby Backgrounds",
  "spray": "Sprays & Graffiti",
  "nameplate": "Nameplates",
  "pose": "Victory Poses",
  "consumable": "Consumables & BP"
};

const URL_PATHS: Record<string, string> = {
  equip: 'equip', clothing: 'clothing', boxes: 'boxes', appearance: 'appearance', other: 'other',
};

const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');

/** Items with their own picture on pubg.wiki.gg or pubgitems.info. Rarity from the wiki or pubgitems.info, crate and drop rate from the wiki. */
export const PUBG_WIKI_ITEMS: PubgCustomizationItem[] = (rows as unknown as Row[]).map(([name, key, group, level, rarity, crate, dropRate, image]) => ({
  // Sprays and nameplates often share a name, so items from pubgitems.info use their game id.
  id: image.includes('cdn.pubgitems.info') ? `item_${image.match(/(\d+)\.png$/)?.[1]}` : `wiki_${key}${level || ''}_${slug(name)}`,
  name,
  category: LABELS[key] || key,
  categoryGroup: group as PubgCategoryGroup,
  categoryKey: key,
  ...(level ? { level: level as 1 | 2 | 3 } : {}),
  description: crate ? `Source: ${crate}${dropRate ? `, drop rate ${dropRate} %` : ''}.` : '',
  description_de: crate ? `Quelle: ${crate}${dropRate ? `, Chance ${dropRate} %` : ''}.` : '',
  unlockedBy: crate || '–',
  unlockType: /PGI|PGC|PKL|PAI|FGS|GLL|Esports|Champion/.test(name) ? 'esports' : /crate/i.test(crate) ? 'crate' : 'rare',
  ...(crate ? { crate } : {}),
  rarity: rarity as PubgCustomizationItem['rarity'],
  image,
  pubgItemsUrl: `https://pubgitems.info/${key === 'charms' ? 'weapons/charm' : `${URL_PATHS[group]}/${key}`}`,
}));
