// Authoritative PUBG Weapons & Skins Database
// Grounded from https://pubgitems.info/, Steam Community Market & PUBG official database

import { PUBG_EXTRA_ITEMS, PUBG_WIKI_SKINS, UNVERIFIED_PUBG_SKINS } from './pubg_extra_items';

export interface PubgWeaponSkin {
  id: string;
  name: string;
  rarity: 'Common' | 'Classic' | 'Special' | 'Rare' | 'Elite' | 'Epic' | 'Legendary' | 'Progressive' | 'Contraband' | 'Event';
  crate?: string;
  image: string;
  screenshots?: string[];
  desc?: string;
  unlockedBy?: string;
  releaseYear?: string;
}

export interface PubgWeaponData {
  id: string;
  game: 'pubg';
  category: 'primary' | 'secondary' | 'melee';
  pubgCategory: 'AR' | 'DMR' | 'SR' | 'SMG' | 'Shotgun' | 'LMG' | 'Handgun' | 'Melee' | 'Throwable' | 'ETC' | 'Gear' | 'Healing' | 'Attachment';
  type: string;
  name: string;
  caliber: string;
  capacity: string;
  image: string;
  desc: string;
  tactical: string;
  desc_de?: string;
  tactical_de?: string;
  /** True when the sources give no damage and fire rate. */
  noStats?: boolean;
  maps: string[];
  damage: number;
  fireRate: number;
  skins: PubgWeaponSkin[];
}

const BASE_PUBG_WEAPONS: PubgWeaponData[] = [
  // ==========================================
  // ASSAULT RIFLES (AR)
  // ==========================================
  {
    id: 'pubg_m416',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'AR',
    type: 'Assault Rifle',
    name: 'M416',
    caliber: '5.56mm',
    capacity: '30 Rounds (40 with Ext. Mag)',
    damage: 40,
    fireRate: 857,
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_HK416_C.png',
    desc: 'An ultra-adaptable German assault rifle favored for consistent stability and full attachment scaling.',
    tactical: 'Optimal for mid-range skirmishes outfitted with compensator, vertical grip, and tactical stock.',
    maps: ['Erangel', 'Miramar', 'Sanhok', 'Vikendi', 'Taego', 'Deston', 'Rondo'],
    skins: [
      {
        id: 'm416_default',
        name: 'Standard Issue M416',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_HK416_C.png',
        desc: 'Standard factory issue military matte black tactical finish.',
        unlockedBy: 'Standard Issue'
      },
      {
        id: 'm416_glacier',
        name: 'Glacier M416',
        rarity: 'Progressive',
        crate: 'Classic Contraband / Winter Festival',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_HK416_C.png',
        desc: 'Iconic crystal-frozen ice finish with animated frosted frostbite particles and translucent ice magazine.',
        unlockedBy: 'Contraband Hideout Crate / Progressive Level 1-10'
      },
      {
        id: 'm416_gold_plate',
        name: 'Gold Plate M416',
        rarity: 'Legendary',
        crate: 'Triumph Crate / Gold Rush',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_HK416_C.png',
        desc: 'Deluxe polished 24-karat gold receiver with handcrafted luxury walnut stock and grip accents.',
        unlockedBy: 'Triumph Crate (0.32% Drop Rate)'
      },
      {
        id: 'm416_silver_plate',
        name: 'Silver Plate M416',
        rarity: 'Epic',
        crate: 'Raider Crate',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_HK416_C.png',
        desc: 'Polished sterling chrome silver finish delivering a pristine reflective mirror sheen.',
        unlockedBy: 'Raider Crate'
      },
      {
        id: 'm416_fool',
        name: 'The Fool M416',
        rarity: 'Progressive',
        crate: 'Joker Contraband Special',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_HK416_C.png',
        desc: 'Playful yet sinister purple, green and gold jester aesthetic featuring an animated laughing mouth barrel.',
        unlockedBy: 'Joker Contraband Lucky Spin'
      },
      {
        id: 'm416_industrial_violence',
        name: 'Industrial Violence M416',
        rarity: 'Elite',
        crate: 'Survivor Pass: Badlands',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_HK416_C.png',
        desc: 'Hazard warning yellow and matte black industrial stripes built for brutal urban warfare.',
        unlockedBy: 'Survivor Pass Level 50'
      },
      {
        id: 'm416_turquoise_delight',
        name: 'Turquoise Delight M416',
        rarity: 'Rare',
        crate: 'Spring Equinox',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_HK416_C.png',
        desc: 'Vibrant sea-green turquoise lacquer paired with golden decorative geometry.',
        unlockedBy: 'Equinox Crate'
      },
      {
        id: 'm416_desert_digital',
        name: 'Desert Digital M416',
        rarity: 'Special',
        crate: 'Survivor Crate',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_HK416_C.png',
        desc: 'Tactical arid pixel camo pattern optimized for Miramar and Karakin open sand environments.',
        unlockedBy: 'Survivor Crate'
      },
      {
        id: 'm416_rugged_orange',
        name: 'Rugged (Orange) M416',
        rarity: 'Special',
        crate: 'Early Access Militia',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_HK416_C.png',
        desc: 'High-visibility safety orange receiver with field-tested scuffs and weathered battle scars.',
        unlockedBy: 'Militia Crate'
      },
      {
        id: 'm416_pgc_chaos',
        name: 'PGC Contingent Chaos M416',
        rarity: 'Contraband',
        crate: 'PUBG Global Championship 2021',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_HK416_C.png',
        desc: 'Official esports tournament edition sporting iridescent gold holographic plating and tournament emblems.',
        unlockedBy: 'PGC 2021 Pick’Em Challenge'
      }
    ]
  },
  {
    id: 'pubg_beryl',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'AR',
    type: 'Assault Rifle',
    name: 'Beryl M762',
    caliber: '7.62mm',
    capacity: '30 Rounds (40 with Ext. Mag)',
    damage: 44,
    fireRate: 698,
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_BerylM762_C.png',
    desc: 'A modern 7.62mm Polish assault rifle delivering punishing cyclic damage and rapid fire rates.',
    tactical: 'Brutal vertical recoil. Compensator and vertical foregrip are strongly advised for full-auto control.',
    maps: ['Erangel', 'Miramar', 'Sanhok', 'Vikendi', 'Taego', 'Deston', 'Rondo'],
    skins: [
      {
        id: 'beryl_default',
        name: 'Standard Issue Beryl M762',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_BerylM762_C.png',
        desc: 'Polish Fabryka Broni Radom baseline tactical finish.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'beryl_gear_head',
        name: 'Gear Head Beryl M762',
        rarity: 'Progressive',
        crate: 'Contraband Hideout',
        image: 'https://cdn.pubgitems.info/i-icons/12012001.png',
        desc: 'Steampunk automotive turbo engine design with exposed spinning brass gears and flaming exhaust port.',
        unlockedBy: 'Gear Head Contraband Crate'
      },
      {
        id: 'beryl_trick_or_treat',
        name: 'Trick-or-Treat Beryl M762',
        rarity: 'Progressive',
        crate: 'Halloween Special Contraband',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_BerylM762_C.png',
        desc: 'Spooky animated pumpkin lantern motifs with glowing neon green slime effects.',
        unlockedBy: 'Halloween Contraband Crate'
      },
      {
        id: 'beryl_pcs1',
        name: 'PCS1 Beryl M762',
        rarity: 'Epic',
        crate: 'PUBG Continental Series 1',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_BerylM762_C.png',
        desc: 'Official Continental Series 1 competition skin with electric blue carbon-weave styling.',
        unlockedBy: 'PCS1 Esports Store'
      },
      {
        id: 'beryl_gold_plate',
        name: 'Gold Plate Beryl M762',
        rarity: 'Legendary',
        crate: 'Gold Rush Exclusive',
        image: 'https://cdn.pubgitems.info/i-icons/12010408.png',
        desc: 'High-polish gold plated frame with diamond knurled receiver grip.',
        unlockedBy: 'Equinox Deluxe'
      },
      {
        id: 'beryl_shroud',
        name: 'Shroud’s Beryl M762',
        rarity: 'Elite',
        crate: 'Creator Crate: Shroud',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_BerylM762_C.png',
        desc: 'Matte black and arctic cyan partnership skin featuring Shroud’s iconic S logo on the stock.',
        unlockedBy: 'Broadcaster Royale: Shroud Collection'
      },
      {
        id: 'beryl_deadly_nightshade',
        name: 'Deadly Nightshade Beryl M762',
        rarity: 'Rare',
        crate: 'Survivor Pass: Shakedown',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_BerylM762_C.png',
        desc: 'Dark violet floral camouflage with deep indigo gunmetal styling.',
        unlockedBy: 'Survivor Pass Reward'
      }
    ]
  },
  {
    id: 'pubg_akm',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'AR',
    type: 'Assault Rifle',
    name: 'AKM',
    caliber: '7.62mm',
    capacity: '30 Rounds (40 with Ext. Mag)',
    damage: 48,
    fireRate: 600,
    image: 'https://pubg.wiki.gg/images/1/18/AKM.png',
    desc: 'The iconic Soviet rifle delivering heavy per-shot kinetic damage at a steady fire rate.',
    tactical: 'Deadly in close-quarters hipfire and requires fewer attachments to reach optimal baseline.',
    maps: ['Erangel', 'Miramar', 'Sanhok', 'Vikendi', 'Taego', 'Deston', 'Rondo'],
    skins: [
      {
        id: 'akm_default',
        name: 'Standard Issue AKM',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://pubg.wiki.gg/images/1/18/AKM.png',
        desc: 'Classic stamped steel receiver with original Soviet laminated birch handguards.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'akm_glory',
        name: 'Glory AKM',
        rarity: 'Legendary',
        crate: 'Triumph Crate',
        image: 'https://pubg.wiki.gg/images/thumb/1/18/AKM.png/300px-AKM.png',
        desc: 'Sleek ebony black finish emblazoned with an imposing white stylized phoenix emblazoned along the receiver.',
        unlockedBy: 'Triumph Crate (0.16% Drop Rate)'
      },
      {
        id: 'akm_gold_plate',
        name: 'Gold Plate AKM',
        rarity: 'Legendary',
        crate: 'Equinox Crate',
        image: 'https://pubg.wiki.gg/images/thumb/1/18/AKM.png/300px-AKM.png',
        desc: 'Gleaming 24-karat gold dipped barrel and dust cover contrasted against high-gloss mahogany furniture.',
        unlockedBy: 'Equinox Crate (0.32% Drop Rate)'
      },
      {
        id: 'akm_silver_plate',
        name: 'Silver Plate AKM',
        rarity: 'Epic',
        crate: 'Raider Crate',
        image: 'https://pubg.wiki.gg/images/thumb/1/18/AKM.png/300px-AKM.png',
        desc: 'Mirrored silver chrome receiver paired with clean blonde wood stock.',
        unlockedBy: 'Raider Crate'
      },
      {
        id: 'akm_fossil_fire',
        name: 'Fossil Fire AKM',
        rarity: 'Progressive',
        crate: 'Contraband Hideout',
        image: 'https://pubg.wiki.gg/images/thumb/1/18/AKM.png/300px-AKM.png',
        desc: 'Prehistoric amber gemstone chassis with animated subterranean magma veins.',
        unlockedBy: 'Contraband Crate Progressive'
      },
      {
        id: 'akm_hellfire',
        name: 'Hellfire AKM',
        rarity: 'Legendary',
        crate: 'Halloween Special 2019',
        image: 'https://pubg.wiki.gg/images/thumb/1/18/AKM.png/300px-AKM.png',
        desc: 'Demonic red molten brimstone texture featuring custom scarecrow kill loot crate effect.',
        unlockedBy: 'Halloween 2019 Exclusive'
      },
      {
        id: 'akm_lucky_knight',
        name: 'Lucky Knight AKM',
        rarity: 'Elite',
        crate: 'Contraband Fall',
        image: 'https://pubg.wiki.gg/images/thumb/1/18/AKM.png/300px-AKM.png',
        desc: 'Royal casino green velvet theme adorned with gold playing card aces and lucky dice.',
        unlockedBy: 'Casino Royale Crate'
      },
      {
        id: 'akm_desert_digital',
        name: 'Desert Digital AKM',
        rarity: 'Special',
        crate: 'Survivor Crate',
        image: 'https://pubg.wiki.gg/images/thumb/1/18/AKM.png/300px-AKM.png',
        desc: 'Sand and khaki digitized combat camouflage for desert missions.',
        unlockedBy: 'Survivor Crate'
      },
      {
        id: 'akm_rugged_orange',
        name: 'Rugged (Orange) AKM',
        rarity: 'Special',
        crate: 'Militia Crate',
        image: 'https://pubg.wiki.gg/images/thumb/1/18/AKM.png/300px-AKM.png',
        desc: 'High contrast safety orange barrel and stock designed to intimidate on drop.',
        unlockedBy: 'Militia Crate'
      }
    ]
  },
  {
    id: 'pubg_scarl',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'AR',
    type: 'Assault Rifle',
    name: 'SCAR-L',
    caliber: '5.56mm',
    capacity: '30 Rounds (40 with Ext. Mag)',
    damage: 42,
    fireRate: 625,
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_SCAR-L_C.png',
    desc: 'User-friendly modular assault rifle with forgiving recoil spray and stable handling.',
    tactical: 'Superb entry platform for mastered full-auto sprays at extended target ranges.',
    maps: ['Erangel', 'Miramar', 'Sanhok', 'Vikendi', 'Deston'],
    skins: [
      {
        id: 'scarl_default',
        name: 'Standard Issue SCAR-L',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_SCAR-L_C.png',
        desc: 'Factory Flat Dark Earth (FDE) composite frame with black barrel shroud.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'scarl_trifecta',
        name: 'Trifecta SCAR-L',
        rarity: 'Legendary',
        crate: 'Triumph Crate',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_SCAR-L_C.png',
        desc: 'High-contrast three-tone pattern combining navy blue, vibrant yellow, and pristine snow white racing lines.',
        unlockedBy: 'Triumph Crate'
      },
      {
        id: 'scarl_gold_plate',
        name: 'Gold Plate SCAR-L',
        rarity: 'Legendary',
        crate: 'Equinox Crate',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_SCAR-L_C.png',
        desc: 'Complete electroplated 24k gold upper and lower receiver with polished hardware.',
        unlockedBy: 'Equinox Crate'
      },
      {
        id: 'scarl_year_one',
        name: 'Year One - SCAR-L',
        rarity: 'Elite',
        crate: 'PUBG 1st Anniversary Special',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_SCAR-L_C.png',
        desc: 'Celebratory graffiti livery covered with anniversary yellow tag signatures and party accents.',
        unlockedBy: 'PUBG 1st Anniversary Event'
      },
      {
        id: 'scarl_redline',
        name: 'Redline SCAR-L',
        rarity: 'Rare',
        crate: 'East Erangel Police Crate',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_SCAR-L_C.png',
        desc: 'Carbon fiber texture body highlighted with a bold aerodynamic crimson racing stripe.',
        unlockedBy: 'East Erangel Police Crate'
      }
    ]
  },
  {
    id: 'pubg_m16a4',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'AR',
    type: 'Assault Rifle',
    name: 'M16A4',
    caliber: '5.56mm',
    capacity: '30 Rounds (40 with Ext. Mag)',
    damage: 43,
    fireRate: 800,
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_M16A4_C.png',
    desc: 'Burst and single-fire 5.56mm combat rifle possessing extreme initial muzzle velocity and surgical tap accuracy.',
    tactical: 'Excels at rapid trigger tapping at mid to long ranges, doubling as an ad-hoc DMR.',
    maps: ['Erangel', 'Miramar', 'Sanhok', 'Vikendi', 'Taego', 'Deston', 'Rondo'],
    skins: [
      {
        id: 'm16a4_default',
        name: 'Standard Issue M16A4',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_M16A4_C.png',
        desc: 'Standard US military phosphate black finish with full-length polymer handguards.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'm16a4_shark_bite',
        name: 'Shark Bite M16A4',
        rarity: 'Legendary',
        crate: 'Equinox Crate',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_M16A4_C.png',
        desc: 'Legendary WW2 fighter aircraft nose-art featuring aggressive razor-sharp shark teeth and crimson eyes along the handguard.',
        unlockedBy: 'Equinox Crate (0.32% Drop Rate)'
      },
      {
        id: 'm16a4_gold_plate',
        name: 'Gold Plate M16A4',
        rarity: 'Legendary',
        crate: 'Triumph Crate',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_M16A4_C.png',
        desc: 'Extravagant solid gold-plated barrel and carrying handle complemented by rich mahogany furniture.',
        unlockedBy: 'Triumph Crate'
      },
      {
        id: 'm16a4_silver_plate',
        name: 'Silver Plate M16A4',
        rarity: 'Epic',
        crate: 'Raider Crate',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_M16A4_C.png',
        desc: 'Brilliant polished sterling chrome rifle body with mirror sheen.',
        unlockedBy: 'Raider Crate'
      },
      {
        id: 'm16a4_digital_flora',
        name: 'Digital Flora M16A4',
        rarity: 'Special',
        crate: 'Survivor Crate',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_M16A4_C.png',
        desc: 'Dense woodland digital pixel camouflage for deep forest concealment.',
        unlockedBy: 'Survivor Crate'
      }
    ]
  },
  {
    id: 'pubg_aug',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'AR',
    type: 'Assault Rifle',
    name: 'AUG',
    caliber: '5.56mm',
    capacity: '30 Rounds (40 with Ext. Mag)',
    damage: 41,
    fireRate: 750,
    image: 'https://pubg.wiki.gg/images/Icon_weapon_AUG_A3.png',
    desc: 'Austrian bullpup platform firing with surgical accuracy and exceptionally high muzzle velocity.',
    tactical: 'Outstanding for direct frontal engagements; exhibits very predictable horizontal recoil.',
    maps: ['Erangel', 'Miramar', 'Sanhok', 'Vikendi', 'Taego', 'Deston', 'Rondo'],
    skins: [
      {
        id: 'aug_default',
        name: 'Standard Issue AUG A3',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://pubg.wiki.gg/images/Icon_weapon_AUG_A3.png',
        desc: 'Factory Austrian Steyr polymer olive drab and black receiver.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'aug_neon_dream',
        name: 'Neon Dream AUG',
        rarity: 'Progressive',
        crate: 'Cyberpunk Contraband',
        image: 'https://cdn.pubgitems.info/i-icons/12012014.png',
        desc: 'Luminescent cyberpunk magenta and cyan circuit board with animated pulsing LED tracks.',
        unlockedBy: 'Contraband Hideout'
      },
      {
        id: 'aug_gold_plate',
        name: 'Gold Plate AUG',
        rarity: 'Legendary',
        crate: 'Triumph Crate',
        image: 'https://pubg.wiki.gg/images/Icon_weapon_AUG_A3.png',
        desc: 'Opulent gold-plated bullpup chassis with deep hand-engraved filigree.',
        unlockedBy: 'Triumph Crate'
      },
      {
        id: 'aug_cyber_threat',
        name: 'Cyber Threat AUG',
        rarity: 'Epic',
        crate: 'Survivor Pass: Breakthrough',
        image: 'https://pubg.wiki.gg/images/Icon_weapon_AUG_A3.png',
        desc: 'Geometric stealth dark grey carbon composite with bright lime green optical highlights.',
        unlockedBy: 'Survivor Pass Level 70'
      }
    ]
  },
  {
    id: 'pubg_groza',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'AR',
    type: 'Assault Rifle',
    name: 'Groza',
    caliber: '7.62mm',
    capacity: '30 Rounds (40 with Ext. Mag)',
    damage: 47,
    fireRate: 750,
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_Groza_C.png',
    desc: 'Crate-exclusive Russian 7.62mm bullpup combining SMG fire rates with rifle stopping power.',
    tactical: 'Accepts only suppressor attachments. Shreds defensive armor in point-blank engagements.',
    maps: ['Erangel', 'Miramar', 'Sanhok', 'Vikendi', 'Taego', 'Deston', 'Rondo'],
    skins: [
      {
        id: 'groza_default',
        name: 'Standard Issue Groza',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_Groza_C.png',
        desc: 'Original Tula Arms TsKIB SOO military finish.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'groza_gold_plate',
        name: 'Gold Plate Groza',
        rarity: 'Legendary',
        crate: 'Equinox Crate',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_Groza_C.png',
        desc: 'Full 24-karat gold dipped bullpup frame with polished dark mahogany grips.',
        unlockedBy: 'Equinox Crate'
      },
      {
        id: 'groza_toxic',
        name: 'Toxic Groza',
        rarity: 'Epic',
        crate: 'Venom Contraband',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_Groza_C.png',
        desc: 'Biohazard nuclear radioactive green sludge aesthetic with glowing warning indicators.',
        unlockedBy: 'Venom Crate'
      }
    ]
  },
  {
    id: 'pubg_ace32',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'AR',
    type: 'Assault Rifle',
    name: 'ACE32',
    caliber: '7.62mm',
    capacity: '30 Rounds (40 with Ext. Mag)',
    damage: 43,
    fireRate: 680,
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_ACE32_C.png',
    desc: 'Versatile modern 7.62mm assault rifle with full attachment slots and more controllable recoil than the Beryl.',
    tactical: 'Mount a compensator and thumb grip to transform it into a laser-beam CQB rifle.',
    maps: ['Erangel', 'Miramar', 'Sanhok', 'Vikendi', 'Taego', 'Deston', 'Rondo'],
    skins: [
      {
        id: 'ace32_default',
        name: 'Standard Issue ACE32',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_ACE32_C.png',
        desc: 'Factory black tactical polymer with picatinny rail system.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'ace32_cyber_threat',
        name: 'Cyber Threat ACE32',
        rarity: 'Epic',
        crate: 'Survivor Pass: Rondo',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_ACE32_C.png',
        desc: 'Sleek futuristic cyber carbon finish with illuminated yellow energy rails.',
        unlockedBy: 'Survivor Pass'
      },
      {
        id: 'ace32_gold_plate',
        name: 'Gold Plate ACE32',
        rarity: 'Legendary',
        crate: 'Gold Rush Exclusive',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_ACE32_C.png',
        desc: 'Polished solid gold plating with satin grip accents.',
        unlockedBy: 'Contraband Crate'
      }
    ]
  },
  {
    id: 'pubg_qbz',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'AR',
    type: 'Assault Rifle',
    name: 'QBZ95',
    caliber: '5.56mm',
    capacity: '30 Rounds (40 with Ext. Mag)',
    damage: 41,
    fireRate: 650,
    image: 'https://pubg.wiki.gg/images/Icon_weapon_QBZ95.png',
    desc: 'Chinese 5.56mm bullpup exclusive to Sanhok, offering very stable recoil and rapid attachment handling.',
    tactical: 'A great all-rounder in jungle combat requiring few attachments to perform reliably.',
    maps: ['Sanhok'],
    skins: [
      {
        id: 'qbz_default',
        name: 'Standard Issue QBZ',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://pubg.wiki.gg/images/Icon_weapon_QBZ95.png',
        desc: 'Sanhok military issue matte olive black finish.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'qbz_gold_plate',
        name: 'Gold Plate QBZ',
        rarity: 'Legendary',
        crate: 'Sanhok Crate',
        image: 'https://pubg.wiki.gg/images/Icon_weapon_QBZ95.png',
        desc: 'Gilded dragon-scale gold finish with ornate imperial engravings.',
        unlockedBy: 'Sanhok Crate'
      }
    ]
  },

  // ==========================================
  // DESIGNATED MARKSMAN RIFLES (DMR)
  // ==========================================
  {
    id: 'pubg_slr',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'DMR',
    type: 'DMR',
    name: 'SLR',
    caliber: '7.62mm',
    capacity: '10 Rounds (20 with Ext. Mag)',
    damage: 56,
    fireRate: 400,
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_FNFal_C.png',
    desc: 'Semi-automatic British designated marksman rifle offering immense damage output.',
    tactical: 'High recoil impulse. Utilize a cheek pad and compensator for rapid follow-up shots.',
    maps: ['Erangel', 'Miramar', 'Sanhok', 'Vikendi', 'Taego', 'Rondo'],
    skins: [
      {
        id: 'slr_default',
        name: 'Standard Issue SLR',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_FNFal_C.png',
        desc: 'British L1A1 Self-Loading Rifle military blackened steel finish.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'slr_buzzkill',
        name: 'Buzzkill SLR',
        rarity: 'Progressive',
        crate: 'Contraband Hideout',
        image: 'https://cdn.pubgitems.info/i-icons/12012002.png',
        desc: 'Hornet-themed yellow and black composite with honeycomb carbon fiber and glowing stinger animations.',
        unlockedBy: 'Buzzkill Contraband Crate'
      },
      {
        id: 'slr_gold_plate',
        name: 'Gold Plate SLR',
        rarity: 'Legendary',
        crate: 'Triumph Crate',
        image: 'https://cdn.pubgitems.info/i-icons/12011043.png',
        desc: 'Polished 24k gold upper receiver with carved dark oak buttstock.',
        unlockedBy: 'Triumph Crate'
      },
      {
        id: 'slr_pcs3',
        name: 'PCS3 SLR',
        rarity: 'Epic',
        crate: 'PUBG Continental Series 3',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_FNFal_C.png',
        desc: 'Tournament official esports livery with chromatic purple-to-blue shift.',
        unlockedBy: 'PCS3 Esports Store'
      }
    ]
  },
  {
    id: 'pubg_sks',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'DMR',
    type: 'DMR',
    name: 'SKS',
    caliber: '7.62mm',
    capacity: '10 Rounds (20 with Ext. Mag)',
    damage: 53,
    fireRate: 400,
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_SKS_C.png',
    desc: 'Classic DMR. Exceptional performance at medium distances when fully equipped with tactical attachments.',
    tactical: 'Demands extensive modifications (grip, muzzle, mag, cheek pad) to unlock full capability.',
    maps: ['Erangel', 'Miramar', 'Sanhok', 'Vikendi', 'Taego'],
    skins: [
      {
        id: 'sks_default',
        name: 'Standard Issue SKS',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_SKS_C.png',
        desc: 'Modernized polymer tactical Tapco style SKS chassis.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'sks_gold_plate',
        name: 'Gold Plate SKS',
        rarity: 'Legendary',
        crate: 'Triumph Crate',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_SKS_C.png',
        desc: 'Brilliant mirror-shine gold plate receiver with carved wooden furniture.',
        unlockedBy: 'Triumph Crate'
      },
      {
        id: 'sks_silver_plate',
        name: 'Silver Plate SKS',
        rarity: 'Epic',
        crate: 'Raider Crate',
        image: 'https://cdn.pubgitems.info/i-icons/12010024.png',
        desc: 'Pure polished silver metal with matching silver magazine plate.',
        unlockedBy: 'Raider Crate'
      },
      {
        id: 'sks_jungle_digital',
        name: 'Jungle Digital SKS',
        rarity: 'Special',
        crate: 'Equinox Crate',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_SKS_C.png',
        desc: 'Tropical foliage digital pixel camouflage for deep canopy engagements.',
        unlockedBy: 'Equinox Crate'
      }
    ]
  },
  {
    id: 'pubg_mini14',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'DMR',
    type: 'DMR',
    name: 'Mini 14',
    caliber: '5.56mm',
    capacity: '20 Rounds (30 with Ext. Mag)',
    damage: 48,
    fireRate: 430,
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_Mini14_C.png',
    desc: 'Lightweight semi-automatic rifle with low bullet drop and generous magazine capacity.',
    tactical: 'Minimal recoil in DMR class. Ideal for rapid double-tapping fleeing enemies.',
    maps: ['Erangel', 'Miramar', 'Sanhok', 'Vikendi', 'Taego', 'Deston'],
    skins: [
      {
        id: 'mini14_default',
        name: 'Standard Issue Mini 14',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_Mini14_C.png',
        desc: 'Stainless steel Ruger Mini-14 barrel with black polymer stock.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'mini14_gold_plate',
        name: 'Gold Plate Mini 14',
        rarity: 'Legendary',
        crate: 'Triumph Crate',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_Mini14_C.png',
        desc: 'Solid gold plated metal action with polished dark walnut stock.',
        unlockedBy: 'Triumph Crate'
      },
      {
        id: 'mini14_silver_plate',
        name: 'Silver Plate Mini 14',
        rarity: 'Epic',
        crate: 'Raider Crate',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_Mini14_C.png',
        desc: 'High mirror polish silver chrome with blonde hardwood stock.',
        unlockedBy: 'Raider Crate'
      }
    ]
  },
  {
    id: 'pubg_mk14',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'DMR',
    type: 'DMR',
    name: 'Mk14 EBR',
    caliber: '7.62mm',
    capacity: '10 Rounds (20 with Ext. Mag)',
    damage: 61,
    fireRate: 700,
    image: 'https://pubg.wiki.gg/images/Icon_weapon_Mk14.png',
    desc: 'Devastating air-drop exclusive 7.62mm battle rifle featuring full-auto firing capability and a deployed bipod.',
    tactical: 'Prone position engages bipod and nearly removes recoil. Destructive in full-auto CQB.',
    maps: ['Erangel', 'Miramar', 'Sanhok', 'Vikendi', 'Taego', 'Deston', 'Rondo'],
    skins: [
      {
        id: 'mk14_default',
        name: 'Standard Issue Mk14 EBR',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://pubg.wiki.gg/images/Icon_weapon_Mk14.png',
        desc: 'US Navy SEAL Enhanced Battle Rifle grey anodized chassis.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'mk14_gold_plate',
        name: 'Gold Plate Mk14',
        rarity: 'Legendary',
        crate: 'Contraband Rare',
        image: 'https://pubg.wiki.gg/images/Icon_weapon_Mk14.png',
        desc: 'Solid gold chassis with brushed chrome bipod and barrel extension.',
        unlockedBy: 'Contraband Crate'
      }
    ]
  },

  // ==========================================
  // SNIPER RIFLES (SR)
  // ==========================================
  {
    id: 'pubg_kar98k',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'SR',
    type: 'Sniper Rifle',
    name: 'Kar98k',
    caliber: '7.62mm',
    capacity: '5 Rounds',
    damage: 79,
    fireRate: 32,
    image: 'https://pubg.wiki.gg/images/Icon_weapon_Kar98k.png',
    desc: 'Classic vintage bolt-action platform with high single-shot damage capable of one-shotting Level 2 helmets.',
    tactical: 'Requires precise lead anticipation and disciplined shot timing.',
    maps: ['Erangel', 'Miramar', 'Sanhok', 'Vikendi', 'Taego', 'Rondo'],
    skins: [
      {
        id: 'kar98k_default',
        name: 'Standard Issue Kar98k',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://pubg.wiki.gg/images/Icon_weapon_Kar98k.png',
        desc: 'Authentic Mauser bolt-action wood and blued steel receiver.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'kar98k_shark_bite',
        name: 'Shark Bite Kar98k',
        rarity: 'Legendary',
        crate: 'Equinox Crate',
        image: 'https://pubg.wiki.gg/images/Icon_weapon_Kar98k.png',
        desc: 'Legendary pearlescent white chassis with razor shark jaw teeth illustration and crimson details.',
        unlockedBy: 'Equinox Crate (0.16% Ultra Rare)'
      },
      {
        id: 'kar98k_gold_plate',
        name: 'Gold Plate Kar98k',
        rarity: 'Legendary',
        crate: 'Triumph Crate',
        image: 'https://pubg.wiki.gg/images/Icon_weapon_Kar98k.png',
        desc: 'Richly dipped gold barrel, bolt, and sight mounts with dark polished mahogany stock.',
        unlockedBy: 'Triumph Crate'
      },
      {
        id: 'kar98k_silver_plate',
        name: 'Silver Plate Kar98k',
        rarity: 'Epic',
        crate: 'Raider Crate',
        image: 'https://pubg.wiki.gg/images/Icon_weapon_Kar98k.png',
        desc: 'Gleaming sterling silver metalwork with light stained oak stock.',
        unlockedBy: 'Raider Crate'
      },
      {
        id: 'kar98k_moonlight_grace',
        name: 'Moonlight Grace Kar98k',
        rarity: 'Progressive',
        crate: 'Contraband Hideout',
        image: 'https://pubg.wiki.gg/images/Icon_weapon_Kar98k.png',
        desc: 'Gothic silver and sapphire blue celestial finish featuring animated moon phases.',
        unlockedBy: 'Contraband Crate Progressive'
      },
      {
        id: 'kar98k_rugged_beige',
        name: 'Rugged (Beige) Kar98k',
        rarity: 'Special',
        crate: 'Militia Crate',
        image: 'https://pubg.wiki.gg/images/Icon_weapon_Kar98k.png',
        desc: 'Weathered tan factory coating with authentic wear and scratches along the barrel.',
        unlockedBy: 'Militia Crate'
      }
    ]
  },
  {
    id: 'pubg_m24',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'SR',
    type: 'Sniper Rifle',
    name: 'M24',
    caliber: '7.62mm',
    capacity: '5 Rounds (7 with Ext. Mag)',
    damage: 75,
    fireRate: 35,
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_M24_C.png',
    desc: 'Modernized 7.62mm bolt-action sniper rifle with detachable box magazine and flatter bullet trajectory.',
    tactical: 'Higher velocity than the Kar98k. Accepts extended magazines for up to 7 high-impact shots.',
    maps: ['Erangel', 'Miramar', 'Sanhok', 'Vikendi', 'Taego', 'Deston', 'Rondo'],
    skins: [
      {
        id: 'm24_default',
        name: 'Standard Issue M24',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_M24_C.png',
        desc: 'Remington M24 Sniper Weapon System composite olive-green stock.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'm24_overkill',
        name: 'Overkill M24',
        rarity: 'Progressive',
        crate: 'Contraband Hideout',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_M24_C.png',
        desc: 'High-tech military cyber assassin design with progressive kill counter and visual weapon level upgrades.',
        unlockedBy: 'Contraband Crate Progressive'
      },
      {
        id: 'm24_gold_plate',
        name: 'Gold Plate M24',
        rarity: 'Legendary',
        crate: 'Triumph Crate',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_M24_C.png',
        desc: 'Solid gold chassis with ornate bolt mechanism and polished black barrel shroud.',
        unlockedBy: 'Triumph Crate'
      },
      {
        id: 'm24_killcounter',
        name: 'Killcounter Incurable M24',
        rarity: 'Epic',
        crate: 'Survivor Pass: Badlands',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_M24_C.png',
        desc: 'Features a digital side LED counter tracking the operator’s total confirmed kills in real time.',
        unlockedBy: 'BATTLESTAT Collection'
      }
    ]
  },
  {
    id: 'pubg_awm',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'SR',
    type: 'Sniper Rifle',
    name: 'AWM',
    caliber: '.300 Magnum',
    capacity: '5 Rounds (7 with Ext. Mag)',
    damage: 105,
    fireRate: 30,
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_AWM_C.png',
    desc: 'The deadliest bolt-action rifle in the theatre. Penetrates pristine Level 3 helmets with a single headshot.',
    tactical: 'Exclusively available in air-drops with strictly limited .300 Magnum ammunition.',
    maps: ['Erangel', 'Miramar', 'Sanhok', 'Vikendi', 'Taego', 'Deston', 'Rondo'],
    skins: [
      {
        id: 'awm_default',
        name: 'Standard Issue AWM',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_AWM_C.png',
        desc: 'Accuracy International Arctic Warfare Magnum British olive green chassis.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'awm_godzilla',
        name: 'Godzilla AWM',
        rarity: 'Legendary',
        crate: 'Godzilla vs Kong Crate Event',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_AWM_C.png',
        desc: 'Titan beast scales, dorsal fin spines, and atomic blue breath energy glow.',
        unlockedBy: 'Godzilla Special Crate'
      },
      {
        id: 'awm_rainbow_power',
        name: 'Rainbow Power AWM',
        rarity: 'Progressive',
        crate: 'Contraband Hideout',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_AWM_C.png',
        desc: 'Vibrant chromatic rainbow pearlescent coating with animated holographic shimmer.',
        unlockedBy: 'Contraband Hideout'
      },
      {
        id: 'awm_gold_plate',
        name: 'Gold Plate AWM',
        rarity: 'Legendary',
        crate: 'Equinox Crate',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_AWM_C.png',
        desc: 'Flawless 24k gold dipped magnum sniper rifle with black composite ergonomics.',
        unlockedBy: 'Equinox Crate'
      },
      {
        id: 'awm_silver_plate',
        name: 'Silver Plate AWM',
        rarity: 'Epic',
        crate: 'Raider Crate',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_AWM_C.png',
        desc: 'Pure chrome silver plating reflecting the surrounding battlegrounds.',
        unlockedBy: 'Raider Crate'
      }
    ]
  },

  // ==========================================
  // SUBMACHINE GUNS (SMG)
  // ==========================================
  {
    id: 'pubg_vector',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'SMG',
    type: 'SMG',
    name: 'Vector',
    caliber: '9mm',
    capacity: '19 Rounds (33 with Ext. Mag)',
    damage: 31,
    fireRate: 1100,
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_Vector_C.png',
    desc: 'Ultra-compact submachine gun engineered with asynchronous Super-V recoil mitigation.',
    tactical: 'An extended magazine is critical due to the blistering cyclic rate depleting ammo instantly.',
    maps: ['Erangel', 'Miramar', 'Sanhok', 'Vikendi', 'Deston', 'Rondo'],
    skins: [
      {
        id: 'vector_default',
        name: 'Standard Issue Vector',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_Vector_C.png',
        desc: 'KRISS Vector original matte polymer chassis.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'vector_silver_plate',
        name: 'Silver Plate Vector',
        rarity: 'Epic',
        crate: 'Raider Crate',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_Vector_C.png',
        desc: 'Mirrored chrome plating with high-contrast tactical black grips.',
        unlockedBy: 'Raider Crate'
      },
      {
        id: 'vector_gold_plate',
        name: 'Gold Plate Vector',
        rarity: 'Legendary',
        crate: 'Triumph Crate',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_Vector_C.png',
        desc: 'Luxury gold dipped frame with custom engraved bolt slide.',
        unlockedBy: 'Triumph Crate'
      },
      {
        id: 'vector_redline',
        name: 'Redline Vector',
        rarity: 'Rare',
        crate: 'East Erangel Police Crate',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_Vector_C.png',
        desc: 'Carbon composite structure accented with aggressive blood-red pinstripes.',
        unlockedBy: 'East Erangel Police Crate'
      }
    ]
  },
  {
    id: 'pubg_ump',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'SMG',
    type: 'SMG',
    name: 'UMP45',
    caliber: '.45 ACP',
    capacity: '25 Rounds (35 with Ext. Mag)',
    damage: 41,
    fireRate: 650,
    image: 'https://readyornot.wiki.gg/images/thumb/UMP-45_.png/320px-UMP-45_.png',
    desc: 'Highly accessible tactical SMG offering manageable recoil and balanced CQB reliability.',
    tactical: 'Extremely forgiving during early compound clears with exceptional hipfire spread.',
    maps: ['Erangel', 'Miramar', 'Sanhok', 'Vikendi', 'Taego', 'Deston'],
    skins: [
      {
        id: 'ump_default',
        name: 'Standard Issue UMP45',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://readyornot.wiki.gg/images/thumb/UMP-45_.png/320px-UMP-45_.png',
        desc: 'Heckler & Koch Universal Machine Pistol dark polymer frame.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'ump_glory',
        name: 'Glory UMP',
        rarity: 'Legendary',
        crate: 'Triumph Crate',
        image: 'https://cdn.pubgitems.info/i-icons/12010004.png',
        desc: 'Jet black matte body adorned with a soaring white mythical phoenix along the receiver.',
        unlockedBy: 'Triumph Crate (0.16% Drop Rate)'
      },
      {
        id: 'ump_gold_plate',
        name: 'Gold Plate UMP45',
        rarity: 'Legendary',
        crate: 'Equinox Crate',
        image: 'https://readyornot.wiki.gg/images/thumb/UMP-45_.png/320px-UMP-45_.png',
        desc: 'Mirror gold plating covering the top rail, bolt, and magazine housing.',
        unlockedBy: 'Equinox Crate'
      },
      {
        id: 'ump_silver_plate',
        name: 'Silver Plate UMP45',
        rarity: 'Epic',
        crate: 'Raider Crate',
        image: 'https://readyornot.wiki.gg/images/thumb/UMP-45_.png/320px-UMP-45_.png',
        desc: 'Sterling chrome silver mirrored finish.',
        unlockedBy: 'Raider Crate'
      },
      {
        id: 'ump_arctic_digital',
        name: 'Arctic Digital UMP45',
        rarity: 'Special',
        crate: 'Vikendi Survivor Crate',
        image: 'https://readyornot.wiki.gg/images/thumb/UMP-45_.png/320px-UMP-45_.png',
        desc: 'Snow and ice pixel camouflage designed for Vikendi alpine combat.',
        unlockedBy: 'Vikendi Pass'
      }
    ]
  },
  {
    id: 'pubg_uzi',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'SMG',
    type: 'SMG',
    name: 'Micro UZI',
    caliber: '9mm',
    capacity: '25 Rounds (35 with Ext. Mag)',
    damage: 26,
    fireRate: 1250,
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_UZI_C.png',
    desc: 'Blisteringly fast 9mm submachine gun with unmatched close-range hipfire spray speeds.',
    tactical: 'Attach a compensator and UZI folding stock to turn it into an unbeatable room sweeper.',
    maps: ['Erangel', 'Miramar', 'Sanhok', 'Vikendi', 'Taego', 'Deston', 'Rondo'],
    skins: [
      {
        id: 'uzi_default',
        name: 'Standard Issue Micro UZI',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_UZI_C.png',
        desc: 'Classic stamped steel Israeli submachine gun finish.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'uzi_trifecta',
        name: 'Trifecta Micro UZI',
        rarity: 'Legendary',
        crate: 'Triumph Crate',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_UZI_C.png',
        desc: 'Striking racing livery of dynamic electric yellow, navy, and white racing stripes.',
        unlockedBy: 'Triumph Crate'
      },
      {
        id: 'uzi_gold_plate',
        name: 'Gold Plate Micro UZI',
        rarity: 'Legendary',
        crate: 'Triumph Crate',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_UZI_C.png',
        desc: 'Solid gold dipped receiver with black rubberized handgrips.',
        unlockedBy: 'Triumph Crate'
      }
    ]
  },
  {
    id: 'pubg_tommy',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'SMG',
    type: 'SMG',
    name: 'Tommy Gun',
    caliber: '.45 ACP',
    capacity: '30 Rounds (50 with Drum Mag)',
    damage: 40,
    fireRate: 700,
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_Thompson_C.png',
    desc: 'Historic .45 caliber submachine gun delivering crushing kinetic damage with massive 50-round drum capacity.',
    tactical: 'Equip extended mag for a 50-round drum magazine capable of suppressing entire squads.',
    maps: ['Erangel', 'Miramar', 'Sanhok', 'Vikendi', 'Taego', 'Deston', 'Rondo'],
    skins: [
      {
        id: 'tommy_default',
        name: 'Standard Issue Tommy Gun',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_Thompson_C.png',
        desc: 'Vintage Thompson 1928 wood foregrip and blued steel receiver.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'tommy_gold_plate',
        name: 'Gold Plate Tommy Gun',
        rarity: 'Legendary',
        crate: 'Triumph Crate',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_Thompson_C.png',
        desc: 'Gangster style solid gold plating with polished mahogany stock.',
        unlockedBy: 'Triumph Crate'
      },
      {
        id: 'tommy_silver_plate',
        name: 'Silver Plate Tommy Gun',
        rarity: 'Epic',
        crate: 'Raider Crate',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_Thompson_C.png',
        desc: 'Mirror silver chrome with hand-carved cherry wood stock.',
        unlockedBy: 'Raider Crate'
      }
    ]
  },

  // ==========================================
  // SHOTGUNS (Shotgun)
  // ==========================================
  {
    id: 'pubg_dbs',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'Shotgun',
    type: 'Shotgun',
    name: 'DBS',
    caliber: '12 Gauge',
    capacity: '14 Rounds',
    damage: 26,
    fireRate: 300,
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_DP12_C.png',
    desc: 'Double-barrel bullpup shotgun packing devastating close-range two-shot bursts.',
    tactical: 'Unmatched for clearing residential stairwells and enclosed compound hallways.',
    maps: ['Erangel', 'Miramar', 'Sanhok', 'Vikendi', 'Taego', 'Deston'],
    skins: [
      {
        id: 'dbs_default',
        name: 'Standard Issue DBS',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_DP12_C.png',
        desc: 'Standard tactical composite bullpup double barrel.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'dbs_wild_west',
        name: 'Wild West DBS',
        rarity: 'Epic',
        crate: 'Survivor Pass: Badlands',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_DP12_C.png',
        desc: 'Weathered frontier iron with etched brass scrollwork and worn leather wrap.',
        unlockedBy: 'Badlands Pass'
      },
      {
        id: 'dbs_gold_plate',
        name: 'Gold Plate DBS',
        rarity: 'Legendary',
        crate: 'Gold Rush Exclusive',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_DP12_C.png',
        desc: 'Full 24k gold plated twin barrels and receiver.',
        unlockedBy: 'Contraband Crate'
      }
    ]
  },
  {
    id: 'pubg_s12k',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'Shotgun',
    type: 'Shotgun',
    name: 'S12K',
    caliber: '12 Gauge',
    capacity: '5 Rounds (8 with Ext. Mag)',
    damage: 24,
    fireRate: 250,
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_Saiga12_C.png',
    desc: 'Magazine-fed semi-automatic 12 gauge shotgun built on the AK chassis. Accepts AR attachments.',
    tactical: 'Rapid semi-auto trigger fire can wipe an enemy squad in seconds inside tight corridors.',
    maps: ['Erangel', 'Miramar', 'Sanhok', 'Vikendi', 'Taego', 'Deston', 'Rondo'],
    skins: [
      {
        id: 's12k_default',
        name: 'Standard Issue S12K',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_Saiga12_C.png',
        desc: 'Standard Saiga-12 black polymer and steel receiver.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 's12k_gold_plate',
        name: 'Gold Plate S12K',
        rarity: 'Legendary',
        crate: 'Triumph Crate',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_Saiga12_C.png',
        desc: 'Solid gold plated receiver and magazine casing with dark wooden furniture.',
        unlockedBy: 'Triumph Crate'
      }
    ]
  },
  {
    id: 'pubg_s686',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'Shotgun',
    type: 'Shotgun',
    name: 'S686',
    caliber: '12 Gauge',
    capacity: '2 Rounds',
    damage: 26,
    fireRate: 800,
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_Berreta686_C.png',
    desc: 'Classic over-and-under break-action double barrel shotgun delivering an instant two-shot barrage.',
    tactical: 'Pair with a choke to land tight, fatal one-shot pellets at surprisingly long distances.',
    maps: ['Erangel', 'Miramar', 'Sanhok', 'Vikendi', 'Taego', 'Deston', 'Rondo'],
    skins: [
      {
        id: 's686_default',
        name: 'Standard Issue S686',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_Berreta686_C.png',
        desc: 'Italian Beretta style sporting shotgun with blued barrels and walnut stock.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 's686_gold_plate',
        name: 'Gold Plate S686',
        rarity: 'Legendary',
        crate: 'Equinox Crate',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_Berreta686_C.png',
        desc: 'Pure gold electroplated twin barrels with high gloss varnished hardwood stock.',
        unlockedBy: 'Equinox Crate'
      },
      {
        id: 's686_silver_plate',
        name: 'Silver Plate S686',
        rarity: 'Epic',
        crate: 'Raider Crate',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_Berreta686_C.png',
        desc: 'Engraved sterling silver breech and barrels with polished oak wood.',
        unlockedBy: 'Raider Crate'
      }
    ]
  },

  // ==========================================
  // LIGHT MACHINE GUNS (LMG)
  // ==========================================
  {
    id: 'pubg_dp28',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'LMG',
    type: 'LMG',
    name: 'DP-28',
    caliber: '7.62mm',
    capacity: '47 Rounds',
    damage: 51,
    fireRate: 550,
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_DP28_C.png',
    desc: 'Vintage Soviet machine gun equipped with an iconic 47-round pancake pan magazine and built-in bipod.',
    tactical: 'Crouching or going prone drastically cuts recoil. High vehicular disable efficiency.',
    maps: ['Erangel', 'Vikendi'],
    skins: [
      {
        id: 'dp28_default',
        name: 'Standard Issue DP-28',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_DP28_C.png',
        desc: 'Degtyaryov classic stamped steel and pan drum magazine.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'dp28_gold_plate',
        name: 'Gold Plate DP-28',
        rarity: 'Legendary',
        crate: 'Triumph Crate',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_DP28_C.png',
        desc: 'Solid 24k gold platter pan magazine and barrel shroud with deep vintage luster.',
        unlockedBy: 'Triumph Crate'
      },
      {
        id: 'dp28_silver_plate',
        name: 'Silver Plate DP-28',
        rarity: 'Epic',
        crate: 'Raider Crate',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_DP28_C.png',
        desc: 'Mirror chrome finish across the circular pan magazine and heavy barrel.',
        unlockedBy: 'Raider Crate'
      }
    ]
  },
  {
    id: 'pubg_m249',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'LMG',
    type: 'LMG',
    name: 'M249',
    caliber: '5.56mm',
    capacity: '75 Rounds (150 with Ext. Mag)',
    damage: 40,
    fireRate: 800,
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_M249_C.png',
    desc: 'Squad automatic weapon holding up to 150 rounds of 5.56mm ammunition. Devastating for bridge blocks and vehicle takedowns.',
    tactical: 'Prone position engages bipod and allows sustained 150-round full auto suppression.',
    maps: ['Erangel', 'Miramar', 'Sanhok', 'Vikendi', 'Taego', 'Deston', 'Rondo'],
    skins: [
      {
        id: 'm249_default',
        name: 'Standard Issue M249',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_M249_C.png',
        desc: 'FN Minimi / M249 US military issue matte parkerized finish.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'm249_gold_plate',
        name: 'Gold Plate M249',
        rarity: 'Legendary',
        crate: 'Gold Rush Exclusive',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_M249_C.png',
        desc: 'Solid gold ammo box and heat shield built for victorious warlords.',
        unlockedBy: 'Contraband Crate'
      }
    ]
  },

  // ==========================================
  // HANDGUNS / PISTOLS (Handgun)
  // ==========================================
  {
    id: 'pubg_deagle',
    game: 'pubg',
    category: 'secondary',
    pubgCategory: 'Handgun',
    type: 'Pistol',
    name: 'Desert Eagle',
    caliber: '.50 AE',
    capacity: '7 Rounds (10 with Ext. Mag)',
    damage: 62,
    fireRate: 240,
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Handgun/Item_Weapon_DesertEagle_C.png',
    desc: 'High-caliber hand cannon delivering devastating kinetic shock at close range.',
    tactical: 'Capable of shattering Level 1 helmets with an accurate headshot.',
    maps: ['Erangel', 'Miramar', 'Sanhok', 'Vikendi', 'Taego', 'Deston'],
    skins: [
      {
        id: 'deagle_default',
        name: 'Standard Issue Deagle',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Handgun/Item_Weapon_DesertEagle_C.png',
        desc: 'Magnum Research standard black oxide finish.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'deagle_golden_dragon',
        name: 'Golden Dragon Desert Eagle',
        rarity: 'Legendary',
        crate: 'Spring Festival Crate',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Handgun/Item_Weapon_DesertEagle_C.png',
        desc: 'Sculpted 24k gold dragon coiled around the slide with ruby gemstone eye.',
        unlockedBy: 'Spring Festival Special'
      },
      {
        id: 'deagle_silver_plate',
        name: 'Silver Plate Deagle',
        rarity: 'Epic',
        crate: 'Raider Crate',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Handgun/Item_Weapon_DesertEagle_C.png',
        desc: 'Polished mirror chrome finish with black textured rubber grips.',
        unlockedBy: 'Raider Crate'
      }
    ]
  },
  {
    id: 'pubg_p92',
    game: 'pubg',
    category: 'secondary',
    pubgCategory: 'Handgun',
    type: 'Pistol',
    name: 'P92',
    caliber: '9mm',
    capacity: '15 Rounds (20 with Ext. Mag)',
    damage: 35,
    fireRate: 450,
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Handgun/Item_Weapon_M9_C.png',
    desc: 'Standard 9mm military sidearm offering generous magazine capacity and rapid semi-auto trigger speed.',
    tactical: 'High capacity and controllable recoil make it an outstanding secondary compound backup.',
    maps: ['Erangel', 'Miramar', 'Sanhok', 'Vikendi', 'Taego', 'Deston', 'Rondo'],
    skins: [
      {
        id: 'p92_default',
        name: 'Standard Issue P92',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Handgun/Item_Weapon_M9_C.png',
        desc: 'Beretta 92FS military black Bruniton finish.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'p92_trifecta',
        name: 'Trifecta P92',
        rarity: 'Legendary',
        crate: 'Triumph Crate',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Handgun/Item_Weapon_M9_C.png',
        desc: 'Iconic yellow, navy blue, and white tri-color racing design across the slide and frame.',
        unlockedBy: 'Triumph Crate'
      },
      {
        id: 'p92_gold_plate',
        name: 'Gold Plate P92',
        rarity: 'Legendary',
        crate: 'Triumph Crate',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Handgun/Item_Weapon_M9_C.png',
        desc: 'Gleaming gold plated slide and barrel with walnut checkering grip.',
        unlockedBy: 'Triumph Crate'
      },
      {
        id: 'p92_silver_plate',
        name: 'Silver Plate P92',
        rarity: 'Epic',
        crate: 'Raider Crate',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Handgun/Item_Weapon_M9_C.png',
        desc: 'Bright polished chrome silver with black composite grips.',
        unlockedBy: 'Raider Crate'
      }
    ]
  },
  {
    id: 'pubg_p1911',
    game: 'pubg',
    category: 'secondary',
    pubgCategory: 'Handgun',
    type: 'Pistol',
    name: 'P1911',
    caliber: '.45 ACP',
    capacity: '7 Rounds (12 with Ext. Mag)',
    damage: 42,
    fireRate: 300,
    image: 'https://pubg.wiki.gg/images/8/8f/P1911.png',
    desc: 'Historic .45 caliber semi-automatic handgun delivering serious punch per shot.',
    tactical: 'Higher damage than 9mm sidearms; two accurate shots will down unarmored targets on spawn.',
    maps: ['Erangel', 'Miramar', 'Sanhok', 'Vikendi', 'Taego', 'Deston', 'Rondo'],
    skins: [
      {
        id: 'p1911_default',
        name: 'Standard Issue P1911',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://pubg.wiki.gg/images/8/8f/P1911.png',
        desc: 'Colt 1911 military parkerized grey steel finish.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'p1911_gold_plate',
        name: 'Gold Plate P1911',
        rarity: 'Legendary',
        crate: 'Equinox Crate',
        image: 'https://pubg.wiki.gg/images/thumb/8/8f/P1911.png/300px-P1911.png',
        desc: 'Solid gold dipped slide and skeletonized trigger with rich brown wooden grips.',
        unlockedBy: 'Equinox Crate'
      },
      {
        id: 'p1911_silver_plate',
        name: 'Silver Plate P1911',
        rarity: 'Epic',
        crate: 'Raider Crate',
        image: 'https://pubg.wiki.gg/images/thumb/8/8f/P1911.png/300px-P1911.png',
        desc: 'Polished stainless steel slide and frame with diamond grip checkering.',
        unlockedBy: 'Raider Crate'
      }
    ]
  },

  // ==========================================
  // MELEE (Melee)
  // ==========================================
  {
    id: 'pubg_pan',
    game: 'pubg',
    category: 'melee',
    pubgCategory: 'Melee',
    type: 'Melee',
    name: 'Pan (Frying Pan)',
    caliber: 'Cast Iron',
    capacity: 'Inf. Durability',
    damage: 80,
    fireRate: 60,
    image: 'https://pubg.wiki.gg/images/Frying_pan.png',
    desc: 'The ultimate symbol of PUBG. Completely bulletproof when worn on the belt, deflecting all small-arms and sniper rounds.',
    tactical: 'Blocks incoming bullets from behind when holstered on the waist. Delivers an instant fatal headshot.',
    maps: ['Erangel', 'Miramar', 'Sanhok', 'Vikendi', 'Taego', 'Deston', 'Rondo'],
    skins: [
      {
        id: 'pan_default',
        name: 'Standard Cast Iron Pan',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://pubg.wiki.gg/images/Frying_pan.png',
        desc: 'Original heavy seasoned cast iron skillet with signature bullet deflection ability.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'pan_olive_branch',
        name: 'The Olive Branch Pan',
        rarity: 'Legendary',
        crate: 'Equinox Crate (0.0009% Ultra Rare)',
        image: 'https://pubg.wiki.gg/images/Frying_pan.png',
        desc: 'The rarest cosmetic item in PUBG history: gleaming platinum silver with an engraved dove and golden olive branch of peace.',
        unlockedBy: 'Equinox Crate (0.0009% Rarest in Game)'
      },
      {
        id: 'pan_target_practice',
        name: 'Target Practice Pan',
        rarity: 'Elite',
        crate: 'Early Access Reward',
        image: 'https://pubg.wiki.gg/images/Frying_pan.png',
        desc: 'Vintage red and white concentric bulls-eye archery target painted onto the pan bottom.',
        unlockedBy: 'Early Access Event'
      },
      {
        id: 'pan_pgi_title',
        name: 'PGI Title Pan',
        rarity: 'Legendary',
        crate: 'PUBG Global Invitational 2018',
        image: 'https://pubg.wiki.gg/images/Frying_pan.png',
        desc: 'Gold leaf and black chrome tournament trophy edition distributed during PGI Berlin 2018.',
        unlockedBy: 'PGI 2018 Exclusive'
      },
      {
        id: 'pan_gold_plate',
        name: 'Gold Plate Pan',
        rarity: 'Legendary',
        crate: 'Triumph Crate',
        image: 'https://pubg.wiki.gg/images/Frying_pan.png',
        desc: 'Pure solid 24k polished gold frying pan reflecting glorious chicken dinners.',
        unlockedBy: 'Triumph Crate'
      },
      {
        id: 'pan_silver_plate',
        name: 'Silver Plate Pan',
        rarity: 'Epic',
        crate: 'Raider Crate',
        image: 'https://pubg.wiki.gg/images/Frying_pan.png',
        desc: 'Mirror silver finish with engraved chicken dinner crest.',
        unlockedBy: 'Raider Crate'
      }
    ]
  },

  // ==========================================
  // ADDITIONAL ASSAULT RIFLES (AR)
  // ==========================================
  {
    id: 'pubg_k2',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'AR',
    type: 'Assault Rifle',
    name: 'K2',
    caliber: '5.56mm',
    capacity: '30 Rounds (40 with Ext. Mag)',
    damage: 41,
    fireRate: 700,
    image: 'https://pubg.wiki.gg/images/e/e0/K2.png',
    desc: 'South Korean military standard-issue service rifle engineered for optimal handling in Taego engagements.',
    tactical: 'Reliable burst and spray patterns with standard 5.56mm velocity; excelling at close-to-mid compound firefights.',
    maps: ['Taego', 'Deston', 'Erangel', 'Miramar', 'Rondo'],
    skins: [
      {
        id: 'k2_default',
        name: 'Standard Issue K2',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://pubg.wiki.gg/images/e/e0/K2.png',
        desc: 'Standard military issue black oxide finish.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'k2_taego_phoenix',
        name: 'Taego Phoenix K2',
        rarity: 'Legendary',
        crate: 'Survivor Pass: Taego',
        image: 'https://pubg.wiki.gg/images/thumb/e/e0/K2.png/300px-K2.png',
        desc: 'Crimson red and golden mythical Korean Phoenix lacquer with mother-of-pearl accents.',
        unlockedBy: 'Taego Survivor Pass Tier 50'
      },
      {
        id: 'k2_tiger_camo',
        name: 'White Tiger K2',
        rarity: 'Elite',
        crate: 'Hideout Contraband',
        image: 'https://pubg.wiki.gg/images/thumb/e/e0/K2.png/300px-K2.png',
        desc: 'White and black Siberian tiger pelt pattern representing martial ferocity.',
        unlockedBy: 'Hideout Lucky Crate'
      }
    ]
  },
  {
    id: 'pubg_g36c',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'AR',
    type: 'Assault Rifle',
    name: 'G36C',
    caliber: '5.56mm',
    capacity: '30 Rounds (40 with Ext. Mag)',
    damage: 41,
    fireRate: 750,
    image: 'https://pubg.wiki.gg/images/c/c2/G36C.png',
    desc: 'Compact polymer German assault rifle optimized for extreme cold environments like Vikendi.',
    tactical: 'Extremely steady horizontal recoil when paired with an angled foregrip or halfgrip.',
    maps: ['Vikendi', 'Karakin', 'Taego', 'Deston'],
    skins: [
      {
        id: 'g36c_default',
        name: 'Standard Issue G36C',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://pubg.wiki.gg/images/c/c2/G36C.png',
        desc: 'Matte composite polymer tactical finish.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'g36c_arctic_digital',
        name: 'Arctic Digital G36C',
        rarity: 'Rare',
        crate: 'Survivor Pass: Vikendi',
        image: 'https://pubg.wiki.gg/images/thumb/c/c2/G36C.png/300px-G36C.png',
        desc: 'Alpine snow pixel camouflage tailored for sub-zero alpine blizzards.',
        unlockedBy: 'Vikendi Pass Tier 25'
      },
      {
        id: 'g36c_industrial_safety',
        name: 'Industrial Hazard G36C',
        rarity: 'Epic',
        crate: 'Contraband Crate',
        image: 'https://pubg.wiki.gg/images/thumb/c/c2/G36C.png/300px-G36C.png',
        desc: 'Yellow and black warning stripes with distressed steel receiver.',
        unlockedBy: 'Contraband Crate'
      }
    ]
  },
  {
    id: 'pubg_famas',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'AR',
    type: 'Assault Rifle',
    name: 'FAMAS',
    caliber: '5.56mm',
    capacity: '25 Rounds (30 with Ext. Mag)',
    damage: 39,
    fireRate: 900,
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_FAMASG2_C.png',
    desc: 'Care package bullpup rifle boasting the highest cyclic rate of fire among all assault rifles.',
    tactical: 'Air-drop exclusive. Shreds armor within 30 meters; requires controlled bursts to mitigate rapid magazine depletion.',
    maps: ['Erangel', 'Miramar', 'Sanhok', 'Vikendi', 'Taego', 'Deston', 'Rondo'],
    skins: [
      {
        id: 'famas_default',
        name: 'Standard Issue FAMAS',
        rarity: 'Classic',
        crate: 'Air Drop Supply',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_FAMASG2_C.png',
        desc: 'French military combat bullpup dark olive drab styling.',
        unlockedBy: 'Air Drop Supply'
      },
      {
        id: 'famas_cyber_threat',
        name: 'Cyber Threat FAMAS',
        rarity: 'Legendary',
        crate: 'Contraband Hideout',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_FAMASG2_C.png',
        desc: 'Neon cyan circuitry and animated pulsating holographic HUD elements.',
        unlockedBy: 'Hideout Exclusive'
      }
    ]
  },
  {
    id: 'pubg_mutant',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'AR',
    type: 'Assault Rifle',
    name: 'Mk47 Mutant',
    caliber: '7.62mm',
    capacity: '20 Rounds (30 with Ext. Mag)',
    damage: 49,
    fireRate: 600,
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_Mk47Mutant_C.png',
    desc: 'Hybrid AR platform chambered in 7.62mm featuring single-shot and devastating 2-round burst modes.',
    tactical: 'Outstanding mid-range DMR surrogate. Equip compensator and lightweight grip for tap-fire precision.',
    maps: ['Erangel', 'Miramar', 'Sanhok', 'Vikendi', 'Taego', 'Deston', 'Rondo'],
    skins: [
      {
        id: 'mutant_default',
        name: 'Standard Issue Mk47 Mutant',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_Mk47Mutant_C.png',
        desc: 'Black anodized tactical aluminum rail system.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'mutant_toxic_hazard',
        name: 'Toxic Hazard Mk47',
        rarity: 'Epic',
        crate: 'Survivor Pass: Badlands',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_Mk47Mutant_C.png',
        desc: 'Biohazard luminescent green splashes over carbon fiber frame.',
        unlockedBy: 'Survivor Pass'
      }
    ]
  },

  // ==========================================
  // ADDITIONAL DESIGNATED MARKSMAN RIFLES (DMR)
  // ==========================================
  {
    id: 'pubg_qbu',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'DMR',
    type: 'DMR',
    name: 'QBU',
    caliber: '5.56mm',
    capacity: '10 Rounds (20 with Ext. Mag)',
    damage: 48,
    fireRate: 600,
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_QBU88_C.png',
    desc: 'Chinese 5.56mm bullpup DMR featuring an integrated fold-out bipod that almost eliminates recoil while prone.',
    tactical: 'Sanhok territorial specialist. Lie prone behind rocks or riverbanks for laser-accurate rapid follow-up fire.',
    maps: ['Sanhok', 'Rondo'],
    skins: [
      {
        id: 'qbu_default',
        name: 'Standard Issue QBU',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_QBU88_C.png',
        desc: 'Type 88 military polymer and steel construction.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'qbu_emerald_dragon',
        name: 'Emerald Dragon QBU',
        rarity: 'Legendary',
        crate: 'Spring Equinox Special',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_QBU88_C.png',
        desc: 'Deep imperial jade green with gold dragon filigree engraved along the barrel.',
        unlockedBy: 'Spring Equinox Crate'
      }
    ]
  },
  {
    id: 'pubg_vss',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'DMR',
    type: 'DMR',
    name: 'VSS Vintorez',
    caliber: '9mm',
    capacity: '10 Rounds (20 with Ext. Mag)',
    damage: 41,
    fireRate: 700,
    image: 'https://pubg.wiki.gg/images/Icon_weapon_VSS.png',
    desc: 'Special-purpose suppressed sniper rifle with integrated PSO-1 scope and silent subsonic ammunition.',
    tactical: 'The ghost rifle. Enemies cannot locate firing direction beyond 50m due to zero bullet crack.',
    maps: ['Erangel', 'Miramar', 'Sanhok', 'Vikendi', 'Taego', 'Deston', 'Rondo'],
    skins: [
      {
        id: 'vss_default',
        name: 'Standard Issue VSS',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://pubg.wiki.gg/images/Icon_weapon_VSS.png',
        desc: 'Original Russian wooden skeleton stock and matte black integral suppressor.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'vss_shadow_stalker',
        name: 'Shadow Stalker VSS',
        rarity: 'Epic',
        crate: 'Survivor Pass: Cold Front',
        image: 'https://pubg.wiki.gg/images/Icon_weapon_VSS.png',
        desc: 'Midnight carbon fiber with purple glowing reticle highlights.',
        unlockedBy: 'Survivor Pass Reward'
      }
    ]
  },
  {
    id: 'pubg_mk12',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'DMR',
    type: 'DMR',
    name: 'Mk12',
    caliber: '5.56mm',
    capacity: '20 Rounds (30 with Ext. Mag)',
    damage: 51,
    fireRate: 600,
    image: 'https://pubg.wiki.gg/images/9/91/Mk12.png',
    desc: 'US Navy SPR platform delivering extraordinary muzzle velocity, flat ballistics, and bipod stability.',
    tactical: 'Fast bullet travel makes leading moving distant targets intuitive. High pick-rate in competitive play.',
    maps: ['Taego', 'Erangel', 'Miramar', 'Vikendi', 'Deston', 'Rondo'],
    skins: [
      {
        id: 'mk12_default',
        name: 'Standard Issue Mk12',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://pubg.wiki.gg/images/9/91/Mk12.png',
        desc: 'USSOCOM military issue tan/black SPR tactical scheme.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'mk12_cyber_sentinel',
        name: 'Cyber Sentinel Mk12',
        rarity: 'Legendary',
        crate: 'Contraband Crate',
        image: 'https://pubg.wiki.gg/images/thumb/9/91/Mk12.png/300px-Mk12.png',
        desc: 'Futuristic carbon alloy with glowing geometric LED telemetry indicators.',
        unlockedBy: 'Hideout Contraband'
      }
    ]
  },
  {
    id: 'pubg_dragunov',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'DMR',
    type: 'DMR',
    name: 'Dragunov',
    caliber: '7.62mm',
    capacity: '10 Rounds (20 with Ext. Mag)',
    damage: 58,
    fireRate: 400,
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_Dragunov_C.png',
    desc: 'High-caliber designated marksman rifle capable of knocking down Level 2 helmets with a single headshot within 100m.',
    tactical: 'Deadliest DMR in medium range. Rewarding risk-taking sharpshooters with instant one-shot headshot lethality.',
    maps: ['Erangel', 'Miramar', 'Taego', 'Vikendi', 'Deston', 'Rondo'],
    skins: [
      {
        id: 'dragunov_default',
        name: 'Standard Issue Dragunov',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_Dragunov_C.png',
        desc: 'Classic Soviet wooden stock with steel receiver.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'dragunov_red_line',
        name: 'Redline Dragunov',
        rarity: 'Epic',
        crate: 'Contraband Crate',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_Dragunov_C.png',
        desc: 'Gloss black with searing crimson racing stripe accentuating the long barrel.',
        unlockedBy: 'Hideout Exclusive'
      }
    ]
  },

  // ==========================================
  // ADDITIONAL SNIPER RIFLES (SR)
  // ==========================================
  {
    id: 'pubg_mosin',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'SR',
    type: 'Sniper Rifle',
    name: 'Mosin-Nagant',
    caliber: '7.62mm',
    capacity: '5 Rounds',
    damage: 79,
    fireRate: 40,
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_Mosin_C.png',
    desc: 'Historic bolt-action rifle sharing Kar98k ballistics with a distinctive historic firing acoustic signature.',
    tactical: 'One-shots Level 2 helmets. Timeless Soviet marksman weapon.',
    maps: ['Erangel', 'Vikendi', 'Taego', 'Deston'],
    skins: [
      {
        id: 'mosin_default',
        name: 'Standard Issue Mosin-Nagant',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_Mosin_C.png',
        desc: 'Vintage WWII wooden stock with blued steel barrel.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'mosin_czar_gold',
        name: 'Imperial Czar Mosin-Nagant',
        rarity: 'Legendary',
        crate: 'Triumph Special',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_Mosin_C.png',
        desc: 'Royal engraved walnut stock with solid 24k gold leaf chamber plating.',
        unlockedBy: 'Triumph Crate'
      }
    ]
  },
  {
    id: 'pubg_lynx',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'SR',
    type: 'Sniper Rifle',
    name: 'Lynx AMR',
    caliber: '.50 BMG',
    capacity: '10 Rounds (Fixed)',
    damage: 118,
    fireRate: 120,
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_L6_C.png',
    desc: 'Semi-automatic .50 caliber anti-materiel bullpup rifle. Penetrates BRDM armor and destroys standard vehicles in 2-3 shots.',
    tactical: 'Air-drop exclusive. Limited ammunition cannot be replenished; each shot must count.',
    maps: ['Miramar', 'Karakin', 'Taego', 'Deston'],
    skins: [
      {
        id: 'lynx_default',
        name: 'Standard Issue Lynx AMR',
        rarity: 'Classic',
        crate: 'Air Drop Supply',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_L6_C.png',
        desc: 'Heavy duty anti-materiel bullpup parkerized finish.',
        unlockedBy: 'Air Drop Supply'
      },
      {
        id: 'lynx_apex_predator',
        name: 'Apex Predator Lynx AMR',
        rarity: 'Contraband',
        crate: 'Contraband Exclusive',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_L6_C.png',
        desc: 'Mechanical tiger jaws wrapped around the massive muzzle brake.',
        unlockedBy: 'Contraband Hideout'
      }
    ]
  },
  {
    id: 'pubg_win94',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'SR',
    type: 'Sniper Rifle',
    name: 'Win94 (Winchester)',
    caliber: '.45 ACP',
    capacity: '8 Rounds',
    damage: 66,
    fireRate: 60,
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_Win1894_C.png',
    desc: 'Classic lever-action Western rifle equipped with a built-in fixed 2.7x scope and snappy cycle time.',
    tactical: 'Rapid target acquisition in early to mid game on Miramar and Karakin.',
    maps: ['Miramar', 'Sanhok', 'Karakin', 'Deston'],
    skins: [
      {
        id: 'win94_default',
        name: 'Standard Issue Win94',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_Win1894_C.png',
        desc: 'Frontier walnut stock with case-hardened receiver.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'win94_desperado',
        name: 'Desperado Win94',
        rarity: 'Epic',
        crate: 'Desperado Crate',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_Win1894_C.png',
        desc: 'Engraved floral silver receiver with pearl grips.',
        unlockedBy: 'Desperado Crate'
      }
    ]
  },

  // ==========================================
  // ADDITIONAL SUBMACHINE GUNS (SMG)
  // ==========================================
  {
    id: 'pubg_bizon',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'SMG',
    type: 'SMG',
    name: 'PP-19 Bizon',
    caliber: '9mm',
    capacity: '53 Rounds',
    damage: 38,
    fireRate: 700,
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_BizonPP19_C.png',
    desc: 'Russian 9mm SMG featuring a high-capacity 53-round helical magazine with exceptionally quiet firing sound.',
    tactical: 'Needs no magazine attachments. Continuous suppressing fire without frequent reloads.',
    maps: ['Erangel', 'Vikendi', 'Taego', 'Deston', 'Rondo'],
    skins: [
      {
        id: 'bizon_default',
        name: 'Standard Issue PP-19 Bizon',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_BizonPP19_C.png',
        desc: 'Standard military black steel.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'bizon_neon_strike',
        name: 'Neon Strike PP-19 Bizon',
        rarity: 'Epic',
        crate: 'Survivor Pass: Cold Front',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_BizonPP19_C.png',
        desc: 'Hot magenta and cyan cyberpunk street art across the cylindrical drum.',
        unlockedBy: 'Survivor Pass'
      }
    ]
  },
  {
    id: 'pubg_mp5k',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'SMG',
    type: 'SMG',
    name: 'MP5K',
    caliber: '9mm',
    capacity: '30 Rounds (40 with Ext. Mag)',
    damage: 33,
    fireRate: 900,
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_MP5K_C.png',
    desc: 'High-RPM compact German submachine gun with comprehensive attachment rails.',
    tactical: 'Dominates room clearing and close skirmishes when equipped with laser sight and compensator.',
    maps: ['Vikendi', 'Karakin', 'Taego', 'Deston', 'Rondo'],
    skins: [
      {
        id: 'mp5k_default',
        name: 'Standard Issue MP5K',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_MP5K_C.png',
        desc: 'Standard SWAT polymer and stamped steel.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'mp5k_frostbite',
        name: 'Frostbite MP5K',
        rarity: 'Legendary',
        crate: 'Vikendi Contraband',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_MP5K_C.png',
        desc: 'Frozen crystalline casing with shimmering ice crystals.',
        unlockedBy: 'Contraband Crate'
      }
    ]
  },
  {
    id: 'pubg_p90',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'SMG',
    type: 'SMG',
    name: 'P90',
    caliber: '5.7mm',
    capacity: '50 Rounds (Built-in)',
    damage: 35,
    fireRate: 1000,
    image: 'https://readyornot.wiki.gg/images/thumb/P90_.png/320px-P90_.png',
    desc: 'Care package bullpup PDW equipped with integral laser, suppressor, cheek pad, and dual-magnification holographic optic.',
    tactical: 'Air-drop exclusive. Ultra-high bullet speed and 1,000 RPM fire rate shreds squads in seconds.',
    maps: ['Erangel', 'Miramar', 'Sanhok', 'Vikendi', 'Taego', 'Deston', 'Rondo'],
    skins: [
      {
        id: 'p90_default',
        name: 'Standard Issue P90',
        rarity: 'Classic',
        crate: 'Air Drop Supply',
        image: 'https://readyornot.wiki.gg/images/thumb/P90_.png/320px-P90_.png',
        desc: 'Tactical OD green polymer frame.',
        unlockedBy: 'Air Drop Supply'
      },
      {
        id: 'p90_cyberpunk',
        name: 'Cyberpunk Overdrive P90',
        rarity: 'Contraband',
        crate: 'Contraband Hideout',
        image: 'https://readyornot.wiki.gg/images/thumb/P90_.png/320px-P90_.png',
        desc: 'Translucent neon casing revealing active electromagnetic internal rounds.',
        unlockedBy: 'Contraband Hideout'
      }
    ]
  },
  {
    id: 'pubg_js9',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'SMG',
    type: 'SMG',
    name: 'JS9',
    caliber: '9mm',
    capacity: '30 Rounds (40 with Ext. Mag)',
    damage: 34,
    fireRate: 900,
    image: 'https://wstatic-prod.pubg.com/web/live/static/game-info/weapons/images/viewer/img-weapons-js9.webp',
    desc: 'Modern Chinese bullpup SMG engineered for the dense city and palace districts of Rondo.',
    tactical: 'Low recoil and laser-like spray control make it formidable in mid-to-close skirmishes.',
    maps: ['Rondo', 'Taego'],
    skins: [
      {
        id: 'js9_default',
        name: 'Standard Issue JS9',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://wstatic-prod.pubg.com/web/live/static/game-info/weapons/images/viewer/img-weapons-js9.webp',
        desc: 'Standard military finish.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'js9_dragons_breath',
        name: 'Dragon’s Breath JS9',
        rarity: 'Legendary',
        crate: 'Rondo Festival Crate',
        image: 'https://pubg.wiki.gg/images/thumb/4/4e/JS9.png/300px-JS9.png',
        desc: 'Intricate brass and vermillion lacquer dragon design.',
        unlockedBy: 'Rondo Festival Crate'
      }
    ]
  },

  // ==========================================
  // ADDITIONAL SHOTGUNS (Shotgun)
  // ==========================================
  {
    id: 'pubg_s1897',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'Shotgun',
    type: 'Shotgun',
    name: 'S1897 Trench Gun',
    caliber: '12 Gauge',
    capacity: '5 Rounds',
    damage: 26,
    fireRate: 80,
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_Winchester_C.png',
    desc: 'Classic vintage pump-action trench shotgun firing high-spread 12 gauge pellets with devastating point-blank stopping power.',
    tactical: 'Deadly in compound breaches. Duck behind doorframes between pump cycles.',
    maps: ['Erangel', 'Miramar', 'Sanhok', 'Vikendi', 'Taego', 'Deston', 'Rondo'],
    skins: [
      {
        id: 's1897_default',
        name: 'Standard Issue S1897',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_Winchester_C.png',
        desc: 'Original blued steel and walnut pump.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 's1897_gold_plate',
        name: 'Gold Plate S1897',
        rarity: 'Legendary',
        crate: 'Triumph Crate',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_Winchester_C.png',
        desc: 'Engraved 24k gold barrel and ventilated heat shield.',
        unlockedBy: 'Triumph Crate'
      }
    ]
  },
  {
    id: 'pubg_o12',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'Shotgun',
    type: 'Shotgun',
    name: 'O12',
    caliber: '12 Gauge',
    capacity: '20 Rounds (30 with Ext. Mag)',
    damage: 23,
    fireRate: 450,
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_OriginS12_C.png',
    desc: 'High-capacity rapid-fire magazine-fed tactical 12 gauge slug shotgun.',
    tactical: 'High recoil but shreds enemies through walls and vehicles with sustained fire.',
    maps: ['Deston', 'Taego'],
    skins: [
      {
        id: 'o12_default',
        name: 'Standard Issue O12',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_OriginS12_C.png',
        desc: 'Black tactical composite.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'o12_cyber_pulse',
        name: 'Cyber Pulse O12',
        rarity: 'Epic',
        crate: 'Contraband Crate',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_OriginS12_C.png',
        desc: 'Blue illuminated pulse lines over metallic chrome.',
        unlockedBy: 'Contraband Hideout'
      }
    ]
  },
  {
    id: 'pubg_sawed_off',
    game: 'pubg',
    category: 'secondary',
    pubgCategory: 'Handgun',
    type: 'Pistol',
    name: 'Sawed-off',
    caliber: '12 Gauge',
    capacity: '2 Rounds',
    damage: 22,
    fireRate: 150,
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Handgun/Item_Weapon_Sawnoff_C.png',
    desc: 'Cut-down double-barrel shotgun carried in the handgun holster slot.',
    tactical: 'Allows carrying a shotgun for room defense without sacrificing an AR or Sniper slot.',
    maps: ['Miramar', 'Karakin', 'Deston'],
    skins: [
      {
        id: 'sawed_off_default',
        name: 'Standard Issue Sawed-off',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Handgun/Item_Weapon_Sawnoff_C.png',
        desc: 'Cut down stock with scratched barrels.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'sawed_off_gold_plate',
        name: 'Gold Plate Sawed-off',
        rarity: 'Legendary',
        crate: 'Equinox Crate',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Handgun/Item_Weapon_Sawnoff_C.png',
        desc: 'Lacquered mahogany grip with solid gold barrels.',
        unlockedBy: 'Equinox Crate'
      }
    ]
  },

  // ==========================================
  // ADDITIONAL LIGHT MACHINE GUNS (LMG)
  // ==========================================
  {
    id: 'pubg_mg3',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'LMG',
    type: 'LMG',
    name: 'MG3',
    caliber: '7.62mm',
    capacity: '75 Rounds',
    damage: 42,
    fireRate: 990,
    image: 'https://pubg.wiki.gg/images/1/14/MG3.png',
    desc: 'Care package light machine gun with toggleable 660 and 990 RPM fire modes and built-in bipod.',
    tactical: 'Air-drop exclusive. At 990 RPM it obliterates moving vehicles and defensive compounds in seconds.',
    maps: ['Erangel', 'Miramar', 'Sanhok', 'Vikendi', 'Taego', 'Deston', 'Rondo'],
    skins: [
      {
        id: 'mg3_default',
        name: 'Standard Issue MG3',
        rarity: 'Classic',
        crate: 'Air Drop Supply',
        image: 'https://pubg.wiki.gg/images/1/14/MG3.png',
        desc: 'German military battle-hardened steel finish.',
        unlockedBy: 'Air Drop Supply'
      },
      {
        id: 'mg3_dragons_fury',
        name: 'Dragon’s Fury MG3',
        rarity: 'Legendary',
        crate: 'Contraband Hideout',
        image: 'https://pubg.wiki.gg/images/thumb/1/14/MG3.png/300px-MG3.png',
        desc: 'Glowing embers emitting from the perforated barrel shroud.',
        unlockedBy: 'Contraband Crate'
      }
    ]
  },

  // ==========================================
  // ADDITIONAL SIDEARMS (Handgun)
  // ==========================================
  {
    id: 'pubg_p18c',
    game: 'pubg',
    category: 'secondary',
    pubgCategory: 'Handgun',
    type: 'Pistol',
    name: 'P18C',
    caliber: '9mm',
    capacity: '17 Rounds (25 with Ext. Mag)',
    damage: 23,
    fireRate: 1000,
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Handgun/Item_Weapon_G18_C.png',
    desc: 'Fully automatic Austrian 9mm machine pistol delivering blazing burst firepower in tight corners.',
    tactical: 'The pocket SMG. Excellent sidearm backup for snipers in CQB emergency situations.',
    maps: ['Erangel', 'Miramar', 'Sanhok', 'Vikendi', 'Taego', 'Deston', 'Rondo'],
    skins: [
      {
        id: 'p18c_default',
        name: 'Standard Issue P18C',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Handgun/Item_Weapon_G18_C.png',
        desc: 'Matte black polymer receiver.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'p18c_gold_plate',
        name: 'Gold Plate P18C',
        rarity: 'Legendary',
        crate: 'Triumph Crate',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Handgun/Item_Weapon_G18_C.png',
        desc: 'Solid 24k polished gold slide with custom monogram.',
        unlockedBy: 'Triumph Crate'
      }
    ]
  },
  {
    id: 'pubg_skorpion',
    game: 'pubg',
    category: 'secondary',
    pubgCategory: 'Handgun',
    type: 'Pistol',
    name: 'Skorpion',
    caliber: '9mm',
    capacity: '20 Rounds (40 with Ext. Mag)',
    damage: 22,
    fireRate: 850,
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Handgun/Item_Weapon_vz61Skorpion_C.png',
    desc: 'Czech machine pistol supporting grips, stock, extended drum magazine, and red dot sights.',
    tactical: 'A secondary slot full-fledged SMG. frees primary slots for dual rifle loadouts.',
    maps: ['Erangel', 'Miramar', 'Sanhok', 'Vikendi', 'Taego', 'Deston', 'Rondo'],
    skins: [
      {
        id: 'skorpion_default',
        name: 'Standard Issue Skorpion',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Handgun/Item_Weapon_vz61Skorpion_C.png',
        desc: 'Stamped steel with wire folding stock.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'skorpion_viper',
        name: 'Viper Strike Skorpion',
        rarity: 'Epic',
        crate: 'Survivor Pass',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Handgun/Item_Weapon_vz61Skorpion_C.png',
        desc: 'Emerald green serpent scales with neon yellow accents.',
        unlockedBy: 'Survivor Pass'
      }
    ]
  },
  {
    id: 'pubg_r1895',
    game: 'pubg',
    category: 'secondary',
    pubgCategory: 'Handgun',
    type: 'Pistol',
    name: 'R1895 Nagant',
    caliber: '7.62mm',
    capacity: '7 Rounds',
    damage: 55,
    fireRate: 150,
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Handgun/Item_Weapon_NagantM1895_C.png',
    desc: 'High-damage Russian gas-seal revolver supporting suppressors.',
    tactical: 'High headshot damage; slow round-by-round reload time.',
    maps: ['Erangel', 'Sanhok', 'Taego'],
    skins: [
      {
        id: 'r1895_default',
        name: 'Standard Issue R1895',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Handgun/Item_Weapon_NagantM1895_C.png',
        desc: 'Vintage blued steel with checkered walnut grips.',
        unlockedBy: 'Default Issue'
      }
    ]
  },
  {
    id: 'pubg_r45',
    game: 'pubg',
    category: 'secondary',
    pubgCategory: 'Handgun',
    type: 'Pistol',
    name: 'R45 Rhino',
    caliber: '.45 ACP',
    capacity: '6 Rounds',
    damage: 55,
    fireRate: 200,
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Handgun/Item_Weapon_Rhino_C.png',
    desc: 'Bottom-cylinder modern revolver chambered in .45 ACP with quick speedloader reloading.',
    tactical: 'Snappy reload and high single-shot impact.',
    maps: ['Miramar', 'Sanhok', 'Vikendi', 'Deston'],
    skins: [
      {
        id: 'r45_default',
        name: 'Standard Issue R45',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Handgun/Item_Weapon_Rhino_C.png',
        desc: 'Matte black alloy with modern rubberized grip.',
        unlockedBy: 'Default Issue'
      }
    ]
  },

  // ==========================================
  // ADDITIONAL MELEE & SPECIAL (Melee / ETC)
  // ==========================================
  {
    id: 'pubg_crowbar',
    game: 'pubg',
    category: 'melee',
    pubgCategory: 'Melee',
    type: 'Melee',
    name: 'Crowbar',
    caliber: 'Solid Steel',
    capacity: 'Inf. Durability',
    damage: 60,
    fireRate: 60,
    image: 'https://pubg.wiki.gg/images/Crowbar_New.jpg',
    desc: 'Hardened steel demolition pry bar capable of cracking doors, windows, and enemy helmets.',
    tactical: 'Quiet melee weapon with extended reach.',
    maps: ['Erangel', 'Miramar', 'Sanhok', 'Vikendi', 'Taego', 'Deston', 'Rondo'],
    skins: [
      {
        id: 'crowbar_default',
        name: 'Standard Issue Crowbar',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://pubg.wiki.gg/images/Crowbar_New.jpg',
        desc: 'Standard red and forged steel crowbar.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'crowbar_hazard',
        name: 'Industrial Hazard Crowbar',
        rarity: 'Rare',
        crate: 'Early Access',
        image: 'https://pubg.wiki.gg/images/Crowbar_New.jpg',
        desc: 'Caution-striped demolition finish.',
        unlockedBy: 'Survivor Crate'
      }
    ]
  },
  {
    id: 'pubg_machete',
    game: 'pubg',
    category: 'melee',
    pubgCategory: 'Melee',
    type: 'Melee',
    name: 'Machete',
    caliber: 'Forged Carbon Steel',
    capacity: 'Inf. Durability',
    damage: 60,
    fireRate: 60,
    image: 'https://pubg.wiki.gg/images/Icon_weapon_Machete.png',
    desc: 'Heavy jungle cleaving blade delivering devastating slash damage in close quarters.',
    tactical: 'Deadly in early compound landings and foliage ambushes.',
    maps: ['Erangel', 'Miramar', 'Sanhok', 'Vikendi', 'Taego', 'Deston', 'Rondo'],
    skins: [
      {
        id: 'machete_default',
        name: 'Standard Issue Machete',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://pubg.wiki.gg/images/Icon_weapon_Machete.png',
        desc: 'High-carbon steel with ergonomic grip.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'machete_rip_tide',
        name: 'Riptide Machete',
        rarity: 'Elite',
        crate: 'Sanhok Pass',
        image: 'https://pubg.wiki.gg/images/Icon_weapon_Machete.png',
        desc: 'Deep oceanic blue blade with jagged shark tooth serrations.',
        unlockedBy: 'Survivor Pass: Sanhok'
      }
    ]
  },
  {
    id: 'pubg_sickle',
    game: 'pubg',
    category: 'melee',
    pubgCategory: 'Melee',
    type: 'Melee',
    name: 'Sickle',
    caliber: 'Steel Blade',
    capacity: 'Inf. Durability',
    damage: 60,
    fireRate: 60,
    image: 'https://pubg.wiki.gg/images/Icon_weapon_Sickle.png',
    desc: 'Agricultural harvesting sickle repurposed into an unpredictable curved combat weapon.',
    tactical: 'Swift swing velocity with distinctive hook arc.',
    maps: ['Erangel', 'Miramar', 'Sanhok', 'Vikendi', 'Taego', 'Deston', 'Rondo'],
    skins: [
      {
        id: 'sickle_default',
        name: 'Standard Issue Sickle',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://pubg.wiki.gg/images/Icon_weapon_Sickle.png',
        desc: 'Traditional curved steel farm implement.',
        unlockedBy: 'Default Issue'
      }
    ]
  },
  {
    id: 'pubg_crossbow',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'ETC',
    type: 'Special',
    name: 'Crossbow',
    caliber: 'Bolt (Arrow)',
    capacity: '1 Bolt',
    damage: 105,
    fireRate: 15,
    image: 'https://pubg.wiki.gg/images/Icon_weapon_Crossbow.png',
    desc: 'High-tension silent mechanical bow capable of penetrating Level 3 helmets with a single silent headshot.',
    tactical: 'Absolute silence. Completely undetectable firing trace; requires compensation for heavy bolt drop.',
    maps: ['Erangel', 'Miramar', 'Sanhok', 'Vikendi', 'Taego', 'Deston', 'Rondo'],
    skins: [
      {
        id: 'crossbow_default',
        name: 'Standard Issue Crossbow',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://pubg.wiki.gg/images/Icon_weapon_Crossbow.png',
        desc: 'Tactical compound limbs and carbon rail.',
        unlockedBy: 'Default Issue'
      },
      {
        id: 'crossbow_shadow_hunter',
        name: 'Shadow Hunter Crossbow',
        rarity: 'Legendary',
        crate: 'Survivor Pass',
        image: 'https://pubg.wiki.gg/images/Icon_weapon_Crossbow.png',
        desc: 'Carved obsidian limbs with bioluminescent purple string.',
        unlockedBy: 'Survivor Pass Reward'
      }
    ]
  },
  {
    id: 'pubg_panzerfaust',
    game: 'pubg',
    category: 'primary',
    pubgCategory: 'ETC',
    type: 'Special',
    name: 'Panzerfaust',
    caliber: 'Rocket',
    capacity: '1 Rocket (Disposable)',
    damage: 150,
    fireRate: 10,
    image: 'https://pubg.wiki.gg/images/6/69/Panzerfaust.png',
    desc: 'Disposable recoilless anti-tank rocket launcher. Causes catastrophic blast damage and obliterates destructible terrain.',
    tactical: 'Beware of backblast! Backblast inflicts lethal damage to anyone standing directly behind the shooter.',
    maps: ['Karakin', 'Taego', 'Deston'],
    skins: [
      {
        id: 'panzerfaust_default',
        name: 'Standard Issue Panzerfaust',
        rarity: 'Classic',
        crate: 'Default Issue',
        image: 'https://pubg.wiki.gg/images/6/69/Panzerfaust.png',
        desc: 'Military olive drab disposable tube.',
        unlockedBy: 'Default Issue'
      }
    ]
  }
];

const skinKey = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, '');

/** Real pictures win over the plain weapon picture, unknown skins are hidden, missing ones are added. */
function mergeSkins(weapon: PubgWeaponData): PubgWeaponSkin[] {
  const wiki = PUBG_WIKI_SKINS[weapon.id] || [];
  const byName = new Map(wiki.map(skin => [skinKey(skin.name), skin]));
  const own = weapon.skins
    .filter(skin => !UNVERIFIED_PUBG_SKINS.has(skin.name))
    .map(skin => ({ ...skin, image: byName.get(skinKey(skin.name))?.image || skin.image }));
  const present = new Set(own.map(skin => skinKey(skin.name)));
  return [...own, ...wiki.filter(skin => !present.has(skinKey(skin.name)))];
}

export const COMPLETE_PUBG_WEAPONS: PubgWeaponData[] = [
  ...BASE_PUBG_WEAPONS.map(weapon => ({ ...weapon, skins: mergeSkins(weapon) })),
  ...PUBG_EXTRA_ITEMS,
];
