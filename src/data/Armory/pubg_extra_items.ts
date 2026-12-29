import type { PubgWeaponData, PubgWeaponSkin } from './pubg_weapons_skins';

/**
 * Items that were missing next to the base weapons: throwables, special weapons, tactical gear, healing and attachments.
 * `noStats` hides damage and fire rate, because the sources give no such value for them.
 */
export const PUBG_EXTRA_ITEMS: PubgWeaponData[] = [
  {
    "id": "pubg_rpd",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "LMG",
    "type": "LMG",
    "name": "RPD",
    "caliber": "7.62mm",
    "capacity": "–",
    "image": "",
    "desc": "Light machine gun for 7.62 mm ammunition, in the game since update 42.3.",
    "desc_de": "Leichtes Maschinengewehr für 7,62-mm-Munition, seit Update 42.3 im Spiel.",
    "tactical": "Lie down or crouch to keep long bursts under control.",
    "tactical_de": "Leg dich hin oder geh in die Hocke, dann bleiben lange Feuerstöße ruhiger.",
    "maps": [],
    "damage": 0,
    "fireRate": 750,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_stungun",
    "game": "pubg",
    "category": "secondary",
    "pubgCategory": "ETC",
    "type": "Special",
    "name": "Stun Gun",
    "caliber": "Stun",
    "capacity": "1",
    "image": "https://wstatic-prod.pubg.com/web/live/static/game-info/weapons/images/viewer/img-weapons-stun_gun.webp",
    "desc": "Sidearm that stuns a target instead of dealing normal bullet damage.",
    "desc_de": "Zweitwaffe, die das Ziel betäubt, statt normalen Kugelschaden zu machen.",
    "tactical": "Only one charge before reloading, so fire at close range.",
    "tactical_de": "Nur eine Ladung bis zum Nachladen, also erst aus der Nähe abfeuern.",
    "maps": [],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_repeatingcrossbow",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "ETC",
    "type": "Special",
    "name": "Repeating Crossbow",
    "caliber": "Bolts",
    "capacity": "–",
    "image": "https://wstatic-prod.pubg.com/web/live/static/game-info/weapons/images/viewer/img-weapons-revo7.webp",
    "desc": "Crossbow variant listed by PUBG among the special weapons.",
    "desc_de": "Armbrust-Variante, die PUBG bei den Spezialwaffen führt.",
    "tactical": "Nearly silent like other crossbows, but bolts drop over distance.",
    "tactical_de": "Wie andere Armbrüste fast lautlos, die Bolzen fallen aber auf Distanz ab.",
    "maps": [],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_mp9",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "SMG",
    "type": "SMG",
    "name": "MP9",
    "caliber": "9mm",
    "capacity": "–",
    "image": "https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Weapon/Main/Item_Weapon_MP9_C.png",
    "desc": "Compact submachine gun with a very high rate of fire.",
    "desc_de": "Kompakte Maschinenpistole mit sehr hoher Feuerrate.",
    "tactical": "Strong in buildings. Control the first shots, the magazine empties fast.",
    "tactical_de": "Stark in Gebäuden. Die ersten Schüsse kontrollieren, das Magazin ist schnell leer.",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_flaregun",
    "game": "pubg",
    "category": "secondary",
    "pubgCategory": "ETC",
    "type": "Signal Pistol",
    "name": "Flare Gun",
    "caliber": "Flare",
    "capacity": "1 Round",
    "image": "https://pubg.wiki.gg/images/Icon_weapon_Flare_gun.png",
    "desc": "Calls in a special care package.",
    "desc_de": "Fordert ein besonderes Versorgungspaket an.",
    "tactical": "Fire it straight up. Inside the safe zone you get a crate, outside a BRDM-2.",
    "tactical_de": "Senkrecht nach oben schießen. In der Schutzzone kommt eine Kiste, außerhalb ein BRDM-2.",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_m79",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "ETC",
    "type": "Smoke Launcher",
    "name": "M79",
    "caliber": "40mm",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_weapon_M79.png",
    "desc": "Launcher that fires smoke grenades over longer distances.",
    "desc_de": "Werfer, der Rauchgranaten über größere Entfernung verschießt.",
    "tactical": "Cover a knocked teammate or a retreat without throwing by hand.",
    "tactical_de": "Deckt am Boden liegende Mitspieler oder einen Rückzug, ohne von Hand zu werfen.",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_mortar",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "ETC",
    "type": "Mortar",
    "name": "Mortar",
    "caliber": "60mm",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_weapon_Mortar.png",
    "desc": "Indirect fire weapon for targets behind cover.",
    "desc_de": "Steilfeuerwaffe für Ziele hinter Deckung.",
    "tactical": "Measure the distance first and lead moving targets.",
    "tactical_de": "Erst die Entfernung messen und bei bewegten Zielen vorhalten.",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_throw_frag",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Throwable",
    "type": "Throwable",
    "name": "Frag Grenade",
    "caliber": "–",
    "capacity": "1",
    "image": "https://pubg.wiki.gg/images/Icon_weapon_Grenade.png",
    "desc": "Explodes about five seconds after the pin is pulled.",
    "desc_de": "Explodiert etwa fünf Sekunden nach dem Ziehen des Splints.",
    "tactical": "Hold it briefly before throwing, so nobody can run away.",
    "tactical_de": "Vor dem Wurf kurz halten, damit niemand weglaufen kann.",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_throw_smoke",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Throwable",
    "type": "Throwable",
    "name": "Smoke Grenade",
    "caliber": "–",
    "capacity": "1",
    "image": "https://pubg.wiki.gg/images/Icon_weapon_SmokeBomb.png",
    "desc": "Creates a thick cloud of smoke.",
    "desc_de": "Erzeugt eine dichte Rauchwolke.",
    "tactical": "Use two or three to revive someone or to cross open ground.",
    "tactical_de": "Zwei oder drei nutzen, um jemanden aufzuheben oder offenes Gelände zu queren.",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_throw_stun",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Throwable",
    "type": "Throwable",
    "name": "Stun Grenade",
    "caliber": "–",
    "capacity": "1",
    "image": "https://pubg.wiki.gg/images/Icon_weapon_FlashBang.png",
    "desc": "Blinds and deafens everyone nearby for a moment.",
    "desc_de": "Blendet und betäubt kurz alle in der Nähe.",
    "tactical": "Throw it into the room right before you enter.",
    "tactical_de": "Direkt vor dem Eintreten in den Raum werfen.",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_throw_molotov",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Throwable",
    "type": "Throwable",
    "name": "Molotov Cocktail",
    "caliber": "–",
    "capacity": "1",
    "image": "https://pubg.wiki.gg/images/Icon_weapon_Molotov.png",
    "desc": "Sets the ground on fire and spreads on wood.",
    "desc_de": "Setzt den Boden in Brand und breitet sich auf Holz aus.",
    "tactical": "Blocks doors and stairs and drives players out of corners.",
    "tactical_de": "Sperrt Türen und Treppen und vertreibt Gegner aus Ecken.",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_throw_sticky",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Throwable",
    "type": "Throwable",
    "name": "Sticky Bomb",
    "caliber": "–",
    "capacity": "1",
    "image": "https://pubg.wiki.gg/images/Icon_weapon_Sticky_Bomb.png",
    "desc": "Explosive that sticks to walls and floors.",
    "desc_de": "Sprengladung, die an Wänden und Böden haftet.",
    "tactical": "Opens breachable walls and floors.",
    "tactical_de": "Öffnet sprengbare Wände und Böden.",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_throw_c4",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Throwable",
    "type": "Throwable",
    "name": "C4",
    "caliber": "–",
    "capacity": "1",
    "image": "https://pubg.wiki.gg/images/Icon_weapon_C4.png",
    "desc": "Strong explosive charge that works through walls.",
    "desc_de": "Starke Sprengladung, die auch durch Wände wirkt.",
    "tactical": "Place it, then get well away before it goes off.",
    "tactical_de": "Platzieren und vor der Explosion weit weg gehen.",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_throw_bluezone",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Throwable",
    "type": "Throwable",
    "name": "Blue Zone Grenade",
    "caliber": "–",
    "capacity": "1",
    "image": "https://pubg.wiki.gg/images/Icon_weapon_Blue_Zone_Grenade.png",
    "desc": "Creates a small damage zone with a radius of up to ten metres.",
    "desc_de": "Erzeugt eine kleine Schadenszone mit bis zu zehn Metern Radius.",
    "tactical": "Forces squads out of houses.",
    "tactical_de": "Zwingt Trupps aus Häusern heraus.",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_throw_decoy",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Throwable",
    "type": "Throwable",
    "name": "Decoy Grenade",
    "caliber": "–",
    "capacity": "1",
    "image": "https://pubg.wiki.gg/images/Icon_weapon_DecoyGrenade.png",
    "desc": "Imitates gunfire for about ten seconds.",
    "desc_de": "Ahmt etwa zehn Sekunden lang Schüsse nach.",
    "tactical": "Distracts opponents while you move on the other side.",
    "tactical_de": "Lenkt Gegner ab, während du dich auf der anderen Seite bewegst.",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_throw_snowball",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Throwable",
    "type": "Throwable",
    "name": "Snowball",
    "caliber": "–",
    "capacity": "1",
    "image": "https://pubg.wiki.gg/images/Icon_weapon_Snowball.png",
    "desc": "Fun item without real damage.",
    "desc_de": "Spaßgegenstand ohne echten Schaden.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_throw_apple",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Throwable",
    "type": "Throwable",
    "name": "Apple",
    "caliber": "–",
    "capacity": "1",
    "image": "https://pubg.wiki.gg/images/Icon_weapon_Apple.png",
    "desc": "Can be thrown while waiting for the match to start.",
    "desc_de": "Lässt sich beim Warten auf den Rundenstart werfen.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_throw_spiketrap",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Throwable",
    "type": "Throwable",
    "name": "Spike Trap",
    "caliber": "–",
    "capacity": "1",
    "image": "https://pubg.wiki.gg/images/Icon_equipment_Spike_Traps.png",
    "desc": "Spikes that destroy the tyres of passing vehicles.",
    "desc_de": "Nagelband, das die Reifen vorbeifahrender Fahrzeuge zerstört.",
    "tactical": "Place it behind bends or on bridges.",
    "tactical_de": "Hinter Kurven oder auf Brücken auslegen.",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_gear_drone",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Gear",
    "type": "Tactical Gear",
    "name": "Drone",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_equipment_Drone.png",
    "desc": "Scouts the area from the air and can pick up single items. Range about 150 m.",
    "desc_de": "Klärt die Umgebung aus der Luft auf und kann einzelne Gegenstände holen. Reichweite etwa 150 m.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_gear_emt",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Gear",
    "type": "Tactical Gear",
    "name": "EMT Gear",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_equipment_EMT_Gear.png",
    "desc": "Improves healing for you and your team, in exchange for combat options.",
    "desc_de": "Verbessert die Heilung für dich und dein Team, dafür mit weniger Kampfoptionen.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_gear_bluechip",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Gear",
    "type": "Tactical Gear",
    "name": "Bluechip Detector",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_equipment_Bluechip_Detector.png",
    "desc": "Shows players within a certain radius, with a short delay.",
    "desc_de": "Zeigt Spieler in einem bestimmten Umkreis, mit kurzer Verzögerung.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_gear_jammer",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Gear",
    "type": "Tactical Gear",
    "name": "Jammer Pack",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_equipment_Jammer_Pack.png",
    "desc": "Backpack that blocks blue zone damage for a while.",
    "desc_de": "Rucksack, der Schaden durch die blaue Zone eine Zeit lang abfängt.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_gear_shield",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Gear",
    "type": "Tactical Gear",
    "name": "Ballistic Shield",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_gadget_Ballistic_Shield.png",
    "desc": "Stops bullets from the front. A pistol can be used next to it.",
    "desc_de": "Hält Kugeln von vorne ab. Daneben lässt sich eine Pistole benutzen.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_gear_aed",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Gear",
    "type": "Tactical Gear",
    "name": "Self AED",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_equipment_Self_AED.png",
    "desc": "Lets a knocked player get back up without help.",
    "desc_de": "Damit steht ein am Boden liegender Spieler ohne Hilfe wieder auf.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_gear_emergencypickup",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Gear",
    "type": "Tactical Gear",
    "name": "Emergency Pickup",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_equipment_Emergency_Pickup.png",
    "desc": "A balloon and a plane carry up to four players towards the safe zone.",
    "desc_de": "Ein Ballon und ein Flugzeug bringen bis zu vier Spieler in Richtung Schutzzone.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_gear_helmetrepair",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Gear",
    "type": "Utility",
    "name": "Helmet Repair Kit",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_Helmet_Repair_Kit.png",
    "desc": "Repairs a damaged helmet.",
    "desc_de": "Repariert einen beschädigten Helm.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_gear_vestrepair",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Gear",
    "type": "Utility",
    "name": "Vest Repair Kit",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_Vest_Repair_Kit.png",
    "desc": "Repairs a damaged vest.",
    "desc_de": "Repariert eine beschädigte Weste.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_gear_vehiclerepair",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Gear",
    "type": "Utility",
    "name": "Vehicle Repair Kit",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_Vehicle_Repair_Kit.png",
    "desc": "Repairs a damaged vehicle.",
    "desc_de": "Repariert ein beschädigtes Fahrzeug.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_gear_gascan",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Gear",
    "type": "Utility",
    "name": "Gas Can",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_jerrycan.png",
    "desc": "Refills the tank. It explodes when shot.",
    "desc_de": "Füllt den Tank auf. Explodiert bei Beschuss.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_heal_bandage",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Healing",
    "type": "Consumable",
    "name": "Bandage",
    "caliber": "–",
    "capacity": "2",
    "image": "https://pubg.wiki.gg/images/Bandage_Infobox.png",
    "desc": "Restores 10 health in 4 seconds, up to 75.",
    "desc_de": "Stellt in 4 Sekunden 10 Lebenspunkte her, höchstens bis 75.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_heal_firstaid",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Healing",
    "type": "Consumable",
    "name": "First Aid Kit",
    "caliber": "–",
    "capacity": "10",
    "image": "https://pubg.wiki.gg/images/FirstAidKit.png",
    "desc": "Restores health to 75 after 6 seconds.",
    "desc_de": "Bringt die Lebenspunkte nach 6 Sekunden auf 75.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_heal_medkit",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Healing",
    "type": "Consumable",
    "name": "Med Kit",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_Heal_MedKit.png",
    "desc": "Restores full health after 8 seconds.",
    "desc_de": "Stellt nach 8 Sekunden alle Lebenspunkte her.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_heal_energydrink",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Healing",
    "type": "Consumable",
    "name": "Energy Drink",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_Boost_EnergyDrink-New.png",
    "desc": "Raises boost, so health returns slowly.",
    "desc_de": "Erhöht den Boost, dadurch regenerieren Lebenspunkte langsam.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_heal_megadrink",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Healing",
    "type": "Consumable",
    "name": "Mega Energy Drink",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_Boost_Mega_Energy_Drink.png",
    "desc": "Raises boost by 55 for about two minutes.",
    "desc_de": "Erhöht den Boost um 55 für etwa zwei Minuten.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_heal_painkiller",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Healing",
    "type": "Consumable",
    "name": "Painkiller",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_Boost_PainKiller.png",
    "desc": "Raises boost more than an energy drink.",
    "desc_de": "Erhöht den Boost stärker als ein Energy Drink.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_heal_adrenaline",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Healing",
    "type": "Consumable",
    "name": "Adrenaline Syringe",
    "caliber": "–",
    "capacity": "20",
    "image": "https://pubg.wiki.gg/images/Icon_Boost_AdrenalineSyringe.png",
    "desc": "Fills the boost bar completely after 6 seconds.",
    "desc_de": "Füllt die Boost-Leiste nach 6 Sekunden vollständig.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_magazine_extended_large",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "Extended Mag (AR)",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Magazine_Extended_Large.png",
    "desc": "More rounds per magazine.",
    "desc_de": "Mehr Schuss pro Magazin.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_magazine_quickdraw_large",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "Quickdraw Mag (AR)",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Magazine_QuickDraw_Large.png",
    "desc": "Shorter reload time.",
    "desc_de": "Kürzere Nachladezeit.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_magazine_extendedquickdraw_large",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "Extended Quickdraw Mag (AR)",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Magazine_ExtendedQuickDraw_Large.png",
    "desc": "More rounds and a shorter reload time.",
    "desc_de": "Mehr Schuss und kürzere Nachladezeit.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_muzzle_suppressor_large",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "Suppressor (AR)",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Muzzle_Suppressor_Large.png",
    "desc": "Dampens the shot and hides the muzzle flash.",
    "desc_de": "Dämpft den Schuss und verbirgt das Mündungsfeuer.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_muzzle_compensator_large",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "Compensator (AR)",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Muzzle_Compensator_Large.png",
    "desc": "Reduces recoil.",
    "desc_de": "Verringert den Rückstoß.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_muzzle_flashhider_large",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "Flash Hider (AR)",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Muzzle_FlashHider_Large.png",
    "desc": "Hides the muzzle flash and lowers recoil slightly.",
    "desc_de": "Verbirgt das Mündungsfeuer und senkt den Rückstoß leicht.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_magazine_extended_medium",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "Extended Mag (SMG)",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Magazine_Extended_Medium.png",
    "desc": "More rounds per magazine.",
    "desc_de": "Mehr Schuss pro Magazin.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_magazine_quickdraw_medium",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "Quickdraw Mag (SMG)",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Magazine_QuickDraw_Medium.png",
    "desc": "Shorter reload time.",
    "desc_de": "Kürzere Nachladezeit.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_magazine_extendedquickdraw_medium",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "Extended Quickdraw Mag (SMG)",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Magazine_ExtendedQuickDraw_Medium.png",
    "desc": "More rounds and a shorter reload time.",
    "desc_de": "Mehr Schuss und kürzere Nachladezeit.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_muzzle_suppressor_medium",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "Suppressor (SMG)",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Muzzle_Suppressor_Medium.png",
    "desc": "Dampens the shot and hides the muzzle flash.",
    "desc_de": "Dämpft den Schuss und verbirgt das Mündungsfeuer.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_muzzle_compensator_medium",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "Compensator (SMG)",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Muzzle_Compensator_Medium.png",
    "desc": "Reduces recoil.",
    "desc_de": "Verringert den Rückstoß.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_muzzle_flashhider_medium",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "Flash Hider (SMG)",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Muzzle_FlashHider_Medium.png",
    "desc": "Hides the muzzle flash and lowers recoil slightly.",
    "desc_de": "Verbirgt das Mündungsfeuer und senkt den Rückstoß leicht.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_magazine_extended_small",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "Extended Mag (Pistol)",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Magazine_Extended_Small.png",
    "desc": "More rounds per magazine.",
    "desc_de": "Mehr Schuss pro Magazin.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_magazine_quickdraw_small",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "Quickdraw Mag (Pistol)",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Magazine_QuickDraw_Small.png",
    "desc": "Shorter reload time.",
    "desc_de": "Kürzere Nachladezeit.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_magazine_extendedquickdraw_small",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "Extended Quickdraw Mag (Pistol)",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Magazine_ExtendedQuickDraw_Small.png",
    "desc": "More rounds and a shorter reload time.",
    "desc_de": "Mehr Schuss und kürzere Nachladezeit.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_muzzle_suppressor_small",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "Suppressor (Pistol)",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Muzzle_Suppressor_Small.png",
    "desc": "Dampens the shot and hides the muzzle flash.",
    "desc_de": "Dämpft den Schuss und verbirgt das Mündungsfeuer.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_magazine_extended_sniperrifle",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "Extended Mag (SR)",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Magazine_Extended_SniperRifle.png",
    "desc": "More rounds per magazine.",
    "desc_de": "Mehr Schuss pro Magazin.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_magazine_quickdraw_sniperrifle",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "Quickdraw Mag (SR)",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Magazine_QuickDraw_SniperRifle.png",
    "desc": "Shorter reload time.",
    "desc_de": "Kürzere Nachladezeit.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_magazine_extendedquickdraw_sniperrifle",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "Extended Quickdraw Mag (SR)",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Magazine_ExtendedQuickDraw_SniperRifle.png",
    "desc": "More rounds and a shorter reload time.",
    "desc_de": "Mehr Schuss und kürzere Nachladezeit.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_muzzle_suppressor_sniperrifle",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "Suppressor (SR)",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Muzzle_Suppressor_SniperRifle.png",
    "desc": "Dampens the shot and hides the muzzle flash.",
    "desc_de": "Dämpft den Schuss und verbirgt das Mündungsfeuer.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_muzzle_compensator_sniperrifle",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "Compensator (SR)",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Muzzle_Compensator_SniperRifle.png",
    "desc": "Reduces recoil.",
    "desc_de": "Verringert den Rückstoß.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_muzzle_flashhider_sniperrifle",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "Flash Hider (SR)",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Muzzle_FlashHider_SniperRifle.png",
    "desc": "Hides the muzzle flash and lowers recoil slightly.",
    "desc_de": "Verbirgt das Mündungsfeuer und senkt den Rückstoß leicht.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_muzzle_choke",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "Choke (SG)",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Muzzle_Choke.png",
    "desc": "Tightens the spread of shotguns.",
    "desc_de": "Verringert die Streuung von Schrotflinten.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_duckbill",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "Duckbill (SG)",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Duckbill.png",
    "desc": "Spreads the pellets horizontally.",
    "desc_de": "Verteilt die Schrotkugeln in die Breite.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_lower_foregrip",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "Vertical Foregrip",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Lower_Foregrip.png",
    "desc": "Reduces vertical recoil.",
    "desc_de": "Verringert den senkrechten Rückstoß.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_lower_angledforegrip",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "Angled Foregrip",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Lower_AngledForeGrip.png",
    "desc": "Reduces horizontal recoil.",
    "desc_de": "Verringert den seitlichen Rückstoß.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_half_grip",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "Half Grip",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Half_Grip.png",
    "desc": "Reduces recoil and speeds up recovery.",
    "desc_de": "Verringert den Rückstoß und beschleunigt die Erholung.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_light_grip",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "Light Grip",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Light_Grip.png",
    "desc": "Helps with fast single shots.",
    "desc_de": "Hilft bei schnellen Einzelschüssen.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_thumb_grip",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "Thumb Grip",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Thumb_Grip.png",
    "desc": "Aims down sights faster.",
    "desc_de": "Schnelleres Anvisieren.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_lower_laserpointer",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "Laser Sight",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Lower_LaserPointer.png",
    "desc": "Tighter spread when firing from the hip.",
    "desc_de": "Weniger Streuung beim Schießen aus der Hüfte.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_stock_ar_composite",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "Tactical Stock",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Stock_AR_Composite.png",
    "desc": "Steadier aim for the weapons that accept it.",
    "desc_de": "Ruhigeres Zielen bei den passenden Waffen.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_stock_sniperrifle_cheekpad",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "Cheek Pad",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Stock_SniperRifle_CheekPad.png",
    "desc": "Less sway for DMR and SR.",
    "desc_de": "Weniger Schwanken bei DMR und SR.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_stock_sniperrifle_bulletloops",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "Bullet Loops (SR)",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Stock_SniperRifle_BulletLoops.png",
    "desc": "Faster reload for bolt-action rifles.",
    "desc_de": "Schnelleres Nachladen bei Repetiergewehren.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_stock_shotgun_bulletloops",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "Bullet Loops (SG)",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Stock_Shotgun_BulletLoops.png",
    "desc": "Faster reload for shotguns.",
    "desc_de": "Schnelleres Nachladen bei Schrotflinten.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_stock_uzi",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "Stock (Micro UZI)",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Stock_UZI.png",
    "desc": "Steadier aim with the Micro UZI.",
    "desc_de": "Ruhigeres Zielen mit der Micro UZI.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_upper_dotsight_01",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "Red Dot Sight",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Upper_DotSight_01.png",
    "desc": "Clear sight for close range.",
    "desc_de": "Klares Visier für kurze Distanz.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_upper_holosight",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "Holographic Sight",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Upper_Holosight.png",
    "desc": "Wide view for close range.",
    "desc_de": "Breites Sichtfeld für kurze Distanz.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_upper_canted_sight",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "Canted Sight",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Upper_Canted_sight.png",
    "desc": "Second sight at an angle, next to the main scope.",
    "desc_de": "Zweites, schräg montiertes Visier neben dem Hauptvisier.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_upper_aimpoint2x_01",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "2x Scope",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Upper_Aimpoint2X_01.png",
    "desc": "Two times magnification.",
    "desc_de": "Zweifache Vergrößerung.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_upper_3x",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "3x Scope",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Upper_3x.png",
    "desc": "Three times magnification.",
    "desc_de": "Dreifache Vergrößerung.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_upper_acog_01",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "4x Scope",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Upper_ACOG_01.png",
    "desc": "Four times magnification.",
    "desc_de": "Vierfache Vergrößerung.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_upper_thermal_4x",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "4x Thermal Scope",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Upper_THERMAL_4x.png",
    "desc": "Shows heat, so players stand out.",
    "desc_de": "Zeigt Wärme, dadurch heben sich Spieler ab.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_upper_6x",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "6x Scope",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Upper_6x.png",
    "desc": "Six times magnification, adjustable.",
    "desc_de": "Sechsfache Vergrößerung, verstellbar.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_upper_cqbss",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "8x Scope",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Upper_CQBSS.png",
    "desc": "Eight times magnification for long range.",
    "desc_de": "Achtfache Vergrößerung für große Distanz.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  },
  {
    "id": "pubg_att_upper_pm2_01",
    "game": "pubg",
    "category": "primary",
    "pubgCategory": "Attachment",
    "type": "Attachment",
    "name": "15x Scope",
    "caliber": "–",
    "capacity": "–",
    "image": "https://pubg.wiki.gg/images/Icon_attach_Upper_PM2_01.png",
    "desc": "Highest magnification, for sniper rifles.",
    "desc_de": "Höchste Vergrößerung, für Scharfschützengewehre.",
    "tactical": "",
    "tactical_de": "",
    "maps": [
      "Erangel",
      "Miramar",
      "Sanhok",
      "Vikendi",
      "Taego",
      "Deston",
      "Rondo"
    ],
    "damage": 0,
    "fireRate": 0,
    "noStats": true,
    "skins": []
  }
];

/** Weapon skins with their own picture from pubg.wiki.gg, by weapon id. */
export const PUBG_WIKI_SKINS: Record<string, PubgWeaponSkin[]> = {
  "pubg_aug": [
    {
      "id": "wiki_arcticdigitalaug",
      "name": "Arctic Digital AUG",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Arctic_Digital_AUG.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_hotdropperaug",
      "name": "Hot Dropper AUG",
      "rarity": "Rare",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Hot_Dropper_AUG.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_luuaulersaug",
      "name": "Luuauler's AUG",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Luuauler%27s_AUG.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_rangedatlasaug",
      "name": "Ranged Atlas AUG",
      "rarity": "Rare",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Ranged_Atlas_AUG.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_silverplateaug",
      "name": "Silver Plate AUG",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Silver_Plate_AUG.png",
      "unlockedBy": ""
    }
  ],
  "pubg_awm": [
    {
      "id": "wiki_arcticdigitalawm",
      "name": "Arctic Digital AWM",
      "rarity": "Rare",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Arctic_Digital_AWM.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_battlestatbloodycombawm",
      "name": "BATTLESTAT Bloodycomb AWM",
      "rarity": "Legendary",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_BATTLESTAT_Bloodycomb_AWM.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_goldplateawm",
      "name": "Gold Plate AWM",
      "rarity": "Elite",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Gold_Plate_AWM.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_jungledigitalawm",
      "name": "Jungle Digital AWM",
      "rarity": "Elite",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Jungle_Digital_AWM.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_pearldynastyawm",
      "name": "Pearl Dynasty AWM",
      "rarity": "Epic",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Pearl_Dynasty_AWM.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_wakgoodsawm",
      "name": "Wakgood's AWM",
      "rarity": "Event",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Wakgood%27s_AWM.png",
      "unlockedBy": ""
    }
  ],
  "pubg_kar98k": [
    {
      "id": "wiki_arcticdigitalkar98k",
      "name": "Arctic Digital Kar98k",
      "rarity": "Elite",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Arctic_Digital_Kar98k.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_avantguardkar98k",
      "name": "Avant Guard Kar98k",
      "rarity": "Rare",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Avant_Guard_Kar98k.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_desertdigitalkar98k",
      "name": "Desert Digital Kar98k",
      "rarity": "Rare",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Desert_Digital_Kar98k.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_frostbitekar98k",
      "name": "Frostbite Kar98k",
      "rarity": "Legendary",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Frostbite_Kar98k.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_ghostedkar98k",
      "name": "Ghosted Kar98k",
      "rarity": "Event",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Ghosted_Kar98k.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_horizonzerodawneclipsekar98k",
      "name": "Horizon Zero Dawn Eclipse Kar98k",
      "rarity": "Event",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Horizon_Zero_Dawn_Eclipse_Kar98k.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_lumiskar98k",
      "name": "Lumi's Kar98k",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Lumi%27s_Kar98k.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_pgc2019kar98k",
      "name": "PGC 2019 Kar98k",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_PGC_2019_Kar98k.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_peaceonearthkar98k",
      "name": "Peace on Earth Kar98k",
      "rarity": "Legendary",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Peace_on_Earth_Kar98k.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_ruggedbeigekar98k",
      "name": "Rugged (Beige) Kar98k",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Rugged_%28Beige%29_Kar98k.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_ruggedorangekar98k",
      "name": "Rugged (Orange) Kar98k",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Rugged_%28Orange%29_Kar98k.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_sacrielskar98k",
      "name": "Sacriel's Kar98k",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Sacriel%27s_Kar98k.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_sharkbitekar98k",
      "name": "Shark Bite Kar98k",
      "rarity": "Legendary",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Shark_Bite_Kar98k.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_skolkar98k",
      "name": "Skol Kar98k",
      "rarity": "Elite",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Skol_Kar98k.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_speedmomentumkar98k",
      "name": "Speed & Momentum Kar98k",
      "rarity": "Event",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Speed_%26_Momentum_Kar98k.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_turquoisedelightkar98k",
      "name": "Turquoise Delight Kar98k",
      "rarity": "Epic",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Turquoise_Delight_Kar98k.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_xddskar98k",
      "name": "XDD’s Kar98k",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_XDD%E2%80%99s_Kar98k.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_mansonskar98k",
      "name": "manson’s Kar98k",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_manson%E2%80%99s_Kar98k.png",
      "unlockedBy": ""
    }
  ],
  "pubg_m16a4": [
    {
      "id": "wiki_arcticdigitalm16a4",
      "name": "Arctic Digital M16A4",
      "rarity": "Rare",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Arctic_Digital_M16A4.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_battlestatriptidem16a4",
      "name": "BATTLESTAT Rip Tide M16A4",
      "rarity": "Legendary",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_BATTLESTAT_Rip_Tide_M16A4.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_coldbloodedm16a4",
      "name": "Cold Blooded M16A4",
      "rarity": "Rare",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Cold_Blooded_M16A4.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_crocbitem16a4",
      "name": "Croc Bite M16A4",
      "rarity": "Event",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Croc_Bite_M16A4.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_jungledigitalm16a4",
      "name": "Jungle Digital M16A4",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Jungle_Digital_M16A4.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_karakinjewelm16a4",
      "name": "Karakin Jewel M16A4",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Karakin_Jewel_M16A4.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_maddogm16a4",
      "name": "MadDog M16A4",
      "rarity": "Elite",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_MadDog_M16A4.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_redlinem16a4",
      "name": "Red Line M16A4",
      "rarity": "Elite",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Red_Line_M16A4.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_ruggedbeigem16a4",
      "name": "Rugged (Beige) M16A4",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Rugged_%28Beige%29_M16A4.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_sharkbitem16a4",
      "name": "Shark Bite M16A4",
      "rarity": "Epic",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Shark_Bite_M16A4.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_turquoisedelightm16a4",
      "name": "Turquoise Delight M16A4",
      "rarity": "Epic",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Turquoise_Delight_M16A4.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_shroudsm16a4",
      "name": "shroud's M16A4",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_shroud%27s_M16A4.png",
      "unlockedBy": ""
    }
  ],
  "pubg_m24": [
    {
      "id": "wiki_arcticdigitalm24",
      "name": "Arctic Digital M24",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Arctic_Digital_M24.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_constrictorm24",
      "name": "Constrictor M24",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Constrictor_M24.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_jennajuliensm24",
      "name": "JennaJulien's M24",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_JennaJulien%27s_M24.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_luckyknightm24",
      "name": "Lucky Knight M24",
      "rarity": "Elite",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Lucky_Knight_M24.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_refinedxolotlm24",
      "name": "Refined Xolotl M24",
      "rarity": "Epic",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Refined_Xolotl_M24.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_spygeasm24",
      "name": "SPYGEA's M24",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_SPYGEA%27s_M24.png",
      "unlockedBy": ""
    }
  ],
  "pubg_m249": [
    {
      "id": "wiki_arcticdigitalm249",
      "name": "Arctic Digital M249",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Arctic_Digital_M249.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_bodydropperm249",
      "name": "Body Dropper M249",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Body_Dropper_M249.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_snowleopardm249",
      "name": "Snow Leopard M249",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Snow_Leopard_M249.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_weatheredmustangm249",
      "name": "Weathered Mustang M249",
      "rarity": "Rare",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Weathered_Mustang_M249.png",
      "unlockedBy": ""
    }
  ],
  "pubg_m416": [
    {
      "id": "wiki_arcticdigitalm416",
      "name": "Arctic Digital M416",
      "rarity": "Elite",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Arctic_Digital_M416.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_cigarettestvsm416",
      "name": "CigaretteSTV's M416",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_CigaretteSTV%27s_M416.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_crimsonsnowflakem416",
      "name": "Crimson Snowflake M416",
      "rarity": "Epic",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Crimson_Snowflake_M416.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_desertdigitalm416",
      "name": "Desert Digital M416",
      "rarity": "Elite",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Desert_Digital_M416.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_fullautumnm416",
      "name": "Full Autumn M416",
      "rarity": "Event",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Full_Autumn_M416.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_goldplatem416",
      "name": "Gold Plate M416",
      "rarity": "Elite",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Gold_Plate_M416.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_jungledigitalm416",
      "name": "Jungle Digital M416",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Jungle_Digital_M416.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_neoticachsm416",
      "name": "NeoticaCH's M416",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_NeoticaCH%27s_M416.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_pgc2019m416",
      "name": "PGC 2019 M416",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_PGC_2019_M416.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_piratekimsm416",
      "name": "Pirate KIM's M416",
      "rarity": "Event",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Pirate_KIM%27s_M416.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_ruggedorangem416",
      "name": "Rugged (Orange) M416",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Rugged_%28Orange%29_M416.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_silverplatem416",
      "name": "Silver Plate M416",
      "rarity": "Elite",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Silver_Plate_M416.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_speedmomentumm416",
      "name": "Speed & Momentum M416",
      "rarity": "Event",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Speed_%26_Momentum_M416.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_tenebresmarbledm416",
      "name": "Tenebres Marbled M416",
      "rarity": "Rare",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Tenebres_Marbled_M416.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_ticktockm416",
      "name": "Tick Tock M416",
      "rarity": "Epic",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Tick_Tock_M416.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_wakgoodsm416",
      "name": "Wakgood's M416",
      "rarity": "Event",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Wakgood%27s_M416.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_chengzism416",
      "name": "chengzi’s M416",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_chengzi%E2%80%99s_M416.png",
      "unlockedBy": ""
    }
  ],
  "pubg_uzi": [
    {
      "id": "wiki_arcticdigitalmicrouzi",
      "name": "Arctic Digital Micro UZI",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Arctic_Digital_Micro_UZI.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_desertdigitalmicrouzi",
      "name": "Desert Digital Micro UZI",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Desert_Digital_Micro_UZI.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_pearldynastymicrouzi",
      "name": "Pearl Dynasty Micro UZI",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Pearl_Dynasty_Micro_UZI.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_refinedhermesmicrouzi",
      "name": "Refined Hermes Micro UZI",
      "rarity": "Elite",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Refined_Hermes_Micro_UZI.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_trifectamicrouzi",
      "name": "Trifecta Micro UZI",
      "rarity": "Rare",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Trifecta_Micro_UZI.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_xargonsmicrouzi",
      "name": "Xargon's Micro UZI",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Xargon%27s_Micro_UZI.png",
      "unlockedBy": ""
    }
  ],
  "pubg_p92": [
    {
      "id": "wiki_arcticdigitalp92",
      "name": "Arctic Digital P92",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Arctic_Digital_P92.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_battlestatriptidep92",
      "name": "BATTLESTAT Rip Tide P92",
      "rarity": "Legendary",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_BATTLESTAT_Rip_Tide_P92.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_desertdigitalp92",
      "name": "Desert Digital P92",
      "rarity": "Rare",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Desert_Digital_P92.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_goldplatep92",
      "name": "Gold Plate P92",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Gold_Plate_P92.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_pearldynastyp92",
      "name": "Pearl Dynasty P92",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Pearl_Dynasty_P92.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_redlinep92",
      "name": "Red Line P92",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Red_Line_P92.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_routewarriorp92",
      "name": "Route Warrior P92",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Route_Warrior_P92.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_trifectap92",
      "name": "Trifecta P92",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Trifecta_P92.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_velocityp92",
      "name": "Velocity P92",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Velocity_P92.png",
      "unlockedBy": ""
    }
  ],
  "pubg_r45": [
    {
      "id": "wiki_arcticdigitalr45",
      "name": "Arctic Digital R45",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Arctic_Digital_R45.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_desertdigitalr45",
      "name": "Desert Digital R45",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Desert_Digital_R45.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_engravedr45",
      "name": "Engraved R45",
      "rarity": "Event",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Engraved_R45.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_pathatlasr45",
      "name": "Path Atlas R45",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Path_Atlas_R45.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_wildcardr45",
      "name": "Wild Card R45",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Wild_Card_R45.png",
      "unlockedBy": ""
    }
  ],
  "pubg_scarl": [
    {
      "id": "wiki_arcticdigitalscarl",
      "name": "Arctic Digital SCAR-L",
      "rarity": "Elite",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Arctic_Digital_SCAR-L.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_battlestatbloodysnowdayscarl",
      "name": "BATTLESTAT Bloody Snowday SCAR-L",
      "rarity": "Legendary",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_BATTLESTAT_Bloody_Snowday_SCAR-L.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_bengalbladescarl",
      "name": "Bengal Blade SCAR-L",
      "rarity": "Event",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Bengal_Blade_SCAR-L.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_pgc2019scarl",
      "name": "PGC 2019 SCAR-L",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_PGC_2019_SCAR-L.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_refinedpegasusscarl",
      "name": "Refined Pegasus SCAR-L",
      "rarity": "Epic",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Refined_Pegasus_SCAR-L.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_ruggedorangescarl",
      "name": "Rugged (Orange) SCARL",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Rugged_%28Orange%29_SCARL.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_silverplatescarl",
      "name": "Silver Plate SCARL",
      "rarity": "Elite",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Silver_Plate_SCARL.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_trifectascarl",
      "name": "Trifecta SCARL",
      "rarity": "Elite",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Trifecta_SCARL.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_vintagerockscarl",
      "name": "Vintage Rock SCAR-L",
      "rarity": "Rare",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Vintage_Rock_SCAR-L.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_yearonescarl",
      "name": "Year One SCAR-L",
      "rarity": "Event",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Year_One_SCAR-L.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_ewanngsscarl",
      "name": "ewanng's SCAR-L",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_ewanng%27s_SCAR-L.png",
      "unlockedBy": ""
    }
  ],
  "pubg_sks": [
    {
      "id": "wiki_arcticdigitalsks",
      "name": "Arctic Digital SKS",
      "rarity": "Rare",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Arctic_Digital_SKS.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_avantguardsks",
      "name": "Avant Guard SKS",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Avant_Guard_SKS.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_battlestatriptidesks",
      "name": "BATTLESTAT Rip Tide SKS",
      "rarity": "Legendary",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_BATTLESTAT_Rip_Tide_SKS.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_giftshopsks",
      "name": "Gift Shop SKS",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Gift_Shop_SKS.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_goldplatesks",
      "name": "Gold Plate SKS",
      "rarity": "Elite",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Gold_Plate_SKS.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_jungledigitalsks",
      "name": "Jungle Digital SKS",
      "rarity": "Rare",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Jungle_Digital_SKS.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_luckyknightsks",
      "name": "Lucky Knight SKS",
      "rarity": "Elite",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Lucky_Knight_SKS.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_piratekimssks",
      "name": "Pirate KIM's SKS",
      "rarity": "Event",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Pirate_KIM%27s_SKS.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_ruggedbeigesks",
      "name": "Rugged (Beige) SKS",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Rugged_%28Beige%29_SKS.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_velocitysks",
      "name": "Velocity SKS",
      "rarity": "Elite",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Velocity_SKS.png",
      "unlockedBy": ""
    }
  ],
  "pubg_sawed_off": [
    {
      "id": "wiki_arcticdigitalsawedoff",
      "name": "Arctic Digital Sawed-Off",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Arctic_Digital_Sawed-Off.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_desertdigitalsawedoff",
      "name": "Desert Digital Sawed-Off",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Desert_Digital_Sawed-Off.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_goldplatesawedoff",
      "name": "Gold Plate Sawed-Off",
      "rarity": "Rare",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Gold_Plate_Sawed-Off.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_hexadeathimalsawedoff",
      "name": "Hexadeathimal Sawed-off",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Hexadeathimal_Sawed-off.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_leopardsawedoff",
      "name": "Leopard Sawed-Off",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Leopard_Sawed-Off.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_pearldynastysawedoff",
      "name": "Pearl Dynasty Sawed-Off",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Pearl_Dynasty_Sawed-Off.png",
      "unlockedBy": ""
    }
  ],
  "pubg_tommy": [
    {
      "id": "wiki_arcticdigitaltommygun",
      "name": "Arctic Digital Tommy Gun",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Arctic_Digital_Tommy_Gun.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_eleganttommygun",
      "name": "Elegant Tommy Gun",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Elegant_Tommy_Gun.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_routewarriortommygun",
      "name": "Route Warrior Tommy Gun",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Route_Warrior_Tommy_Gun.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_silverplatetommygun",
      "name": "Silver Plate Tommy Gun",
      "rarity": "Rare",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Silver_Plate_Tommy_Gun.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_turquoisedelighttommygun",
      "name": "Turquoise Delight Tommy Gun",
      "rarity": "Elite",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Turquoise_Delight_Tommy_Gun.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_weatheredmustangtommygun",
      "name": "Weathered Mustang Tommy Gun",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Weathered_Mustang_Tommy_Gun.png",
      "unlockedBy": ""
    }
  ],
  "pubg_ump": [
    {
      "id": "wiki_arcticdigitalump45",
      "name": "Arctic Digital UMP45",
      "rarity": "Classic",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Arctic_Digital_UMP45.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_battlestatconvergenceump45",
      "name": "BATTLESTAT Convergence UMP45",
      "rarity": "Classic",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_BATTLESTAT_Convergence_UMP45.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_giftshopump45",
      "name": "Gift Shop UMP45",
      "rarity": "Classic",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Gift_Shop_UMP45.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_gloryump45",
      "name": "Glory UMP45",
      "rarity": "Classic",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Glory_UMP45.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_goldplateump45",
      "name": "Gold Plate UMP45",
      "rarity": "Classic",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Gold_Plate_UMP45.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_maddogump45",
      "name": "MadDog UMP45",
      "rarity": "Classic",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_MadDog_UMP45.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_prettydangerousump45",
      "name": "Pretty Dangerous UMP45",
      "rarity": "Classic",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Pretty_Dangerous_UMP45.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_redlineump45",
      "name": "Red Line UMP45",
      "rarity": "Classic",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Red_Line_UMP45.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_ruggedorangeump45",
      "name": "Rugged (Orange) UMP45",
      "rarity": "Classic",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Rugged_%28Orange%29_UMP45.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_silverplateump45",
      "name": "Silver Plate UMP45",
      "rarity": "Classic",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Silver_Plate_UMP45.png",
      "unlockedBy": ""
    }
  ],
  "pubg_vector": [
    {
      "id": "wiki_arcticdigitalvector",
      "name": "Arctic Digital Vector",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Arctic_Digital_Vector.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_battlestatriptidevector",
      "name": "BATTLESTAT Rip Tide Vector",
      "rarity": "Legendary",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_BATTLESTAT_Rip_Tide_Vector.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_goldplatevector",
      "name": "Gold Plate Vector",
      "rarity": "Rare",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Gold_Plate_Vector.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_refinedaeolusvector",
      "name": "Refined Aeolus Vector",
      "rarity": "Elite",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Refined_Aeolus_Vector.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_silverplatevector",
      "name": "Silver Plate Vector",
      "rarity": "Rare",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Silver_Plate_Vector.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_vintagerockvector",
      "name": "Vintage Rock Vector",
      "rarity": "Rare",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Vintage_Rock_Vector.png",
      "unlockedBy": ""
    }
  ],
  "pubg_win94": [
    {
      "id": "wiki_arcticdigitalwin94",
      "name": "Arctic Digital Win94",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Arctic_Digital_Win94.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_desertatlaswin94",
      "name": "Desert Atlas Win94",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Desert_Atlas_Win94.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_desertdigitalwin94",
      "name": "Desert Digital Win94",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Desert_Digital_Win94.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_goldplatewin94",
      "name": "Gold Plate Win94",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Gold_Plate_Win94.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_gunsmithcrimsonwin94",
      "name": "Gunsmith Crimson Win94",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Gunsmith_Crimson_Win94.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_serpentskisswin94",
      "name": "Serpents Kiss Win94",
      "rarity": "Rare",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Serpents_Kiss_Win94.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_wildcardwin94",
      "name": "Wild Card Win94",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Wild_Card_Win94.png",
      "unlockedBy": ""
    }
  ],
  "pubg_akm": [
    {
      "id": "wiki_asheksakm",
      "name": "Ashek's AKM",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Ashek%27s_AKM.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_battlestatindustrialsecurityakm",
      "name": "BATTLESTAT Industrial Security AKM",
      "rarity": "Legendary",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_BATTLESTAT_Industrial_Security_AKM.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_ghostedakm",
      "name": "Ghosted AKM",
      "rarity": "Event",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Ghosted_AKM.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_gloryakm",
      "name": "Glory AKM",
      "rarity": "Legendary",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Glory_AKM.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_goldplateakm",
      "name": "Gold Plate AKM",
      "rarity": "Epic",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Gold_Plate_AKM.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_gunsmithcrimsonakm",
      "name": "Gunsmith Crimson AKM",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Gunsmith_Crimson_AKM.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_pgc2019akm",
      "name": "PGC 2019 AKM",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_PGC_2019_AKM.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_prettydangerousakm",
      "name": "Pretty Dangerous AKM",
      "rarity": "Elite",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Pretty_Dangerous_AKM.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_redshotcallerakm",
      "name": "Red Shot Caller AKM",
      "rarity": "Elite",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Red_Shot_Caller_AKM.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_ruggedorangeakm",
      "name": "Rugged (Orange) AKM",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Rugged_%28Orange%29_AKM.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_serpentskissakm",
      "name": "Serpents Kiss AKM",
      "rarity": "Elite",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Serpents_Kiss_AKM.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_tenebresmarbledakm",
      "name": "Tenebres Marbled AKM",
      "rarity": "Rare",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Tenebres_Marbled_AKM.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_tenebreswrappedakm",
      "name": "Tenebres Wrapped AKM",
      "rarity": "Legendary",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Tenebres_Wrapped_AKM.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_velocityakm",
      "name": "Velocity AKM",
      "rarity": "Elite",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Velocity_AKM.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_xinghunsakm",
      "name": "XingHun’s AKM",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_XingHun%E2%80%99s_AKM.png",
      "unlockedBy": ""
    }
  ],
  "pubg_crossbow": [
    {
      "id": "wiki_ashekscrossbow",
      "name": "Ashek's Crossbow",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Ashek%27s_Crossbow.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_giftshopcrossbow",
      "name": "Gift Shop Crossbow",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Gift_Shop_Crossbow.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_just9nscrossbow",
      "name": "Just9n's Crossbow",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Just9n%27s_Crossbow.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_leopardcrossbow",
      "name": "Leopard Crossbow",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Leopard_Crossbow.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_oceanicatlascrossbow",
      "name": "Oceanic Atlas Crossbow",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Oceanic_Atlas_Crossbow.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_ruggedbeigecrossbow",
      "name": "Rugged (Beige) Crossbow",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Rugged_%28Beige%29_Crossbow.png",
      "unlockedBy": ""
    }
  ],
  "pubg_deagle": [
    {
      "id": "wiki_avantguarddeagle",
      "name": "Avant Guard Deagle",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Avant_Guard_Deagle.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_giftshopdeagle",
      "name": "Gift Shop Deagle",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Gift_Shop_Deagle.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_pearldynastydeagle",
      "name": "Pearl Dynasty Deagle",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Pearl_Dynasty_Deagle.png",
      "unlockedBy": ""
    }
  ],
  "pubg_mutant": [
    {
      "id": "wiki_avantguardmk47mutant",
      "name": "Avant Guard Mk47 Mutant",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Avant_Guard_Mk47_Mutant.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_battlestatdangerzonemk47mutant",
      "name": "BATTLESTAT Danger Zone Mk47 Mutant",
      "rarity": "Legendary",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_BATTLESTAT_Danger_Zone_Mk47_Mutant.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_vintagerockmk47",
      "name": "Vintage Rock MK47",
      "rarity": "Classic",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Vintage_Rock_MK47.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_shroudsmk47mutant",
      "name": "shroud's Mk47 Mutant",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_shroud%27s_Mk47_Mutant.png",
      "unlockedBy": ""
    }
  ],
  "pubg_bizon": [
    {
      "id": "wiki_avantguardpp19bizon",
      "name": "Avant Guard PP-19 Bizon",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Avant_Guard_PP-19_Bizon.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_guerrillapp19bizon",
      "name": "Guerrilla PP-19 Bizon",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Guerrilla_PP-19_Bizon.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_gunsmithcobaltpp19bizon",
      "name": "Gunsmith Cobalt PP-19 Bizon",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Gunsmith_Cobalt_PP-19_Bizon.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_pythonpp19bizon",
      "name": "Python PP-19 Bizon",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Python_PP-19_Bizon.png",
      "unlockedBy": ""
    }
  ],
  "pubg_s686": [
    {
      "id": "wiki_battlestatconvergences686",
      "name": "BATTLESTAT Convergence S686",
      "rarity": "Legendary",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_BATTLESTAT_Convergence_S686.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_engraveds686",
      "name": "Engraved S686",
      "rarity": "Event",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Engraved_S686.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_giftshops686",
      "name": "Gift Shop S686",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Gift_Shop_S686.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_goldplates686",
      "name": "Gold Plate S686",
      "rarity": "Legendary",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Gold_Plate_S686.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_prettydangerouss686",
      "name": "Pretty Dangerous S686",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Pretty_Dangerous_S686.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_redlines686",
      "name": "Red Line S686",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Red_Line_S686.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_ruggedbeiges686",
      "name": "Rugged (Beige) S686",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Rugged_%28Beige%29_S686.png",
      "unlockedBy": ""
    }
  ],
  "pubg_g36c": [
    {
      "id": "wiki_battlestatfinishlineg36c",
      "name": "BATTLESTAT Finish Line G36C",
      "rarity": "Legendary",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_BATTLESTAT_Finish_Line_G36C.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_elegantg36c",
      "name": "Elegant G36C",
      "rarity": "Rare",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Elegant_G36C.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_weatheredmustangg36c",
      "name": "Weathered Mustang G36C",
      "rarity": "Rare",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Weathered_Mustang_G36C.png",
      "unlockedBy": ""
    }
  ],
  "pubg_skorpion": [
    {
      "id": "wiki_battlestatfinishlineskorpion",
      "name": "BATTLESTAT Finish Line Skorpion",
      "rarity": "Legendary",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_BATTLESTAT_Finish_Line_Skorpion.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_celticknotskorpion",
      "name": "Celtic Knot Skorpion",
      "rarity": "Rare",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Celtic_Knot_Skorpion.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_redshotcallerskorpion",
      "name": "Red Shot Caller Skorpion",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Red_Shot_Caller_Skorpion.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_refinedtlacahuepanskorpion",
      "name": "Refined Tlacahuepan Skorpion",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Refined_Tlacahuepan_Skorpion.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_serpentskissskorpion",
      "name": "Serpents Kiss Skorpion",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Serpents_Kiss_Skorpion.png",
      "unlockedBy": ""
    }
  ],
  "pubg_qbu": [
    {
      "id": "wiki_battlestatfirestarterqbu",
      "name": "BATTLESTAT Firestarter QBU",
      "rarity": "Legendary",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_BATTLESTAT_Firestarter_QBU.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_gunsmithcobaltqbu",
      "name": "Gunsmith Cobalt QBU",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Gunsmith_Cobalt_QBU.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_refinedoxomoqbu",
      "name": "Refined Oxomo QBU",
      "rarity": "Epic",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Refined_Oxomo_QBU.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_serpentsbloodqbu",
      "name": "Serpents Blood QBU",
      "rarity": "Rare",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Serpents_Blood_QBU.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_tidalatlasqbu",
      "name": "Tidal Atlas QBU",
      "rarity": "Rare",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Tidal_Atlas_QBU.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_wildcardqbu",
      "name": "Wild Card QBU",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Wild_Card_QBU.png",
      "unlockedBy": ""
    }
  ],
  "pubg_groza": [
    {
      "id": "wiki_battlestatrefinedmictlantechtligroza",
      "name": "BATTLESTAT Refined Mictlantechtli Groza",
      "rarity": "Classic",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_BATTLESTAT_Refined_Mictlantechtli_Groza.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_goldplategroza",
      "name": "Gold Plate Groza",
      "rarity": "Elite",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Gold_Plate_Groza.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_weatheredmustanggroza",
      "name": "Weathered Mustang Groza",
      "rarity": "Elite",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Weathered_Mustang_Groza.png",
      "unlockedBy": ""
    }
  ],
  "pubg_beryl": [
    {
      "id": "wiki_battlestatriptideberylm762",
      "name": "BATTLESTAT Rip Tide Beryl M762",
      "rarity": "Legendary",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_BATTLESTAT_Rip_Tide_Beryl_M762.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_celticknotberylm762",
      "name": "Celtic Knot Beryl M762",
      "rarity": "Rare",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Celtic_Knot_Beryl_M762.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_coldbloodedberylm762",
      "name": "Cold Blooded Beryl M762",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Cold_Blooded_Beryl_M762.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_edbergsberyl",
      "name": "Edberg's Beryl",
      "rarity": "Classic",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Edberg%27s_Beryl.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_edbergsberylm762",
      "name": "Edberg's Beryl M762",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Edberg%27s_Beryl_M762.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_toxicberylm762",
      "name": "Toxic Beryl M762",
      "rarity": "Elite",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Toxic_Beryl_M762.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_chocotacosberylm762",
      "name": "chocoTaco's Beryl M762",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_chocoTaco%27s_Beryl_M762.png",
      "unlockedBy": ""
    }
  ],
  "pubg_mp5k": [
    {
      "id": "wiki_battlestatriptidemp5k",
      "name": "BATTLESTAT Rip Tide MP5K",
      "rarity": "Legendary",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_BATTLESTAT_Rip_Tide_MP5K.png.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_tenebresengravedmp5k",
      "name": "Tenebres Engraved MP5K",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Tenebres_Engraved_MP5K.png",
      "unlockedBy": ""
    }
  ],
  "pubg_p18c": [
    {
      "id": "wiki_battlestatriptidep18c",
      "name": "BATTLESTAT Rip Tide P18C",
      "rarity": "Legendary",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_BATTLESTAT_Rip_Tide_P18C.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_celticknotp18c",
      "name": "Celtic Knot P18C",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Celtic_Knot_P18C.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_crimsonsnowflakep18c",
      "name": "Crimson Snowflake P18C",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Crimson_Snowflake_P18C.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_desertdigitalp18c",
      "name": "Desert Digital P18C",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Desert_Digital_P18C.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_elegantp18c",
      "name": "Elegant P18C",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Elegant_P18C.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_jungledigitalp18c",
      "name": "Jungle Digital P18C",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Jungle_Digital_P18C.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_prettydangerousp18c",
      "name": "Pretty Dangerous P18C",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Pretty_Dangerous_P18C.png",
      "unlockedBy": ""
    }
  ],
  "pubg_qbz": [
    {
      "id": "wiki_battlestatriptideqbz",
      "name": "BATTLESTAT Rip Tide QBZ",
      "rarity": "Legendary",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_BATTLESTAT_Rip_Tide_QBZ.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_crimsonsnowflakeqbz",
      "name": "Crimson Snowflake QBZ",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Crimson_Snowflake_QBZ.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_serpentsbloodqbz",
      "name": "Serpents Blood QBZ",
      "rarity": "Elite",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Serpents_Blood_QBZ.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_ticktockqbz",
      "name": "Tick Tock QBZ",
      "rarity": "Elite",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Tick_Tock_QBZ.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_wildcardqbz",
      "name": "Wild Card QBZ",
      "rarity": "Rare",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Wild_Card_QBZ.png",
      "unlockedBy": ""
    }
  ],
  "pubg_s12k": [
    {
      "id": "wiki_battlestatriptides12k",
      "name": "BATTLESTAT Rip Tide S12K",
      "rarity": "Legendary",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_BATTLESTAT_Rip_Tide_S12K.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_elegants12k",
      "name": "Elegant S12K",
      "rarity": "Elite",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Elegant_S12K.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_goldplates12k",
      "name": "Gold Plate S12K",
      "rarity": "Epic",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Gold_Plate_S12K.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_gunsmithcrimsons12k",
      "name": "Gunsmith Crimson S12K",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Gunsmith_Crimson_S12K.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_karakinjewels12k",
      "name": "Karakin Jewel S12K",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Karakin_Jewel_S12K.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_maddogs12k",
      "name": "MadDog S12K",
      "rarity": "Elite",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_MadDog_S12K.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_refinedathenas12k",
      "name": "Refined Athena S12K",
      "rarity": "Elite",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Refined_Athena_S12K.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_routewarriors12k",
      "name": "Route Warrior S12K",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Route_Warrior_S12K.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_ruggedbeiges12k",
      "name": "Rugged (Beige) S12K",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Rugged_%28Beige%29_S12K.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_silverplates12k",
      "name": "Silver Plate S12K",
      "rarity": "Elite",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Silver_Plate_S12K.png",
      "unlockedBy": ""
    }
  ],
  "pubg_slr": [
    {
      "id": "wiki_battlestatriptideslr",
      "name": "BATTLESTAT Rip Tide SLR",
      "rarity": "Legendary",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_BATTLESTAT_Rip_Tide_SLR.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_breaksslr",
      "name": "BreaK's SLR",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_BreaK%27s_SLR.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_greenshotcallerslr",
      "name": "Green Shot Caller SLR",
      "rarity": "Rare",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Green_Shot_Caller_SLR.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_karakinjewelslr",
      "name": "Karakin Jewel SLR",
      "rarity": "Rare",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Karakin_Jewel_SLR.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_mazarin1ksslr",
      "name": "Mazarin1k's SLR",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Mazarin1k%27s_SLR.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_mithrainsslr",
      "name": "Mithrain's SLR",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Mithrain%27s_SLR.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_releensslr",
      "name": "ReleeN's SLR",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_ReleeN%27s_SLR.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_skipnhosslr",
      "name": "SkipNhO's SLR",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_SkipNhO%27s_SLR.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_swaggersslr",
      "name": "Swagger's SLR",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Swagger%27s_SLR.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_fuffenzsslr",
      "name": "fuffenz's SLR",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_fuffenz%27s_SLR.png",
      "unlockedBy": ""
    }
  ],
  "pubg_p1911": [
    {
      "id": "wiki_battlestatspartanp1911",
      "name": "BATTLESTAT Spartan P1911",
      "rarity": "Legendary",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_BATTLESTAT_Spartan_P1911.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_copperheadp1911",
      "name": "Copperhead P1911",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Copperhead_P1911.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_gunsmithcobaltp1911",
      "name": "Gunsmith Cobalt P1911",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Gunsmith_Cobalt_P1911.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_refinedhuixtocihuatlp1911",
      "name": "Refined Huixtocihuatl P1911",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Refined_Huixtocihuatl_P1911.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_toxicp1911",
      "name": "Toxic P1911",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Toxic_P1911.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_turquoisedelightp1911",
      "name": "Turquoise Delight P1911",
      "rarity": "Rare",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Turquoise_Delight_P1911.png",
      "unlockedBy": ""
    }
  ],
  "pubg_machete": [
    {
      "id": "wiki_badlandskukri",
      "name": "Badlands Kukri",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Badlands_Kukri.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_okboomerang",
      "name": "OK Boomerang",
      "rarity": "Rare",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_OK_Boomerang.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_sawbackmachete",
      "name": "Sawback Machete",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Sawback_Machete.png",
      "unlockedBy": ""
    }
  ],
  "pubg_dp28": [
    {
      "id": "wiki_blueshotcallerdp28",
      "name": "Blue Shot Caller DP-28",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Blue_Shot_Caller_DP-28.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_silverplatedp28",
      "name": "Silver Plate DP-28",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Silver_Plate_DP-28.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_tribalraptordp28",
      "name": "Tribal Raptor DP-28",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Tribal_Raptor_DP-28.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_vintagerockdp28",
      "name": "Vintage Rock DP-28",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Vintage_Rock_DP-28.png",
      "unlockedBy": ""
    }
  ],
  "pubg_vss": [
    {
      "id": "wiki_blueshotcallervss",
      "name": "Blue Shot Caller VSS",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Blue_Shot_Caller_VSS.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_bodydroppervss",
      "name": "Body Dropper VSS",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Body_Dropper_VSS.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_frostbitevss",
      "name": "Frostbite VSS",
      "rarity": "Rare",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Frostbite_VSS.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_lillexisvss",
      "name": "Lil Lexi's VSS",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Lil_Lexi%27s_VSS.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_p4wnyhofsvss",
      "name": "P4wnyhof's VSS",
      "rarity": "Classic",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_P4wnyhof%27s_VSS.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_silverplatevss",
      "name": "Silver Plate VSS",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Silver_Plate_VSS.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_toxicvss",
      "name": "Toxic VSS",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Toxic_VSS.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_wackyjacky101svss",
      "name": "WackyJacky101's VSS",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_WackyJacky101%27s_VSS.png",
      "unlockedBy": ""
    }
  ],
  "pubg_dbs": [
    {
      "id": "wiki_celticknotdbs",
      "name": "Celtic Knot DBS",
      "rarity": "Rare",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Celtic_Knot_DBS.png",
      "unlockedBy": ""
    }
  ],
  "pubg_mk14": [
    {
      "id": "wiki_cobramk14ebr",
      "name": "Cobra Mk14 EBR",
      "rarity": "Classic",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Cobra_Mk14_EBR.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_hotdroppermk14",
      "name": "Hot Dropper Mk14",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Hot_Dropper_Mk14.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_routewarriormk14",
      "name": "Route Warrior Mk14",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Route_Warrior_Mk14.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_tenebresengravedmk14ebr",
      "name": "Tenebres Engraved Mk14 EBR",
      "rarity": "Classic",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Tenebres_Engraved_Mk14_EBR.png",
      "unlockedBy": ""
    }
  ],
  "pubg_pan": [
    {
      "id": "wiki_dahmien7schampionpan",
      "name": "Dahmien7's Champion Pan",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Dahmien7%27s_Champion_Pan.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_fgschampionpanopgamingrangers",
      "name": "FGS Champion Pan OP Gaming Rangers",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_FGS_Champion_Pan_OP_Gaming_Rangers.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_gllgrandslamchampionpanfazeclan",
      "name": "GLL Grand Slam Champion Pan FaZe Clan",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_GLL_Grand_Slam_Champion_Pan_FaZe_Clan.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_horizonzerodawnpan",
      "name": "Horizon Zero Dawn Pan",
      "rarity": "Event",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Horizon_Zero_Dawn_Pan.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_metasiaserieschampionpangeng",
      "name": "MET Asia Series Champion Pan Gen.G",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_MET_Asia_Series_Champion_Pan_Gen.G.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_pgc2019pan",
      "name": "PGC 2019 Pan",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_PGC_2019_Pan.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_pubgnationscup2019pan",
      "name": "PUBG Nations Cup 2019 Pan",
      "rarity": "Legendary",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_PUBG_Nations_Cup_2019_Pan.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_panofjudgment",
      "name": "Pan of Judgment",
      "rarity": "Classic",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Pan_of_Judgment.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_targetpracticepan",
      "name": "Target Practice Pan",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Target_Practice_Pan.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_theolivebranchpan",
      "name": "The Olive Branch Pan",
      "rarity": "Contraband",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_The_Olive_Branch_Pan.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_thztvschampionpan",
      "name": "thz tv's Champion Pan",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_thz_tv%27s_Champion_Pan.png",
      "unlockedBy": ""
    }
  ],
  "pubg_mini14": [
    {
      "id": "wiki_desertdigitalmini14",
      "name": "Desert Digital Mini14",
      "rarity": "Rare",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Desert_Digital_Mini14.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_hexadeathimalmini14",
      "name": "Hexadeathimal Mini 14",
      "rarity": "Elite",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Hexadeathimal_Mini_14.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_pgc2019mini14",
      "name": "PGC 2019 Mini 14",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_PGC_2019_Mini_14.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_refinedartemismini14",
      "name": "Refined Artemis Mini14",
      "rarity": "Epic",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Refined_Artemis_Mini14.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_silverplatemini14",
      "name": "Silver Plate Mini14",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Silver_Plate_Mini14.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_venetianmini14",
      "name": "Venetian Mini14",
      "rarity": "Legendary",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Venetian_Mini14.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_vintagerockmini14",
      "name": "Vintage Rock Mini-14",
      "rarity": "Elite",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Vintage_Rock_Mini-14.png",
      "unlockedBy": ""
    }
  ],
  "pubg_crowbar": [
    {
      "id": "wiki_fireaxe",
      "name": "Fire Axe",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Fire_Axe.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_harleyquinngoodnightbat",
      "name": "Harley Quinn Good Night Bat",
      "rarity": "Legendary",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Harley_Quinn_Good_Night_Bat.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_militaryspade",
      "name": "Military Spade",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Military_Spade.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_npl2019phase3bat",
      "name": "NPL 2019 Phase 3 Bat",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_NPL_2019_Phase_3_Bat.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_pcl2019summerbat",
      "name": "PCL 2019 Summer Bat",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_PCL_2019_Summer_Bat.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_pel2019phase3bat",
      "name": "PEL 2019 Phase 3 Bat",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_PEL_2019_Phase_3_Bat.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_pjs2019phase3bat",
      "name": "PJS 2019 Phase 3 Bat",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_PJS_2019_Phase_3_Bat.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_pkl2019phase3bat",
      "name": "PKL 2019 Phase 3 Bat",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_PKL_2019_Phase_3_Bat.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_pml2019phase3bat",
      "name": "PML 2019 Phase 3 Bat",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_PML_2019_Phase_3_Bat.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_pipewrench",
      "name": "Pipe Wrench",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Pipe_Wrench.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_spikedbaseballbat",
      "name": "Spiked Baseball Bat",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Spiked_Baseball_Bat.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_tacticalaxe",
      "name": "Tactical Axe",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Tactical_Axe.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_thechain",
      "name": "The Chain",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_The_Chain.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_weatheredcrowbar",
      "name": "Weathered Crowbar",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Weathered_Crowbar.png",
      "unlockedBy": ""
    }
  ],
  "pubg_r1895": [
    {
      "id": "wiki_frostbiter1895",
      "name": "Frostbite R1895",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Frostbite_R1895.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_silverplater1895",
      "name": "Silver Plate R1895",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Silver_Plate_R1895.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_snowleopardr1895",
      "name": "Snow Leopard R1895",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Snow_Leopard_R1895.png",
      "unlockedBy": ""
    }
  ],
  "pubg_s1897": [
    {
      "id": "wiki_karakinjewels1897",
      "name": "Karakin Jewel S1897",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Karakin_Jewel_S1897.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_silverplates1897",
      "name": "Silver Plate S1897",
      "rarity": "Special",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Silver_Plate_S1897.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_toxics1897",
      "name": "Toxic S1897",
      "rarity": "Rare",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Toxic_S1897.png",
      "unlockedBy": ""
    },
    {
      "id": "wiki_vipers1897",
      "name": "Viper S1897",
      "rarity": "Common",
      "image": "https://pubg.wiki.gg/images/Weapon_skin_Viper_S1897.png",
      "unlockedBy": ""
    }
  ]
};

/**
 * Skins of the first version that neither pubg.wiki.gg nor pubgitems.info lists. They only repeated the picture of
 * the plain weapon and are hidden. Remove a name here to show the skin again.
 */
export const UNVERIFIED_PUBG_SKINS = new Set<string>([
  "Glacier M416",
  "The Fool M416",
  "Industrial Violence M416",
  "Turquoise Delight M416",
  "PGC Contingent Chaos M416",
  "Trick-or-Treat Beryl M762",
  "PCS1 Beryl M762",
  "Shroud’s Beryl M762",
  "Deadly Nightshade Beryl M762",
  "Silver Plate AKM",
  "Fossil Fire AKM",
  "Hellfire AKM",
  "Lucky Knight AKM",
  "Desert Digital AKM",
  "Gold Plate SCAR-L",
  "Redline SCAR-L",
  "Gold Plate M16A4",
  "Silver Plate M16A4",
  "Digital Flora M16A4",
  "Gold Plate AUG",
  "Cyber Threat AUG",
  "Toxic Groza",
  "Cyber Threat ACE32",
  "Gold Plate ACE32",
  "Gold Plate QBZ",
  "PCS3 SLR",
  "Gold Plate Mini 14",
  "Gold Plate Mk14",
  "Gold Plate Kar98k",
  "Silver Plate Kar98k",
  "Moonlight Grace Kar98k",
  "Overkill M24",
  "Gold Plate M24",
  "Killcounter Incurable M24",
  "Godzilla AWM",
  "Rainbow Power AWM",
  "Silver Plate AWM",
  "Redline Vector",
  "Gold Plate Micro UZI",
  "Gold Plate Tommy Gun",
  "Wild West DBS",
  "Gold Plate DBS",
  "Silver Plate S686",
  "Gold Plate DP-28",
  "Gold Plate M249",
  "Golden Dragon Desert Eagle",
  "Silver Plate Deagle",
  "Silver Plate P92",
  "Gold Plate P1911",
  "Silver Plate P1911",
  "PGI Title Pan",
  "Gold Plate Pan",
  "Silver Plate Pan",
  "Taego Phoenix K2",
  "White Tiger K2",
  "Arctic Digital G36C",
  "Industrial Hazard G36C",
  "Cyber Threat FAMAS",
  "Toxic Hazard Mk47",
  "Emerald Dragon QBU",
  "Shadow Stalker VSS",
  "Cyber Sentinel Mk12",
  "Redline Dragunov",
  "Imperial Czar Mosin-Nagant",
  "Apex Predator Lynx AMR",
  "Desperado Win94",
  "Neon Strike PP-19 Bizon",
  "Frostbite MP5K",
  "Cyberpunk Overdrive P90",
  "Dragon’s Breath JS9",
  "Gold Plate S1897",
  "Cyber Pulse O12",
  "Dragon’s Fury MG3",
  "Gold Plate P18C",
  "Viper Strike Skorpion",
  "Industrial Hazard Crowbar",
  "Riptide Machete",
  "Shadow Hunter Crossbow"
]);
