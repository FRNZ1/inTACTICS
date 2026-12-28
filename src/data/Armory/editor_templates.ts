/** Ready-made entries the Superadmin editor can start from. */

export const PUBG_WEAPON_SKIN_TEMPLATES = [
  { id: 'gold_plate', name: 'Gold Plate', image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_HK416_C.png', category: 'Metallic' },
  { id: 'tiger_stripe', name: 'Tiger Stripe Orange', image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_BerylM762_C.png', category: 'Camo' },
  { id: 'glacier', name: 'Glacier Frostbite', image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_HK416_C.png', category: 'Progressive' },
  { id: 'neon_dream', name: 'Neon Dreamwave', image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_AWM_C.png', category: 'Special' },
  { id: 'desert_digital', name: 'Desert Digital Camo', image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_Kar98k_C.png', category: 'Military' },
  { id: 'cyber_threat', name: 'Cyber Threat', image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_Vector_C.png', category: 'Contraband' },
  { id: 'dragon_king', name: 'Dragon King Crimson', image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_BerylM762_C.png', category: 'Legendary' },
  { id: 'battlestat_industrial', name: 'Battlestat Industrial Security', image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_FNFal_C.png', category: 'Battlestat' },
];

export const PUBG_WEAPON_TEMPLATES = [
  { name: 'M416', category: 'primary', pubgCategory: 'AR', type: 'Assault Rifle', caliber: '5.56mm', capacity: '30 / 40', image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_HK416_C.png', desc_de: 'Verlässliches deutsches Sturmgewehr mit extrem ausgewogener Ballistik und vollem Aufsatz-Support.' },
  { name: 'Beryl M762', category: 'primary', pubgCategory: 'AR', type: 'Assault Rifle', caliber: '7.62mm', capacity: '30 / 40', image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_BerylM762_C.png', desc_de: 'Durchschlagskräftiges 7.62mm Sturmgewehr mit hoher Feuerrate für aggressive Close-Quarters-Kämpfe.' },
  { name: 'AWM', category: 'primary', pubgCategory: 'SR', type: 'Sniper Rifle', caliber: '.300 Magnum', capacity: '5 / 7', image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_AWM_C.png', desc_de: 'Tödliches Magnum-Scharfschützengewehr mit 1-Hit Kopfschuss-Potential selbst gegen Level-3 Helme.' },
  { name: 'Kar98k', category: 'primary', pubgCategory: 'SR', type: 'Sniper Rifle', caliber: '7.62mm', capacity: '5 Schuss', image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_Kar98k_C.png', desc_de: 'Klassischer Repetierer mit hoher Präzision für präzise Distanztreffer.' },
  { name: 'SLR', category: 'primary', pubgCategory: 'DMR', type: 'DMR', caliber: '7.62mm', capacity: '10 / 20', image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_FNFal_C.png', desc_de: 'Halbautomatisches Präzisionsgewehr mit enormer Geschossenergie auf mittlere bis weite Entfernungen.' },
  { name: 'Vector', category: 'primary', pubgCategory: 'SMG', type: 'Submachine Gun', caliber: '9mm', capacity: '19 / 33', image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_Vector_C.png', desc_de: 'Extrem schnelle Maschinenpistole mit minimalem Rückstoß bei Verwendung eines taktischen Schafts.' },
  { name: 'DBS', category: 'primary', pubgCategory: 'Shotgun', type: 'Shotgun', caliber: '12 Gauge', capacity: '14 Schuss', image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_DP12_C.png', desc_de: 'Doppelläufige Bullpup-Schrotflinte mit vernichtender Feuerkraft im Nahkampf.' },
  { name: 'Pan (Bratpfanne)', category: 'melee', pubgCategory: 'Melee', type: 'Melee', caliber: 'Melee', capacity: '1', image: 'https://pubg.wiki.gg/images/Frying_pan.png', desc_de: 'Ikonische gusseiserne Bratpfanne, blockiert feindliche Kugeln am Rücken vollständig.' }
];

export const PUBG_VEHICLE_TEMPLATES = [
  { name: 'UAZ Closed 4x4', type: 'Land Vehicle', speed: '120 km/h', capacity: '4 Personen', image: 'https://pubg.wiki.gg/images/Vehicle_UAZ_%28Hard_Top%29.png', desc_en: 'Extremely rugged 4x4 off-road vehicle built for traversing uneven terrain across Erangel.', desc_de: 'Extrem robuster Geländewagen für unwegsames Gelände und zuverlässigen Beschussschutz.' },
  { name: 'Dacia 1300 Sedan', type: 'Land Vehicle', speed: '139 km/h', capacity: '4 Personen', image: 'https://pubg.wiki.gg/images/Vehicle_Dacia.png', desc_en: 'Classic Romanian sedan achieving high top speeds along paved roadways.', desc_de: 'Klassische Limousine mit hoher Endgeschwindigkeit auf Straßen.' },
  { name: 'Coupe RB Sports', type: 'Land Vehicle', speed: '150 km/h', capacity: '2 Personen', image: 'https://pubg.wiki.gg/images/Vehicle_Coupe_RB_4.png', desc_en: 'A vintage two-seat sports coupe featuring blistering straight-line acceleration.', desc_de: 'Zweisitziges Sportcoupé mit rasanter Beschleunigung für Highway-Rotations.' },
  { name: 'Buggy Off-Road', type: 'Land Vehicle', speed: '145 km/h', capacity: '2 Personen', image: 'https://pubg.wiki.gg/images/Vehicle_Buggy.png', desc_en: 'Lightweight rear-wheel reconnaissance buggy with superior off-road handling.', desc_de: 'Leichter Aufklärungs-Buggy für Dünen und Steilhänge.' },
  { name: 'Motorcycle Racing', type: 'Land Vehicle', speed: '154 km/h', capacity: '2 Personen', image: 'https://pubg.wiki.gg/images/Vehicle_Motorcycle.png', desc_en: 'The fastest land transport in the battleground. Zero armor but peerless getaway speed.', desc_de: 'Das schnellste Landfahrzeug der Operationsgebiete mit unübertroffener Wendigkeit.' },
  { name: 'PG-117 Speedboat', type: 'Water Vehicle', speed: '75 km/h', capacity: '5 Personen', image: 'https://pubg.wiki.gg/images/Vehicle_PG-117.png', desc_en: 'Heavy patrol boat engineered for coastal infiltration and river traverses.', desc_de: 'Schweres Patrouillenboot für Flussüberquerungen und Küstenangriffe.' },
  { name: 'Aquarail Jetski', type: 'Water Vehicle', speed: '90 km/h', capacity: '2 Personen', image: 'https://pubg.wiki.gg/images/Aquarail.jpeg', desc_en: 'Agile personal watercraft engineered for rapid coastal infiltration.', desc_de: 'Agiler Jetski für schnelle Wasserüberquerungen.' }
];

export const RON_HEADWEAR_TEMPLATES = [
  { name: 'OPCR FAST LE High Cut Helmet', type: 'helmet', image: 'https://readyornot.wiki.gg/images/thumb/Swat_helmet_fast_01_1024.png/120px-Swat_helmet_fast_01_1024.png?0e57a8', desc: 'Modern high-cut tactical ballistic helmet engineered for rapid law enforcement entries.', desc_de: 'Moderner High-Cut Taktikhelm für Zugriffskräfte mit hohem Tragekomfort.' },
  { name: 'MICH Combat Helmet (SWAT 99)', type: 'helmet', image: 'https://readyornot.wiki.gg/images/thumb/Swat99_helmet_pasgt_1024.png/120px-Swat99_helmet_pasgt_1024.png?22ea55', desc: 'Heavy PASGT/MICH style ballistic combat helmet issued to vintage SWAT 99 units.', desc_de: 'Klassischer ballistischer Gefechtshelm der SWAT 99 Einheit.' },
  { name: 'PVS-31 Night Vision Goggles', type: 'nvg', image: 'https://readyornot.wiki.gg/images/thumb/NVG_Loadout.png/180px-NVG_Loadout.png', desc: 'Dual-tube night vision system providing high situational clarity in dark environments.', desc_de: 'Zwei-Röhren Nachtsichtbrille für kristallklare Sicht bei Dunkelheit.' },
  { name: 'CBRN Gas Mask', type: 'gasmask', image: 'https://readyornot.wiki.gg/images/thumb/Gasmask_lspd_1024.png/180px-Gasmask_lspd_1024.png', desc: 'Full-face respiratory protection against CS gas and aerosol irritants.', desc_de: 'Vollmasken-Atemschutz gegen Tränengas und Aerosole.' },
  { name: 'Anti-Flash Goggles', type: 'flashgoggles', image: 'https://readyornot.wiki.gg/images/thumb/Goggles_swat_clear_1024.png/180px-Goggles_swat_clear_1024.png', desc: 'Protective tactical eyewear mitigating flashbang blindness duration.', desc_de: 'Taktische Schutzbrille zur Dämpfung von Blendgranaten-Effekten.' },
  { name: 'Ballistic Face Shield', type: 'ballistic_mask', image: 'https://readyornot.wiki.gg/images/thumb/Ballistic_Mask.png/180px-Ballistic_Mask.png', desc: 'Kevlar frontal facial armor shielding against low-velocity shrapnel and buckshot.', desc_de: 'Kevlar-Gesichtsmaske gegen Schrot und Sekundärsplitter.' }
];

export const RON_ARMOR_TEMPLATES = [
  { name: 'Heavy Armor (Ceramic)', slots: 11, image: 'https://readyornot.wiki.gg/images/Heavy_Armor_Vest.png', desc: 'Full coverage tactical plate carrier with Level IV ceramic inserts.', desc_de: 'Vollschutz-Plattenträger mit Level IV Keramikplatten gegen schwere Gewehrkaliber.' },
  { name: 'Light Armor (Kevlar)', slots: 15, image: 'https://readyornot.wiki.gg/images/Light_Armor_Vest.png', desc: 'Lightweight soft armor vest providing high mobility and maximum gear pouch slots.', desc_de: 'Leichte Schutzweste mit maximaler Beweglichkeit und Magazinkapazität.' },
  { name: 'Steel Plate Tactical Carrier', slots: 13, image: 'https://readyornot.wiki.gg/images/Heavy_Armor_Vest.png', desc: 'Durable multi-hit steel plates with spall protection lining.', desc_de: 'Robuste Stahlplatten-Weste mit Splitterfangbeschichtung.' },
  { name: 'LSPD Tactical Carrier (Stab & Ballistic)', slots: 14, image: 'https://readyornot.wiki.gg/images/thumb/Vest_lspd_02_1024.png/180px-Vest_lspd_02_1024.png', desc: 'Official patrol and entry hybrid vest balancing speed and protection.', desc_de: 'Offizielle Streifen- und Zugriffsweste mit ausgewogener Schutzbalance.' }
];

export const PUBG_GEAR_TEMPLATES = [
  { name: 'Spetsnaz Helmet (Level 3)', categoryGroup: 'equip', categoryKey: 'helmet', category: 'Helmets (Lvl 1-3)', level: 3, rarity: 'Epic', image: 'https://pubgitems.info/img/items/equip/helmet_lvl3.png', description: 'Legendary military tier 3 ballistic helmet with steel visor.' },
  { name: 'Military Vest (Level 3)', categoryGroup: 'equip', categoryKey: 'vest', category: 'Vests & Armor', level: 3, rarity: 'Epic', image: 'https://pubgitems.info/img/items/equip/vest_lvl3.png', description: 'Maximum protection tactical combat body armor.' },
  { name: 'Military Backpack (Level 3)', categoryGroup: 'equip', categoryKey: 'backpack', category: 'Backpacks', level: 3, rarity: 'Epic', image: 'https://pubgitems.info/img/items/equip/backpack_lvl3.png', description: 'Large capacity military rucksack for extended deployments.' },
  { name: 'Military Helmet (Level 2)', categoryGroup: 'equip', categoryKey: 'helmet', category: 'Helmets (Lvl 1-3)', level: 2, rarity: 'Rare', image: 'https://pubgitems.info/img/items/equip/helmet_lvl2.png', description: 'Standard tactical composite helmet.' },
  { name: 'Police Vest (Level 2)', categoryGroup: 'equip', categoryKey: 'vest', category: 'Vests & Armor', level: 2, rarity: 'Rare', image: 'https://pubgitems.info/img/items/equip/vest_lvl2.png', description: 'Law enforcement tactical entry vest.' },
  { name: 'Leather Trenchcoat (PlayerUnknown)', categoryGroup: 'clothing', categoryKey: 'outer', category: 'Jackets & Outerwear', rarity: 'Contraband', image: 'https://pubgitems.info/img/items/clothing/trenchcoat.png', description: 'Iconic vintage leather duster coat.' },
];

export const RON_LOCKER_TEMPLATES = [
  { name: 'Tactical Long Sleeve Combat Shirt', categoryKey: 'shirts', category: 'Shirts', unlockType: 'default', unlockedBy: 'Standard Issue', description: 'Standard tactical long-sleeve uniform shirt for urban SWAT deployments.', variants: ['Navy Blue', 'SWAT Black', 'Ranger Green', 'MultiCam'] },
  { name: 'Operator Cargo Pants', categoryKey: 'pants', category: 'Pants', unlockType: 'default', unlockedBy: 'Standard Issue', description: 'Reinforced knee pad tactical trousers with utility pouches.', variants: ['Black', 'Olive Drab', 'Tan', 'Wolf Grey'] },
  { name: 'Heavy Breacher Assault Gloves', categoryKey: 'gloves', category: 'Gloves', unlockType: 'rank', unlockedBy: 'Rank S on Any Mission', description: 'Hard knuckle tactical gloves providing impact resistance.', variants: ['Black', 'Coyote Tan'] },
  { name: 'All-Terrain Combat Boots', categoryKey: 'boots', category: 'Boots', unlockType: 'default', unlockedBy: 'Standard Issue', description: 'Vibram-soled slip resistant tactical boots for CQB entries.', variants: ['Black', 'Desert Tan'] },
  { name: 'Riggers Duty Belt', categoryKey: 'belts', category: 'Belts', unlockType: 'default', unlockedBy: 'Standard Issue', description: 'Heavy-duty load bearing belt for sidearm holster and dump pouches.', variants: ['Black', 'Coyote'] },
  { name: 'Valkyrie Sleeve Tattoo', categoryKey: 'tattoo', category: 'Tattoo', unlockType: 'challenge', unlockedBy: 'Arrest 50 suspects alive without officer casualties', description: 'Custom full-arm tactical ink work.', variants: ['Monochrome', 'Traditional'] },
  { name: 'Tactical Chronograph Field Watch', categoryKey: 'watch', category: 'Watch', unlockType: 'rank', unlockedBy: 'Rank S on Elephant', description: 'Matte black shock-resistant tactical dive watch with tritium illumination.', variants: ['Matte Black', 'Olive Strap'] }
];
