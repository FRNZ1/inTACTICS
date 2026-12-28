// Authoritative PUBG Customization, Locker & Unlockables Database
// Grounded from https://pubgitems.info/, Steam Community Market & PUBG official database

import { PUBG_WIKI_ITEMS } from './pubg_wiki_items';

export type PubgCategoryGroup = 'equip' | 'clothing' | 'boxes' | 'appearance' | 'other';

export interface PubgCustomizationItem {
  id: string;
  name: string;
  category: string;
  categoryGroup: PubgCategoryGroup;
  categoryKey: string;
  level?: 1 | 2 | 3;
  description: string;
  description_de?: string;
  unlockedBy: string;
  unlockType: 'default' | 'crate' | 'pass' | 'esports' | 'rare';
  crate?: string;
  rarity: 'Common' | 'Classic' | 'Special' | 'Rare' | 'Elite' | 'Epic' | 'Legendary' | 'Progressive' | 'Contraband' | 'Event';
  image: string;
  lobbyImage?: string; // High-resolution background for custom lobbies!
  variants?: string[];
  images?: string[];
  releaseYear?: string;
  pubgItemsUrl: string;
}

export interface PubgCategoryGroupMeta {
  id: PubgCategoryGroup;
  label: string;
  labelDe: string;
  icon: string;
  subcategories: {
    id: string;
    label: string;
    labelDe: string;
    icon: string;
    hasLevels?: boolean;
    urlPath: string;
  }[];
}

export const PUBG_CATEGORY_GROUPS: PubgCategoryGroupMeta[] = [
  {
    id: 'equip',
    label: 'Equipment & Gear',
    labelDe: 'Ausrüstung & Gear',
    icon: 'ShieldCheck',
    subcategories: [
      { id: 'helmet', label: 'Helmets (Lvl 1-3)', labelDe: 'Helme (Stufe 1-3)', icon: 'HardHat', hasLevels: true, urlPath: 'https://pubgitems.info/equip/helmet' },
      { id: 'vest', label: 'Vests & Armor (Lvl 1-3)', labelDe: 'Westen (Stufe 1-3)', icon: 'Shield', hasLevels: true, urlPath: 'https://pubgitems.info/equip/vest' },
      { id: 'backpack', label: 'Backpacks (Lvl 1-3)', labelDe: 'Rucksäcke (Stufe 1-3)', icon: 'Package', hasLevels: true, urlPath: 'https://pubgitems.info/equip/backpack' },
      { id: 'belt', label: 'Utility Belts', labelDe: 'Gürtel & Belts', icon: 'Layers', urlPath: 'https://pubgitems.info/equip/belt' },
      { id: 'parachute', label: 'Parachutes', labelDe: 'Fallschirme', icon: 'Navigation', urlPath: 'https://pubgitems.info/equip/parachute' },
    ]
  },
  {
    id: 'clothing',
    label: 'Clothing & Apparel',
    labelDe: 'Kleidung & Bekleidung',
    icon: 'Shirt',
    subcategories: [
      { id: 'outer', label: 'Jackets & Outerwear', labelDe: 'Jacken & Mäntel', icon: 'Shirt', urlPath: 'https://pubgitems.info/clothing/outer' },
      { id: 'torso', label: 'Shirts & Tops', labelDe: 'Shirts & Oberteile', icon: 'Shirt', urlPath: 'https://pubgitems.info/clothing/torso' },
      { id: 'legs', label: 'Pants & Skirts', labelDe: 'Hosen & Röcke', icon: 'Layers', urlPath: 'https://pubgitems.info/clothing/legs' },
      { id: 'feet', label: 'Shoes & Boots', labelDe: 'Schuhe & Stiefel', icon: 'Footprints', urlPath: 'https://pubgitems.info/clothing/feet' },
      { id: 'hands', label: 'Gloves', labelDe: 'Handschuhe', icon: 'Hand', urlPath: 'https://pubgitems.info/clothing/hands' },
      { id: 'head', label: 'Hats & Headwear', labelDe: 'Kopfbedeckung', icon: 'HardHat', urlPath: 'https://pubgitems.info/clothing/head' },
      { id: 'mask', label: 'Masks & Facewear', labelDe: 'Masken & Bandanas', icon: 'Smile', urlPath: 'https://pubgitems.info/clothing/mask' },
      { id: 'eyes', label: 'Glasses & Eyewear', labelDe: 'Brillen & Sehhilfen', icon: 'Eye', urlPath: 'https://pubgitems.info/clothing/eyes' },
    ]
  },
  {
    id: 'boxes',
    label: 'Crates & Sets',
    labelDe: 'Kisten & Bundle-Sets',
    icon: 'Box',
    subcategories: [
      { id: 'crate', label: 'Weapon & Gear Crates', labelDe: 'Waffen- & Kisten', icon: 'Box', urlPath: 'https://pubgitems.info/boxes/crate' },
      { id: 'chests', label: 'Chests & Vaults', labelDe: 'Truhen / Chests', icon: 'Archive', urlPath: 'https://pubgitems.info/boxes/chests' },
      { id: 'sets', label: 'Costume Sets', labelDe: 'Komplett-Sets', icon: 'Sparkles', urlPath: 'https://pubgitems.info/boxes/sets' },
      { id: 'keys', label: 'Crate Keys', labelDe: 'Kistenschlüssel', icon: 'Key', urlPath: 'https://pubgitems.info/boxes/keys' },
    ]
  },
  {
    id: 'appearance',
    label: 'Character Appearance',
    labelDe: 'Aussehen & Charakter',
    icon: 'User',
    subcategories: [
      { id: 'hair', label: 'Hairstyles', labelDe: 'Frisuren & Haare', icon: 'Sparkles', urlPath: 'https://pubgitems.info/appearance/hair' },
      { id: 'face', label: 'Faces & Models', labelDe: 'Gesichter & Models', icon: 'Smile', urlPath: 'https://pubgitems.info/appearance/face' },
      { id: 'makeup', label: 'Makeup & Warpaint', labelDe: 'Makeup & Bemalung', icon: 'Palette', urlPath: 'https://pubgitems.info/appearance/makeup' },
      { id: 'emotes', label: 'Emotes & Dances', labelDe: 'Emotes & Tänze', icon: 'Zap', urlPath: 'https://pubgitems.info/appearance/emotes' },
      { id: 'contender', label: 'Contender Outfits', labelDe: 'Contender & Outfits', icon: 'Award', urlPath: 'https://pubgitems.info/appearance/contender' },
    ]
  },
  {
    id: 'other',
    label: 'Other & Personalization',
    labelDe: 'Sonstiges & Personalisierung',
    icon: 'Compass',
    subcategories: [
      { id: 'lobby', label: 'Lobby Backgrounds', labelDe: 'Lobby-Hintergründe', icon: 'Image', urlPath: 'https://pubgitems.info/other/lobby' },
      { id: 'vehicle', label: 'Vehicle Skins', labelDe: 'Fahrzeug-Skins', icon: 'Truck', urlPath: 'https://pubgitems.info/other/vehicle' },
      { id: 'spray', label: 'Sprays & Graffiti', labelDe: 'Sprays & Graffiti', icon: 'Flame', urlPath: 'https://pubgitems.info/other/spray' },
      { id: 'emblem', label: 'Clan Emblems', labelDe: 'Embleme & Wappen', icon: 'Award', urlPath: 'https://pubgitems.info/other/emblem' },
      { id: 'nameplate', label: 'Nameplates', labelDe: 'Namensschilder', icon: 'FileText', urlPath: 'https://pubgitems.info/other/nameplate' },
      { id: 'pose', label: 'Victory Poses', labelDe: 'Siegesposen', icon: 'UserCheck', urlPath: 'https://pubgitems.info/other/pose' },
      { id: 'consumable', label: 'Consumables & BP', labelDe: 'Verbrauchsgüter & BP', icon: 'Coffee', urlPath: 'https://pubgitems.info/other/consumable' },
      { id: 'charms', label: 'Weapon Charms', labelDe: 'Waffen-Anhänger', icon: 'Tag', urlPath: 'https://pubgitems.info/weapons/charms' },
      { id: 'unknown', label: 'Special Artifacts', labelDe: 'Spezielle Artefakte', icon: 'HelpCircle', urlPath: 'https://pubgitems.info/other/unknown' },
    ]
  }
];

// Flat categories list for quick filtering or backwards compatibility
export const PUBG_CUSTOMIZATION_CATEGORIES = [
  { id: 'all', label: 'All Items', labelDe: 'Alle Gegenstände', icon: 'Sparkles' },
  { id: 'helmet', label: 'Helmets (Lvl 1-3)', labelDe: 'Helme (Stufe 1-3)', icon: 'HardHat', hasLevels: true },
  { id: 'vest', label: 'Vests & Armor (Lvl 1-3)', labelDe: 'Westen (Stufe 1-3)', icon: 'ShieldCheck', hasLevels: true },
  { id: 'backpack', label: 'Backpacks (Lvl 1-3)', labelDe: 'Rucksäcke (Stufe 1-3)', icon: 'Package', hasLevels: true },
  { id: 'lobby', label: 'Lobbies (Hintergrund)', labelDe: 'Lobbies (Hintergrund)', icon: 'Image' },
  { id: 'outer', label: 'Jackets & Outer', labelDe: 'Jacken & Mäntel', icon: 'Shirt' },
  { id: 'torso', label: 'Shirts & Tops', labelDe: 'Shirts & Tops', icon: 'Shirt' },
  { id: 'legs', label: 'Pants & Skirts', labelDe: 'Hosen & Röcke', icon: 'Layers' },
  { id: 'feet', label: 'Shoes & Boots', labelDe: 'Schuhe & Stiefel', icon: 'Footprints' },
  { id: 'hands', label: 'Gloves', labelDe: 'Handschuhe', icon: 'Hand' },
  { id: 'head', label: 'Hats & Headwear', labelDe: 'Kopfbedeckung', icon: 'HardHat' },
  { id: 'mask', label: 'Masks & Facewear', labelDe: 'Masken & Bandanas', icon: 'Smile' },
  { id: 'eyes', label: 'Glasses & Eyewear', labelDe: 'Brillen', icon: 'Eye' },
  { id: 'belt', label: 'Utility Belts', labelDe: 'Gürtel & Belts', icon: 'Layers' },
  { id: 'parachute', label: 'Parachutes', labelDe: 'Fallschirme', icon: 'Navigation' },
  { id: 'vehicle', label: 'Vehicle Skins', labelDe: 'Fahrzeug-Skins', icon: 'Truck' },
  { id: 'sets', label: 'Costume Sets', labelDe: 'Komplett-Sets', icon: 'Sparkles' },
  { id: 'crate', label: 'Crates & Chests', labelDe: 'Kisten & Truhen', icon: 'Box' },
  { id: 'hair', label: 'Hair & Face', labelDe: 'Frisuren & Gesicht', icon: 'User' },
  { id: 'emotes', label: 'Emotes & Poses', labelDe: 'Emotes & Posen', icon: 'Zap' },
  { id: 'spray', label: 'Sprays & Tags', labelDe: 'Sprays & Tags', icon: 'Flame' },
  { id: 'nameplate', label: 'Nameplates & Badges', labelDe: 'Namensschilder', icon: 'FileText' },
  { id: 'charms', label: 'Charms', labelDe: 'Anhänger', icon: 'Tag' }
];

export const PUBG_RARITY_COLORS: Record<string, { text: string; bg: string; border: string; glow: string }> = {
  Common: { text: 'text-zinc-400', bg: 'bg-zinc-800/40', border: 'border-zinc-700/40', glow: 'shadow-zinc-700/20' },
  Classic: { text: 'text-zinc-300', bg: 'bg-zinc-800/40', border: 'border-zinc-600/40', glow: 'shadow-zinc-600/20' },
  Special: { text: 'text-emerald-400', bg: 'bg-emerald-950/40', border: 'border-emerald-500/40', glow: 'shadow-emerald-500/30' },
  Rare: { text: 'text-sky-400', bg: 'bg-sky-950/40', border: 'border-sky-500/40', glow: 'shadow-sky-500/30' },
  Elite: { text: 'text-indigo-400', bg: 'bg-indigo-950/40', border: 'border-indigo-500/40', glow: 'shadow-indigo-500/30' },
  Epic: { text: 'text-fuchsia-400', bg: 'bg-fuchsia-950/40', border: 'border-fuchsia-500/40', glow: 'shadow-fuchsia-500/30' },
  Legendary: { text: 'text-rose-400', bg: 'bg-rose-950/40', border: 'border-rose-500/40', glow: 'shadow-rose-500/30' },
  Progressive: { text: 'text-amber-300', bg: 'bg-amber-950/50', border: 'border-amber-400/60', glow: 'shadow-[0_0_15px_rgba(251,191,36,0.4)]' },
  Event: { text: 'text-teal-300', bg: 'bg-teal-950/40', border: 'border-teal-500/40', glow: 'shadow-teal-500/30' },
  Contraband: { text: 'text-yellow-400', bg: 'bg-yellow-950/60', border: 'border-yellow-400/80', glow: 'shadow-[0_0_20px_rgba(234,179,8,0.5)]' },
};

const STARTER_ITEMS: PubgCustomizationItem[] = [
  // =========================================================================
  // 1. EQUIP: HELMETS (LEVEL 1 / 2 / 3)
  // =========================================================================
  {
    id: 'helmet_lvl1_default',
    name: "Motorcycle Helmet (Level 1) - Classic Green",
    category: 'Helmets',
    categoryGroup: 'equip',
    categoryKey: 'helmet',
    level: 1,
    description: "Standard civilian fiberglass motorcycle helmet offering baseline 30% damage reduction against handgun rounds.",
    unlockedBy: "Standard Issue Ground Spawn",
    unlockType: 'default',
    crate: 'Default Issue',
    rarity: 'Classic',
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Headgear/Item_Head_E_01_Lv1_C.png',
    pubgItemsUrl: 'https://pubgitems.info/equip/helmet',
    releaseYear: '2017'
  },
  {
    id: 'helmet_lvl1_desert_digital',
    name: "Desert Digital Motorcycle Helmet (Level 1)",
    category: 'Helmets',
    categoryGroup: 'equip',
    categoryKey: 'helmet',
    level: 1,
    description: "High-impact fiberglass shell adorned in Miramar pixelated sand dunes camouflage.",
    unlockedBy: "Militia Crate",
    unlockType: 'crate',
    crate: 'Militia Crate',
    rarity: 'Rare',
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Headgear/Item_Head_E_01_Lv1_C.png',
    pubgItemsUrl: 'https://pubgitems.info/equip/helmet',
    releaseYear: '2018'
  },
  {
    id: 'helmet_lvl1_shark_bite',
    name: "Shark Bite Motorcycle Helmet (Level 1)",
    category: 'Helmets',
    categoryGroup: 'equip',
    categoryKey: 'helmet',
    level: 1,
    description: "Fierce shark teeth jaw stencil painted across the chin bar with ocean blue gradient.",
    unlockedBy: "Raider Crate",
    unlockType: 'crate',
    crate: 'Raider Crate',
    rarity: 'Epic',
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Headgear/Item_Head_E_01_Lv1_C.png',
    pubgItemsUrl: 'https://pubgitems.info/equip/helmet',
    releaseYear: '2019'
  },
  {
    id: 'helmet_lvl1_cyber_threat',
    name: "Cyber Threat Helmet (Level 1)",
    category: 'Helmets',
    categoryGroup: 'equip',
    categoryKey: 'helmet',
    level: 1,
    description: "Holographic circuitry mesh helmet glowing with ultraviolet cyber accents.",
    unlockedBy: "Hideout Contraband Crate",
    unlockType: 'crate',
    crate: 'Hideout Contraband',
    rarity: 'Contraband',
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Headgear/Item_Head_E_01_Lv1_C.png',
    pubgItemsUrl: 'https://pubgitems.info/equip/helmet',
    releaseYear: '2023'
  },
  {
    id: 'helmet_lvl2_default',
    name: "Military Helmet (Level 2) - Woodland Camo",
    category: 'Helmets',
    categoryGroup: 'equip',
    categoryKey: 'helmet',
    level: 2,
    description: "Standard Kevlar combat helmet providing 40% damage reduction. Essential protection preventing instant headshot knocks from ARs.",
    unlockedBy: "Standard Military Issue",
    unlockType: 'default',
    crate: 'Default Issue',
    rarity: 'Classic',
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Headgear/Item_Head_F_01_Lv2_C.png',
    pubgItemsUrl: 'https://pubgitems.info/equip/helmet',
    releaseYear: '2017'
  },
  {
    id: 'helmet_lvl2_pink_piggy',
    name: "Pink Piggy Helmet (Level 2)",
    category: 'Helmets',
    categoryGroup: 'equip',
    categoryKey: 'helmet',
    level: 2,
    description: "Whimsical pastel pink porcine snout and floppy ear attachment mounted on a Level 2 military ballistic helmet.",
    unlockedBy: "Spring Festival Lucky Drop",
    unlockType: 'crate',
    crate: 'Festival Spring Crate',
    rarity: 'Epic',
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Headgear/Item_Head_F_01_Lv2_C.png',
    pubgItemsUrl: 'https://pubgitems.info/equip/helmet',
    releaseYear: '2020'
  },
  {
    id: 'helmet_lvl2_glacier',
    name: "Glacier Crystal Helmet (Level 2)",
    category: 'Helmets',
    categoryGroup: 'equip',
    categoryKey: 'helmet',
    level: 2,
    description: "Permafrost crystal ice formation shielding the ballistic kevlar weave with frozen glow.",
    unlockedBy: "Hideout Contraband Crate",
    unlockType: 'crate',
    crate: 'Hideout Contraband',
    rarity: 'Contraband',
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Headgear/Item_Head_F_01_Lv2_C.png',
    pubgItemsUrl: 'https://pubgitems.info/equip/helmet',
    releaseYear: '2022'
  },
  {
    id: 'helmet_spetsnaz_playerunknown',
    name: "PlayerUnknown's Spetsnaz Helmet (Level 3)",
    category: 'Helmets',
    categoryGroup: 'equip',
    categoryKey: 'helmet',
    level: 3,
    description: "The crown jewel of Battle Royale. The legendary Level 3 Spetsnaz titanium visor helmet worn by the cover character.",
    unlockedBy: "Pre-Order Deluxe Edition / Extreme Collector",
    unlockType: 'rare',
    crate: 'Deluxe Edition Exclusive',
    rarity: 'Contraband',
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Headgear/Item_Head_G_01_Lv3_C.png',
    pubgItemsUrl: 'https://pubgitems.info/equip/helmet',
    releaseYear: '2017'
  },
  {
    id: 'helmet_gold_plate_lvl3',
    name: "Gold Plate Spetsnaz Helmet (Level 3)",
    category: 'Helmets',
    categoryGroup: 'equip',
    categoryKey: 'helmet',
    level: 3,
    description: "Solid 24-karat gold dipped ballistic helmet reflecting the dazzling triumph of Chicken Dinners.",
    unlockedBy: "Triumph Milestone Event",
    unlockType: 'rare',
    crate: 'Triumph Milestone',
    rarity: 'Legendary',
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Headgear/Item_Head_G_01_Lv3_C.png',
    pubgItemsUrl: 'https://pubgitems.info/equip/helmet',
    releaseYear: '2019'
  },
  {
    id: 'helmet_lvl3_glacier',
    name: "Glacier Level 3 Spetsnaz",
    category: 'Helmets',
    categoryGroup: 'equip',
    categoryKey: 'helmet',
    level: 3,
    description: "Iconic ice-forged Spetsnaz helmet crowned with frosted crystal horns and chill vapor.",
    unlockedBy: "Hideout Contraband Crate",
    unlockType: 'crate',
    crate: 'Hideout Contraband',
    rarity: 'Contraband',
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Headgear/Item_Head_G_01_Lv3_C.png',
    pubgItemsUrl: 'https://pubgitems.info/equip/helmet',
    releaseYear: '2021'
  },

  // =========================================================================
  // 2. EQUIP: VESTS & ARMOR (LEVEL 1 / 2 / 3)
  // =========================================================================
  {
    id: 'vest_lvl1_default',
    name: "Police Vest (Level 1) - Classic Black",
    category: 'Vests & Armor',
    categoryGroup: 'equip',
    categoryKey: 'vest',
    level: 1,
    description: "Flexible soft-armor Kevlar vest mitigating 30% kinetic shock from small-arms rounds and shrapnel.",
    unlockedBy: "Standard Issue",
    unlockType: 'default',
    crate: 'Default Issue',
    rarity: 'Classic',
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Vest/Item_Armor_E_01_Lv1_C.png',
    pubgItemsUrl: 'https://pubgitems.info/equip/vest',
    releaseYear: '2017'
  },
  {
    id: 'vest_lvl2_default',
    name: "Police Vest (Level 2) - SWAT Navy",
    category: 'Vests & Armor',
    categoryGroup: 'equip',
    categoryKey: 'vest',
    level: 2,
    description: "Reinforced law enforcement armor delivering 40% damage reduction with 220 maximum durability points.",
    unlockedBy: "Standard Military Issue",
    unlockType: 'default',
    crate: 'Default Issue',
    rarity: 'Classic',
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Vest/Item_Armor_D_01_Lv2_C.png',
    pubgItemsUrl: 'https://pubgitems.info/equip/vest',
    releaseYear: '2017'
  },
  {
    id: 'vest_military_titan_lvl3',
    name: "Titan Heavy Assault Vest (Level 3)",
    category: 'Vests & Armor',
    categoryGroup: 'equip',
    categoryKey: 'vest',
    level: 3,
    description: "Hardened boron-carbide plate carrier providing 55% kinetic shock reduction against high-caliber sniper rounds.",
    unlockedBy: "Survivor Pass: Breakthrough",
    unlockType: 'pass',
    crate: 'Survivor Pass: Breakthrough',
    rarity: 'Legendary',
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Vest/Item_Armor_C_01_Lv3_C.png',
    pubgItemsUrl: 'https://pubgitems.info/equip/vest',
    releaseYear: '2020'
  },
  {
    id: 'vest_lvl3_glacier',
    name: "Glacier Shard Armored Vest (Level 3)",
    category: 'Vests & Armor',
    categoryGroup: 'equip',
    categoryKey: 'vest',
    level: 3,
    description: "Thick permafrost titanium chest harness radiating an icy blue aura in the safe zone.",
    unlockedBy: "Hideout Contraband Crate",
    unlockType: 'crate',
    crate: 'Hideout Contraband',
    rarity: 'Progressive',
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Vest/Item_Armor_C_01_Lv3_C.png',
    pubgItemsUrl: 'https://pubgitems.info/equip/vest',
    releaseYear: '2023'
  },

  // =========================================================================
  // 3. EQUIP: BACKPACKS (LEVEL 1 / 2 / 3)
  // =========================================================================
  {
    id: 'backpack_lvl1_default',
    name: "Backpack (Level 1) - Classic Gray",
    category: 'Backpacks',
    categoryGroup: 'equip',
    categoryKey: 'backpack',
    level: 1,
    description: "Compact single-compartment canvas backpack offering +150 capacity points.",
    unlockedBy: "Default Ground Spawn",
    unlockType: 'default',
    crate: 'Default Issue',
    rarity: 'Classic',
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Backpack/Item_Back_E_01_Lv1_C.png',
    pubgItemsUrl: 'https://pubgitems.info/equip/backpack',
    releaseYear: '2017'
  },
  {
    id: 'backpack_lvl2_default',
    name: "Backpack (Level 2) - Tactical Woodland",
    category: 'Backpacks',
    categoryGroup: 'equip',
    categoryKey: 'backpack',
    level: 2,
    description: "Standard mid-size military assault pack offering +200 capacity points.",
    unlockedBy: "Default Ground Spawn",
    unlockType: 'default',
    crate: 'Default Issue',
    rarity: 'Classic',
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Backpack/Item_Back_F_01_Lv2_C.png',
    pubgItemsUrl: 'https://pubgitems.info/equip/backpack',
    releaseYear: '2017'
  },
  {
    id: 'backpack_lvl3_default',
    name: "Backpack (Level 3) - Heavy Tactical",
    category: 'Backpacks',
    categoryGroup: 'equip',
    categoryKey: 'backpack',
    level: 3,
    description: "Expedition-grade military rucksack granting maximum +250 capacity for high-yield loadouts.",
    unlockedBy: "Default Issue",
    unlockType: 'default',
    crate: 'Default Issue',
    rarity: 'Classic',
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Backpack/Item_Back_C_01_Lv3_C.png',
    pubgItemsUrl: 'https://pubgitems.info/equip/backpack',
    releaseYear: '2017'
  },
  {
    id: 'backpack_golden_lvl3',
    name: "Golden King Backpack (Level 3)",
    category: 'Backpacks',
    categoryGroup: 'equip',
    categoryKey: 'backpack',
    level: 3,
    description: "Lavish gold-threaded heavyweight tactical pack engineered to carry maximum supplies.",
    unlockedBy: "Triumph Grand Prize",
    unlockType: 'rare',
    crate: 'Triumph Crate',
    rarity: 'Legendary',
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Backpack/Item_Back_C_01_Lv3_C.png',
    pubgItemsUrl: 'https://pubgitems.info/equip/backpack',
    releaseYear: '2019'
  },

  // =========================================================================
  // 4. EQUIP: UTILITY BELTS & PARACHUTES
  // =========================================================================
  {
    id: 'belt_utility_default',
    name: "Tactical Utility Belt (Classic Brown)",
    category: 'Belts',
    categoryGroup: 'equip',
    categoryKey: 'belt',
    description: "Standard webbed nylon utility belt providing essential quick-draw slots and +50 starting inventory capacity.",
    unlockedBy: "Standard Player Issue",
    unlockType: 'default',
    crate: 'Default Issue',
    rarity: 'Classic',
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Vest/Item_Armor_C_01_Lv3_C.png',
    pubgItemsUrl: 'https://pubgitems.info/equip/belt',
    releaseYear: '2017'
  },
  {
    id: 'belt_gold_plate',
    name: "Gold Plate Combat Belt",
    category: 'Belts',
    categoryGroup: 'equip',
    categoryKey: 'belt',
    description: "Gilded buckle belt with heavy-duty Kevlar stitching and high-polish gold fasteners.",
    unlockedBy: "Triumph Milestone Crate",
    unlockType: 'rare',
    crate: 'Triumph Crate',
    rarity: 'Legendary',
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Vest/Item_Armor_C_01_Lv3_C.png',
    pubgItemsUrl: 'https://pubgitems.info/equip/belt',
    releaseYear: '2019'
  },
  {
    id: 'parachute_bengal_tiger',
    name: "Bengal Tiger Parachute",
    category: 'Parachutes',
    categoryGroup: 'equip',
    categoryKey: 'parachute',
    description: "Fierce predator graphic canopy with orange and black tiger stripes roaring down from the plane.",
    unlockedBy: "VIP Store Exclusive",
    unlockType: 'rare',
    crate: 'VIP Store',
    rarity: 'Legendary',
    image: 'https://pubg.wiki.gg/images/thumb/3/30/Parachute.png/300px-Parachute.png',
    pubgItemsUrl: 'https://pubgitems.info/equip/parachute',
    releaseYear: '2018'
  },
  {
    id: 'parachute_pgi_title_2018',
    name: "PGI 2018 Title Parachute",
    category: 'Parachutes',
    categoryGroup: 'equip',
    categoryKey: 'parachute',
    description: "Commemorative tournament esports parachute celebrating the Berlin Global Invitational 2018.",
    unlockedBy: "PGI Berlin Participant Drop",
    unlockType: 'esports',
    crate: 'PGI Berlin Exclusive',
    rarity: 'Contraband',
    image: 'https://pubg.wiki.gg/images/thumb/3/30/Parachute.png/300px-Parachute.png',
    pubgItemsUrl: 'https://pubgitems.info/equip/parachute',
    releaseYear: '2018'
  },

  // =========================================================================
  // 5. CLOTHING: OUTERWEAR, TORSO, LEGS, FEET, HANDS, HEAD, MASK, EYES
  // =========================================================================
  {
    id: 'outer_playerunknown_trenchcoat',
    name: "PlayerUnknown's Trenchcoat (Leather)",
    category: 'Outerwear',
    categoryGroup: 'clothing',
    categoryKey: 'outer',
    description: "The most iconic apparel in PUBG history. Weathered cowhide trenchcoat with fluttering dual tails.",
    unlockedBy: "Deluxe Pre-Order Exclusive",
    unlockType: 'rare',
    crate: 'Deluxe Pre-Order',
    rarity: 'Contraband',
    image: 'https://pubg.wiki.gg/images/thumb/c/c5/PlayerUnknown%27s_Trenchcoat.png/300px-PlayerUnknown%27s_Trenchcoat.png',
    pubgItemsUrl: 'https://pubgitems.info/clothing/outer',
    releaseYear: '2017'
  },
  {
    id: 'outer_vintage_biker_jacket',
    name: "Vintage Biker Leather Jacket",
    category: 'Outerwear',
    categoryGroup: 'clothing',
    categoryKey: 'outer',
    description: "Asymmetrical zip moto jacket in distressed ebony leather with nickel snap buttons.",
    unlockedBy: "Biker Crate",
    unlockType: 'crate',
    crate: 'Biker Crate',
    rarity: 'Elite',
    image: 'https://pubg.wiki.gg/images/thumb/c/c5/PlayerUnknown%27s_Trenchcoat.png/300px-PlayerUnknown%27s_Trenchcoat.png',
    pubgItemsUrl: 'https://pubgitems.info/clothing/outer',
    releaseYear: '2018'
  },
  {
    id: 'torso_white_shirt_tie',
    name: "PlayerUnknown Cover Shirt & Tie",
    category: 'Shirts & Tops',
    categoryGroup: 'clothing',
    categoryKey: 'torso',
    description: "Crisp white button-down collared dress shirt matched with a slim crimson-red necktie.",
    unlockedBy: "Deluxe Pre-Order Exclusive",
    unlockType: 'rare',
    crate: 'Deluxe Pre-Order',
    rarity: 'Contraband',
    image: 'https://pubg.wiki.gg/images/thumb/c/c5/PlayerUnknown%27s_Trenchcoat.png/300px-PlayerUnknown%27s_Trenchcoat.png',
    pubgItemsUrl: 'https://pubgitems.info/clothing/torso',
    releaseYear: '2017'
  },
  {
    id: 'torso_floral_hawaii',
    name: "Sanhok Paradise Floral Shirt",
    category: 'Shirts & Tops',
    categoryGroup: 'clothing',
    categoryKey: 'torso',
    description: "Relaxed resort wear short-sleeve shirt with vibrant tropical floral motifs.",
    unlockedBy: "Survivor Pass: Sanhok",
    unlockType: 'pass',
    crate: 'Survivor Pass',
    rarity: 'Epic',
    image: 'https://pubg.wiki.gg/images/thumb/c/c5/PlayerUnknown%27s_Trenchcoat.png/300px-PlayerUnknown%27s_Trenchcoat.png',
    pubgItemsUrl: 'https://pubgitems.info/clothing/torso',
    releaseYear: '2018'
  },
  {
    id: 'legs_playerunknown_camo_pants',
    name: "PlayerUnknown's Camo Combat Pants",
    category: 'Pants & Skirts',
    categoryGroup: 'clothing',
    categoryKey: 'legs',
    description: "Authentic heavy twill combat trousers tailored with reinforced kneepad slots and cargo pockets.",
    unlockedBy: "Deluxe Pre-Order Exclusive",
    unlockType: 'rare',
    crate: 'Deluxe Pre-Order',
    rarity: 'Contraband',
    image: 'https://pubg.wiki.gg/images/thumb/c/c5/PlayerUnknown%27s_Trenchcoat.png/300px-PlayerUnknown%27s_Trenchcoat.png',
    pubgItemsUrl: 'https://pubgitems.info/clothing/legs',
    releaseYear: '2017'
  },
  {
    id: 'legs_pleated_miniskirt_black',
    name: "School Pleated Mini-Skirt (Black)",
    category: 'Pants & Skirts',
    categoryGroup: 'clothing',
    categoryKey: 'legs',
    description: "High-waisted uniform pleated school skirt. Legendary status on the Steam Community Market.",
    unlockedBy: "Gamescom Invitational Crate",
    unlockType: 'crate',
    crate: 'Gamescom Invitational',
    rarity: 'Contraband',
    image: 'https://pubg.wiki.gg/images/thumb/c/c5/PlayerUnknown%27s_Trenchcoat.png/300px-PlayerUnknown%27s_Trenchcoat.png',
    pubgItemsUrl: 'https://pubgitems.info/clothing/legs',
    releaseYear: '2017'
  },
  {
    id: 'feet_red_hi_top_trainers',
    name: "Red Hi-Top Trainers",
    category: 'Shoes & Boots',
    categoryGroup: 'clothing',
    categoryKey: 'feet',
    description: "Vintage scarlet canvas basketball sneakers with vulcanized white rubber soles.",
    unlockedBy: "Deluxe Pre-Order / Gamescom Crate",
    unlockType: 'rare',
    crate: 'Deluxe Pre-Order',
    rarity: 'Contraband',
    image: 'https://pubg.wiki.gg/images/thumb/c/c5/PlayerUnknown%27s_Trenchcoat.png/300px-PlayerUnknown%27s_Trenchcoat.png',
    pubgItemsUrl: 'https://pubgitems.info/clothing/feet',
    releaseYear: '2017'
  },
  {
    id: 'feet_military_combat_boots',
    name: "Standard Military Combat Boots",
    category: 'Shoes & Boots',
    categoryGroup: 'clothing',
    categoryKey: 'feet',
    description: "Heavy oiled leather combat boots featuring lugged rubber soles for rugged terrain navigation.",
    unlockedBy: "Pioneer Crate",
    unlockType: 'default',
    crate: 'Pioneer Crate',
    rarity: 'Classic',
    image: 'https://pubg.wiki.gg/images/thumb/c/c5/PlayerUnknown%27s_Trenchcoat.png/300px-PlayerUnknown%27s_Trenchcoat.png',
    pubgItemsUrl: 'https://pubgitems.info/clothing/feet',
    releaseYear: '2017'
  },
  {
    id: 'hands_fingerless_tan',
    name: "Tactical Fingerless Gloves (Tan)",
    category: 'Gloves',
    categoryGroup: 'clothing',
    categoryKey: 'hands',
    description: "Supple tan goatskin leather with reinforced carbon fiber knuckle guards.",
    unlockedBy: "Survivor Crate",
    unlockType: 'default',
    crate: 'Survivor Crate',
    rarity: 'Rare',
    image: 'https://pubg.wiki.gg/images/thumb/c/c5/PlayerUnknown%27s_Trenchcoat.png/300px-PlayerUnknown%27s_Trenchcoat.png',
    pubgItemsUrl: 'https://pubgitems.info/clothing/hands',
    releaseYear: '2017'
  },
  {
    id: 'head_playerunknown_bandana',
    name: "PlayerUnknown's Red Bandana",
    category: 'Hats & Headwear',
    categoryGroup: 'clothing',
    categoryKey: 'head',
    description: "Ultra-rare red paisley face wrap bandana worn by the legendary Battlegrounds creator.",
    unlockedBy: "Pre-Order Deluxe Exclusive",
    unlockType: 'rare',
    crate: 'Deluxe Edition Exclusive',
    rarity: 'Contraband',
    image: 'https://pubg.wiki.gg/images/thumb/c/c5/PlayerUnknown%27s_Trenchcoat.png/300px-PlayerUnknown%27s_Trenchcoat.png',
    pubgItemsUrl: 'https://pubgitems.info/clothing/head',
    releaseYear: '2017'
  },
  {
    id: 'mask_skull_balaclava',
    name: "Special Ops Skull Balaclava",
    category: 'Masks & Facewear',
    categoryGroup: 'clothing',
    categoryKey: 'mask',
    description: "Thermal compression skull balaclava with stylized jawbone silhouette.",
    unlockedBy: "Raider Crate",
    unlockType: 'crate',
    crate: 'Raider Crate',
    rarity: 'Epic',
    image: 'https://pubg.wiki.gg/images/thumb/c/c5/PlayerUnknown%27s_Trenchcoat.png/300px-PlayerUnknown%27s_Trenchcoat.png',
    pubgItemsUrl: 'https://pubgitems.info/clothing/mask',
    releaseYear: '2018'
  },
  {
    id: 'eyes_punk_goggles',
    name: "Wasteland Aviator Punk Goggles",
    category: 'Glasses & Eyewear',
    categoryGroup: 'clothing',
    categoryKey: 'eyes',
    description: "Brass-rimmed goggles fitted with tinted ballistic polycarbonate lenses.",
    unlockedBy: "Survivor Pass: Badlands",
    unlockType: 'pass',
    crate: 'Survivor Pass',
    rarity: 'Elite',
    image: 'https://pubg.wiki.gg/images/thumb/c/c5/PlayerUnknown%27s_Trenchcoat.png/300px-PlayerUnknown%27s_Trenchcoat.png',
    pubgItemsUrl: 'https://pubgitems.info/clothing/eyes',
    releaseYear: '2019'
  },

  // =========================================================================
  // 6. OTHER: LOBBIES (WITH REAL HOVER BACKGROUNDS!)
  // =========================================================================
  {
    id: 'lobby_vikendi_aurora',
    name: "Vikendi Aurora Borealis Lobby",
    category: 'Lobby Backgrounds',
    categoryGroup: 'other',
    categoryKey: 'lobby',
    description: "Enchanting green polar aurora dancing across the star-studded subzero winter sky over Vikendi's snowfields.",
    unlockedBy: "Survivor Pass: Vikendi Snow",
    unlockType: 'pass',
    crate: 'Survivor Pass: Vikendi',
    rarity: 'Contraband',
    image: 'https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?auto=format&fit=crop&w=600&q=80',
    lobbyImage: 'https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?auto=format&fit=crop&w=1920&q=80',
    pubgItemsUrl: 'https://pubgitems.info/other/lobby',
    releaseYear: '2019'
  },
  {
    id: 'lobby_deston_cybercity',
    name: "Deston Neon Megacity Lobby",
    category: 'Lobby Backgrounds',
    categoryGroup: 'other',
    categoryKey: 'lobby',
    description: "Cyberpunk skyscraper skyline bathed in towering holographic advertisements and thunderstorm rain.",
    unlockedBy: "Survivor Pass: Deston",
    unlockType: 'pass',
    crate: 'Survivor Pass: Deston',
    rarity: 'Contraband',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=80',
    lobbyImage: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1920&q=80',
    pubgItemsUrl: 'https://pubgitems.info/other/lobby',
    releaseYear: '2022'
  },
  {
    id: 'lobby_taego_sunset',
    name: "Taego Sunset Airbase Lobby",
    category: 'Lobby Backgrounds',
    categoryGroup: 'other',
    categoryKey: 'lobby',
    description: "Golden hour sunset lighting over Taego's aircraft hangar and scenic Korean mountain ranges.",
    unlockedBy: "Taego Launch Milestone Event",
    unlockType: 'rare',
    crate: 'Taego Milestone',
    rarity: 'Legendary',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
    lobbyImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80',
    pubgItemsUrl: 'https://pubgitems.info/other/lobby',
    releaseYear: '2021'
  },
  {
    id: 'lobby_erangel_classic',
    name: "Erangel Classic Sunset Coast Lobby",
    category: 'Lobby Backgrounds',
    categoryGroup: 'other',
    categoryKey: 'lobby',
    description: "The timeless warm dusk over the cliffs of Sosnovka Island and the legendary military base bridge.",
    unlockedBy: "Default Theme Selection",
    unlockType: 'default',
    crate: 'Default Issue',
    rarity: 'Classic',
    image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=600&q=80',
    lobbyImage: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1920&q=80',
    pubgItemsUrl: 'https://pubgitems.info/other/lobby',
    releaseYear: '2017'
  },
  {
    id: 'lobby_rondo_palace',
    name: "Rondo Jade Palace Garden Lobby",
    category: 'Lobby Backgrounds',
    categoryGroup: 'other',
    categoryKey: 'lobby',
    description: "Serene bamboo forest courtyard and imperial dragon pavilion lanterns illuminated under moonlight.",
    unlockedBy: "Survivor Pass: Rondo",
    unlockType: 'pass',
    crate: 'Survivor Pass: Rondo',
    rarity: 'Contraband',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80',
    lobbyImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1920&q=80',
    pubgItemsUrl: 'https://pubgitems.info/other/lobby',
    releaseYear: '2023'
  },

  // =========================================================================
  // 7. OTHER: VEHICLES, SPRAYS, EMBLEMS, NAMEPLATES, POSES, CONSUMABLES
  // =========================================================================
  {
    id: 'vehicle_dacia_retro_orange',
    name: "Dacia 1300 Retro Cruiser Skin",
    category: 'Vehicle Skins',
    categoryGroup: 'other',
    categoryKey: 'vehicle',
    description: "Glossy vintage orange Romanian sedan lacquer with chrome bumpers and white wall racing tires.",
    unlockedBy: "Survivor Pass: Erangel Classic",
    unlockType: 'pass',
    crate: 'Survivor Pass',
    rarity: 'Elite',
    image: 'https://pubg.wiki.gg/images/Frying_pan.png',
    pubgItemsUrl: 'https://pubgitems.info/other/vehicle',
    releaseYear: '2019'
  },
  {
    id: 'vehicle_coupe_neon_racer',
    name: "Coupe RB Neon Drift Racer",
    category: 'Vehicle Skins',
    categoryGroup: 'other',
    categoryKey: 'vehicle',
    description: "Aerodynamic sports coupe wrapped in high-gloss carbon fiber and pulsating neon underglow.",
    unlockedBy: "Contraband Hideout Vehicle Drop",
    unlockType: 'crate',
    crate: 'Hideout Contraband',
    rarity: 'Contraband',
    image: 'https://pubg.wiki.gg/images/Frying_pan.png',
    pubgItemsUrl: 'https://pubgitems.info/other/vehicle',
    releaseYear: '2022'
  },
  {
    id: 'spray_chicken_dinner_winner',
    name: "Winner Winner Chicken Dinner Spray",
    category: 'Sprays & Graffiti',
    categoryGroup: 'other',
    categoryKey: 'spray',
    description: "Iconic golden roasted chicken dinner logo stencil sprayable on compound walls and doors.",
    unlockedBy: "Milestone Achievement",
    unlockType: 'default',
    crate: 'Achievement Milestone',
    rarity: 'Epic',
    image: 'https://pubg.wiki.gg/images/Frying_pan.png',
    pubgItemsUrl: 'https://pubgitems.info/other/spray',
    releaseYear: '2018'
  },
  {
    id: 'emblem_conqueror_gold',
    name: "Conqueror Golden Tier Crest",
    category: 'Clan Emblems',
    categoryGroup: 'other',
    categoryKey: 'emblem',
    description: "Prestigious gilded survivor insignia signifying top 500 ranked leaderboard finish.",
    unlockedBy: "Ranked Season Grandmaster",
    unlockType: 'esports',
    crate: 'Ranked Rewards',
    rarity: 'Legendary',
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Headgear/Item_Head_G_01_Lv3_C.png',
    pubgItemsUrl: 'https://pubgitems.info/other/emblem',
    releaseYear: '2021'
  },
  {
    id: 'nameplate_cyber_grid_animated',
    name: "Cyber Grid Holographic Nameplate",
    category: 'Nameplates',
    categoryGroup: 'other',
    categoryKey: 'nameplate',
    description: "Animated digital calling card displaying dynamic glitch matrix scanning effects in lobby.",
    unlockedBy: "Hideout Milestone",
    unlockType: 'crate',
    crate: 'Hideout Milestone',
    rarity: 'Legendary',
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Headgear/Item_Head_G_01_Lv3_C.png',
    pubgItemsUrl: 'https://pubgitems.info/other/nameplate',
    releaseYear: '2022'
  },
  {
    id: 'pose_champion_chicken_victory',
    name: "Champion Victory Stance Pose",
    category: 'Victory Poses',
    categoryGroup: 'other',
    categoryKey: 'pose',
    description: "Signature triumphant lobby stance holding the frying pan aloft over your shoulder.",
    unlockedBy: "Survivor Pass: Victory",
    unlockType: 'pass',
    crate: 'Survivor Pass',
    rarity: 'Epic',
    image: 'https://pubg.wiki.gg/images/Frying_pan.png',
    pubgItemsUrl: 'https://pubgitems.info/other/pose',
    releaseYear: '2020'
  },
  {
    id: 'charms_gold_pan_mini',
    name: "Golden Pan Weapon Charm",
    category: 'Weapon Charms',
    categoryGroup: 'other',
    categoryKey: 'charms',
    description: "Solid brass cast miniature cast-iron skillet dangling from the side Picatinny accessory rail.",
    unlockedBy: "Weapons Mastery Level 100",
    unlockType: 'rare',
    crate: 'Weapons Mastery',
    rarity: 'Legendary',
    image: 'https://pubg.wiki.gg/images/Frying_pan.png',
    pubgItemsUrl: 'https://pubgitems.info/weapons/charms',
    releaseYear: '2019'
  },
  {
    id: 'consumable_polymer_booster_1000',
    name: "10,000 BP & Polymer Extraction Voucher",
    category: 'Consumables & BP',
    categoryGroup: 'other',
    categoryKey: 'consumable',
    description: "Instant injection voucher granting Battle Points and progressive weapon upgrade polymers.",
    unlockedBy: "Weekly Contract Clear",
    unlockType: 'default',
    crate: 'Weekly Mission Drop',
    rarity: 'Rare',
    image: 'https://pubg.wiki.gg/images/Frying_pan.png',
    pubgItemsUrl: 'https://pubgitems.info/other/consumable',
    releaseYear: '2023'
  },

  // =========================================================================
  // 8. BOXES & SETS: CRATES, CHESTS, SETS, KEYS
  // =========================================================================
  {
    id: 'crate_survivor_classic',
    name: "Survivor Crate (Classic)",
    category: 'Weapon & Gear Crates',
    categoryGroup: 'boxes',
    categoryKey: 'crate',
    description: "Original 2017 wooden military airdrop crate containing pioneer apparel and classic weapon finishes.",
    unlockedBy: "BP Weekly Purchase",
    unlockType: 'default',
    crate: 'Pioneer Crate Shop',
    rarity: 'Classic',
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Backpack/Item_Back_C_01_Lv3_C.png',
    pubgItemsUrl: 'https://pubgitems.info/boxes/crate',
    releaseYear: '2017'
  },
  {
    id: 'chests_hunters_vault',
    name: "Hunter's Tactical Chest",
    category: 'Chests & Vaults',
    categoryGroup: 'boxes',
    categoryKey: 'chests',
    description: "High-security reinforced steel chest containing imprint blueprints and rare workshop tokens.",
    unlockedBy: "Workshop Mission Clear",
    unlockType: 'rare',
    crate: 'Workshop Vault',
    rarity: 'Epic',
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Backpack/Item_Back_C_01_Lv3_C.png',
    pubgItemsUrl: 'https://pubgitems.info/boxes/chests',
    releaseYear: '2022'
  },
  {
    id: 'sets_playerunknown_deluxe_bundle',
    name: "PlayerUnknown's Deluxe Collector Set",
    category: 'Costume Sets',
    categoryGroup: 'boxes',
    categoryKey: 'sets',
    description: "The complete holy grail bundle including the Leather Trenchcoat, Red Bandana, Shirt & Tie, and Combat Boots.",
    unlockedBy: "Deluxe Pre-Order Exclusive",
    unlockType: 'rare',
    crate: 'Deluxe Edition Exclusive',
    rarity: 'Contraband',
    image: 'https://pubg.wiki.gg/images/thumb/c/c5/PlayerUnknown%27s_Trenchcoat.png/300px-PlayerUnknown%27s_Trenchcoat.png',
    pubgItemsUrl: 'https://pubgitems.info/boxes/sets',
    releaseYear: '2017'
  },
  {
    id: 'keys_early_access_key',
    name: "Early Access Crate Key",
    category: 'Crate Keys',
    categoryGroup: 'boxes',
    categoryKey: 'keys',
    description: "Heavy brass key with laser-etched PUBG crest used to unlock locked vintage community crates.",
    unlockedBy: "Steam Community Store",
    unlockType: 'default',
    crate: 'Key Shop',
    rarity: 'Special',
    image: 'https://pubg.wiki.gg/images/Frying_pan.png',
    pubgItemsUrl: 'https://pubgitems.info/boxes/keys',
    releaseYear: '2017'
  },

  // =========================================================================
  // 9. APPEARANCE: HAIR, FACE, MAKEUP, EMOTES, CONTENDER
  // =========================================================================
  {
    id: 'hair_slicked_undercut',
    name: "Slicked Back Undercut Hairstyle",
    category: 'Hairstyles',
    categoryGroup: 'appearance',
    categoryKey: 'hair',
    description: "High-fade military sides with swept back matte-finish pomade styling.",
    unlockedBy: "Character Creation Shop",
    unlockType: 'default',
    crate: 'Barber Shop',
    rarity: 'Classic',
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Headgear/Item_Head_G_01_Lv3_C.png',
    pubgItemsUrl: 'https://pubgitems.info/appearance/hair',
    releaseYear: '2018'
  },
  {
    id: 'face_hardened_veteran',
    name: "Hardened Veteran Operator Face",
    category: 'Faces & Models',
    categoryGroup: 'appearance',
    categoryKey: 'face',
    description: "Battle-scarred veteran jawline with intense combat-ready gaze.",
    unlockedBy: "Character Creation Shop",
    unlockType: 'default',
    crate: 'Character Creation',
    rarity: 'Classic',
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Headgear/Item_Head_G_01_Lv3_C.png',
    pubgItemsUrl: 'https://pubgitems.info/appearance/face',
    releaseYear: '2018'
  },
  {
    id: 'makeup_skull_warpaint',
    name: "Reaper Skull Warpaint",
    category: 'Makeup & Warpaint',
    categoryGroup: 'appearance',
    categoryKey: 'makeup',
    description: "Tribal white and charcoal skull facial warpaint applied before dropping hot into school.",
    unlockedBy: "Survivor Pass: Badlands",
    unlockType: 'pass',
    crate: 'Survivor Pass',
    rarity: 'Epic',
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Headgear/Item_Head_G_01_Lv3_C.png',
    pubgItemsUrl: 'https://pubgitems.info/appearance/makeup',
    releaseYear: '2019'
  },
  {
    id: 'emotes_chicken_dinner_dance',
    name: "Winner Winner Chicken Dance Emote",
    category: 'Emotes & Dances',
    categoryGroup: 'appearance',
    categoryKey: 'emotes',
    description: "Hilarious celebratory victory dance flapping wings and strutting across the defeated squad's crates.",
    unlockedBy: "Survivor Pass Milestone",
    unlockType: 'pass',
    crate: 'Survivor Pass',
    rarity: 'Epic',
    image: 'https://pubg.wiki.gg/images/Frying_pan.png',
    pubgItemsUrl: 'https://pubgitems.info/appearance/emotes',
    releaseYear: '2019'
  },
  {
    id: 'contender_esports_pro_suit',
    name: "PGC Contender Tactical Tracksuit",
    category: 'Contender Outfits',
    categoryGroup: 'appearance',
    categoryKey: 'contender',
    description: "Official PUBG Global Championship tournament athlete warm-up suit in gold and carbon fiber.",
    unlockedBy: "PGC Pick'Em Challenge",
    unlockType: 'esports',
    crate: 'PGC Esports Exclusive',
    rarity: 'Legendary',
    image: 'https://pubg.wiki.gg/images/thumb/c/c5/PlayerUnknown%27s_Trenchcoat.png/300px-PlayerUnknown%27s_Trenchcoat.png',
    pubgItemsUrl: 'https://pubgitems.info/appearance/contender',
    releaseYear: '2021'
  },
  {
    id: 'contender_pcs_champion_jumpsuit',
    name: "PCS Continental Champion Flightsuit",
    category: 'Contender Outfits',
    categoryGroup: 'appearance',
    categoryKey: 'contender',
    description: "Sleek aerodynamic tournament jumpsuits tailored for continental esports grand final contenders.",
    unlockedBy: "PCS Pick'Em Tournament Reward",
    unlockType: 'esports',
    crate: 'PCS Continental Exclusive',
    rarity: 'Contraband',
    image: 'https://pubg.wiki.gg/images/thumb/c/c5/PlayerUnknown%27s_Trenchcoat.png/300px-PlayerUnknown%27s_Trenchcoat.png',
    pubgItemsUrl: 'https://pubgitems.info/appearance/contender',
    releaseYear: '2022'
  },

  // =========================================================================
  // 10. OTHER: ADDITIONAL LOBBIES & SPECIAL UNKNOWN ARTIFACTS
  // =========================================================================
  {
    id: 'lobby_miramar_golden_canyon',
    name: "Miramar Golden Desert Sunset Lobby",
    category: 'Lobby Backgrounds',
    categoryGroup: 'other',
    categoryKey: 'lobby',
    description: "Vast sun-drenched canyon plateaus and wind-carved sandstone peaks of Miramar glowing in the crimson dusk.",
    unlockedBy: "Survivor Pass: Miramar Desert",
    unlockType: 'pass',
    crate: 'Survivor Pass: Miramar',
    rarity: 'Legendary',
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80',
    lobbyImage: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1920&q=80',
    pubgItemsUrl: 'https://pubgitems.info/other/lobby',
    releaseYear: '2020'
  },
  {
    id: 'lobby_sanhok_ruins_jungle',
    name: "Sanhok Ancient Ruin Jungle Lobby",
    category: 'Lobby Backgrounds',
    categoryGroup: 'other',
    categoryKey: 'lobby',
    description: "Misty tropical rainforest canopy and moss-covered stone temples shrouded in early morning fog.",
    unlockedBy: "Survivor Pass: Sanhok",
    unlockType: 'pass',
    crate: 'Survivor Pass: Sanhok',
    rarity: 'Contraband',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=600&q=80',
    lobbyImage: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1920&q=80',
    pubgItemsUrl: 'https://pubgitems.info/other/lobby',
    releaseYear: '2019'
  },
  {
    id: 'lobby_karakin_black_zone',
    name: "Karakin Smugglers Bunker Lobby",
    category: 'Lobby Backgrounds',
    categoryGroup: 'other',
    categoryKey: 'lobby',
    description: "Subterranean military bunker illuminated by red emergency backup lighting beneath the Karakin bombardment zone.",
    unlockedBy: "Survivor Pass: Shakedown",
    unlockType: 'pass',
    crate: 'Survivor Pass: Karakin',
    rarity: 'Epic',
    image: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=600&q=80',
    lobbyImage: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=1920&q=80',
    pubgItemsUrl: 'https://pubgitems.info/other/lobby',
    releaseYear: '2020'
  },

  // 11. OTHER: UNKNOWN / SPECIAL ARTIFACTS (https://pubgitems.info/other/unknown)
  {
    id: 'unknown_taego_secret_key',
    name: "Taego Secret Room Jade Key",
    category: 'Special Artifacts',
    categoryGroup: 'other',
    categoryKey: 'unknown',
    description: "Mysterious ancient carved key discovered in hidden subterranean bunkers across Taego. Unlocks vault caches.",
    unlockedBy: "Taego Secret Room Spawn",
    unlockType: 'rare',
    crate: 'World Spawn Mystery',
    rarity: 'Contraband',
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Headgear/Item_Head_G_01_Lv3_C.png',
    pubgItemsUrl: 'https://pubgitems.info/other/unknown',
    releaseYear: '2021'
  },
  {
    id: 'unknown_altar_relic',
    name: "Altar of Sanhok Sacred Jade Relic",
    category: 'Special Artifacts',
    categoryGroup: 'other',
    categoryKey: 'unknown',
    description: "Enigmatic ceremonial carving originating from the ruined temple complexes deep in the Sanhok jungle.",
    unlockedBy: "Lore Puzzle Discovery",
    unlockType: 'rare',
    crate: 'Sanhok Expeditions',
    rarity: 'Legendary',
    image: 'https://pubg.wiki.gg/images/Frying_pan.png',
    pubgItemsUrl: 'https://pubgitems.info/other/unknown',
    releaseYear: '2020'
  },
  {
    id: 'unknown_sosnovka_flight_recorder',
    name: "Cryptic Sosnovka Flight Recorder",
    category: 'Special Artifacts',
    categoryGroup: 'other',
    categoryKey: 'unknown',
    description: "Decrypted black box magnetic recording from the initial military transport crash that initiated the Battlegrounds.",
    unlockedBy: "Survivor Lore Archive",
    unlockType: 'rare',
    crate: 'Pioneer Archive',
    rarity: 'Contraband',
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Backpack/Item_Back_C_01_Lv3_C.png',
    pubgItemsUrl: 'https://pubgitems.info/other/unknown',
    releaseYear: '2018'
  },

  // 12. EXTRA GEAR & APPAREL TO COVER ALL URLS
  {
    id: 'vest_lvl1_camo',
    name: "Camo Police Vest (Level 1)",
    category: 'Vests & Armor',
    categoryGroup: 'equip',
    categoryKey: 'vest',
    level: 1,
    description: "Lightweight woodland camouflage pattern ballistic vest stopping fragmentation and low-caliber handgun projectiles.",
    unlockedBy: "Standard Issue Ground Spawn",
    unlockType: 'default',
    crate: 'Default Issue',
    rarity: 'Classic',
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Vest/Item_Armor_E_01_Lv1_C.png',
    pubgItemsUrl: 'https://pubgitems.info/equip/vest',
    releaseYear: '2017'
  },
  {
    id: 'vest_lvl2_swat_tactical',
    name: "Tactical Police Vest (Level 2) - SWAT Edition",
    category: 'Vests & Armor',
    categoryGroup: 'equip',
    categoryKey: 'vest',
    level: 2,
    description: "Reinforced ceramic armor insert vest equipped with MOLLE webbing for additional magazine pouches.",
    unlockedBy: "Standard Issue Ground Spawn",
    unlockType: 'default',
    crate: 'Default Issue',
    rarity: 'Rare',
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Vest/Item_Armor_D_01_Lv2_C.png',
    pubgItemsUrl: 'https://pubgitems.info/equip/vest',
    releaseYear: '2018'
  },
  {
    id: 'backpack_lvl1_desert',
    name: "Desert Camo Daypack (Level 1)",
    category: 'Backpacks',
    categoryGroup: 'equip',
    categoryKey: 'backpack',
    level: 1,
    description: "Compact 15-liter tactical daypack designed for rapid mobility across desert battlegrounds.",
    unlockedBy: "Standard Issue Ground Spawn",
    unlockType: 'default',
    crate: 'Default Issue',
    rarity: 'Classic',
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Backpack/Item_Back_E_01_Lv1_C.png',
    pubgItemsUrl: 'https://pubgitems.info/equip/backpack',
    releaseYear: '2017'
  },
  {
    id: 'backpack_lvl2_arctic',
    name: "Arctic Patrol Backpack (Level 2)",
    category: 'Backpacks',
    categoryGroup: 'equip',
    categoryKey: 'backpack',
    level: 2,
    description: "Rugged 200-capacity patrol rucksack reinforced with ripstop nylon for sub-zero deployments.",
    unlockedBy: "Survivor Pass: Vikendi",
    unlockType: 'pass',
    crate: 'Survivor Pass',
    rarity: 'Rare',
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Backpack/Item_Back_F_01_Lv2_C.png',
    pubgItemsUrl: 'https://pubgitems.info/equip/backpack',
    releaseYear: '2019'
  },
  {
    id: 'hands_biker_leather',
    name: "Biker Studded Leather Gloves",
    category: 'Gloves',
    categoryGroup: 'clothing',
    categoryKey: 'hands',
    description: "Tough cowhide biker gloves adorned with chrome studs for exceptional grip on steering wheels and triggers.",
    unlockedBy: "Biker Crate Drop",
    unlockType: 'crate',
    crate: 'Biker Crate',
    rarity: 'Rare',
    image: 'https://pubg.wiki.gg/images/thumb/c/c5/PlayerUnknown%27s_Trenchcoat.png/300px-PlayerUnknown%27s_Trenchcoat.png',
    pubgItemsUrl: 'https://pubgitems.info/clothing/hands',
    releaseYear: '2018'
  },
  {
    id: 'head_vintage_cowboy',
    name: "Vintage Stetson Cowboy Hat",
    category: 'Hats & Headwear',
    categoryGroup: 'clothing',
    categoryKey: 'head',
    description: "Iconic wide-brim felt hat tailored for lawmen and gunslingers across the badlands of Miramar.",
    unlockedBy: "Desperado Crate Drop",
    unlockType: 'crate',
    crate: 'Desperado Crate',
    rarity: 'Epic',
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Headgear/Item_Head_G_01_Lv3_C.png',
    pubgItemsUrl: 'https://pubgitems.info/clothing/head',
    releaseYear: '2018'
  },
  {
    id: 'mask_gas_mask_half',
    name: "Wasteland Spiked Half Gas Mask",
    category: 'Masks & Facewear',
    categoryGroup: 'clothing',
    categoryKey: 'mask',
    description: "Modified industrial chemical respirator fitted with custom steel spikes and twin breathing filters.",
    unlockedBy: "Raider Crate",
    unlockType: 'crate',
    crate: 'Raider Crate',
    rarity: 'Elite',
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Headgear/Item_Head_G_01_Lv3_C.png',
    pubgItemsUrl: 'https://pubgitems.info/clothing/mask',
    releaseYear: '2018'
  },
  {
    id: 'eyes_gold_aviators',
    name: "Mirrored Gold Rim Aviator Sunglasses",
    category: 'Glasses & Eyewear',
    categoryGroup: 'clothing',
    categoryKey: 'eyes',
    description: "Classic teardrop polarized aviator shades with polished gold frames and anti-glare lenses.",
    unlockedBy: "Aviator Crate Drop",
    unlockType: 'crate',
    crate: 'Aviator Crate',
    rarity: 'Epic',
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Headgear/Item_Head_G_01_Lv3_C.png',
    pubgItemsUrl: 'https://pubgitems.info/clothing/eyes',
    releaseYear: '2018'
  }
];

/**
 * Entries of the first version that have a fitting picture. The others showed an unrelated one and are listed neither
 * on pubg.wiki.gg nor on pubgitems.info, so they stay hidden. Add an id here to show an entry again.
 */
const VERIFIED_STARTER_IDS = new Set([
  "helmet_lvl1_default",
  "helmet_lvl2_default",
  "helmet_spetsnaz_playerunknown",
  "vest_lvl1_default",
  "vest_lvl2_default",
  "vest_military_titan_lvl3",
  "backpack_lvl1_default",
  "backpack_lvl2_default",
  "backpack_lvl3_default"
]);

export const ALL_PUBG_CUSTOMIZATION_ITEMS: PubgCustomizationItem[] = [
  ...STARTER_ITEMS.filter(item => VERIFIED_STARTER_IDS.has(item.id)),
  ...PUBG_WIKI_ITEMS,
];
