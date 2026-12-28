// Authoritative Ready or Not Customization & Unlockables Database
// Grounded from https://readyornot.wiki.gg/wiki/Customization

export interface CustomizationItem {
  id: string;
  name: string;
  category: string;
  categoryKey: string;
  description: string;
  unlockedBy: string;
  unlockType: 'default' | 'rank' | 'dlc' | 'challenge';
  mission?: string;
  image: string;
  variants: string[];
  images: string[];
}

export const CUSTOMIZATION_CATEGORIES = [
  { id: 'all', label: 'All Items', labelDe: 'Alle Gegenstände', icon: 'Sparkles' },
  { id: 'shirts', label: 'Shirts', labelDe: 'Oberbekleidung / Shirts', icon: 'Shirt' },
  { id: 'pants', label: 'Pants', labelDe: 'Hosen / Pants', icon: 'Layers' },
  { id: 'facewear', label: 'Facewear', labelDe: 'Gesichtsbedeckung', icon: 'Smile' },
  { id: 'nvgs', label: "NVG's & GPNVG's", labelDe: 'Nachtsicht / NVGs', icon: 'Eye' },
  { id: 'gloves', label: 'Gloves', labelDe: 'Handschuhe', icon: 'Hand' },
  { id: 'boots', label: 'Boots', labelDe: 'Stiefel / Boots', icon: 'Footprints' },
  { id: 'belts', label: 'Belts', labelDe: 'Gürtel / Belts', icon: 'Shield' },
  { id: 'armor', label: 'Armor', labelDe: 'Westen / Armor Skins', icon: 'ShieldCheck' },
  { id: 'helmet', label: 'Helmet', labelDe: 'Helme / Helmets', icon: 'HardHat' },
  { id: 'tattoo', label: 'Tattoo', labelDe: 'Tätowierungen', icon: 'Feather' },
  { id: 'eyewear', label: 'Eyewear', labelDe: 'Brillen / Eyewear', icon: 'Glasses' },
  { id: 'watch', label: 'Watch', labelDe: 'Uhren & Armbänder', icon: 'Clock' },
];

export const RON_CUSTOMIZATION_ITEMS: CustomizationItem[] = [
  {
    "id": "shirts_atlas_pro_shirt",
    "name": "Atlas Pro Shirt",
    "category": "Shirts",
    "categoryKey": "shirts",
    "description": "Tactical shirt typically worn by Maritime Enforcement Agency",
    "unlockedBy": "Requires the Dark Water DLC",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Atlas_Pro_Shirt_Black.png/180px-Atlas_Pro_Shirt_Black.png?594034",
    "variants": [
      "Black",
      "Grey",
      "Brown"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Atlas_Pro_Shirt_Black.png/180px-Atlas_Pro_Shirt_Black.png?594034",
      "https://readyornot.wiki.gg/images/thumb/Atlas_Pro_Shirt_Grey.png/180px-Atlas_Pro_Shirt_Grey.png?9cc42a",
      "https://readyornot.wiki.gg/images/thumb/Atlas_Pro_Shirt_Brown.png/180px-Atlas_Pro_Shirt_Brown.png?3751b6"
    ]
  },
  {
    "id": "shirts_button_up_shirt",
    "name": "Button-up Shirt",
    "category": "Shirts",
    "categoryKey": "shirts",
    "description": "A typical button up shirt with rolled sleeves.",
    "unlockedBy": "Achieving a B on Valley of the Dolls",
    "unlockType": "rank",
    "mission": "Valley of the Dolls",
    "image": "https://readyornot.wiki.gg/images/thumb/Shirt_rr_shirt_buttoned_tan_1024.png/180px-Shirt_rr_shirt_buttoned_tan_1024.png?f29cb4",
    "variants": [
      "Tan",
      "White and blue",
      "Red"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Shirt_rr_shirt_buttoned_tan_1024.png/180px-Shirt_rr_shirt_buttoned_tan_1024.png?f29cb4",
      "https://readyornot.wiki.gg/images/thumb/Shirt_buttoned_white_1024.png/180px-Shirt_buttoned_white_1024.png?898840",
      "https://readyornot.wiki.gg/images/thumb/Shirt_buttoned_red_1024.png/180px-Shirt_buttoned_red_1024.png?7bdda9"
    ]
  },
  {
    "id": "shirts_cerro_torre_l5_softshell_jacket_amp_rolled",
    "name": "Cerro Torre L5 Softshell Jacket (& Rolled)",
    "category": "Shirts",
    "categoryKey": "shirts",
    "description": "A softshell jacket worn by Park Police Tactical Unit at High Altitudes. The jacket is lightweight, offering breathability and protection from the elements.",
    "unlockedBy": "Achieving a B on Carriers of the Vine",
    "unlockType": "rank",
    "mission": "Carriers of the Vine",
    "image": "https://readyornot.wiki.gg/images/thumb/Shirt_parkpolice_jacket_longsleeve_1024.png/180px-Shirt_parkpolice_jacket_longsleeve_1024.png?45966d",
    "variants": [
      "Long sleeve",
      "Rolled"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Shirt_parkpolice_jacket_longsleeve_1024.png/180px-Shirt_parkpolice_jacket_longsleeve_1024.png?45966d",
      "https://readyornot.wiki.gg/images/thumb/Shirt_parkpolice_jacket_rolled_1024.png/180px-Shirt_parkpolice_jacket_rolled_1024.png?d47397"
    ]
  },
  {
    "id": "shirts_gx_combat_shirt_amp_rolled",
    "name": "GX Combat Shirt (& Rolled)",
    "category": "Shirts",
    "categoryKey": "shirts",
    "description": "Used by the US Marshall Service, this shirt is designed for breathability and durability. Typically they are used in conjunction with a plate carrier.",
    "unlockedBy": "Achieving a B on Relapse",
    "unlockType": "rank",
    "mission": "Relapse",
    "image": "https://readyornot.wiki.gg/images/thumb/Shirt_marshals_aor1_longsleeve_mc_1024.png/180px-Shirt_marshals_aor1_longsleeve_mc_1024.png?91b2ae",
    "variants": [
      "Long sleeve",
      "Rolled"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Shirt_marshals_aor1_longsleeve_mc_1024.png/180px-Shirt_marshals_aor1_longsleeve_mc_1024.png?91b2ae",
      "https://readyornot.wiki.gg/images/thumb/Shirt_marshals_aor1_rolled_mc_1024.png/180px-Shirt_marshals_aor1_rolled_mc_1024.png?4a499f"
    ]
  },
  {
    "id": "shirts_l9_combat_long_sleeve",
    "name": "L9 Combat Long sleeve",
    "category": "Shirts",
    "categoryKey": "shirts",
    "description": "L9, renowned ecowear brand, has entered into the tactical wear market with their unique spin on combat shirts.",
    "unlockedBy": "Requires the Home Invasion DLC",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/L9_combat_long_shirt.png/180px-L9_combat_long_shirt.png?44e526",
    "variants": [
      "Default",
      "RG",
      "MC",
      "MCB",
      "M81"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/L9_combat_long_shirt.png/180px-L9_combat_long_shirt.png?44e526",
      "https://readyornot.wiki.gg/images/thumb/L9_combat_long_rg_1024.png/180px-L9_combat_long_rg_1024.png?94f367",
      "https://readyornot.wiki.gg/images/thumb/L9_combat_long_mc_1024.png/180px-L9_combat_long_mc_1024.png?dda3cd",
      "https://readyornot.wiki.gg/images/thumb/L9_combat_long_mcb.png/180px-L9_combat_long_mcb.png?cc6b65",
      "https://readyornot.wiki.gg/images/thumb/L9_combat_long_m81_1024.png/180px-L9_combat_long_m81_1024.png?93fbf0"
    ]
  },
  {
    "id": "shirts_l9_combat_rolled_sleeves",
    "name": "L9 Combat Rolled sleeves",
    "category": "Shirts",
    "categoryKey": "shirts",
    "description": "L9, renowned ecowear brand, has entered into the tactical wear market with their unique spin on combat shirts. This one is rolled to the elbows to allow for breathability.",
    "unlockedBy": "Requires the Home Invasion DLC",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/L9_bst_combat_rolled_BK_1024.png/180px-L9_bst_combat_rolled_BK_1024.png?59a63d",
    "variants": [
      "Default",
      "RG",
      "MC",
      "MCB",
      "M81",
      "AOR",
      "AOR1"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/L9_bst_combat_rolled_BK_1024.png/180px-L9_bst_combat_rolled_BK_1024.png?59a63d",
      "https://readyornot.wiki.gg/images/thumb/L9_bst_combat_rolled_rg_1024.png/180px-L9_bst_combat_rolled_rg_1024.png?3e6b87",
      "https://readyornot.wiki.gg/images/thumb/L9_bst_combat_rolled_mc_1024.png/180px-L9_bst_combat_rolled_mc_1024.png?2a259f",
      "https://readyornot.wiki.gg/images/thumb/L9_bst_combat_rolled_mcb_1024.png/180px-L9_bst_combat_rolled_mcb_1024.png?47d803",
      "https://readyornot.wiki.gg/images/thumb/L9_bst_combat_rolled_m81_1024.png/180px-L9_bst_combat_rolled_m81_1024.png?5adcbe",
      "https://readyornot.wiki.gg/images/thumb/L9_bst_combat_rolled_aor2_1024.png/180px-L9_bst_combat_rolled_aor2_1024.png?4e4984",
      "https://readyornot.wiki.gg/images/thumb/L9_bst_combat_rolled_aor1_1024.png/180px-L9_bst_combat_rolled_aor1_1024.png?27d0b6"
    ]
  },
  {
    "id": "shirts_l9_field_rolled_sleeves",
    "name": "L9 Field Rolled Sleeves",
    "category": "Shirts",
    "categoryKey": "shirts",
    "description": "L9, renowned ecowear brand, has entered into the tactical wear market with their unique spin on combat shirts. This field shirt features a breathable, durable material for use in warmer climates. The sleeves have been rolled partially.",
    "unlockedBy": "Requires the Home Invasion DLC",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/L9_field_rolled_bk_1024.png/180px-L9_field_rolled_bk_1024.png?e3a92b",
    "variants": [
      "Default",
      "RG",
      "MCB",
      "MC",
      "AOR1",
      "AOR2",
      "M81"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/L9_field_rolled_bk_1024.png/180px-L9_field_rolled_bk_1024.png?e3a92b",
      "https://readyornot.wiki.gg/images/thumb/L9_field_rolled_rg_1024.png/180px-L9_field_rolled_rg_1024.png?f64eae",
      "https://readyornot.wiki.gg/images/thumb/L9_field_rolled_mcb_1024.png/180px-L9_field_rolled_mcb_1024.png?438a08",
      "https://readyornot.wiki.gg/images/thumb/L9_field_rolled_mc_1024.png/180px-L9_field_rolled_mc_1024.png?5d2cd7",
      "https://readyornot.wiki.gg/images/thumb/L9_field_rolled_aor1_1024.png/180px-L9_field_rolled_aor1_1024.png?e0c2e1",
      "https://readyornot.wiki.gg/images/thumb/L9_field_rolled_aor2_1024.png/180px-L9_field_rolled_aor2_1024.png?b37ce2",
      "https://readyornot.wiki.gg/images/thumb/L9_field_rolled_m81_1024.png/180px-L9_field_rolled_m81_1024.png?d6ea56"
    ]
  },
  {
    "id": "shirts_l9_field_long_sleeves",
    "name": "L9 Field Long Sleeves",
    "category": "Shirts",
    "categoryKey": "shirts",
    "description": "L9, renowned ecowear brand, has entered into the tactical wear market with their unique spin on combat shirts. This field shirt features a breathable, durable material for use in warmer climates.",
    "unlockedBy": "Requires the Home Invasion DLC",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/L9_field_bk_1024.png/180px-L9_field_bk_1024.png?eb0b6b",
    "variants": [
      "Default",
      "RG",
      "MCB",
      "MC",
      "AOR1",
      "AOR2",
      "M81"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/L9_field_bk_1024.png/180px-L9_field_bk_1024.png?eb0b6b",
      "https://readyornot.wiki.gg/images/thumb/L9_field_rg_1024.png/180px-L9_field_rg_1024.png?3da345",
      "https://readyornot.wiki.gg/images/thumb/L9_field_mcb_1024.png/180px-L9_field_mcb_1024.png?fab06a",
      "https://readyornot.wiki.gg/images/thumb/L9_field_mc_1024.png/180px-L9_field_mc_1024.png?d3c9ab",
      "https://readyornot.wiki.gg/images/thumb/L9_field_aor1_1024.png/180px-L9_field_aor1_1024.png?1ec541",
      "https://readyornot.wiki.gg/images/thumb/L9_field_aor2_1024.png/180px-L9_field_aor2_1024.png?9099ff",
      "https://readyornot.wiki.gg/images/thumb/L9_field_m81_1024.png/180px-L9_field_m81_1024.png?5e2948"
    ]
  },
  {
    "id": "shirts_lspd_long_sleeve_shirt_amp_rolled",
    "name": "LSPD Long Sleeve Shirt (& Rolled)",
    "category": "Shirts",
    "categoryKey": "shirts",
    "description": "Standard combat shirt given to LSPD tactical teams.",
    "unlockedBy": "Default",
    "unlockType": "default",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Lspd_shirt_longsleeve_black_1024.png/180px-Lspd_shirt_longsleeve_black_1024.png?6eac08",
    "variants": [
      "Black",
      "OD",
      "Black, Rolled",
      "OD, Rolled"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Lspd_shirt_longsleeve_black_1024.png/180px-Lspd_shirt_longsleeve_black_1024.png?6eac08",
      "https://readyornot.wiki.gg/images/thumb/Lspd_shirt_longsleeve_od_1024.png/180px-Lspd_shirt_longsleeve_od_1024.png?9cb73d",
      "https://readyornot.wiki.gg/images/thumb/Lspd_shirt_roll_black_1024.png/180px-Lspd_shirt_roll_black_1024.png?f90ab8",
      "https://readyornot.wiki.gg/images/thumb/Lspd_shirt_roll_od_1024.png/180px-Lspd_shirt_roll_od_1024.png?c716b3"
    ]
  },
  {
    "id": "shirts_lspd_patrol_shirt",
    "name": "LSPD Patrol Shirt",
    "category": "Shirts",
    "categoryKey": "shirts",
    "description": "No description.",
    "unlockedBy": "Default",
    "unlockType": "default",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Patrol_Shirt_1024.png/180px-Patrol_Shirt_1024.png?5ffa40",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Patrol_Shirt_1024.png/180px-Patrol_Shirt_1024.png?5ffa40"
    ]
  },
  {
    "id": "shirts_modified_g3_shirt_amp_rash_guard",
    "name": "Modified G3 Shirt (& Rash Guard)",
    "category": "Shirts",
    "categoryKey": "shirts",
    "description": "Combat shirt cut at the elbows so it snags less on gear, also available with a rash guard underneath.",
    "unlockedBy": "Achieving a B on Hide and Seek",
    "unlockType": "rank",
    "mission": "Hide and Seek",
    "image": "https://readyornot.wiki.gg/images/thumb/G3_cutsleeve_02_bk_1024.png/180px-G3_cutsleeve_02_bk_1024.png?eb27aa",
    "variants": [
      "Black",
      "MC",
      "Black, rash guard",
      "MC, rash guard"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/G3_cutsleeve_02_bk_1024.png/180px-G3_cutsleeve_02_bk_1024.png?eb27aa",
      "https://readyornot.wiki.gg/images/thumb/G3_cutsleeve_02_mc_1024.png/180px-G3_cutsleeve_02_mc_1024.png?c4249a",
      "https://readyornot.wiki.gg/images/thumb/G3_cutsleeve_01_bk_1024.png/180px-G3_cutsleeve_01_bk_1024.png?4628d0",
      "https://readyornot.wiki.gg/images/thumb/G3_cutsleeve_01_mc_1024.png/180px-G3_cutsleeve_01_mc_1024.png?2ac2ac"
    ]
  },
  {
    "id": "shirts_phoenix_flight_suit",
    "name": "Phoenix Flight Suit",
    "category": "Shirts",
    "categoryKey": "shirts",
    "description": "A fire-resistant suit made from durable Nomex material, designed to protect against heat and flames during high-risk missions. It's lightweight construction offers mobility without sacrificing durability.",
    "unlockedBy": "Requires the Dark Waters DLC",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Uniform_Flightsuit_BLK_1024.png/180px-Uniform_Flightsuit_BLK_1024.png?e4c02b",
    "variants": [
      "Black",
      "OD"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Uniform_Flightsuit_BLK_1024.png/180px-Uniform_Flightsuit_BLK_1024.png?e4c02b",
      "https://readyornot.wiki.gg/images/thumb/Uniform_Flightsuit_OD_1024.png/180px-Uniform_Flightsuit_OD_1024.png?21bc13"
    ]
  },
  {
    "id": "shirts_polo_shirt",
    "name": "Polo Shirt",
    "category": "Shirts",
    "categoryKey": "shirts",
    "description": "Rapid Response Polo shirt. Works as comfortable off-duty wear or tactical comfort in istyle.",
    "unlockedBy": "Achieving a B on Valley of the Dolls\nColorful version requires a S on Valley of the Dolls",
    "unlockType": "rank",
    "mission": "Valley of the Dolls",
    "image": "https://readyornot.wiki.gg/images/thumb/Shirt_polo_black_1024.png/180px-Shirt_polo_black_1024.png?7649a6",
    "variants": [
      "Black",
      "Tan",
      "Colorful (Requires S rank on Valley of the Dolls)"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Shirt_polo_black_1024.png/180px-Shirt_polo_black_1024.png?7649a6",
      "https://readyornot.wiki.gg/images/thumb/Shirt_polo_tan_1024.png/180px-Shirt_polo_tan_1024.png?142125",
      "https://readyornot.wiki.gg/images/thumb/Shirt_polo_colourful_1024.png/180px-Shirt_polo_colourful_1024.png?fc89fa"
    ]
  },
  {
    "id": "shirts_rash_guard_shirt",
    "name": "Rash Guard Shirt",
    "category": "Shirts",
    "categoryKey": "shirts",
    "description": "A rash guard used for combat sports that involve grappling.",
    "unlockedBy": "Achieving a B on Valley of the Dolls",
    "unlockType": "rank",
    "mission": "Valley of the Dolls",
    "image": "https://readyornot.wiki.gg/images/thumb/Rash_shirt_spats_1024.png/180px-Rash_shirt_spats_1024.png?544a36",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Rash_shirt_spats_1024.png/180px-Rash_shirt_spats_1024.png?544a36"
    ]
  },
  {
    "id": "shirts_sly_gen_2_combat_shirt",
    "name": "Sly Gen 2 Combat Shirt",
    "category": "Shirts",
    "categoryKey": "shirts",
    "description": "Worn by the BDRTAC Unit while out on the field. The desert camouflage pattern offers a breakup of silhouette in arid climates. This shirt is designed to be worn under plate carriers comfortably.",
    "unlockedBy": "Achieving a B on Rust Belt",
    "unlockType": "rank",
    "mission": "Rust Belt",
    "image": "https://readyornot.wiki.gg/images/thumb/Shirt_bdrtac_rolled_1024.png/180px-Shirt_bdrtac_rolled_1024.png?41dcb8",
    "variants": [
      "Default",
      "Black"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Shirt_bdrtac_rolled_1024.png/180px-Shirt_bdrtac_rolled_1024.png?41dcb8",
      "https://readyornot.wiki.gg/images/thumb/Shirt_bdrtac_rolled_black_1024.png/180px-Shirt_bdrtac_rolled_black_1024.png?6446b7"
    ]
  },
  {
    "id": "shirts_speedster_hoss_long_sleeve",
    "name": "Speedster Hoss Long Sleeve",
    "category": "Shirts",
    "categoryKey": "shirts",
    "description": "Influenced by rugby shirts, the HOSS long sleeve shirt is ideal for moisture management in hot climates such as Los Suenos. This is the long sleeve variant.",
    "unlockedBy": "Achieving a B on Relapse",
    "unlockType": "rank",
    "mission": "Relapse",
    "image": "https://readyornot.wiki.gg/images/thumb/Shirt_marshals_velocity_long_black_1024.png/180px-Shirt_marshals_velocity_long_black_1024.png?aebf9a",
    "variants": [
      "Black",
      "Tan",
      "MC",
      "MCB"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Shirt_marshals_velocity_long_black_1024.png/180px-Shirt_marshals_velocity_long_black_1024.png?aebf9a",
      "https://readyornot.wiki.gg/images/thumb/Shirt_marshals_velocity_long_tan_1024.png/180px-Shirt_marshals_velocity_long_tan_1024.png?f86720",
      "https://readyornot.wiki.gg/images/thumb/Shirt_marshals_velocity_long_mc_1024.png/180px-Shirt_marshals_velocity_long_mc_1024.png?82dff3",
      "https://readyornot.wiki.gg/images/thumb/Shirt_marshals_velocity_long_mcb_1024.png/180px-Shirt_marshals_velocity_long_mcb_1024.png?155e62"
    ]
  },
  {
    "id": "shirts_speedster_hoss_short_sleeve",
    "name": "Speedster Hoss Short Sleeve",
    "category": "Shirts",
    "categoryKey": "shirts",
    "description": "Influenced by rugby shirts, the HOSS long sleeve shirt is ideal for moisture management in hot climates such as Los Suenos. This is the short sleeve variant.",
    "unlockedBy": "Achieving a B on Relapse",
    "unlockType": "rank",
    "mission": "Relapse",
    "image": "https://readyornot.wiki.gg/images/thumb/Shirt_marshals_velocity_short_bk_1024.png/180px-Shirt_marshals_velocity_short_bk_1024.png?156822",
    "variants": [
      "Black",
      "Tan",
      "MC",
      "MCB",
      "RG"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Shirt_marshals_velocity_short_bk_1024.png/180px-Shirt_marshals_velocity_short_bk_1024.png?156822",
      "https://readyornot.wiki.gg/images/thumb/Shirt_marshals_velocity_short_tan_1024.png/180px-Shirt_marshals_velocity_short_tan_1024.png?66b981",
      "https://readyornot.wiki.gg/images/thumb/Shirt_marshals_velocity_short_mc_1024.png/180px-Shirt_marshals_velocity_short_mc_1024.png?292279",
      "https://readyornot.wiki.gg/images/thumb/Shirt_marshals_velocity_short_mcb_1024.png/180px-Shirt_marshals_velocity_short_mcb_1024.png?665fa8",
      "https://readyornot.wiki.gg/images/thumb/Shirt_marshals_velocity_short_rg_1024.png/180px-Shirt_marshals_velocity_short_rg_1024.png?f77eda"
    ]
  },
  {
    "id": "shirts_swat_99_bdu_top",
    "name": "SWAT '99 BDU Top",
    "category": "Shirts",
    "categoryKey": "shirts",
    "description": "A classic BDU shirt used b y the LSPD SWAT team during their formative years, it still has the patches from the era, too.",
    "unlockedBy": "Complete all main levels in Ready or Not",
    "unlockType": "challenge",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Swat99_shirt_1024.png/180px-Swat99_shirt_1024.png?ab3405",
    "variants": [
      "Black",
      "Blue",
      "OD",
      "M81"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Swat99_shirt_1024.png/180px-Swat99_shirt_1024.png?ab3405",
      "https://readyornot.wiki.gg/images/thumb/Swat99_shirt_blue_1024.png/180px-Swat99_shirt_blue_1024.png?cc6418",
      "https://readyornot.wiki.gg/images/thumb/Swat99_shirt_od_1024.png/180px-Swat99_shirt_od_1024.png?6ddcda",
      "https://readyornot.wiki.gg/images/thumb/Swat99_shirt_m81_1024.png/180px-Swat99_shirt_m81_1024.png?457d4b"
    ]
  },
  {
    "id": "shirts_t_shirt",
    "name": "T-Shirt",
    "category": "Shirts",
    "categoryKey": "shirts",
    "description": "A regular t-shirt worn by an officer on their day off.",
    "unlockedBy": "Achieving a B on Valley of the Dolls",
    "unlockType": "rank",
    "mission": "Valley of the Dolls",
    "image": "https://readyornot.wiki.gg/images/thumb/Tshirt_1024.png/180px-Tshirt_1024.png?9bcce9",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Tshirt_1024.png/180px-Tshirt_1024.png?9bcce9"
    ]
  },
  {
    "id": "shirts_fisa_g3_combat_shirt",
    "name": "FISA G3 Combat Shirt",
    "category": "Shirts",
    "categoryKey": "shirts",
    "description": "",
    "unlockedBy": "Exclusive to Supporters Edition Users",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Shirt_fisa_rolled_black_1024.png/180px-Shirt_fisa_rolled_black_1024.png?b72e9c",
    "variants": [
      "Black",
      "MC",
      "OD"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Shirt_fisa_rolled_black_1024.png/180px-Shirt_fisa_rolled_black_1024.png?b72e9c",
      "https://readyornot.wiki.gg/images/thumb/Shirt_fisa_rolled_mc_1024.png/180px-Shirt_fisa_rolled_mc_1024.png?93f0dc",
      "https://readyornot.wiki.gg/images/thumb/Shirt_fisa_rolled_od_1024.png/180px-Shirt_fisa_rolled_od_1024.png?cca0ea"
    ]
  },
  {
    "id": "pants_atlas_pro_pants",
    "name": "ATLAS Pro Pants",
    "category": "Pants",
    "categoryKey": "pants",
    "description": "A pair of tactical pants typically worn by Maritime Enforcement Agency.",
    "unlockedBy": "Requires the Dark Waters DLC",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/ATLAS_Pants_BLK_1024.png/90px-ATLAS_Pants_BLK_1024.png?490d6a",
    "variants": [
      "Black",
      "Grey",
      "Brown"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/ATLAS_Pants_BLK_1024.png/90px-ATLAS_Pants_BLK_1024.png?490d6a",
      "https://readyornot.wiki.gg/images/thumb/ATLAS_Pants_Grey_1024.png/90px-ATLAS_Pants_Grey_1024.png?fa2ea8",
      "https://readyornot.wiki.gg/images/thumb/ATLAS_Pants_Brown_1024.png/90px-ATLAS_Pants_Brown_1024.png?bdebe1"
    ]
  },
  {
    "id": "pants_bst_combat_pants",
    "name": "BST Combat Pants",
    "category": "Pants",
    "categoryKey": "pants",
    "description": "From the company Battle Stripe comes the next-generation combat pants made with breathable and lighter fabrics for use in mid/long-term operations and warmer climates.",
    "unlockedBy": "Requires the Home Invasion DLC",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Pants_L9_BLK_1024.png/90px-Pants_L9_BLK_1024.png?1c4595",
    "variants": [
      "Black",
      "AOR1",
      "AOR2",
      "M81",
      "MC",
      "MCB",
      "RG"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Pants_L9_BLK_1024.png/90px-Pants_L9_BLK_1024.png?1c4595",
      "https://readyornot.wiki.gg/images/thumb/Pants_L9_AOR1_1024.png/90px-Pants_L9_AOR1_1024.png?6c217d",
      "https://readyornot.wiki.gg/images/thumb/Pants_DLC01_L9_AOR2_1024.png/90px-Pants_DLC01_L9_AOR2_1024.png?79bfe3",
      "https://readyornot.wiki.gg/images/thumb/Pants_DLC01_L9_M81_1024.png/90px-Pants_DLC01_L9_M81_1024.png?a01e10",
      "https://readyornot.wiki.gg/images/thumb/Pants_DLC01_L9_MC_1024.png/90px-Pants_DLC01_L9_MC_1024.png?cba060",
      "https://readyornot.wiki.gg/images/thumb/Pants_DLC01_L9_MCB_1024.png/90px-Pants_DLC01_L9_MCB_1024.png?a0710a",
      "https://readyornot.wiki.gg/images/thumb/Pants_DLC01_L9_RG_1024.png/90px-Pants_DLC01_L9_RG_1024.png?ffee63"
    ]
  },
  {
    "id": "pants_cerro_torre_l5_padded_pants",
    "name": "Cerro Torre L5 Padded Pants",
    "category": "Pants",
    "categoryKey": "pants",
    "description": "Lightweight, comfortable pants with multiple pockets to store things in. These feature an added layer of soft kneepads.",
    "unlockedBy": "Achieving a B on Carriers of the Vine",
    "unlockType": "rank",
    "mission": "Carriers of the Vine",
    "image": "https://readyornot.wiki.gg/images/thumb/Pants_parkpolice_kneepad_bk_1024.png/90px-Pants_parkpolice_kneepad_bk_1024.png?61b08e",
    "variants": [
      "Black",
      "Tan",
      "Grey",
      "RG",
      "MPT",
      "MC",
      "MCB",
      "M81"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Pants_parkpolice_kneepad_bk_1024.png/90px-Pants_parkpolice_kneepad_bk_1024.png?61b08e",
      "https://readyornot.wiki.gg/images/thumb/Pants_parkpolice_kneepad_Tan_1024_1024.png/90px-Pants_parkpolice_kneepad_Tan_1024_1024.png?9fd88c",
      "https://readyornot.wiki.gg/images/thumb/Pants_parkpolice_kneepad_Grey_1024_1024.png/90px-Pants_parkpolice_kneepad_Grey_1024_1024.png?42ca8f",
      "https://readyornot.wiki.gg/images/thumb/Pants_parkpolice_kneepad_RG_1024_1024.png/90px-Pants_parkpolice_kneepad_RG_1024_1024.png?bd4c4c",
      "https://readyornot.wiki.gg/images/thumb/Pants_parkpolice_kneepad_mpt_1024.png/90px-Pants_parkpolice_kneepad_mpt_1024.png?a5a3a8",
      "https://readyornot.wiki.gg/images/thumb/Pants_parkpolice_kneepad_MC_1024_1024.png/90px-Pants_parkpolice_kneepad_MC_1024_1024.png?1daa52",
      "https://readyornot.wiki.gg/images/thumb/Pants_parkpolice_kneepad_MCB_1024_1024.png/90px-Pants_parkpolice_kneepad_MCB_1024_1024.png?ce3cea",
      "https://readyornot.wiki.gg/images/thumb/Pants_parkpolice_kneepad_M81_1024_1024.png/90px-Pants_parkpolice_kneepad_M81_1024_1024.png?c70aae"
    ]
  },
  {
    "id": "pants_cerro_torre_l5_pants",
    "name": "Cerro Torre L5 Pants",
    "category": "Pants",
    "categoryKey": "pants",
    "description": "Lightweight, comfortable pants with multiple pockets to store things in.",
    "unlockedBy": "Achieving a B on Carriers of the Vine",
    "unlockType": "rank",
    "mission": "Carriers of the Vine",
    "image": "https://readyornot.wiki.gg/images/thumb/Pants_parkpolice_bk_1024.png/90px-Pants_parkpolice_bk_1024.png?e0fae8",
    "variants": [
      "Black",
      "Tan",
      "RG",
      "MPT",
      "MC",
      "MCB",
      "M81",
      "Grey",
      "AOR1"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Pants_parkpolice_bk_1024.png/90px-Pants_parkpolice_bk_1024.png?e0fae8",
      "https://readyornot.wiki.gg/images/thumb/Pants_parkpolice_Tan_1024_1024.png/90px-Pants_parkpolice_Tan_1024_1024.png?223483",
      "https://readyornot.wiki.gg/images/thumb/Pants_parkpolice_RG_1024_1024.png/90px-Pants_parkpolice_RG_1024_1024.png?e866d9",
      "https://readyornot.wiki.gg/images/thumb/Pants_parkpolice_mpt_1024.png/90px-Pants_parkpolice_mpt_1024.png?42ec43",
      "https://readyornot.wiki.gg/images/thumb/Pants_parkpolice_MC_1024_1024.png/90px-Pants_parkpolice_MC_1024_1024.png?d81548",
      "https://readyornot.wiki.gg/images/thumb/Pants_parkpolice_MCB_1024_1024.png/90px-Pants_parkpolice_MCB_1024_1024.png?97fccc",
      "https://readyornot.wiki.gg/images/thumb/Pants_parkpolice_M81_1024_1024.png/90px-Pants_parkpolice_M81_1024_1024.png?f3fbdf",
      "https://readyornot.wiki.gg/images/thumb/Pants_parkpolice_Grey_1024_1024.png/90px-Pants_parkpolice_Grey_1024_1024.png?a4eaac",
      "https://readyornot.wiki.gg/images/thumb/Pants_parkpolice_AOR1_1024_1024.png/90px-Pants_parkpolice_AOR1_1024_1024.png?c553ee"
    ]
  },
  {
    "id": "pants_composite_tactical_pants",
    "name": "Composite Tactical Pants",
    "category": "Pants",
    "categoryKey": "pants",
    "description": "A pair of tactical pants typically worn by the Drug Enforcement Tactical Team while operating in Los Suenos.",
    "unlockedBy": "Achieving a B on Hide and Seek",
    "unlockType": "rank",
    "mission": "Hide and Seek",
    "image": "https://readyornot.wiki.gg/images/thumb/Pants_dete_pants_bk_1024.png/90px-Pants_dete_pants_bk_1024.png?65465c",
    "variants": [
      "Black",
      "OD"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Pants_dete_pants_bk_1024.png/90px-Pants_dete_pants_bk_1024.png?65465c",
      "https://readyornot.wiki.gg/images/thumb/Pants_dete_pants_od_1024.png/90px-Pants_dete_pants_od_1024.png?8c27d1"
    ]
  },
  {
    "id": "pants_denim_jeans",
    "name": "Denim Jeans",
    "category": "Pants",
    "categoryKey": "pants",
    "description": "A well-worn pair of denim jeans. These are a staple of any wardrobe.",
    "unlockedBy": "Achieving a B on Valley of the Dolls",
    "unlockType": "rank",
    "mission": "Valley of the Dolls",
    "image": "https://readyornot.wiki.gg/images/thumb/Pants_rr_jeans_bk_1024.png/90px-Pants_rr_jeans_bk_1024.png?2f97de",
    "variants": [
      "Black",
      "Tan"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Pants_rr_jeans_bk_1024.png/90px-Pants_rr_jeans_bk_1024.png?2f97de",
      "https://readyornot.wiki.gg/images/thumb/Pants_rr_jeans_tan_1024.png/90px-Pants_rr_jeans_tan_1024.png?dec389"
    ]
  },
  {
    "id": "pants_low_vis_jeans",
    "name": "Low-Vis Jeans",
    "category": "Pants",
    "categoryKey": "pants",
    "description": "Stretch denim with hidden utility pockets and reinforced panels. Discreet durable, and built for movement.",
    "unlockedBy": "Requires the Boiling Point DLC",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Dlc04_pants_jeans_GRY_1024.png/90px-Dlc04_pants_jeans_GRY_1024.png?1ea32d",
    "variants": [
      "Gray",
      "Blue"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Dlc04_pants_jeans_GRY_1024.png/90px-Dlc04_pants_jeans_GRY_1024.png?1ea32d",
      "https://readyornot.wiki.gg/images/thumb/Dlc04_pants_jeans_Blue_1024.png/90px-Dlc04_pants_jeans_Blue_1024.png?819936"
    ]
  },
  {
    "id": "pants_lspd_tactical_pants",
    "name": "LSPD Tactical Pants",
    "category": "Pants",
    "categoryKey": "pants",
    "description": "Standard-issue modern tactical pants in standard black colour supplied by the LSPD and assigned to its tactical division officers. It's nothing fancy, but it's the uniform.",
    "unlockedBy": "Default",
    "unlockType": "default",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Pants_lspd_bk_1024.png/90px-Pants_lspd_bk_1024.png?df7965",
    "variants": [
      "Black",
      "AOR1",
      "MC",
      "OD"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Pants_lspd_bk_1024.png/90px-Pants_lspd_bk_1024.png?df7965",
      "https://readyornot.wiki.gg/images/thumb/Pants_lspd_aor1_1024.png/90px-Pants_lspd_aor1_1024.png?4a8555",
      "https://readyornot.wiki.gg/images/thumb/Pants_lspd_mc_1024.png/90px-Pants_lspd_mc_1024.png?8de5d2",
      "https://readyornot.wiki.gg/images/thumb/Pants_lspd_od_1024.png/90px-Pants_lspd_od_1024.png?935e7d"
    ]
  },
  {
    "id": "pants_mma_spats",
    "name": "MMA Spats",
    "category": "Pants",
    "categoryKey": "pants",
    "description": "It's not ideal to receive a call while practicing a triangle-choke, but you gotta do what you gotta do.",
    "unlockedBy": "Achieving A+ on Valley of the Dolls",
    "unlockType": "rank",
    "mission": "Valley of the Dolls",
    "image": "https://readyornot.wiki.gg/images/thumb/Pants_rr_spats_mc_1024.png/90px-Pants_rr_spats_mc_1024.png?12f7c4",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Pants_rr_spats_mc_1024.png/90px-Pants_rr_spats_mc_1024.png?12f7c4"
    ]
  },
  {
    "id": "pants_olympus_otp_pants",
    "name": "Olympus OTP Pants",
    "category": "Pants",
    "categoryKey": "pants",
    "description": "A pair of Olympus Outdoor Tactical Pants. They are designed for all manner of outdoor activities, and are ideal for officers waiting for that call.",
    "unlockedBy": "Achieving a B on Valley of the Dolls",
    "unlockType": "rank",
    "mission": "Valley of the Dolls",
    "image": "https://readyornot.wiki.gg/images/thumb/Pants_rr_helikon_bk_1024.png/90px-Pants_rr_helikon_bk_1024.png?e4fa31",
    "variants": [
      "Black",
      "Tan",
      "Green"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Pants_rr_helikon_bk_1024.png/90px-Pants_rr_helikon_bk_1024.png?e4fa31",
      "https://readyornot.wiki.gg/images/thumb/Pants_rr_helikon_tan_1024.png/90px-Pants_rr_helikon_tan_1024.png?4ea738",
      "https://readyornot.wiki.gg/images/thumb/Pants_rr_helikon_green_1024.png/90px-Pants_rr_helikon_green_1024.png?fa16a1"
    ]
  },
  {
    "id": "pants_patrol_pants",
    "name": "Patrol Pants",
    "category": "Pants",
    "categoryKey": "pants",
    "description": "No description.",
    "unlockedBy": "Default",
    "unlockType": "default",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Pants_Patrol_blue_1024.png/90px-Pants_Patrol_blue_1024.png?d94f2f",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Pants_Patrol_blue_1024.png/90px-Pants_Patrol_blue_1024.png?d94f2f"
    ]
  },
  {
    "id": "pants_sly_gen_2_combat_pants",
    "name": "Sly Gen 2 Combat Pants",
    "category": "Pants",
    "categoryKey": "pants",
    "description": "A pair of combat pants with water resistant coating and a high level of sweat absorption.",
    "unlockedBy": "Achieving a B on Rust Belt",
    "unlockType": "rank",
    "mission": "Rust Belt",
    "image": "https://readyornot.wiki.gg/images/thumb/Pants_bdrtac_BLK_1024_1024.png/90px-Pants_bdrtac_BLK_1024_1024.png?1a5833",
    "variants": [
      "Black",
      "AR"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Pants_bdrtac_BLK_1024_1024.png/90px-Pants_bdrtac_BLK_1024_1024.png?1a5833",
      "https://readyornot.wiki.gg/images/thumb/Pants_bdrtac_ar_1024_1024.png/90px-Pants_bdrtac_ar_1024_1024.png?7d42d2"
    ]
  },
  {
    "id": "pants_swat_99_pants",
    "name": "SWAT '99 Pants",
    "category": "Pants",
    "categoryKey": "pants",
    "description": "Classic BDU pants used by the LSPD SWAT team during their formative years, with a solid pair of polymer kneepads to boot.",
    "unlockedBy": "Complete all main levels in Ready or Not",
    "unlockType": "challenge",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Pants_swat99_pants_1024.png/90px-Pants_swat99_pants_1024.png?74c4bb",
    "variants": [
      "Default",
      "Blue",
      "M81",
      "OD"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Pants_swat99_pants_1024.png/90px-Pants_swat99_pants_1024.png?74c4bb",
      "https://readyornot.wiki.gg/images/thumb/Pants_swat99_pants_blue_1024.png/90px-Pants_swat99_pants_blue_1024.png?f1b71b",
      "https://readyornot.wiki.gg/images/thumb/Pants_swat99_pants_mc_1024.png/90px-Pants_swat99_pants_mc_1024.png?8cfaff",
      "https://readyornot.wiki.gg/images/thumb/Pants_swat99_pants_od_1024.png/90px-Pants_swat99_pants_od_1024.png?10c037"
    ]
  },
  {
    "id": "pants_fisa_g3_combat_padded_pants_amp_no_kneepads",
    "name": "FISA G3 Combat Padded Pants (& No Kneepads)",
    "category": "Pants",
    "categoryKey": "pants",
    "description": "",
    "unlockedBy": "Exclusive to Supporter Edition Users",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Pants_fisa_kneepad_blk_1024.png/90px-Pants_fisa_kneepad_blk_1024.png?4e10d2",
    "variants": [
      "Black",
      "MC",
      "OD",
      "Black, no kneepad",
      "MC, no kneepad",
      "OD, no kneepad"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Pants_fisa_kneepad_blk_1024.png/90px-Pants_fisa_kneepad_blk_1024.png?4e10d2",
      "https://readyornot.wiki.gg/images/thumb/Pants_fisa_kneepad_mc_1024.png/90px-Pants_fisa_kneepad_mc_1024.png?de3842",
      "https://readyornot.wiki.gg/images/thumb/Pants_fisa_kneepad_od_1024.png/90px-Pants_fisa_kneepad_od_1024.png?10e6b8",
      "https://readyornot.wiki.gg/images/thumb/Pants_fisa_nopad_blk_1024.png/90px-Pants_fisa_nopad_blk_1024.png?fa00d2",
      "https://readyornot.wiki.gg/images/thumb/Pants_fisa_nopad_mc_1024.png/90px-Pants_fisa_nopad_mc_1024.png?fe7aeb",
      "https://readyornot.wiki.gg/images/thumb/Pants_fisa_nopad_od_1024.png/90px-Pants_fisa_nopad_od_1024.png?a24344"
    ]
  },
  {
    "id": "facewear_goggles_clear",
    "name": "Goggles (Clear)",
    "category": "Facewear",
    "categoryKey": "facewear",
    "description": "Protective Tactical Goggles are designed to safeguard the eyes from intense flashes, chemical sprays, shrapnel, and other debris that could impair vision or cause injury.",
    "unlockedBy": "Default",
    "unlockType": "default",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Goggles_swat_clear_1024.png/120px-Goggles_swat_clear_1024.png?96dc34",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Goggles_swat_clear_1024.png/120px-Goggles_swat_clear_1024.png?96dc34"
    ]
  },
  {
    "id": "facewear_goggles_gold",
    "name": "Goggles (Gold)",
    "category": "Facewear",
    "categoryKey": "facewear",
    "description": "Protective Tactical Goggles are designed to safeguard the eyes from intense flashes, chemical sprays, shrapnel, and other debris that could impair vision or cause injury. Gold coloured variant for those feeling a little stylish.",
    "unlockedBy": "Default",
    "unlockType": "default",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Goggles_swat_gold_1024.png/120px-Goggles_swat_gold_1024.png?448826",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Goggles_swat_gold_1024.png/120px-Goggles_swat_gold_1024.png?448826"
    ]
  },
  {
    "id": "facewear_goggles_tinted",
    "name": "Goggles (Tinted)",
    "category": "Facewear",
    "categoryKey": "facewear",
    "description": "Protective Tactical Goggles are designed to safeguard the eyes from intense flashes, chemical sprays, shrapnel, and other debris that could impair vision or cause injury. Tinted variant because the sun never sets in Los Sue\u00f1os.",
    "unlockedBy": "Default",
    "unlockType": "default",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Goggles_swat_dark_1024.png/120px-Goggles_swat_dark_1024.png?b9fc03",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Goggles_swat_dark_1024.png/120px-Goggles_swat_dark_1024.png?b9fc03"
    ]
  },
  {
    "id": "facewear_goggles_wine",
    "name": "Goggles (Wine)",
    "category": "Facewear",
    "categoryKey": "facewear",
    "description": "Protective Tactical Goggles are designed to safeguard the eyes from intense flashes, chemical sprays, shrapnel, and other debris that could impair vision or cause injury. Wine coloured variant for the officer who 'just sees red' when endangered.",
    "unlockedBy": "Default",
    "unlockType": "default",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Goggles_swat_wine_1024.png/120px-Goggles_swat_wine_1024.png?eb38ed",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Goggles_swat_wine_1024.png/120px-Goggles_swat_wine_1024.png?eb38ed"
    ]
  },
  {
    "id": "facewear_mandibles",
    "name": "Mandibles",
    "category": "Facewear",
    "categoryKey": "facewear",
    "description": "No description.",
    "unlockedBy": "Default",
    "unlockType": "default",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Mandile_BLK_1024.png/180px-Mandile_BLK_1024.png?d65c97",
    "variants": [
      "Black",
      "Tan",
      "OD",
      "MC"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Mandile_BLK_1024.png/180px-Mandile_BLK_1024.png?d65c97",
      "https://readyornot.wiki.gg/images/thumb/Mandile_TAN_1024.png/180px-Mandile_TAN_1024.png?3e3079",
      "https://readyornot.wiki.gg/images/thumb/Mandile_OD_1024.png/180px-Mandile_OD_1024.png?1da7ec",
      "https://readyornot.wiki.gg/images/thumb/Mandile_MC_1024.png/180px-Mandile_MC_1024.png?35f0e5"
    ]
  },
  {
    "id": "facewear_standard_gas_mask",
    "name": "Standard [Gas Mask]",
    "category": "Facewear",
    "categoryKey": "facewear",
    "description": "Standard gas mask equipment used by the LSPD.",
    "unlockedBy": "Default",
    "unlockType": "default",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Gasmask_lspd_1024.png/120px-Gasmask_lspd_1024.png?4d2f67",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Gasmask_lspd_1024.png/120px-Gasmask_lspd_1024.png?4d2f67"
    ]
  },
  {
    "id": "facewear_swat_99_sf10_gasmask",
    "name": "SWAT '99 SF10 Gasmask",
    "category": "Facewear",
    "categoryKey": "facewear",
    "description": "Used by tactical teams around the world, the sf10 was in service for many years. Now, it's yours to use.",
    "unlockedBy": "Complete all main levels in Ready or Not",
    "unlockType": "challenge",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Gasmask_swat99_1024.png/120px-Gasmask_swat99_1024.png?c0098c",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Gasmask_swat99_1024.png/120px-Gasmask_swat99_1024.png?c0098c"
    ]
  },
  {
    "id": "facewear_us_marshals_gasmask",
    "name": "US Marshals Gasmask",
    "category": "Facewear",
    "categoryKey": "facewear",
    "description": "Gasmask worn by US Marshals.",
    "unlockedBy": "Achieving a B on Relapse",
    "unlockType": "rank",
    "mission": "Relapse",
    "image": "https://readyornot.wiki.gg/images/thumb/Gasmask_marshal_1024.png/120px-Gasmask_marshal_1024.png?67fb92",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Gasmask_marshal_1024.png/120px-Gasmask_marshal_1024.png?67fb92"
    ]
  },
  {
    "id": "facewear_tactical_respirator",
    "name": "Tactical Respirator",
    "category": "Facewear",
    "categoryKey": "facewear",
    "description": "Half-mask respirator designed for elite ops, Low-profile silicone design integrates with NVGs, hearing protection, and helmets.",
    "unlockedBy": "Requires the Boiling Point DLC",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Dlc04_gasmask_sotr_1024.png/120px-Dlc04_gasmask_sotr_1024.png?b387c9",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Dlc04_gasmask_sotr_1024.png/120px-Dlc04_gasmask_sotr_1024.png?b387c9"
    ]
  },
  {
    "id": "facewear_fm53_gasmask",
    "name": "FM53 Gasmask",
    "category": "Facewear",
    "categoryKey": "facewear",
    "description": "",
    "unlockedBy": "Exclusive to Supporter Edition owners",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Gasmask_fisa_1024.png/180px-Gasmask_fisa_1024.png?5b3389",
    "variants": [
      "Default",
      "Tinted",
      "Green tint",
      "Orange tint"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Gasmask_fisa_1024.png/180px-Gasmask_fisa_1024.png?5b3389",
      "https://readyornot.wiki.gg/images/thumb/Gasmask_fisa_tint_1024_1024.png/180px-Gasmask_fisa_tint_1024_1024.png?ebc945",
      "https://readyornot.wiki.gg/images/thumb/Gasmask_fisa_razzle_1024_1024.png/180px-Gasmask_fisa_razzle_1024_1024.png?86d7e4",
      "https://readyornot.wiki.gg/images/thumb/Gasmask_fisa_orange_1024_1024.png/180px-Gasmask_fisa_orange_1024_1024.png?fff5f2"
    ]
  },
  {
    "id": "nvgs_standard_nvg",
    "name": "Standard NVG",
    "category": "NVG's & GPNVG's",
    "categoryKey": "nvgs",
    "description": "Standard LSPD night vision equipment.",
    "unlockedBy": "Default",
    "unlockType": "default",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Nvg_lspd_1024.png/120px-Nvg_lspd_1024.png?1c46eb",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Nvg_lspd_1024.png/120px-Nvg_lspd_1024.png?1c46eb"
    ]
  },
  {
    "id": "nvgs_gpnvg_black",
    "name": "GPNVG Black",
    "category": "NVG's & GPNVG's",
    "categoryKey": "nvgs",
    "description": "No description.",
    "unlockedBy": "Default",
    "unlockType": "default",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Nvg_gpnvg_lspd_1024.png/120px-Nvg_gpnvg_lspd_1024.png?843e83",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Nvg_gpnvg_lspd_1024.png/120px-Nvg_gpnvg_lspd_1024.png?843e83"
    ]
  },
  {
    "id": "nvgs_pvs7_nvg",
    "name": "PVS7 NVG",
    "category": "NVG's & GPNVG's",
    "categoryKey": "nvgs",
    "description": "Older generation single-tube night vision goggles that have been seen in countless conflicts the world over.",
    "unlockedBy": "Complete all main levels in Ready or Not",
    "unlockType": "challenge",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Nvg_swat99_1024.png/120px-Nvg_swat99_1024.png?95b352",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Nvg_swat99_1024.png/120px-Nvg_swat99_1024.png?95b352"
    ]
  },
  {
    "id": "nvgs_gpnvg_tan",
    "name": "GPNVG Tan",
    "category": "NVG's & GPNVG's",
    "categoryKey": "nvgs",
    "description": "",
    "unlockedBy": "Exclusive to Supporter Edition owners",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Nvg_gpnvg_1024.png/180px-Nvg_gpnvg_1024.png?bdcab6",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Nvg_gpnvg_1024.png/180px-Nvg_gpnvg_1024.png?bdcab6",
      "https://readyornot.wiki.gg/images/thumb/Nvg_gpnvg_TS_1024.png/180px-Nvg_gpnvg_TS_1024.png?b4a209",
      "https://readyornot.wiki.gg/images/thumb/Nvg_gpnvg_tarsier_1024.png/180px-Nvg_gpnvg_tarsier_1024.png?5f73ca"
    ]
  },
  {
    "id": "nvgs_pvs5c",
    "name": "PVS5C",
    "category": "NVG's & GPNVG's",
    "categoryKey": "nvgs",
    "description": "",
    "unlockedBy": "Although marketed for the Dark Waters DLC, and the icon is present in the game files, this item is cut content and not accessible.",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Dlc02_NVG_PVS5C_1024.png/120px-Dlc02_NVG_PVS5C_1024.png?ddba80",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Dlc02_NVG_PVS5C_1024.png/120px-Dlc02_NVG_PVS5C_1024.png?ddba80"
    ]
  },
  {
    "id": "gloves_no_gloves",
    "name": "No Gloves",
    "category": "Gloves",
    "categoryKey": "gloves",
    "description": "Picking the perfect pair of gloves can turn into a nail-biting, drama-filled event that leaves officers second guessing their decisions. But wait, there's a secret winning move that always comes out on top: don't play the game! That's right, sometimes it's better to sit back, relax, and let the glove gods decide your fate.",
    "unlockedBy": "Default",
    "unlockType": "default",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Glove_noequip_1024.png/120px-Glove_noequip_1024.png?32dd75",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Glove_noequip_1024.png/120px-Glove_noequip_1024.png?32dd75"
    ]
  },
  {
    "id": "gloves_assault_gloves",
    "name": "Assault Gloves",
    "category": "Gloves",
    "categoryKey": "gloves",
    "description": "Lightweight combat gloves that offer excellent mobility and breathability, standard issue for the LSPD tactical team.",
    "unlockedBy": "Default",
    "unlockType": "default",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Glove_lspd_01_1024.png/120px-Glove_lspd_01_1024.png?5b4c28",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Glove_lspd_01_1024.png/120px-Glove_lspd_01_1024.png?5b4c28"
    ]
  },
  {
    "id": "gloves_indoor_research_ironsight_gloves",
    "name": "Indoor Research Ironsight Gloves",
    "category": "Gloves",
    "categoryKey": "gloves",
    "description": "Experience the pinnacle of performance with the Indoor Research Ironsight gloves - precision-engineered with advanced materials and superior craftsmanship to provide unmatched protection, dexterity, and grip. From high-stakes missions to everyday activities, these gloves are the ultimate choice for those who demand the best.",
    "unlockedBy": "Achieving a B on Twisted Nerve",
    "unlockType": "rank",
    "mission": "Twisted Nerve",
    "image": "https://readyornot.wiki.gg/images/thumb/Glove_ironsight_1024.png/180px-Glove_ironsight_1024.png?d73816",
    "variants": [
      "Default",
      "Black",
      "RG"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Glove_ironsight_1024.png/180px-Glove_ironsight_1024.png?d73816",
      "https://readyornot.wiki.gg/images/thumb/Glove_ironsight_blk_1024.png/180px-Glove_ironsight_blk_1024.png?56498c",
      "https://readyornot.wiki.gg/images/thumb/Glove_ironsight_RG_1024.png/180px-Glove_ironsight_RG_1024.png?c92cb7"
    ]
  },
  {
    "id": "gloves_machinex_fingerless_gloves",
    "name": "Machinex Fingerless Gloves",
    "category": "Gloves",
    "categoryKey": "gloves",
    "description": "Half-finger gloves designed for control and protection. Reinforced knuckle guards absorb impact, while ventilated mesh keeps hands cool. Ideal for weapon handling and high-mobility operations.",
    "unlockedBy": "Requires the Boiling Point DLC",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Dlc04_glove_machinex_1024.png/120px-Dlc04_glove_machinex_1024.png?2e48ef",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Dlc04_glove_machinex_1024.png/120px-Dlc04_glove_machinex_1024.png?2e48ef"
    ]
  },
  {
    "id": "gloves_mechaflex_impact_gloves",
    "name": "Mechaflex Impact Gloves",
    "category": "Gloves",
    "categoryKey": "gloves",
    "description": "Experience unparllelled protection and comfort with the top-of-the-line Mechaflex Mpact 3 Gloves, designed with advanced technology and premium materials for maximum performance and durability.",
    "unlockedBy": "Default",
    "unlockType": "default",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Glove_lspd_02_1024.png/120px-Glove_lspd_02_1024.png?f6a39d",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Glove_lspd_02_1024.png/120px-Glove_lspd_02_1024.png?f6a39d"
    ]
  },
  {
    "id": "gloves_metzal_belay_gloves",
    "name": "Metzal Belay Gloves",
    "category": "Gloves",
    "categoryKey": "gloves",
    "description": "Metzal's belaying gloves provide ultimate grip and protection with reinforced palms and fingers, while maintaining dexterity for precise handling of ropes and other object. Just be sure to tie a stopper knot.",
    "unlockedBy": "Achieving a B on Carriers of the Vine",
    "unlockType": "rank",
    "mission": "Carriers of the Vine",
    "image": "https://readyornot.wiki.gg/images/thumb/Glove_belay_1024.png/180px-Glove_belay_1024.png?3f81d7",
    "variants": [
      "Default",
      "Black"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Glove_belay_1024.png/180px-Glove_belay_1024.png?3f81d7",
      "https://readyornot.wiki.gg/images/thumb/Glove_belay_black_1024.png/180px-Glove_belay_black_1024.png?2f1a19"
    ]
  },
  {
    "id": "gloves_nymix_gloves",
    "name": "Nymix Gloves",
    "category": "Gloves",
    "categoryKey": "gloves",
    "description": "A pair of summer flight gloves with a fire-retardant fabric and leather padding. These gloves are a classic.",
    "unlockedBy": "Complete all main levels in Ready or Not",
    "unlockType": "challenge",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Glove_nomex_1024.png/180px-Glove_nomex_1024.png?f5ddd7",
    "variants": [
      "Green",
      "Black"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Glove_nomex_1024.png/180px-Glove_nomex_1024.png?f5ddd7",
      "https://readyornot.wiki.gg/images/thumb/Glove_nomex_black_1024.png/180px-Glove_nomex_black_1024.png?f334ff"
    ]
  },
  {
    "id": "gloves_oxfort_pilot_hard_knuckles",
    "name": "Oxfort Pilot Hard Knuckles",
    "category": "Gloves",
    "categoryKey": "gloves",
    "description": "When operating conditions require a rugged build and ample dexterity, the OxFort Pilot Hard Knuckles allows its uses to seamlessly interact with the environment.",
    "unlockedBy": "Requires the Dark Waters DLC",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Glove_ATLAS_BLK_1024.png/180px-Glove_ATLAS_BLK_1024.png?4dff48",
    "variants": [
      "Black",
      "Tan",
      "OD"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Glove_ATLAS_BLK_1024.png/180px-Glove_ATLAS_BLK_1024.png?4dff48",
      "https://readyornot.wiki.gg/images/thumb/Glove_ATLAS_Tan_1024.png/180px-Glove_ATLAS_Tan_1024.png?bb4d01",
      "https://readyornot.wiki.gg/images/thumb/Glove_ATLAS_OD_1024.png/180px-Glove_ATLAS_OD_1024.png?c231c3"
    ]
  },
  {
    "id": "gloves_phoenix_gloves",
    "name": "Phoenix Gloves",
    "category": "Gloves",
    "categoryKey": "gloves",
    "description": "A pair of summer flight gloves with a fire-retardant fabric and leather padding. These gloves are a classic.",
    "unlockedBy": "Requires the Dark Waters DLC",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Dlc02_Gloves_VBSS91_Unrolled_BLK_1024.png/180px-Dlc02_Gloves_VBSS91_Unrolled_BLK_1024.png?62e793",
    "variants": [
      "Black",
      "OD"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Dlc02_Gloves_VBSS91_Unrolled_BLK_1024.png/180px-Dlc02_Gloves_VBSS91_Unrolled_BLK_1024.png?62e793",
      "https://readyornot.wiki.gg/images/thumb/Dlc02_Gloves_VBSS91_Unrolled_OD_1024.png/180px-Dlc02_Gloves_VBSS91_Unrolled_OD_1024.png?ae1a40"
    ]
  },
  {
    "id": "gloves_rooster_fdt",
    "name": "Rooster (FDT)",
    "category": "Gloves",
    "categoryKey": "gloves",
    "description": "The Alpha ROOSTER (FDT) Gloves feature a breathable, tight-grip design, engineered for optimal handling in tactical scenarios. They fit snugly around the wrist, offering comfort during intense encounters, with breathable materials and reinforced finger protection.",
    "unlockedBy": "Achieving a B on Sinuous Trail",
    "unlockType": "rank",
    "mission": "Sinuous Trail",
    "image": "https://readyornot.wiki.gg/images/thumb/Glove_alpha_1024.png/180px-Glove_alpha_1024.png?333a53",
    "variants": [
      "Default",
      "Black",
      "Gray",
      "MC",
      "OD"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Glove_alpha_1024.png/180px-Glove_alpha_1024.png?333a53",
      "https://readyornot.wiki.gg/images/thumb/Glove_alpha_BLK_1024.png/180px-Glove_alpha_BLK_1024.png?3c1d39",
      "https://readyornot.wiki.gg/images/thumb/Glove_alpha_GRAY_1024.png/180px-Glove_alpha_GRAY_1024.png?a5fe0b",
      "https://readyornot.wiki.gg/images/thumb/Glove_alpha_MC_1024.png/180px-Glove_alpha_MC_1024.png?1e9410",
      "https://readyornot.wiki.gg/images/thumb/Glove_alpha_OD_1024.png/180px-Glove_alpha_OD_1024.png?6b7c22"
    ]
  },
  {
    "id": "gloves_rstr_fdt_delta_utility_glove",
    "name": "RSTR (FDT) Delta Utility Glove",
    "category": "Gloves",
    "categoryKey": "gloves",
    "description": "Get a grip on any situation with RSTR (FDT) Delta Utility Gloves, engineered for optimal performance and comfort with breathable materials and ergonomic design.",
    "unlockedBy": "Achieving a B on 23 Megabytes a Second",
    "unlockType": "rank",
    "mission": "23 Megabytes a Second",
    "image": "https://readyornot.wiki.gg/images/thumb/Glove_delta_1024.png/120px-Glove_delta_1024.png?9e6215",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Glove_delta_1024.png/120px-Glove_delta_1024.png?9e6215"
    ]
  },
  {
    "id": "gloves_willy_x_cag",
    "name": "Willy X CAG",
    "category": "Gloves",
    "categoryKey": "gloves",
    "description": "Wylixx X Cag Gloves: because knuckle sandwiches are best served with extra protection.",
    "unlockedBy": "Achieving a B on Greased Palms",
    "unlockType": "rank",
    "mission": "Greased Palms",
    "image": "https://readyornot.wiki.gg/images/thumb/Glove_wiley_1024.png/180px-Glove_wiley_1024.png?26504b",
    "variants": [
      "Default",
      "Black",
      "OD"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Glove_wiley_1024.png/180px-Glove_wiley_1024.png?26504b",
      "https://readyornot.wiki.gg/images/thumb/Glove_wiley_blk_1024.png/180px-Glove_wiley_blk_1024.png?da6507",
      "https://readyornot.wiki.gg/images/thumb/Glove_wiley_OD_1024.png/180px-Glove_wiley_OD_1024.png?467909"
    ]
  },
  {
    "id": "boots_alto_maritime",
    "name": "Alto Maritime",
    "category": "Boots",
    "categoryKey": "boots",
    "description": "Alto's Maritime boots are ideal for all manner of tactical water operations, featuring a high-grade moisture wicking fabric.",
    "unlockedBy": "Achieving a C on Hide and Seek",
    "unlockType": "rank",
    "mission": "Hide and Seek",
    "image": "https://readyornot.wiki.gg/images/thumb/Boots_maritime_green_1024.png/180px-Boots_maritime_green_1024.png?b4cc76",
    "variants": [
      "Green",
      "Black",
      "Tan",
      "MC",
      "M81"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Boots_maritime_green_1024.png/180px-Boots_maritime_green_1024.png?b4cc76",
      "https://readyornot.wiki.gg/images/thumb/Boots_maritime_blk_1024.png/180px-Boots_maritime_blk_1024.png?5e8455",
      "https://readyornot.wiki.gg/images/thumb/Boots_maritime_tan_1024.png/180px-Boots_maritime_tan_1024.png?8aed36",
      "https://readyornot.wiki.gg/images/thumb/Boots_maritime_mc_1024.png/180px-Boots_maritime_mc_1024.png?e1fb96",
      "https://readyornot.wiki.gg/images/thumb/Boots_maritime_m81_1024.png/180px-Boots_maritime_m81_1024.png?29d743"
    ]
  },
  {
    "id": "boots_altos_peak_9",
    "name": "Altos Peak 9",
    "category": "Boots",
    "categoryKey": "boots",
    "description": "Lightweight trail runner built for speed and agility. Durable mesh upper, reinforced for rough terrain. Aggressive tread ensures grip on varied surfaces. Wide toe box supports stability under load.",
    "unlockedBy": "Default",
    "unlockType": "default",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Dlc04_boots_lp9_1024.png/120px-Dlc04_boots_lp9_1024.png?e3bf5d",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Dlc04_boots_lp9_1024.png/120px-Dlc04_boots_lp9_1024.png?e3bf5d"
    ]
  },
  {
    "id": "boots_chameleon_hike_shoes",
    "name": "Chameleon Hike Shoes",
    "category": "Boots",
    "categoryKey": "boots",
    "description": "Flexible \"sock-style\" upper hugs the foot, breathable mesh keeps air flowing. Lightweight sole with deep lugs offers secure grip on loose or wet ground. Ideal for rapid movement and rugged terrain.",
    "unlockedBy": "Requires the Boiling Point DLC",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Dlc04_boot_chameleon_BLK_1024.png/180px-Dlc04_boot_chameleon_BLK_1024.png?982b32",
    "variants": [
      "Black",
      "Tan",
      "RG",
      "BT"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Dlc04_boot_chameleon_BLK_1024.png/180px-Dlc04_boot_chameleon_BLK_1024.png?982b32",
      "https://readyornot.wiki.gg/images/thumb/Dlc04_boot_chameleon_Tan_1024.png/180px-Dlc04_boot_chameleon_Tan_1024.png?51da0b",
      "https://readyornot.wiki.gg/images/thumb/Dlc04_boot_chameleon_RG_1024.png/180px-Dlc04_boot_chameleon_RG_1024.png?ddf03d",
      "https://readyornot.wiki.gg/images/thumb/Dlc04_boot_chameleon_BT_1024.png/180px-Dlc04_boot_chameleon_BT_1024.png?e0205a"
    ]
  },
  {
    "id": "boots_classic_lspd_boots",
    "name": "Classic LSPD Boots",
    "category": "Boots",
    "categoryKey": "boots",
    "description": "A cleaner, older pair of boots from a couple of years ago. Still good to go!",
    "unlockedBy": "Default",
    "unlockType": "default",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Classic_LSPD_Boots.png/120px-Classic_LSPD_Boots.png?1c0142",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Classic_LSPD_Boots.png/120px-Classic_LSPD_Boots.png?1c0142"
    ]
  },
  {
    "id": "boots_lspd_boots",
    "name": "LSPD Boots",
    "category": "Boots",
    "categoryKey": "boots",
    "description": "A dirty pair of tactical boots with solid ankle support, standard issue for the LSPD tactical team.",
    "unlockedBy": "Default",
    "unlockType": "default",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/LSPD_Boots.png/180px-LSPD_Boots.png?93fc19",
    "variants": [
      "Default",
      "Brown"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/LSPD_Boots.png/180px-LSPD_Boots.png?93fc19",
      "https://readyornot.wiki.gg/images/thumb/LSPD_Boots_%28Brown%29.png/180px-LSPD_Boots_%28Brown%29.png?b3b723"
    ]
  },
  {
    "id": "boots_panama_boots",
    "name": "Panama Boots",
    "category": "Boots",
    "categoryKey": "boots",
    "description": "Engineered for tropical warfare, these boots combine lightweight canvas with leather reinforcements for durability. The standout feature is the \"Panama sole,\" a rugged tread designed to prevent mud buildup and provide traction in wet, slippery terrain.",
    "unlockedBy": "Requires the Dark Waters DLC",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Dlc02_Boots_VBSS91_Jungle_BLK_1024.png/180px-Dlc02_Boots_VBSS91_Jungle_BLK_1024.png?b0ad67",
    "variants": [
      "Black",
      "OD"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Dlc02_Boots_VBSS91_Jungle_BLK_1024.png/180px-Dlc02_Boots_VBSS91_Jungle_BLK_1024.png?b0ad67",
      "https://readyornot.wiki.gg/images/thumb/Dlc02_Boots_VBSS91_Jungle_OD_1024.png/180px-Dlc02_Boots_VBSS91_Jungle_OD_1024.png?fab8b4"
    ]
  },
  {
    "id": "boots_salmon_4d_gtx",
    "name": "Salmon 4D GTX",
    "category": "Boots",
    "categoryKey": "boots",
    "description": "The next generation of tactical boots from Salmon.",
    "unlockedBy": "Requires the Dark Waters DLC",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Dlc02_Boots_ATLAS_4DGTX_BLK_1024.png/180px-Dlc02_Boots_ATLAS_4DGTX_BLK_1024.png?6e29e1",
    "variants": [
      "Black",
      "Tan"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Dlc02_Boots_ATLAS_4DGTX_BLK_1024.png/180px-Dlc02_Boots_ATLAS_4DGTX_BLK_1024.png?6e29e1",
      "https://readyornot.wiki.gg/images/thumb/Dlc02_Boots_ATLAS_4DGTX_Tan_1024.png/180px-Dlc02_Boots_ATLAS_4DGTX_Tan_1024.png?6966da"
    ]
  },
  {
    "id": "boots_salmon_sc6",
    "name": "Salmon SC6",
    "category": "Boots",
    "categoryKey": "boots",
    "description": "Low top hiking shoes ideal for navigating all types of terrain without sacrificing mobility.",
    "unlockedBy": "Requires the Home Invasion DLC",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Salmon_SC6.png/120px-Salmon_SC6.png?d40f3f",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Salmon_SC6.png/120px-Salmon_SC6.png?d40f3f"
    ]
  },
  {
    "id": "boots_salmon_ua2_boots",
    "name": "Salmon UA2 Boots",
    "category": "Boots",
    "categoryKey": "boots",
    "description": "Low hiking shoes ideal for navigating uneven terrain without sacrificing mobility.",
    "unlockedBy": "Achieving a C on Rust Belt",
    "unlockType": "rank",
    "mission": "Rust Belt",
    "image": "https://readyornot.wiki.gg/images/thumb/Boots_salmon_ua2_bk_1024.png/180px-Boots_salmon_ua2_bk_1024.png?6eb302",
    "variants": [
      "Black",
      "OD",
      "Brown"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Boots_salmon_ua2_bk_1024.png/180px-Boots_salmon_ua2_bk_1024.png?6eb302",
      "https://readyornot.wiki.gg/images/thumb/Boots_salmon_ua2_od_1024.png/180px-Boots_salmon_ua2_od_1024.png?fa2bcc",
      "https://readyornot.wiki.gg/images/thumb/Boots_salmon_ua2_tan_1024.png/180px-Boots_salmon_ua2_tan_1024.png?be6788"
    ]
  },
  {
    "id": "boots_swat_99_boots",
    "name": "SWAT '99 Boots",
    "category": "Boots",
    "categoryKey": "boots",
    "description": "A pair of old boots. They're well-worn. The leather carries a nice shine from decades of care.",
    "unlockedBy": "Complete all main levels in Ready or Not",
    "unlockType": "challenge",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/SWAT_%2799_Boots.png/120px-SWAT_%2799_Boots.png?7667e7",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/SWAT_%2799_Boots.png/120px-SWAT_%2799_Boots.png?7667e7"
    ]
  },
  {
    "id": "boots_trout_xa_boots",
    "name": "Trout Xa Boots",
    "category": "Boots",
    "categoryKey": "boots",
    "description": "A pair of Trout XA mid boots, often worn casually by officers who need to jump into action at a moments notice.",
    "unlockedBy": "Achieving a B on Valley of the Dolls",
    "unlockType": "rank",
    "mission": "Valley of the Dolls",
    "image": "https://readyornot.wiki.gg/images/thumb/Boots_XT_bk_1024.png/120px-Boots_XT_bk_1024.png?dcff46",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Boots_XT_bk_1024.png/120px-Boots_XT_bk_1024.png?dcff46"
    ]
  },
  {
    "id": "belts_hailey_d3_belt",
    "name": "Hailey D3 Belt",
    "category": "Belts",
    "categoryKey": "belts",
    "description": "Engineered for uncompromising performance in high-risk operations, the Haley strategic D3 Belt delivers mission-ready modularity straight out of the box.",
    "unlockedBy": "Default",
    "unlockType": "default",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Belt_D3_BLK_1024.png/180px-Belt_D3_BLK_1024.png?79ba3e",
    "variants": [
      "Black",
      "Gray",
      "MC",
      "MCB",
      "RG",
      "Tan"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Belt_D3_BLK_1024.png/180px-Belt_D3_BLK_1024.png?79ba3e",
      "https://readyornot.wiki.gg/images/thumb/Belt_D3_GRY_1024.png/180px-Belt_D3_GRY_1024.png?f523d3",
      "https://readyornot.wiki.gg/images/thumb/Belt_D3_MC_1024.png/180px-Belt_D3_MC_1024.png?124a83",
      "https://readyornot.wiki.gg/images/thumb/Belt_D3_MCB_1024.png/180px-Belt_D3_MCB_1024.png?e013a1",
      "https://readyornot.wiki.gg/images/thumb/Belt_D3_RG_1024.png/180px-Belt_D3_RG_1024.png?cbb74a",
      "https://readyornot.wiki.gg/images/thumb/Belt_D3_TAN_1024.png/180px-Belt_D3_TAN_1024.png?85572e"
    ]
  },
  {
    "id": "belts_lspd_classic_belt",
    "name": "LSPD Classic Belt",
    "category": "Belts",
    "categoryKey": "belts",
    "description": "A classic belt worn by die-hard members of the LSPD, it has a larger profile but features more space for larger magazines.",
    "unlockedBy": "Default",
    "unlockType": "default",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/LSPD_Classic_Belt.png/120px-LSPD_Classic_Belt.png?9e0d08",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/LSPD_Classic_Belt.png/120px-LSPD_Classic_Belt.png?9e0d08"
    ]
  },
  {
    "id": "belts_lspd_shaw_belt",
    "name": "LSPD Shaw Belt",
    "category": "Belts",
    "categoryKey": "belts",
    "description": "Worn by the LSPD, this belt contains a number of useful items for day-to-day use.",
    "unlockedBy": "Default",
    "unlockType": "default",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Belt_lspd_1024.png/180px-Belt_lspd_1024.png?69d8c6",
    "variants": [
      "Default",
      "Black",
      "CB",
      "MCB",
      "RG"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Belt_lspd_1024.png/180px-Belt_lspd_1024.png?69d8c6",
      "https://readyornot.wiki.gg/images/thumb/Belt_lspd_bk_1024.png/180px-Belt_lspd_bk_1024.png?109ab5",
      "https://readyornot.wiki.gg/images/thumb/Belt_lspd_cb_1024.png/180px-Belt_lspd_cb_1024.png?840563",
      "https://readyornot.wiki.gg/images/thumb/Belt_lspd_mcb_1024.png/180px-Belt_lspd_mcb_1024.png?d07b81",
      "https://readyornot.wiki.gg/images/thumb/Belt_lspd_rg_1024.png/180px-Belt_lspd_rg_1024.png?2c62ca"
    ]
  },
  {
    "id": "belts_swat_99_patrol_belt",
    "name": "SWAT '99 Patrol Belt",
    "category": "Belts",
    "categoryKey": "belts",
    "description": "A patrol belt worn by officers from days gone by. Contains everything one would need when busting perps.",
    "unlockedBy": "Complete All Main Levels in Ready or Not",
    "unlockType": "challenge",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Belt_swat99_1024.png/120px-Belt_swat99_1024.png?b008d3",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Belt_swat99_1024.png/120px-Belt_swat99_1024.png?b008d3"
    ]
  },
  {
    "id": "belts_fisa_battle_belt",
    "name": "FISA Battle Belt",
    "category": "Belts",
    "categoryKey": "belts",
    "description": "",
    "unlockedBy": "Exclusive to Supporter Edition Users",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Belt_fisa_1024.png/180px-Belt_fisa_1024.png?37c87e",
    "variants": [
      "Default",
      "Black",
      "CB",
      "MCB",
      "RG"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Belt_fisa_1024.png/180px-Belt_fisa_1024.png?37c87e",
      "https://readyornot.wiki.gg/images/thumb/Belt_fisa_bk_1024.png/180px-Belt_fisa_bk_1024.png?1c6326",
      "https://readyornot.wiki.gg/images/thumb/Belt_fisa_cb_1024.png/180px-Belt_fisa_cb_1024.png?c02427",
      "https://readyornot.wiki.gg/images/thumb/Belt_fisa_mcb_1024.png/180px-Belt_fisa_mcb_1024.png?b8d415",
      "https://readyornot.wiki.gg/images/thumb/Belt_fisa_rg_1024.png/180px-Belt_fisa_rg_1024.png?4bb51c"
    ]
  },
  {
    "id": "armor_lspd_lb_vest_black",
    "name": "LSPD LB Vest Black",
    "category": "Armor",
    "categoryKey": "armor",
    "description": "Load-bearing LSPD vest in black with a modular frame for different pouches. Includes a commander version.",
    "unlockedBy": "Default",
    "unlockType": "default",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Vest_lpsd_02_BLK_1024.png/180px-Vest_lpsd_02_BLK_1024.png?7efb88",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Vest_lpsd_02_BLK_1024.png/180px-Vest_lpsd_02_BLK_1024.png?7efb88",
      "https://readyornot.wiki.gg/images/thumb/Vest_lpsd_03_BLK_1024.png/180px-Vest_lpsd_03_BLK_1024.png?a3ee2f",
      "https://readyornot.wiki.gg/images/thumb/Vest_lpsd_05_BLK_1024_1024.png/180px-Vest_lpsd_05_BLK_1024_1024.png?52566d",
      "https://readyornot.wiki.gg/images/thumb/Vest_lpsd_04_BLK_1024_1024.png/180px-Vest_lpsd_04_BLK_1024_1024.png?e9e4ee"
    ]
  },
  {
    "id": "armor_lspd_lb_vest_ranger_green",
    "name": "LSPD LB Vest Ranger Green",
    "category": "Armor",
    "categoryKey": "armor",
    "description": "Load-bearing LSPD vest in ranger green with a modular frame for different pouches.",
    "unlockedBy": "Default",
    "unlockType": "default",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Vest_lspd_02_1024.png/180px-Vest_lspd_02_1024.png?95e63c",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Vest_lspd_02_1024.png/180px-Vest_lspd_02_1024.png?95e63c",
      "https://readyornot.wiki.gg/images/thumb/Vest_lspd_04_1024.png/180px-Vest_lspd_04_1024.png?2761ac",
      "https://readyornot.wiki.gg/images/thumb/Vest_lspd_03_1024.png/180px-Vest_lspd_03_1024.png?9cad16",
      "https://readyornot.wiki.gg/images/thumb/Vest_lspd_05_1024.png/180px-Vest_lspd_05_1024.png?69f83c"
    ]
  },
  {
    "id": "armor_phantasm_systems_ls_911_plate_carrier",
    "name": "Phantasm Systems LS-911 Plate Carrier",
    "category": "Armor",
    "categoryKey": "armor",
    "description": "Engineered by Phantasm Systems, the LS-911 is a next-generation ballistic plate carrier designed to maximize operator safety and flexibility. Lightweight and durable, it offers advanced ballistic protection with modular attachment points for customized gear setups.",
    "unlockedBy": "Requires the Dark Waters DLC",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Vest_ATLAS_LS911_BLK_1024.png/180px-Vest_ATLAS_LS911_BLK_1024.png?559acc",
    "variants": [
      "Default",
      "M81",
      "MC",
      "MCB",
      "OD",
      "Tan"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Vest_ATLAS_LS911_BLK_1024.png/180px-Vest_ATLAS_LS911_BLK_1024.png?559acc",
      "https://readyornot.wiki.gg/images/thumb/Vest_ATLAS_LS911_M81_1024.png/180px-Vest_ATLAS_LS911_M81_1024.png?2436bf",
      "https://readyornot.wiki.gg/images/thumb/Vest_ATLAS_LS911_MC_1024.png/180px-Vest_ATLAS_LS911_MC_1024.png?985df9",
      "https://readyornot.wiki.gg/images/thumb/Vest_ATLAS_LS911_MCB_1024.png/180px-Vest_ATLAS_LS911_MCB_1024.png?6f4fc0",
      "https://readyornot.wiki.gg/images/thumb/Vest_ATLAS_LS911_OD_1024.png/180px-Vest_ATLAS_LS911_OD_1024.png?fd8f2c",
      "https://readyornot.wiki.gg/images/thumb/Vest_ATLAS_LS911_TAN_1024.png/180px-Vest_ATLAS_LS911_TAN_1024.png?c4648b"
    ]
  },
  {
    "id": "armor_artemis_heavy_vest",
    "name": "Artemis Heavy Vest",
    "category": "Armor",
    "categoryKey": "armor",
    "description": "Advanced modular armor system built for high-threat environments. Reinforced plating with integrated comms routing and MOLLE panels for full gear customization.",
    "unlockedBy": "Requires the Boiling Point DLC",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Dlc04_vest_Artemis_BLK_1024.png/180px-Dlc04_vest_Artemis_BLK_1024.png?980214",
    "variants": [
      "Default",
      "MCB",
      "MC",
      "RG",
      "Tan"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Dlc04_vest_Artemis_BLK_1024.png/180px-Dlc04_vest_Artemis_BLK_1024.png?980214",
      "https://readyornot.wiki.gg/images/thumb/Dlc04_vest_Artemis_MCB_1024.png/180px-Dlc04_vest_Artemis_MCB_1024.png?820783",
      "https://readyornot.wiki.gg/images/thumb/Dlc04_vest_Artemis_MC_1024.png/180px-Dlc04_vest_Artemis_MC_1024.png?cdc384",
      "https://readyornot.wiki.gg/images/thumb/Dlc04_vest_Artemis_RG_1024.png/180px-Dlc04_vest_Artemis_RG_1024.png?832efd",
      "https://readyornot.wiki.gg/images/thumb/Dlc04_vest_Artemis_Tan_1024.png/180px-Dlc04_vest_Artemis_Tan_1024.png?87d80c"
    ]
  },
  {
    "id": "armor_lspd_heavy_vest",
    "name": "LSPD Heavy Vest",
    "category": "Armor",
    "categoryKey": "armor",
    "description": "The LSPD-issued Heavy Vest in Black offers enhanced coverage compared to the standard-issue protective vest. It provides improved protection for critical areas.",
    "unlockedBy": "Default",
    "unlockType": "default",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Vest_LSPD_Heavy_BLK_1024.png/90px-Vest_LSPD_Heavy_BLK_1024.png?8c523b",
    "variants": [
      "Default",
      "RG"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Vest_LSPD_Heavy_BLK_1024.png/90px-Vest_LSPD_Heavy_BLK_1024.png?8c523b",
      "https://readyornot.wiki.gg/images/thumb/Vest_LSPD_Heavy_RG_1024.png/90px-Vest_LSPD_Heavy_RG_1024.png?f1de88"
    ]
  },
  {
    "id": "armor_bdrtac_plate_carrier",
    "name": "BDRTAC Plate Carrier",
    "category": "Armor",
    "categoryKey": "armor",
    "description": "Used by BDRTAC exclusively, this heavy plate carrier offers neck support and groin coverage to prevent injury to vital areas.",
    "unlockedBy": "Achieving a B on Rust Belt",
    "unlockType": "rank",
    "mission": "Rust Belt",
    "image": "https://readyornot.wiki.gg/images/thumb/Vest_bdrtac_1024.png/120px-Vest_bdrtac_1024.png?20f9bb",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Vest_bdrtac_1024.png/120px-Vest_bdrtac_1024.png?20f9bb"
    ]
  },
  {
    "id": "armor_dynamic_plate_carrier",
    "name": "Dynamic Plate Carrier",
    "category": "Armor",
    "categoryKey": "armor",
    "description": "Easily stowed in the trunk of an officer's vehicles, DPC's offer a versatile solution to being off-duty, but ready to go.",
    "unlockedBy": "Achieving a B on Valley of the Dolls",
    "unlockType": "rank",
    "mission": "Valley of the Dolls",
    "image": "https://readyornot.wiki.gg/images/thumb/Vest_rr_dpm_1024.png/120px-Vest_rr_dpm_1024.png?10672b",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Vest_rr_dpm_1024.png/120px-Vest_rr_dpm_1024.png?10672b"
    ]
  },
  {
    "id": "armor_fisa_lb_vest_multicam",
    "name": "FISA LB Vest Multicam",
    "category": "Armor",
    "categoryKey": "armor",
    "description": "The Standard carrier worn by HRT when load bearing is a priority.",
    "unlockedBy": "Achieving an A on Hide and Seek",
    "unlockType": "rank",
    "mission": "Hide and Seek",
    "image": "https://readyornot.wiki.gg/images/thumb/Vest_fisa_Heavy_Vest_01_1024.png/180px-Vest_fisa_Heavy_Vest_01_1024.png?5fac59",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Vest_fisa_Heavy_Vest_01_1024.png/180px-Vest_fisa_Heavy_Vest_01_1024.png?5fac59",
      "https://readyornot.wiki.gg/images/thumb/Vest_fisa_Heavy_Vest_02_1024.png/180px-Vest_fisa_Heavy_Vest_02_1024.png?44ce23"
    ]
  },
  {
    "id": "armor_fpc_plate_carrier",
    "name": "FPC Plate Carrier",
    "category": "Armor",
    "categoryKey": "armor",
    "description": "A very lightweight and adaptable plate carrier manufactures for the special operations community.",
    "unlockedBy": "Achieving a B on Hide and Seek",
    "unlockType": "rank",
    "mission": "Hide and Seek",
    "image": "https://readyornot.wiki.gg/images/thumb/Vest_fpc_v2_AOR1_1024.png/180px-Vest_fpc_v2_AOR1_1024.png?a0ac20",
    "variants": [
      "AOR1 (Default)",
      "Black",
      "MC",
      "MCB",
      "RG"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Vest_fpc_v2_AOR1_1024.png/180px-Vest_fpc_v2_AOR1_1024.png?a0ac20",
      "https://readyornot.wiki.gg/images/thumb/Vest_fpc_v2_BLK_1024_1024.png/180px-Vest_fpc_v2_BLK_1024_1024.png?5df40a",
      "https://readyornot.wiki.gg/images/thumb/Vest_fpc_v2_MC_1024_1024.png/180px-Vest_fpc_v2_MC_1024_1024.png?47be2a",
      "https://readyornot.wiki.gg/images/thumb/Vest_fpc_v2_MCB_1024_1024.png/180px-Vest_fpc_v2_MCB_1024_1024.png?fedf45",
      "https://readyornot.wiki.gg/images/thumb/Vest_fpc_v2_RG_1024_1024.png/180px-Vest_fpc_v2_RG_1024_1024.png?e1ffde"
    ]
  },
  {
    "id": "armor_jnto_trickster",
    "name": "JNTO Trickster",
    "category": "Armor",
    "categoryKey": "armor",
    "description": "An incredibly low-profile plate carrier with modular insert support, this vest has truly earned its namesake.",
    "unlockedBy": "Achieving a B on Relapse",
    "unlockType": "rank",
    "mission": "Relapse",
    "image": "https://readyornot.wiki.gg/images/thumb/Vest_marshal_slick_1024.png/120px-Vest_marshal_slick_1024.png?d99f87",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Vest_marshal_slick_1024.png/120px-Vest_marshal_slick_1024.png?d99f87"
    ]
  },
  {
    "id": "armor_shaw_concepts_arc_carrier_v2",
    "name": "Shaw Concepts Arc Carrier V2",
    "category": "Armor",
    "categoryKey": "armor",
    "description": "Designed by Shaw Concepts, this vest is an overt combat carrier worn by the Los Suenos Park Tactical Unit, featuring a number of unique modular features that make it ideal for navigation through different environments.",
    "unlockedBy": "Achieving a B on Carriers of the Vine",
    "unlockType": "rank",
    "mission": "Carriers of the Vine",
    "image": "https://readyornot.wiki.gg/images/thumb/Vest_pp_shaw_bk_1024.png/180px-Vest_pp_shaw_bk_1024.png?d5dc2d",
    "variants": [
      "Black (Default)",
      "RG",
      "Tan"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Vest_pp_shaw_bk_1024.png/180px-Vest_pp_shaw_bk_1024.png?d5dc2d",
      "https://readyornot.wiki.gg/images/thumb/Vest_pp_shaw_rg_1024.png/180px-Vest_pp_shaw_rg_1024.png?eeee9e",
      "https://readyornot.wiki.gg/images/thumb/Vest_pp_shaw_tan_1024.png/180px-Vest_pp_shaw_tan_1024.png?c058df"
    ]
  },
  {
    "id": "armor_sly_low_visibility_vest",
    "name": "Sly Low Visibility Vest",
    "category": "Armor",
    "categoryKey": "armor",
    "description": "When the need arises for a low profile, durable & comfortable carrier, Sly's LVV is the go-to.",
    "unlockedBy": "Requires the Home Invasion DLC",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Vest_dlc01_LVV_bk_1024.png/180px-Vest_dlc01_LVV_bk_1024.png?a04646",
    "variants": [
      "Black (default)",
      "Coyote",
      "MC",
      "MCB",
      "RG"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Vest_dlc01_LVV_bk_1024.png/180px-Vest_dlc01_LVV_bk_1024.png?a04646",
      "https://readyornot.wiki.gg/images/thumb/Vest_dlc01_LVV_coyote_1024.png/180px-Vest_dlc01_LVV_coyote_1024.png?2a3a31",
      "https://readyornot.wiki.gg/images/thumb/Vest_dlc01_LVV_mc_1024.png/180px-Vest_dlc01_LVV_mc_1024.png?f48a59",
      "https://readyornot.wiki.gg/images/thumb/Vest_dlc01_LVV_mcb_1024.png/180px-Vest_dlc01_LVV_mcb_1024.png?308522",
      "https://readyornot.wiki.gg/images/thumb/Vest_dlc01_LVV_rg_1024.png/180px-Vest_dlc01_LVV_rg_1024.png?62a0fb"
    ]
  },
  {
    "id": "armor_swat_99_hrm_tactical_vest",
    "name": "Swat '99 HRM Tactical Vest",
    "category": "Armor",
    "categoryKey": "armor",
    "description": "The High Risk Modular Tactical Vest was used in the formative years of the LSPD. It's a relic now, but an iconic one.",
    "unlockedBy": "Complete all main levels in Ready or Not",
    "unlockType": "challenge",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Vest_swat99_vest_01_1024.png/180px-Vest_swat99_vest_01_1024.png?ad10fa",
    "variants": [
      "Black 1 (default)",
      "Black 2",
      "Black 3",
      "RG 1",
      "RG 2",
      "RG 3"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Vest_swat99_vest_01_1024.png/180px-Vest_swat99_vest_01_1024.png?ad10fa",
      "https://readyornot.wiki.gg/images/thumb/Vest_swat99_vest_02_1024.png/180px-Vest_swat99_vest_02_1024.png?7accb4",
      "https://readyornot.wiki.gg/images/thumb/Vest_swat99_vest_03_1024.png/180px-Vest_swat99_vest_03_1024.png?30968f",
      "https://readyornot.wiki.gg/images/thumb/Vest_swat99_vest_01_rg_1024.png/180px-Vest_swat99_vest_01_rg_1024.png?105fa9",
      "https://readyornot.wiki.gg/images/thumb/Vest_swat99_vest_02_rg_1024.png/180px-Vest_swat99_vest_02_rg_1024.png?aecab4",
      "https://readyornot.wiki.gg/images/thumb/Vest_swat99_vest_03_rg_1024.png/180px-Vest_swat99_vest_03_rg_1024.png?235995"
    ]
  },
  {
    "id": "armor_tp_1e_carrier",
    "name": "TP-1E Carrier",
    "category": "Armor",
    "categoryKey": "armor",
    "description": "Produced by Liberty Defense Systems, the TP1E is a lightweight, Kevlar-based vest designed for operators. Popularized in the 1990s era.",
    "unlockedBy": "Requires the Dark Waters DLC",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Vest_dlc02_TPE1_basic_1024.png/180px-Vest_dlc02_TPE1_basic_1024.png?174cb5",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Vest_dlc02_TPE1_basic_1024.png/180px-Vest_dlc02_TPE1_basic_1024.png?174cb5",
      "https://readyornot.wiki.gg/images/thumb/Vest_dlc02_TPE1_Heavy_1024.png/180px-Vest_dlc02_TPE1_Heavy_1024.png?35ae15",
      "https://readyornot.wiki.gg/images/thumb/Vest_dlc02_TPE1_Light_1024.png/180px-Vest_dlc02_TPE1_Light_1024.png?c9653e"
    ]
  },
  {
    "id": "armor_fisa_hpc_vest",
    "name": "FISA HPC Vest",
    "category": "Armor",
    "categoryKey": "armor",
    "description": "",
    "unlockedBy": "Exclusive to Supporter Edition Users",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Vest_fisa_jpc_01_1024.png/180px-Vest_fisa_jpc_01_1024.png?219950",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Vest_fisa_jpc_01_1024.png/180px-Vest_fisa_jpc_01_1024.png?219950",
      "https://readyornot.wiki.gg/images/thumb/Vest_fisa_jpc_02_1024.png/180px-Vest_fisa_jpc_02_1024.png?f356e3",
      "https://readyornot.wiki.gg/images/thumb/Vest_fisa_jpc_03_1024.png/180px-Vest_fisa_jpc_03_1024.png?992adf"
    ]
  },
  {
    "id": "helmet_egress_helmet",
    "name": "Egress Helmet",
    "category": "Helmet",
    "categoryKey": "helmet",
    "description": "A helmet designed by Team Andy, featuring a hybrid composite shell with a III-A ballistic rating.",
    "unlockedBy": "Achieving a B on Rust Belt",
    "unlockType": "rank",
    "mission": "Rust Belt",
    "image": "https://readyornot.wiki.gg/images/thumb/Egress_Helmet_Black.png/180px-Egress_Helmet_Black.png?a7a7c0",
    "variants": [
      "Default",
      "Sand"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Egress_Helmet_Black.png/180px-Egress_Helmet_Black.png?a7a7c0",
      "https://readyornot.wiki.gg/images/thumb/Egress_Helmet_Sand.png/180px-Egress_Helmet_Sand.png?a82d45"
    ]
  },
  {
    "id": "helmet_eli_tec_helmet",
    "name": "ELI-TEC Helmet",
    "category": "Helmet",
    "categoryKey": "helmet",
    "description": "A lightweight yet durable piece of headgear originally designed for extreme sports, now repurposed for modern combat. Its low-profile design offers enhanced protection without sacrificing agility, perfect for fast-paced operations.",
    "unlockedBy": "Requires the Dark Waters DLC",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Dlc02_helmet_EliTec_base_1024_1024.png/180px-Dlc02_helmet_EliTec_base_1024_1024.png?c30d60",
    "variants": [
      "Default",
      "Strobe"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Dlc02_helmet_EliTec_base_1024_1024.png/180px-Dlc02_helmet_EliTec_base_1024_1024.png?c30d60",
      "https://readyornot.wiki.gg/images/thumb/Dlc02_helmet_EliTec_strobe_1024_1024.png/180px-Dlc02_helmet_EliTec_strobe_1024_1024.png?240e83"
    ]
  },
  {
    "id": "helmet_ert_carbon_helmet",
    "name": "ERT Carbon Helmet",
    "category": "Helmet",
    "categoryKey": "helmet",
    "description": "A helmet designed for emergency response, useful for protection against falling objects and some small arms rounds. This variant also features a fabric cover.",
    "unlockedBy": "Requires the Home Invasion DLC",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Dlc01_helmet_carbon_covered_blk_1024.png/180px-Dlc01_helmet_carbon_covered_blk_1024.png?9c9a0f",
    "variants": [
      "Default",
      "MC",
      "RG",
      "MCB"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Dlc01_helmet_carbon_covered_blk_1024.png/180px-Dlc01_helmet_carbon_covered_blk_1024.png?9c9a0f",
      "https://readyornot.wiki.gg/images/thumb/Dlc01_helmet_carbon_covered_mc_1024.png/180px-Dlc01_helmet_carbon_covered_mc_1024.png?2963fc",
      "https://readyornot.wiki.gg/images/thumb/Dlc01_helmet_carbon_covered_rg_1024.png/180px-Dlc01_helmet_carbon_covered_rg_1024.png?dd73a1",
      "https://readyornot.wiki.gg/images/thumb/Dlc01_helmet_carbon_covered_MCB_1024.png/180px-Dlc01_helmet_carbon_covered_MCB_1024.png?e10ac5"
    ]
  },
  {
    "id": "helmet_ert_carbon_helmet_carbon_composite",
    "name": "ERT Carbon Helmet (Carbon Composite)",
    "category": "Helmet",
    "categoryKey": "helmet",
    "description": "A helmet designed for emergency response, useful for protection against falling objects and some small arms rounds. This particular variant features a carbon composite outer layer to distribute impact force to the wearer.",
    "unlockedBy": "Default",
    "unlockType": "default",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Dlc01_helmet_carbon_covered_blk_1024.png/180px-Dlc01_helmet_carbon_covered_blk_1024.png?9c9a0f",
    "variants": [
      "Default",
      "RG",
      "MC",
      "MCB"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Dlc01_helmet_carbon_covered_blk_1024.png/180px-Dlc01_helmet_carbon_covered_blk_1024.png?9c9a0f",
      "https://readyornot.wiki.gg/images/thumb/Dlc01_helmet_carbon_covered_rg_1024.png/180px-Dlc01_helmet_carbon_covered_rg_1024.png?dd73a1",
      "https://readyornot.wiki.gg/images/thumb/Dlc01_helmet_carbon_covered_mc_1024.png/180px-Dlc01_helmet_carbon_covered_mc_1024.png?2963fc",
      "https://readyornot.wiki.gg/images/thumb/Dlc01_helmet_carbon_covered_MCB_1024.png/180px-Dlc01_helmet_carbon_covered_MCB_1024.png?e10ac5"
    ]
  },
  {
    "id": "helmet_kaiju_sf_mk_iii_helmet",
    "name": "Kaiju SF MK III Helmet",
    "category": "Helmet",
    "categoryKey": "helmet",
    "description": "Built from III-A ballistic rated aramid, the Special Forces MK Ill helmet features a slim profile and lightweight design.",
    "unlockedBy": "Achieving a B on Valley of the Dolls",
    "unlockType": "rank",
    "mission": "Valley of the Dolls",
    "image": "https://readyornot.wiki.gg/images/thumb/Rapidresponse_helmet_lbh_1024.png/180px-Rapidresponse_helmet_lbh_1024.png?32831a",
    "variants": [
      "Default",
      "MC",
      "RG"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Rapidresponse_helmet_lbh_1024.png/180px-Rapidresponse_helmet_lbh_1024.png?32831a",
      "https://readyornot.wiki.gg/images/thumb/Rapidresponse_helmet_lbh_mc_1024.png/180px-Rapidresponse_helmet_lbh_mc_1024.png?d82553",
      "https://readyornot.wiki.gg/images/thumb/Rapidresponse_helmet_lbh_rg_1024.png/180px-Rapidresponse_helmet_lbh_rg_1024.png?900f68"
    ]
  },
  {
    "id": "helmet_kosoku_caiman_helmet_black",
    "name": "Kosoku Caiman Helmet (black)",
    "category": "Helmet",
    "categoryKey": "helmet",
    "description": "The Caiman is a recent development in the world of head protection: it boasts a lightweight, III-A shell with aggressive, low profile, modular features.",
    "unlockedBy": "Achieving a B on Hide and Seek",
    "unlockType": "rank",
    "mission": "Hide and Seek",
    "image": "https://readyornot.wiki.gg/images/thumb/Dete_helmet_caiman_regular_1024.png/180px-Dete_helmet_caiman_regular_1024.png?8f5988",
    "variants": [
      "Default",
      "Variant 2",
      "Variant 3"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Dete_helmet_caiman_regular_1024.png/180px-Dete_helmet_caiman_regular_1024.png?8f5988",
      "https://readyornot.wiki.gg/images/thumb/Dete_helmet_caiman_uparmored_1024.png/180px-Dete_helmet_caiman_uparmored_1024.png?35ef6e",
      "https://readyornot.wiki.gg/images/thumb/Dete_helmet_caiman_bump_1024.png/180px-Dete_helmet_caiman_bump_1024.png?84ab9c"
    ]
  },
  {
    "id": "helmet_kosoku_caiman_helmet_gray",
    "name": "Kosoku Caiman Helmet (gray)",
    "category": "Helmet",
    "categoryKey": "helmet",
    "description": "The Caiman is a recent development in the world of head protection: it boasts a lightweight, III-A shell with aggressive, low profile, modular features. This helmet is coated in a grey colour for urban operations.",
    "unlockedBy": "Achieving a B on Relapse",
    "unlockType": "rank",
    "mission": "Relapse",
    "image": "https://readyornot.wiki.gg/images/thumb/Dete_helmet_caiman_regular_white_1024.png/180px-Dete_helmet_caiman_regular_white_1024.png?6619b6",
    "variants": [
      "Default",
      "Variant 2",
      "Variant 3"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Dete_helmet_caiman_regular_white_1024.png/180px-Dete_helmet_caiman_regular_white_1024.png?6619b6",
      "https://readyornot.wiki.gg/images/thumb/Dete_helmet_caiman_uparmored_white_1024.png/180px-Dete_helmet_caiman_uparmored_white_1024.png?e2caa5",
      "https://readyornot.wiki.gg/images/thumb/Dete_helmet_caiman_bump_white_1024.png/180px-Dete_helmet_caiman_bump_white_1024.png?c18f11"
    ]
  },
  {
    "id": "helmet_mich_ballistic_helmet_swat_99",
    "name": "Mich Ballistic Helmet (SWAT 99)",
    "category": "Helmet",
    "categoryKey": "helmet",
    "description": "Designed in 1997, the MICH Ballistic Helmet provides full coverage protection with support for integrated communications.",
    "unlockedBy": "Complete all main levels in Ready or Not",
    "unlockType": "challenge",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Swat99_helmet_pasgt_1024.png/180px-Swat99_helmet_pasgt_1024.png?a20009",
    "variants": [
      "Default",
      "OD"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Swat99_helmet_pasgt_1024.png/180px-Swat99_helmet_pasgt_1024.png?a20009",
      "https://readyornot.wiki.gg/images/thumb/Swat99_helmet_pasgt_od_1024.png/180px-Swat99_helmet_pasgt_od_1024.png?b3e174"
    ]
  },
  {
    "id": "helmet_opcr_fast_le_high_cut_helmet",
    "name": "OPCR FAST LE High Cut Helmet",
    "category": "Helmet",
    "categoryKey": "helmet",
    "description": "Designed by Operational Protections California Republic, the FAST LE helmet features a high-cut profile comprised of III-A Aramid.",
    "unlockedBy": "Default",
    "unlockType": "default",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Swat_helmet_fast_01_1024.png/120px-Swat_helmet_fast_01_1024.png?67e8c2",
    "variants": [
      "Default OD 1",
      "OD 2",
      "OD 3",
      "OD 4",
      "Black 1",
      "Black 2",
      "Black 3",
      "Black 4",
      "MC 1",
      "MC 2",
      "MC 3",
      "MC 4"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Swat_helmet_fast_01_1024.png/120px-Swat_helmet_fast_01_1024.png?67e8c2",
      "https://readyornot.wiki.gg/images/thumb/Swat_helmet_fast_02_OD_1024.png/120px-Swat_helmet_fast_02_OD_1024.png?fa0113",
      "https://readyornot.wiki.gg/images/thumb/Swat_helmet_fast_03_OD_1024.png/120px-Swat_helmet_fast_03_OD_1024.png?69fa79",
      "https://readyornot.wiki.gg/images/thumb/Swat_helmet_fast_04_OD_1024.png/120px-Swat_helmet_fast_04_OD_1024.png?f13931",
      "https://readyornot.wiki.gg/images/thumb/Swat_helmet_fast_01_black_1024.png/120px-Swat_helmet_fast_01_black_1024.png?b1e65d",
      "https://readyornot.wiki.gg/images/thumb/Swat_helmet_fast_02_black_1024.png/120px-Swat_helmet_fast_02_black_1024.png?10293a",
      "https://readyornot.wiki.gg/images/thumb/Swat_helmet_fast_03_black_1024.png/120px-Swat_helmet_fast_03_black_1024.png?2d3510",
      "https://readyornot.wiki.gg/images/thumb/Swat_helmet_fast_04_black_1024.png/120px-Swat_helmet_fast_04_black_1024.png?73e775",
      "https://readyornot.wiki.gg/images/thumb/Swat_helmet_fast_01_mc_1024.png/120px-Swat_helmet_fast_01_mc_1024.png?9348d2",
      "https://readyornot.wiki.gg/images/thumb/Swat_helmet_fast_02_mc_1024.png/120px-Swat_helmet_fast_02_mc_1024.png?332678",
      "https://readyornot.wiki.gg/images/thumb/Swat_helmet_fast_03_mc_1024.png/120px-Swat_helmet_fast_03_mc_1024.png?bd4a35",
      "https://readyornot.wiki.gg/images/thumb/Swat_helmet_fast_04_mc_1024.png/120px-Swat_helmet_fast_04_mc_1024.png?63ba16"
    ]
  },
  {
    "id": "helmet_sallet_t5x_helmet",
    "name": "Sallet T5X Helmet",
    "category": "Helmet",
    "categoryKey": "helmet",
    "description": "A high-performance ballistic helmet crafted for demanding tactical operations, the Sallet T5X combines lightweight protection with advanced modularity.",
    "unlockedBy": "Requires the Dark Waters DLC",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Dlc02_Helmet_ATLAS_TC500_BLK_1024.png/180px-Dlc02_Helmet_ATLAS_TC500_BLK_1024.png?246a02",
    "variants": [
      "Default Black",
      "OD",
      "Tan"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Dlc02_Helmet_ATLAS_TC500_BLK_1024.png/180px-Dlc02_Helmet_ATLAS_TC500_BLK_1024.png?246a02",
      "https://readyornot.wiki.gg/images/thumb/Dlc02_Helmet_ATLAS_TC500_OD_1024.png/180px-Dlc02_Helmet_ATLAS_TC500_OD_1024.png?33abaf",
      "https://readyornot.wiki.gg/images/thumb/Dlc02_Helmet_ATLAS_TC500_TAN_1024.png/180px-Dlc02_Helmet_ATLAS_TC500_TAN_1024.png?1da4db"
    ]
  },
  {
    "id": "helmet_sly_aeroframe_helmet",
    "name": "SLY AeroFrame Helmet",
    "category": "Helmet",
    "categoryKey": "helmet",
    "description": "",
    "unlockedBy": "Exclusive to Supporter Edition Users",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Fisa_helmet_airframe_1024.png/180px-Fisa_helmet_airframe_1024.png?aadf71",
    "variants": [
      "Default",
      "Tan"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Fisa_helmet_airframe_1024.png/180px-Fisa_helmet_airframe_1024.png?aadf71",
      "https://readyornot.wiki.gg/images/thumb/Fisa_helmet_airframe_var2_1024.png/180px-Fisa_helmet_airframe_var2_1024.png?defea1"
    ]
  },
  {
    "id": "tattoo_none",
    "name": "None",
    "category": "Tattoo",
    "categoryKey": "tattoo",
    "description": "",
    "unlockedBy": "Default",
    "unlockType": "default",
    "mission": "",
    "image": "",
    "variants": [],
    "images": []
  },
  {
    "id": "tattoo_beauty_and_ferocity",
    "name": "Beauty and Ferocity",
    "category": "Tattoo",
    "categoryKey": "tattoo",
    "description": "Classic-style stick-and-poke tattoo on either appendage. Earned by understanding the brevity required for CQB work.",
    "unlockedBy": "Complete all main Ready or Not levels",
    "unlockType": "challenge",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Beauty_and_Ferocity.png/80px-Beauty_and_Ferocity.png?43aeec",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Beauty_and_Ferocity.png/80px-Beauty_and_Ferocity.png?43aeec"
    ]
  },
  {
    "id": "tattoo_carrier",
    "name": "Carrier",
    "category": "Tattoo",
    "categoryKey": "tattoo",
    "description": "A charming Interplay of twirling flowers and coiling vines.",
    "unlockedBy": "Achieving an S on Carriers of the Vine",
    "unlockType": "rank",
    "mission": "Carriers of the Vine",
    "image": "https://readyornot.wiki.gg/images/thumb/Carrier.png/80px-Carrier.png?6a5b3e",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Carrier.png/80px-Carrier.png?6a5b3e"
    ]
  },
  {
    "id": "tattoo_devil",
    "name": "Devil",
    "category": "Tattoo",
    "categoryKey": "tattoo",
    "description": "\"What will it profit a man if he gains the whole world, yet forfeits his soul?\" In choosing isolation over grace, the soul gains its final wish: total autonomy. Only then does if face the truth; alone, nothing but the echo of its refusal.",
    "unlockedBy": "Requires the Boiling Point DLC",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Tattoo_dlc04_devil_1024.png/80px-Tattoo_dlc04_devil_1024.png?94328f",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Tattoo_dlc04_devil_1024.png/80px-Tattoo_dlc04_devil_1024.png?94328f"
    ]
  },
  {
    "id": "tattoo_dragon_s_brand",
    "name": "Dragon's Brand",
    "category": "Tattoo",
    "categoryKey": "tattoo",
    "description": "Dragons are among the oldest mythical creatures in nearly every culture with diverse meanings. Chaos in the West, guardians in the East. Wearing one marks you as a figure to revere, fear, and never test.",
    "unlockedBy": "Requires the Boiling Point DLC",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Tattoo_dlc04_tower_1024.png/80px-Tattoo_dlc04_tower_1024.png?bfadd4",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Tattoo_dlc04_tower_1024.png/80px-Tattoo_dlc04_tower_1024.png?bfadd4"
    ]
  },
  {
    "id": "tattoo_duality",
    "name": "Duality",
    "category": "Tattoo",
    "categoryKey": "tattoo",
    "description": "This mark shows order and chaos shape man; knowing one invites the other. It binds you to accept irreconcilable opposites and see yourself in them.",
    "unlockedBy": "Requires the Boiling Point DLC",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Tattoo_dlc04_Duality_1024.png/80px-Tattoo_dlc04_Duality_1024.png?8cda53",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Tattoo_dlc04_Duality_1024.png/80px-Tattoo_dlc04_Duality_1024.png?8cda53"
    ]
  },
  {
    "id": "tattoo_fan_service",
    "name": "Fan Service",
    "category": "Tattoo",
    "categoryKey": "tattoo",
    "description": "Why be just another weeaboo amongst the crowd? A true otaku lays their skin on the line for their favorite Shinigami characters! You can almost feel your ki charging...",
    "unlockedBy": "Achieving an S on 23 Megabytes a Second",
    "unlockType": "rank",
    "mission": "23 Megabytes a Second",
    "image": "https://readyornot.wiki.gg/images/thumb/Fan_Service.png/80px-Fan_Service.png?8f46c3",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Fan_Service.png/80px-Fan_Service.png?8f46c3"
    ]
  },
  {
    "id": "tattoo_florist",
    "name": "Florist",
    "category": "Tattoo",
    "categoryKey": "tattoo",
    "description": "The florist, a bright floral design, reminds us that no matter how bleak things may seem, brighter days will always bloom again.",
    "unlockedBy": "Requires the Home Invasion DLC",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Florist.png/80px-Florist.png?2b4829",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Florist.png/80px-Florist.png?2b4829"
    ]
  },
  {
    "id": "tattoo_forgotten",
    "name": "Forgotten",
    "category": "Tattoo",
    "categoryKey": "tattoo",
    "description": "\"I longed for home, a sanctuary, a place of respite from the horrors I had witnessed. My perception was a na\u00efve illusion.\"",
    "unlockedBy": "Achieving an S on Sins of the Father",
    "unlockType": "rank",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Forgotten.png/80px-Forgotten.png?a7065b",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Forgotten.png/80px-Forgotten.png?a7065b"
    ]
  },
  {
    "id": "tattoo_glory",
    "name": "Glory",
    "category": "Tattoo",
    "categoryKey": "tattoo",
    "description": "It's your sworn duty to protect those who live under the flag. No matter the cost.",
    "unlockedBy": "Achieving an S on Ides of March",
    "unlockType": "rank",
    "mission": "Ides of March",
    "image": "https://readyornot.wiki.gg/images/thumb/Glory.png/80px-Glory.png?3422f7",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Glory.png/80px-Glory.png?3422f7"
    ]
  },
  {
    "id": "tattoo_going_for_gold",
    "name": "Going For Gold",
    "category": "Tattoo",
    "categoryKey": "tattoo",
    "description": "An oil well drill plunging into the depths of foreign soil. It's a subtle yet powerful piece, inviting contemplation on the intricate dynamics shaping the world.",
    "unlockedBy": "Achieving an S on Neon Tomb",
    "unlockType": "rank",
    "mission": "Neon Tomb",
    "image": "https://readyornot.wiki.gg/images/thumb/Going_For_Gold.png/80px-Going_For_Gold.png?b1aa73",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Going_For_Gold.png/80px-Going_For_Gold.png?b1aa73"
    ]
  },
  {
    "id": "tattoo_great_seal",
    "name": "Great Seal",
    "category": "Tattoo",
    "categoryKey": "tattoo",
    "description": "Someone has their eye on you, a lifelong realization shourded by a protective veil in your mind. Beware of delving too deep into the unknown, it will expose the haunting reality you're not prepared to face.",
    "unlockedBy": "Achieving an S on A Lethal Obsession",
    "unlockType": "rank",
    "mission": "A Lethal Obsession",
    "image": "https://readyornot.wiki.gg/images/thumb/Great_Seal.png/80px-Great_Seal.png?cc869b",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Great_Seal.png/80px-Great_Seal.png?cc869b"
    ]
  },
  {
    "id": "tattoo_half_machine",
    "name": "Half Machine",
    "category": "Tattoo",
    "categoryKey": "tattoo",
    "description": "Two sleeves, one partially complete, splitting and tearing flesh to reveal your inner workings.",
    "unlockedBy": "Achieving an S on Buy Cheap, Buy Twice",
    "unlockType": "rank",
    "mission": "Buy Cheap, Buy Twice",
    "image": "https://readyornot.wiki.gg/images/thumb/Half_Machine.png/80px-Half_Machine.png?c85977",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Half_Machine.png/80px-Half_Machine.png?c85977"
    ]
  },
  {
    "id": "tattoo_hatching",
    "name": "Hatching",
    "category": "Tattoo",
    "categoryKey": "tattoo",
    "description": "\"My vision is plagued by their presence, infesting every crevice. Their spider-like manifestations lurk within my surroundings, their spiny legs protrude from haired carapaces. They seamlessly blend with everything I see: homes, trees, and even the food I consume. They create a twisted realm from which I yearn to escape.\"",
    "unlockedBy": "Achieving an S on Twisted Nerve",
    "unlockType": "rank",
    "mission": "Twisted Nerve",
    "image": "https://readyornot.wiki.gg/images/thumb/Hatching.png/80px-Hatching.png?db3d82",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Hatching.png/80px-Hatching.png?db3d82"
    ]
  },
  {
    "id": "tattoo_homage",
    "name": "Homage",
    "category": "Tattoo",
    "categoryKey": "tattoo",
    "description": "A comic-book-panel styled homage to the city of Los Suenos, featuring iconic buildings and landmarks from the region.",
    "unlockedBy": "Achieving an S on Ends of the Earth",
    "unlockType": "rank",
    "mission": "Ends of the Earth",
    "image": "https://readyornot.wiki.gg/images/thumb/Homage.png/80px-Homage.png?776216",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Homage.png/80px-Homage.png?776216"
    ]
  },
  {
    "id": "tattoo_in_memoriam",
    "name": "In Memoriam",
    "category": "Tattoo",
    "categoryKey": "tattoo",
    "description": "Maybe you've finally brought justice to true evil within the city: once and for all. But let's be honest... you haven't changed a thing.",
    "unlockedBy": "Achieving an S on Valley of the Dolls",
    "unlockType": "rank",
    "mission": "Valley of the Dolls",
    "image": "https://readyornot.wiki.gg/images/thumb/In_Memoriam.png/80px-In_Memoriam.png?78e93e",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/In_Memoriam.png/80px-In_Memoriam.png?78e93e"
    ]
  },
  {
    "id": "tattoo_lady_liberty",
    "name": "Lady Liberty",
    "category": "Tattoo",
    "categoryKey": "tattoo",
    "description": "Stick-and-poke tattoo featuring a woman donning an aureole, a homage to a once-great nation.",
    "unlockedBy": "Exclusive for Ready or Not Supporter Edition Owners",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Lady_Liberty.png/80px-Lady_Liberty.png?bd73bc",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Lady_Liberty.png/80px-Lady_Liberty.png?bd73bc"
    ]
  },
  {
    "id": "tattoo_lost_at_sea",
    "name": "Lost At Sea",
    "category": "Tattoo",
    "categoryKey": "tattoo",
    "description": "An old ship setting off to sea on a moonlit night. The raging storm paints an emblematic picture of things to come.",
    "unlockedBy": "Achieving an S on Hide and Seek",
    "unlockType": "rank",
    "mission": "Hide and Seek",
    "image": "https://readyornot.wiki.gg/images/thumb/Lost_At_Sea.png/80px-Lost_At_Sea.png?4e88f3",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Lost_At_Sea.png/80px-Lost_At_Sea.png?4e88f3"
    ]
  },
  {
    "id": "tattoo_memento",
    "name": "Memento",
    "category": "Tattoo",
    "categoryKey": "tattoo",
    "description": "Life is hard and cruel, and the scattered images of Memento are a visual reminder that very little separates life and death. They commit to the fact that there is darkness and beauty found in both.",
    "unlockedBy": "Requires the Home Invasion DLC",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Memento.png/80px-Memento.png?892b62",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Memento.png/80px-Memento.png?892b62"
    ]
  },
  {
    "id": "tattoo_money_talks",
    "name": "Money Talks",
    "category": "Tattoo",
    "categoryKey": "tattoo",
    "description": "A masterpiece inscribed upon the officer's forearm shortly after the 4U Gas Incident, a tale now woven in ink, beckons curios minds to decipher its secrets.",
    "unlockedBy": "Achieving an S on Thank You, Come Again",
    "unlockType": "rank",
    "mission": "Thank You, Come Again",
    "image": "https://readyornot.wiki.gg/images/thumb/Money_Talks.png/80px-Money_Talks.png?20eece",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Money_Talks.png/80px-Money_Talks.png?20eece"
    ]
  },
  {
    "id": "tattoo_northbound_star",
    "name": "Northbound Star",
    "category": "Tattoo",
    "categoryKey": "tattoo",
    "description": "A celestial rendering, looking down on you and bearing a large grin.",
    "unlockedBy": "Achieving an S on The Spider",
    "unlockType": "rank",
    "mission": "The Spider",
    "image": "https://readyornot.wiki.gg/images/thumb/Northbound_Star.png/80px-Northbound_Star.png?c7bf87",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Northbound_Star.png/80px-Northbound_Star.png?c7bf87"
    ]
  },
  {
    "id": "tattoo_oath",
    "name": "Oath",
    "category": "Tattoo",
    "categoryKey": "tattoo",
    "description": "A woman gracefully positioned above Aesculapius' staff, intertwined with snakes. The message offers a powerful convergence of healing, protection, and valor, reminding us of the extraordinary individuals who safeguard lives amidst chaos.",
    "unlockedBy": "Achieving an S on Relapse",
    "unlockType": "rank",
    "mission": "Relapse",
    "image": "https://readyornot.wiki.gg/images/thumb/Oath.png/80px-Oath.png?9ebc3b",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Oath.png/80px-Oath.png?9ebc3b"
    ]
  },
  {
    "id": "tattoo_oil_veil",
    "name": "Oil Veil",
    "category": "Tattoo",
    "categoryKey": "tattoo",
    "description": "Blood runs thicker then oil, as it spills upon the body's open sea of flesh this tattoo represents dominance in industrial terrains. It's hypnotic curling shapes in pitch-black darkness look surreal to the eye. The bonding of liquids embodies adaptability & strength under pressure. Best suited for operators mastering their control over volatile, machine-laden lands above water.",
    "unlockedBy": "Requires the Dark Waters DLC",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Oil_Veil.png/80px-Oil_Veil.png?fa288d",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Oil_Veil.png/80px-Oil_Veil.png?fa288d"
    ]
  },
  {
    "id": "tattoo_outlaws_gambit",
    "name": "Outlaws Gambit",
    "category": "Tattoo",
    "categoryKey": "tattoo",
    "description": "A roll of the dice, a spin of the wheel, the river turns. Hit. Lady luck seems to favor you for how long you've survived.",
    "unlockedBy": "Requires the Boiling Point DLC",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Tattoo_dlc04_bank_1024.png/80px-Tattoo_dlc04_bank_1024.png?e15c75",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Tattoo_dlc04_bank_1024.png/80px-Tattoo_dlc04_bank_1024.png?e15c75"
    ]
  },
  {
    "id": "tattoo_protector_s_mark",
    "name": "Protector's Mark",
    "category": "Tattoo",
    "categoryKey": "tattoo",
    "description": "No angel abandons heaven to become human; that descent is one-way, sealed by justice. As you will not forfeit your duty, nor your badge.",
    "unlockedBy": "Requires the Boiling Point DLC",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Tattoo_dlc04_free_1024.png/80px-Tattoo_dlc04_free_1024.png?451030",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Tattoo_dlc04_free_1024.png/80px-Tattoo_dlc04_free_1024.png?451030"
    ]
  },
  {
    "id": "tattoo_restrained",
    "name": "Restrained",
    "category": "Tattoo",
    "categoryKey": "tattoo",
    "description": "A bold and striking tattoo, this is a tattoo that has many meanings depending on where on the body the tattoo sits and where the chain's point of convergence rests.",
    "unlockedBy": "Requires the Home Invasion DLC",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Restrained.png/80px-Restrained.png?457de4",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Restrained.png/80px-Restrained.png?457de4"
    ]
  },
  {
    "id": "tattoo_sunset_memory",
    "name": "Sunset Memory",
    "category": "Tattoo",
    "categoryKey": "tattoo",
    "description": "A sunset burns through the eye of the La Costa Park Ferris wheel. By proudly wearing this sleeve, a sense of yearning arises for the glory days to come back around, not just for the Pier, but for the city.",
    "unlockedBy": "Requires the Boiling Point DLC",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Tattoo_dlc04_pier_1024.png/80px-Tattoo_dlc04_pier_1024.png?c6c714",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Tattoo_dlc04_pier_1024.png/80px-Tattoo_dlc04_pier_1024.png?c6c714"
    ]
  },
  {
    "id": "tattoo_synthetic",
    "name": "Synthetic",
    "category": "Tattoo",
    "categoryKey": "tattoo",
    "description": "A weave of circuitry along the forearm. You are hard-wired to fulfil purpose, and will be used until deemed obsolete.",
    "unlockedBy": "Achieving an S on Sinuous Trail",
    "unlockType": "rank",
    "mission": "Sinuous Trail",
    "image": "https://readyornot.wiki.gg/images/thumb/Synthetic.png/80px-Synthetic.png?27d963",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Synthetic.png/80px-Synthetic.png?27d963"
    ]
  },
  {
    "id": "tattoo_tentacle_s_embrace",
    "name": "Tentacle's Embrace",
    "category": "Tattoo",
    "categoryKey": "tattoo",
    "description": "Twisting tentacles as dark as the ink it spews wrap around your forearm. Cephalopod's such as the Octopus use Stealth, precise control & the ability to adapt to their environment, even in confined spaces. Perfect for the operative who engages in CQC to dominate any hostile environment. No matter how tight the squeeze.",
    "unlockedBy": "Requires the Dark Waters DLC",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Tentacle%27s_Embrace.png/80px-Tentacle%27s_Embrace.png?100c55",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Tentacle%27s_Embrace.png/80px-Tentacle%27s_Embrace.png?100c55"
    ]
  },
  {
    "id": "tattoo_tiki_fury",
    "name": "Tiki Fury",
    "category": "Tattoo",
    "categoryKey": "tattoo",
    "description": "'Kia t\u016bpato ki te mana o te whenua.' The Tiki is the first man, borne from the land with a wild & untamed spirit. That tattoo's traditional vibrant toned face embodies resilience and mysticism, granting a fiery will to those who can withstand intense encounters & unexpected challenges in exotic, rugged landscapes.",
    "unlockedBy": "Requires the Dark Waters DLC",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Tiki_Fury.png/80px-Tiki_Fury.png?b2b16d",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Tiki_Fury.png/80px-Tiki_Fury.png?b2b16d"
    ]
  },
  {
    "id": "tattoo_time_s_up",
    "name": "Time's Up",
    "category": "Tattoo",
    "categoryKey": "tattoo",
    "description": "\"Everything is crumbling, and our options are dwindling. We can only watch helplessly as chaos unfolds. Maybe whatever comes after us will manage better then we ever could.\"",
    "unlockedBy": "Achieving an S on Elephant",
    "unlockType": "rank",
    "mission": "Elephant",
    "image": "https://readyornot.wiki.gg/images/thumb/Time%27s_Up.png/80px-Time%27s_Up.png?6e50dc",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Time%27s_Up.png/80px-Time%27s_Up.png?6e50dc"
    ]
  },
  {
    "id": "tattoo_to_bear_witness",
    "name": "To Bear Witness",
    "category": "Tattoo",
    "categoryKey": "tattoo",
    "description": "An ominous and foreboding image, the four-eyed tower was designed to symbolize protection, perception, and wisdom combined beneath the overarching eye of law and order.",
    "unlockedBy": "Requires the Home Invasion DLC",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/To_Bear_Witness.png/80px-To_Bear_Witness.png?905cd2",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/To_Bear_Witness.png/80px-To_Bear_Witness.png?905cd2"
    ]
  },
  {
    "id": "tattoo_utilitarian",
    "name": "Utilitarian",
    "category": "Tattoo",
    "categoryKey": "tattoo",
    "description": "On the underside of the wrist, the officer's blood type has been printed.",
    "unlockedBy": "Exclusive for Ready or Not Supporter Edition Owners",
    "unlockType": "dlc",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Utilitarian.png/80px-Utilitarian.png?cbf3b8",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Utilitarian.png/80px-Utilitarian.png?cbf3b8"
    ]
  },
  {
    "id": "tattoo_via_delarosa",
    "name": "Via Delarosa",
    "category": "Tattoo",
    "categoryKey": "tattoo",
    "description": "The path taken to crucifixion is one that you, like everyone else, traverse in one form or another. It represents the imminent chaos of life, the end of the road, and the final destination that awaits.",
    "unlockedBy": "Achieving an S on Rust Belt",
    "unlockType": "rank",
    "mission": "Rust Belt",
    "image": "https://readyornot.wiki.gg/images/thumb/Via_Delarosa.png/80px-Via_Delarosa.png?497132",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Via_Delarosa.png/80px-Via_Delarosa.png?497132"
    ]
  },
  {
    "id": "tattoo_you_ve_got_mail",
    "name": "You've Got Mail",
    "category": "Tattoo",
    "categoryKey": "tattoo",
    "description": "One ponders the days of star navigation, where messages traversed vast distance over months or even years. Countless messages have vanished into the annals of time, swallowed by the ocean's depths, led astray by wrong turns, or swept away by unforgiving weather.",
    "unlockedBy": "Achieving an S on Greased Palms",
    "unlockType": "rank",
    "mission": "Greased Palms",
    "image": "https://readyornot.wiki.gg/images/thumb/You%27ve_Got_Mail.png/80px-You%27ve_Got_Mail.png?2cc1fd",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/You%27ve_Got_Mail.png/80px-You%27ve_Got_Mail.png?2cc1fd"
    ]
  },
  {
    "id": "eyewear_none",
    "name": "None",
    "category": "Eyewear",
    "categoryKey": "eyewear",
    "description": "",
    "unlockedBy": "Default",
    "unlockType": "default",
    "mission": "",
    "image": "",
    "variants": [],
    "images": []
  },
  {
    "id": "eyewear_prismatic_glasses",
    "name": "Prismatic Glasses",
    "category": "Eyewear",
    "categoryKey": "eyewear",
    "description": "A set of polarized sunset-coloured lenses, great for fishing and great for style when kicking in doors.",
    "unlockedBy": "Achieving a B on Buy Cheap, Buy Twice",
    "unlockType": "rank",
    "mission": "Buy Cheap, Buy Twice",
    "image": "https://readyornot.wiki.gg/images/thumb/Eyewear_flak_1024.png/120px-Eyewear_flak_1024.png?d4b686",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Eyewear_flak_1024.png/120px-Eyewear_flak_1024.png?d4b686"
    ]
  },
  {
    "id": "eyewear_rangemaster_glasses",
    "name": "Rangemaster Glasses",
    "category": "Eyewear",
    "categoryKey": "eyewear",
    "description": "A pair of traditional OakTex Rangemasters, ideal for eye protection when out on call.",
    "unlockedBy": "Default",
    "unlockType": "default",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Eyewear_swat_glasses_1024.png/120px-Eyewear_swat_glasses_1024.png?afd759",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Eyewear_swat_glasses_1024.png/120px-Eyewear_swat_glasses_1024.png?afd759"
    ]
  },
  {
    "id": "eyewear_round_spectacles",
    "name": "Round Spectacles",
    "category": "Eyewear",
    "categoryKey": "eyewear",
    "description": "Not one to take anything too seriously? These are for you.",
    "unlockedBy": "Achieving an S on Ides of March",
    "unlockType": "rank",
    "mission": "Ides of March",
    "image": "https://readyornot.wiki.gg/images/thumb/Eyewear_specs_1024.png/120px-Eyewear_specs_1024.png?56ca91",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Eyewear_specs_1024.png/120px-Eyewear_specs_1024.png?56ca91"
    ]
  },
  {
    "id": "eyewear_usia_observer_glasses",
    "name": "USIA Observer Glasses",
    "category": "Eyewear",
    "categoryKey": "eyewear",
    "description": "Tactical glasses with a gold-tinted lens ideal for countering invasive blue light.",
    "unlockedBy": "Achieving a C on Hide and Seek",
    "unlockType": "rank",
    "mission": "Hide and Seek",
    "image": "https://readyornot.wiki.gg/images/thumb/Eyewear_swat_glasses_gold_1024.png/120px-Eyewear_swat_glasses_gold_1024.png?644b77",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Eyewear_swat_glasses_gold_1024.png/120px-Eyewear_swat_glasses_gold_1024.png?644b77"
    ]
  },
  {
    "id": "eyewear_wrap_around_glasses",
    "name": "Wrap Around Glasses",
    "category": "Eyewear",
    "categoryKey": "eyewear",
    "description": "Overpriced designer glasses, but stylish. Offers little protection.",
    "unlockedBy": "Achieving an S on The Spider",
    "unlockType": "rank",
    "mission": "The Spider",
    "image": "https://readyornot.wiki.gg/images/thumb/Eyewear_bayrans_1024.png/120px-Eyewear_bayrans_1024.png?eb8032",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Eyewear_bayrans_1024.png/120px-Eyewear_bayrans_1024.png?eb8032"
    ]
  },
  {
    "id": "eyewear_x_frame_glasses",
    "name": "X-Frame Glasses",
    "category": "Eyewear",
    "categoryKey": "eyewear",
    "description": "A pair of X-Frame glasses, offering unparalleled protection when worn.",
    "unlockedBy": "Achieving a C on Relapse",
    "unlockType": "rank",
    "mission": "Relapse",
    "image": "https://readyornot.wiki.gg/images/thumb/Eyewear_oframe_clear_1024.png/120px-Eyewear_oframe_clear_1024.png?d9f3b0",
    "variants": [
      "Default",
      "Dark",
      "Wine",
      "Tan Clear",
      "Tan Dark",
      "Tan Wine"
    ],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Eyewear_oframe_clear_1024.png/120px-Eyewear_oframe_clear_1024.png?d9f3b0",
      "https://readyornot.wiki.gg/images/thumb/Eyewear_oframe_dark_1024.png/120px-Eyewear_oframe_dark_1024.png?a7a4ea",
      "https://readyornot.wiki.gg/images/thumb/Eyewear_oframe_wine_1024.png/120px-Eyewear_oframe_wine_1024.png?eb11f9",
      "https://readyornot.wiki.gg/images/thumb/Eyewear_oframe_tanclear_1024.png/120px-Eyewear_oframe_tanclear_1024.png?f0c207",
      "https://readyornot.wiki.gg/images/thumb/Eyewear_oframe_tandark_1024.png/120px-Eyewear_oframe_tandark_1024.png?5af027",
      "https://readyornot.wiki.gg/images/thumb/Eyewear_oframe_tanwine_1024.png/120px-Eyewear_oframe_tanwine_1024.png?a79e81"
    ]
  },
  {
    "id": "watch_none",
    "name": "None",
    "category": "Watch",
    "categoryKey": "watch",
    "description": "",
    "unlockedBy": "Default",
    "unlockType": "default",
    "mission": "",
    "image": "",
    "variants": [],
    "images": []
  },
  {
    "id": "watch_broken_cuff",
    "name": "Broken Cuff",
    "category": "Watch",
    "categoryKey": "watch",
    "description": "The steel teeth of these handcuffs bite into your wrist, its weight feels heavier than the badge, the clasps around the wrists embodying a lack of restraint & choice. Surrendering to the chaos you yearn for, but forever a captive shaped by their will.",
    "unlockedBy": "While playing A New America, in Commander Mode, interact with the dropped detonator after arresting the triggerman \"Flower Head\" to trigger the alternate \"prison\" ending",
    "unlockType": "challenge",
    "mission": "A New America",
    "image": "https://readyornot.wiki.gg/images/thumb/Dlc04_watch_handcuff_1024.png/80px-Dlc04_watch_handcuff_1024.png?a75550",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Dlc04_watch_handcuff_1024.png/80px-Dlc04_watch_handcuff_1024.png?a75550"
    ]
  },
  {
    "id": "watch_copper_wedding_wristband",
    "name": "Copper Wedding Wristband",
    "category": "Watch",
    "categoryKey": "watch",
    "description": "A copper wristband, commemorating a wedding with a date inscribed on the inside.",
    "unlockedBy": "Achieving an A+ grade on The Spider",
    "unlockType": "rank",
    "mission": "The Spider",
    "image": "https://readyornot.wiki.gg/images/thumb/Copper_Wedding_Wristband.png/80px-Copper_Wedding_Wristband.png?4fdd65",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Copper_Wedding_Wristband.png/80px-Copper_Wedding_Wristband.png?4fdd65"
    ]
  },
  {
    "id": "watch_developer_s_ruined_watch",
    "name": "Developer's Ruined Watch",
    "category": "Watch",
    "categoryKey": "watch",
    "description": "1.00 Carat diamonds coating a very expensive Swiss watch. Ruined by it, some might argue. Complete the game in Ironman Mode without dying and losing any officers in order to get this watch.",
    "unlockedBy": "Complete Ready or Not permadeath Mode without dying and without losing a single officer.",
    "unlockType": "challenge",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Developer%27s_Ruined_Watch.png/80px-Developer%27s_Ruined_Watch.png?ca92a3",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Developer%27s_Ruined_Watch.png/80px-Developer%27s_Ruined_Watch.png?ca92a3"
    ]
  },
  {
    "id": "watch_diver_s_compass",
    "name": "Diver's Compass",
    "category": "Watch",
    "categoryKey": "watch",
    "description": "A reliable and precise diver's compass designed for LSPD SAR, ensures accurate underwater navigation during critical search and rescue operations.",
    "unlockedBy": "Achieving an S grade on Hide and Seek",
    "unlockType": "rank",
    "mission": "Hide and Seek",
    "image": "https://readyornot.wiki.gg/images/thumb/Diver%27s_Compass.png/80px-Diver%27s_Compass.png?65c15e",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Diver%27s_Compass.png/80px-Diver%27s_Compass.png?65c15e"
    ]
  },
  {
    "id": "watch_explorer_s_companion",
    "name": "Explorer's Companion",
    "category": "Watch",
    "categoryKey": "watch",
    "description": "Discover the Explorer's Companion - a versatile and durable automatic watch equipped with a compass to help you conquer any terrain.",
    "unlockedBy": "Achieving a B grade on Greased Palms",
    "unlockType": "rank",
    "mission": "Greased Palms",
    "image": "https://readyornot.wiki.gg/images/thumb/Explorer%27s_Companion.png/80px-Explorer%27s_Companion.png?fdcd6d",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Explorer%27s_Companion.png/80px-Explorer%27s_Companion.png?fdcd6d"
    ]
  },
  {
    "id": "watch_fallen_officer_s_watch",
    "name": "Fallen Officer's Watch",
    "category": "Watch",
    "categoryKey": "watch",
    "description": "A slightly burned Alpha OceanGlobe with cracked glass. This watch was previously owned by an EOD officer who gave his life in service of a bomb threat event.",
    "unlockedBy": "Achieving an S grade on Carriers of the Vine",
    "unlockType": "rank",
    "mission": "Carriers of the Vine",
    "image": "https://readyornot.wiki.gg/images/thumb/Fallen_Officer%27s_Watch.png/80px-Fallen_Officer%27s_Watch.png?2cf706",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Fallen_Officer%27s_Watch.png/80px-Fallen_Officer%27s_Watch.png?2cf706"
    ]
  },
  {
    "id": "watch_flair_nite_watch",
    "name": "Flair Nite Watch",
    "category": "Watch",
    "categoryKey": "watch",
    "description": "What should be a retirement gift, is now a call to action. You're always on the clock, always on watch. Time keeps moving forward, but do you? You can throw this watch against the wall in protest and cause the hands to stop moving, but time keeps marching on, and calls never stop. It only stops when you do.",
    "unlockedBy": "Achieving an S grade on A New America in Commander Mode",
    "unlockType": "rank",
    "mission": "A New America",
    "image": "https://readyornot.wiki.gg/images/thumb/Watch_nite_1024_1024.png/80px-Watch_nite_1024_1024.png?4d6ef8",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Watch_nite_1024_1024.png/80px-Watch_nite_1024_1024.png?4d6ef8"
    ]
  },
  {
    "id": "watch_grandfather_s_watch",
    "name": "Grandfather's Watch",
    "category": "Watch",
    "categoryKey": "watch",
    "description": "An old watch from the 1940's. It's been heavily used in the field and carries a sentimental value to the officer.",
    "unlockedBy": "Achieving an A+ grade on Thank You, Come again",
    "unlockType": "rank",
    "mission": "Thank You, Come Again",
    "image": "https://readyornot.wiki.gg/images/thumb/Grandfather%27s_Watch.png/80px-Grandfather%27s_Watch.png?432395",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Grandfather%27s_Watch.png/80px-Grandfather%27s_Watch.png?432395"
    ]
  },
  {
    "id": "watch_gtech_trailblazer",
    "name": "Gtech Trailblazer",
    "category": "Watch",
    "categoryKey": "watch",
    "description": "The Trailblazer - the rugged, GPS-enabled smartwatch that's ready for any adventure with built-in compass, barometric altimeter, and heart rate monitor.",
    "unlockedBy": "Achieving a B grade on Rust belt",
    "unlockType": "rank",
    "mission": "Rust Belt",
    "image": "https://readyornot.wiki.gg/images/thumb/Gtech_Trailblazer.png/80px-Gtech_Trailblazer.png?4c1b84",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Gtech_Trailblazer.png/80px-Gtech_Trailblazer.png?4c1b84"
    ]
  },
  {
    "id": "watch_information_bracelet",
    "name": "Information Bracelet",
    "category": "Watch",
    "categoryKey": "watch",
    "description": "A medical information bracelet, useful for identifying an officer's blood type and other details. Worn by a former commander of the Los Suenos Police SWAT team.",
    "unlockedBy": "Achieving a B grade on Relapse",
    "unlockType": "rank",
    "mission": "Relapse",
    "image": "https://readyornot.wiki.gg/images/thumb/Information_Bracelet.png/80px-Information_Bracelet.png?f19347",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Information_Bracelet.png/80px-Information_Bracelet.png?f19347"
    ]
  },
  {
    "id": "watch_kashio_shockwatch",
    "name": "Kashio Shockwatch",
    "category": "Watch",
    "categoryKey": "watch",
    "description": "Introducing the Kashio Shockwatch: the rugged and stylish timepiece built to withstand even the toughest conditions, from the boardroom to the battlefield.",
    "unlockedBy": "Achieving a B grade on Sinuous Trail",
    "unlockType": "rank",
    "mission": "Sinuous Trail",
    "image": "https://readyornot.wiki.gg/images/thumb/Kashio_Shockwatch.png/80px-Kashio_Shockwatch.png?d05c5a",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Kashio_Shockwatch.png/80px-Kashio_Shockwatch.png?d05c5a"
    ]
  },
  {
    "id": "watch_kid_s_bracelet",
    "name": "Kid's Bracelet",
    "category": "Watch",
    "categoryKey": "watch",
    "description": "A cute and colorful beaded bracelet that proudly declares the wearer's love from their children.",
    "unlockedBy": "Achieving an S grade on Elephant",
    "unlockType": "rank",
    "mission": "Elephant",
    "image": "https://readyornot.wiki.gg/images/thumb/Kid%27s_Bracelet.png/80px-Kid%27s_Bracelet.png?b2897a",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Kid%27s_Bracelet.png/80px-Kid%27s_Bracelet.png?b2897a"
    ]
  },
  {
    "id": "watch_neon_nightclub_wristband",
    "name": "Neon Nightclub Wristband",
    "category": "Watch",
    "categoryKey": "watch",
    "description": "A wristband from the NEON nightclub. This officer clearly liked to party.",
    "unlockedBy": "Achieving a B grade on Neon Tomb",
    "unlockType": "rank",
    "mission": "Neon Tomb",
    "image": "https://readyornot.wiki.gg/images/thumb/Neon_Nightclub_Wristband.png/80px-Neon_Nightclub_Wristband.png?3b453b",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Neon_Nightclub_Wristband.png/80px-Neon_Nightclub_Wristband.png?3b453b"
    ]
  },
  {
    "id": "watch_oath_bearer",
    "name": "Oath Bearer",
    "category": "Watch",
    "categoryKey": "watch",
    "description": "A wedding band, commemorating a holy matrimony. the inside of the band contains an inscription signifying the date of the union. Depending on who you're asking within the LSPD, it's either a peaceful, or painful reminder...",
    "unlockedBy": "Default",
    "unlockType": "default",
    "mission": "",
    "image": "https://readyornot.wiki.gg/images/thumb/Watch_lspd_ring_1024.png/80px-Watch_lspd_ring_1024.png?a5b506",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Watch_lspd_ring_1024.png/80px-Watch_lspd_ring_1024.png?a5b506"
    ]
  },
  {
    "id": "watch_paracord_rescue_bracelet",
    "name": "Paracord Rescue Bracelet",
    "category": "Watch",
    "categoryKey": "watch",
    "description": "The paracord bracelet, securely fastened to the wrist with a titanium link, provides a versatile and reliable nylon cord for use in survival situations.",
    "unlockedBy": "Achieving a B grade on Ides of March",
    "unlockType": "rank",
    "mission": "Ides of March",
    "image": "https://readyornot.wiki.gg/images/thumb/Paracord_Rescue_Bracelet.png/80px-Paracord_Rescue_Bracelet.png?c6a951",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Paracord_Rescue_Bracelet.png/80px-Paracord_Rescue_Bracelet.png?c6a951"
    ]
  },
  {
    "id": "watch_pathfinder_601",
    "name": "Pathfinder 601",
    "category": "Watch",
    "categoryKey": "watch",
    "description": "Meet the Pathfinder 601 - the wrist-mounted GPS navigator designed for outdoor enthusiasts, with military-grade durability and long battery life for extended adventures.",
    "unlockedBy": "Achieving an S grade on A Lethal Obsession",
    "unlockType": "rank",
    "mission": "A Lethal Obsession",
    "image": "https://readyornot.wiki.gg/images/thumb/Pathfinder_601.png/80px-Pathfinder_601.png?4badf2",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Pathfinder_601.png/80px-Pathfinder_601.png?4badf2"
    ]
  },
  {
    "id": "watch_polar_expeditionary_watch",
    "name": "Polar Expeditionary Watch",
    "category": "Watch",
    "categoryKey": "watch",
    "description": "The Polar Expeditionary Watch - an Artic Dial timepiece built to withstand harsh environments, with Swiss-made precision and tritium gas tubes for reliable visibility in low light.",
    "unlockedBy": "Achieving a B grade on Ends of the Earth",
    "unlockType": "rank",
    "mission": "Ends of the Earth",
    "image": "https://readyornot.wiki.gg/images/thumb/Polar_Expeditionary_Watch.png/80px-Polar_Expeditionary_Watch.png?1c2f22",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Polar_Expeditionary_Watch.png/80px-Polar_Expeditionary_Watch.png?1c2f22"
    ]
  },
  {
    "id": "watch_relax_pioneer_ii",
    "name": "Relax Pioneer II",
    "category": "Watch",
    "categoryKey": "watch",
    "description": "The Pioneer II is a timepiece designed for use in rugged conditions such as mountaineering and spelunking. This one is fitted with a rubber strap for increased comfort.",
    "unlockedBy": "Achieving a B grade on Buy Cheap, Buy Twice",
    "unlockType": "rank",
    "mission": "Buy Cheap, Buy Twice",
    "image": "https://readyornot.wiki.gg/images/thumb/Relax_Pioneer_II.png/80px-Relax_Pioneer_II.png?57d842",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Relax_Pioneer_II.png/80px-Relax_Pioneer_II.png?57d842"
    ]
  },
  {
    "id": "watch_santa_muerte_rosary_beads",
    "name": "Santa Muerte Rosary Beads",
    "category": "Watch",
    "categoryKey": "watch",
    "description": "Santa Muerte Rosary beads, wrapped around the wrist, serve as a powerful symbol of protection and devotion to the revered Mexico-derived saint.",
    "unlockedBy": "Achieving an A+ grade on Rust Belt",
    "unlockType": "rank",
    "mission": "Rust Belt",
    "image": "https://readyornot.wiki.gg/images/thumb/Santa_Muerte_Rosary_Beads.png/80px-Santa_Muerte_Rosary_Beads.png?48f82c",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Santa_Muerte_Rosary_Beads.png/80px-Santa_Muerte_Rosary_Beads.png?48f82c"
    ]
  },
  {
    "id": "watch_sentinel_221_tactical_wrist_flashlight",
    "name": "Sentinel 221 Tactical Wrist Flashlight",
    "category": "Watch",
    "categoryKey": "watch",
    "description": "A Compact and powerful illumination tool, designed to assist law enforcement officers in low-light tactical operations. Warning: not functional.",
    "unlockedBy": "Achieving an A+ grade on Twisted Nerve",
    "unlockType": "rank",
    "mission": "Twisted Nerve",
    "image": "https://readyornot.wiki.gg/images/thumb/Sentinel_221_Tactical_Wrist_Flashlight.png/80px-Sentinel_221_Tactical_Wrist_Flashlight.png?42ee50",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Sentinel_221_Tactical_Wrist_Flashlight.png/80px-Sentinel_221_Tactical_Wrist_Flashlight.png?42ee50"
    ]
  },
  {
    "id": "watch_tactical_wrist_planner",
    "name": "Tactical Wrist Planner",
    "category": "Watch",
    "categoryKey": "watch",
    "description": "A wrist-oriented map. The paper is visible through a clear plastic insert. Includes a pen for writing.",
    "unlockedBy": "Achieving a B grade on Carriers of the Vine",
    "unlockType": "rank",
    "mission": "Carriers of the Vine",
    "image": "https://readyornot.wiki.gg/images/thumb/Tactical_Wrist_Planner.png/80px-Tactical_Wrist_Planner.png?4366dc",
    "variants": [],
    "images": [
      "https://readyornot.wiki.gg/images/thumb/Tactical_Wrist_Planner.png/80px-Tactical_Wrist_Planner.png?4366dc"
    ]
  }
];
