import { IMAGE_FALLBACKS } from '../image_fallbacks';
import { placeholderImage } from '../../lib/placeholder.js';

const BASE_WEAPONS = [
    // --- ASSAULT RIFLES ---
    {
        id: 'w_m4a1', category: 'primary', name: 'M4A1', type: 'Assault Rifle', caliber: '5.56x45mm NATO', capacity: '30 Rounds',
        image: 'https://readyornot.wiki.gg/images/thumb/7/7f/M4A1.png/320px-M4A1.png',
        desc: 'The M4A1 is a versatile full-auto assault rifle known for exceptional modularity and stability.',
        tactical: 'Extremely well-balanced. Ideal for engagements across mixed tactical distances.'
    },
    {
        id: 'w_mk18', category: 'primary', name: 'MK18', type: 'Assault Rifle', caliber: '5.56x45mm NATO', capacity: '30 Rounds',
        image: 'https://readyornot.wiki.gg/images/thumb/4/4b/MK18.png/320px-MK18.png',
        desc: 'A shortened, compact variant of the M4 platform tailored for close quarters battle (CQB).',
        tactical: 'Significantly more maneuverable in confined interiors than standard carbines.'
    },
    {
        id: 'w_arn180', category: 'primary', name: 'ARN-180', type: 'Assault Rifle', caliber: '.300 Blackout', capacity: '30 Rounds',
        image: 'https://readyornot.wiki.gg/images/thumb/7/7b/ARN-180.png/320px-ARN-180.png?dc189c',
        desc: 'A modern, compact assault rifle optimized for specialized sub-sonic ballistic cartridges.',
        tactical: 'The .300 Blackout caliber makes this weapon formidable for suppressed night-clearing operations.'
    },

    { id: 'arwc', cat: 'primary', name: 'ARWC', type: 'Assault Rifle' },
    { id: 'f90', cat: 'primary', name: 'F90', type: 'Assault Rifle' },
    { id: 'ga416', cat: 'primary', name: 'GA416', type: 'Assault Rifle' },
    { id: 'lvar', cat: 'primary', name: 'LVAR', type: 'Assault Rifle' },
    { id: 'mcx', cat: 'primary', name: 'MCX', type: 'Assault Rifle' },
    { id: 'mk16', cat: 'primary', name: 'MK16', type: 'Assault Rifle' },
    { id: 'slr47', cat: 'primary', name: 'SLR47', type: 'Assault Rifle' },
    { id: 'sr16', cat: 'primary', name: 'SR-16', type: 'Assault Rifle' },

    {
        id: 'w_sa58', category: 'primary', name: 'SA-58 OSW', type: 'Assault Rifle', caliber: '7.62x51mm NATO', capacity: '20 Rounds',
        image: 'https://readyornot.wiki.gg/images/thumb/b/ba/SA-58.png/320px-SA-58.png',
        desc: 'A shortened modern tactical version of the FAL battle rifle. Heavy with immense stopping power.',
        tactical: 'Destroys wooden doors and punches cleanly through heavy environmental cover.'
    },
    {
        id: 'w_g36c', category: 'primary', name: 'G36C', type: 'Assault Rifle', caliber: '5.56x45mm NATO', capacity: '30 Rounds',
        image: 'https://readyornot.wiki.gg/images/thumb/9/91/G36C.png/320px-G36C.png',
        desc: 'Compact German polymer assault carbine, lightweight and remarkably dependable.',
        tactical: 'Easily controlled recoil curve, especially effective during short disciplined bursts.'
    },

    // --- Battle Rifle  ---
    { id: 'g3a3', cat: 'primary', name: 'G3A3', type: 'Battle Rifle' },
    { id: 'ga51', cat: 'primary', name: 'GA51', type: 'Battle Rifle' },
    { id: 'm14s16', cat: 'primary', name: 'M14S-16', type: 'Battle Rifle' },
    { id: 'mk17', cat: 'primary', name: 'MK17', type: 'Battle Rifle' },
    { id: 'rtwc65', cat: 'primary', name: 'RTWC-6.5', type: 'Battle Rifle' },
    { id: 'sa58osw', cat: 'primary', name: 'SA-58 OSW', type: 'Battle Rifle' },

    // --- PDW ---
    { id: 'dm4pdw', cat: 'primary', name: 'DM4PDW', type: 'PDW' },
    { id: 'mp7', cat: 'primary', name: 'MP7', type: 'PDW' },
    { id: 'p90', cat: 'primary', name: 'P90', type: 'PDW' },
    { id: 'raiderx', cat: 'primary', name: 'RAIDER X P320', type: 'PDW' },

    // --- SUBMACHINE GUNS ---
    { id: 'mp510mm', cat: 'primary', name: 'MP5/10MM', type: 'Submachine Gun' },
    { id: 'mp5a2', cat: 'primary', name: 'MP5A2', type: 'Submachine Gun' },

    {
        id: 'w_mp5a3', category: 'primary', name: 'MP5A3', type: 'Submachine Gun', caliber: '9x19mm Parabellum', capacity: '30 Rounds',
        image: 'https://readyornot.wiki.gg/images/thumb/2/23/MP5A3.png/320px-MP5A3.png',
        desc: 'The iconic SWAT submachine gun, world-renowned for its roller-delayed blowback system.',
        tactical: 'First choice for hostage rescue operations against unarmored threats.'
    },

    { id: 'mp5sd6', cat: 'primary', name: 'MP5SD6', type: 'Submachine Gun' },
    { id: 'mp9', cat: 'primary', name: 'MP9', type: 'Submachine Gun' },
    { id: 'spc9', cat: 'primary', name: 'SPC9', type: 'Submachine Gun' },
    { id: 'ump9', cat: 'primary', name: 'UMP-9', type: 'Submachine Gun' },

    {
        id: 'w_mpx', category: 'primary', name: 'MPX', type: 'Submachine Gun', caliber: '9x19mm Parabellum', capacity: '30 Rounds',
        image: 'https://readyornot.wiki.gg/images/thumb/e/ef/MPX.png/320px-MPX.png',
        desc: 'Modern submachine gun featuring familiar AR-15 ergonomics and quick cyclic rate.',
        tactical: 'Rapid fire rate and minimal muzzle rise make target tracking effortless.'
    },
    {
        id: 'w_ump45', category: 'primary', name: 'UMP-45', type: 'Submachine Gun', caliber: '.45 ACP', capacity: '25 Rounds',
        image: 'https://readyornot.wiki.gg/images/thumb/d/d7/UMP-45.png/320px-UMP-45.png',
        desc: 'A rugged polymer submachine gun chambered in heavy-hitting .45 ACP.',
        tactical: 'Massive immediate knockdown impact against unarmored assailants.'
    },

    // --- SHOTGUNS ---
    {
        id: 'w_870cqb', category: 'primary', name: '870 CQB', type: 'Shotgun', caliber: '12 Gauge', capacity: '7 Rounds',
        image: 'https://readyornot.wiki.gg/images/thumb/6/64/870_CQB.png/320px-870_CQB.png',
        desc: 'A time-tested tactical pump-action 12-gauge shotgun.',
        tactical: 'Devastating at point-blank range. Manage tube reloads carefully behind solid cover.'
    },

    { id: 'b1301', cat: 'primary', name: 'B1301', type: 'Shotgun' },
    { id: 'm1014', cat: 'primary', name: 'M1014', type: 'Shotgun' },
    { id: 'supernova', cat: 'primary', name: 'SUPERNOVA', type: 'Shotgun' },

    // --- Launcher ---
    { id: 'm32a1flash', cat: 'primary', name: 'M32A1 FLASH', type: 'Launcher' },
    { id: 'm32a1gas', cat: 'primary', name: 'M32A1 GAS', type: 'Launcher' },

    // --- LESS-THAN-LETHAL ---
    {
        id: 'w_beanbag', category: 'primary', name: 'Beanbag Shotgun', type: 'Less-Lethal', caliber: '12 Gauge', capacity: '7 Rounds',
        image: 'https://readyornot.wiki.gg/images/thumb/2/22/Beanbag_Shotgun.png/320px-Beanbag_Shotgun.png',
        desc: 'Discharges non-lethal impact beanbag projectiles to subdue suspects.',
        tactical: 'Warning: Headshots can be lethal! Aim strictly at lower extremities or torso.'
    },
    { id: 'vpl25', cat: 'primary', name: 'VPL-25', type: 'Less-Lethal' },
    { id: 'tpl', cat: 'primary', name: 'TPL', type: 'Less-Lethal' },

    // --- PISTOLS ---
    {
        id: 'w_g19', category: 'secondary', name: 'G19', type: 'Pistol', caliber: '9x19mm Parabellum', capacity: '15 Rounds',
        image: 'https://readyornot.wiki.gg/images/thumb/7/77/G19.png/320px-G19.png',
        desc: 'A compact, lightweight, and ultra-reliable law enforcement sidearm.',
        tactical: 'The gold standard all-around secondary weapon in field deployments.'
    },
    {
        id: 'w_m45a1', category: 'secondary', name: 'M45A1', type: 'Pistol', caliber: '.45 ACP', capacity: '7 Rounds',
        image: 'https://readyornot.wiki.gg/images/thumb/6/6c/M45A1.png/320px-M45A1.png',
        desc: 'A modern tactical military derivative of the legendary 1911 pistol platform.',
        tactical: 'Heavy ballistic punch per round with limited single-stack magazine capacity.'
    },
    {
        id: 'w_57usg', category: 'secondary', name: 'Five-seveN', type: 'Pistol', caliber: '5.7x28mm', capacity: '20 Rounds',
        image: 'https://readyornot.wiki.gg/images/thumb/FIVESEVEN.png/320px-FIVESEVEN.png',
        desc: 'Fires high-velocity bottlenecked armor-piercing 5.7x28mm cartridges.',
        tactical: 'Prime secondary choice against armored hostile combatants.'
    },

    { id: '509', cat: 'secondary', name: '509', type: 'Pistol' },
    { id: 'b92x', cat: 'secondary', name: 'B92X', type: 'Pistol' },
    { id: 'g18c', cat: 'secondary', name: 'G18-C', type: 'Pistol' },
    { id: 'm11compact', cat: 'secondary', name: 'M11 COMPACT', type: 'Pistol' },
    { id: 'mkv', cat: 'secondary', name: 'MK-V', type: 'Pistol' },
    { id: 's2011p', cat: 'secondary', name: 'S2011-P', type: 'Pistol' },
    { id: 'tle1911', cat: 'secondary', name: 'TLE 1911', type: 'Pistol' },
    { id: 'usp45', cat: 'secondary', name: 'USP45', type: 'Pistol' },
    { id: '357magnum', cat: 'secondary', name: '.357 MAGNUM', type: 'Pistol' },
    { id: 'mk1_bcm', category: 'primary', cat: 'primary', name: 'MK1 (BCM)', type: 'Assault Rifle', caliber: '5.56x45mm NATO', capacity: '30 Rounds', image: 'https://readyornot.wiki.gg/images/MK1.png', desc: 'Light and easily controlled AR-15 rifle used by the FBI Hostage Rescue Team. Only for owners of the Supporter Edition.', desc_de: 'Leichtes, gut kontrollierbares AR-15-Gewehr des FBI Hostage Rescue Team. Nur für Besitzer der Supporter Edition.' },
    { id: '590m', category: 'primary', cat: 'primary', name: '590M', type: 'Shotgun', caliber: '12 Gauge', capacity: '10 Rounds', image: 'https://readyornot.wiki.gg/images/590M_.png', desc: 'Pump-action shotgun with a detachable 10-round magazine, so a full reload takes one step.', desc_de: 'Pump-Action-Schrotflinte mit wechselbarem 10-Schuss-Magazin, dadurch ist sie in einem Schritt nachgeladen.' },
    { id: 'b1301_entryman', category: 'primary', cat: 'primary', name: 'B1301 Entryman', type: 'Shotgun', caliber: '12 Gauge', capacity: '9 Rounds', image: 'https://readyornot.wiki.gg/images/B1301_ENTRYMAN.png', desc: 'Entry version of the B1301. Only for owners of the Supporter Edition.', desc_de: 'Zugriffsversion der B1301. Nur für Besitzer der Supporter Edition.' },
    { id: 'pc19', category: 'secondary', cat: 'secondary', name: 'PC19', type: 'Pistol', caliber: '9x19mm', capacity: '15 Rounds', image: 'https://readyornot.wiki.gg/images/PC19.png', desc: 'Customised G19 of the FBI Hostage Rescue Team. Belongs to the Supporter Edition and can no longer be obtained.', desc_de: 'Angepasste G19 des FBI Hostage Rescue Team. Gehört zur Supporter Edition und ist nicht mehr erhältlich.' },
    { id: 'trpl', cat: 'secondary', name: 'TRPL', type: 'Pistol-Less-Lethal' }
];

// Entries without their own picture take it from the shared list by weapon name.
export const RON_WEAPONS = BASE_WEAPONS.map(weapon => weapon.image
    ? weapon
    : { ...weapon, image: IMAGE_FALLBACKS[weapon.name.toLowerCase().replace(/[^a-z0-9]/g, '')] || placeholderImage(weapon.name) });
