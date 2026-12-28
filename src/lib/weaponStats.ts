// --- WEAPON STATS & SORTING ENGINE ---
// Supplies authoritative damage, fire rate (RPM), velocity (m/s), and sorting functions for RoN & PUBG

export interface WeaponComputedStats {
  damage: number;
  fireRate: number; // RPM
  velocity: number; // Muzzle Velocity in m/s
}

// Known RoN base weapon ballistics
const RON_KNOWN_STATS: Record<string, WeaponComputedStats> = {
  // Assault Rifles & Battle Rifles
  w_sa58: { damage: 85, fireRate: 650, velocity: 840 },
  sa58osw: { damage: 85, fireRate: 650, velocity: 820 },
  g3a3: { damage: 84, fireRate: 600, velocity: 800 },
  ga51: { damage: 82, fireRate: 620, velocity: 790 },
  m14s16: { damage: 80, fireRate: 500, velocity: 850 },
  mk17: { damage: 82, fireRate: 625, velocity: 714 },
  rtwc65: { damage: 78, fireRate: 650, velocity: 820 },
  w_arn180: { damage: 72, fireRate: 750, velocity: 730 },
  slr47: { damage: 75, fireRate: 600, velocity: 715 },
  w_m4a1: { damage: 65, fireRate: 800, velocity: 880 },
  w_mk18: { damage: 64, fireRate: 800, velocity: 790 },
  w_g36c: { damage: 63, fireRate: 750, velocity: 850 },
  arwc: { damage: 65, fireRate: 780, velocity: 860 },
  f90: { damage: 66, fireRate: 820, velocity: 890 },
  ga416: { damage: 67, fireRate: 850, velocity: 880 },
  lvar: { damage: 68, fireRate: 750, velocity: 850 },
  mcx: { damage: 65, fireRate: 800, velocity: 780 },
  mk16: { damage: 64, fireRate: 750, velocity: 870 },
  sr16: { damage: 65, fireRate: 780, velocity: 890 },

  // Submachine Guns & PDWs
  dm4pdw: { damage: 56, fireRate: 850, velocity: 410 },
  mp7: { damage: 52, fireRate: 950, velocity: 735 },
  p90: { damage: 48, fireRate: 900, velocity: 715 },
  raiderx: { damage: 45, fireRate: 800, velocity: 380 },
  mp510mm: { damage: 58, fireRate: 800, velocity: 425 },
  mp5a2: { damage: 50, fireRate: 800, velocity: 400 },
  mp5a3: { damage: 50, fireRate: 800, velocity: 400 },
  mpx: { damage: 49, fireRate: 850, velocity: 390 },
  ump45: { damage: 55, fireRate: 600, velocity: 285 },
  ump9: { damage: 46, fireRate: 700, velocity: 380 },

  // Shotguns
  b1301: { damage: 180, fireRate: 240, velocity: 410 },
  m870: { damage: 200, fireRate: 75, velocity: 420 },
  supernova: { damage: 195, fireRate: 70, velocity: 415 },
  p98: { damage: 160, fireRate: 300, velocity: 390 },

  // Pistols & Secondaries
  g19: { damage: 42, fireRate: 450, velocity: 375 },
  usp45: { damage: 54, fireRate: 400, velocity: 260 },
  m45a1: { damage: 55, fireRate: 380, velocity: 255 },
  p226: { damage: 44, fireRate: 420, velocity: 380 },
  p250: { damage: 45, fireRate: 420, velocity: 370 },
  five_seven: { damage: 46, fireRate: 460, velocity: 650 },
  magnum357: { damage: 95, fireRate: 180, velocity: 440 },

  // Less Lethal
  taser: { damage: 15, fireRate: 60, velocity: 55 },
  beanbag: { damage: 30, fireRate: 65, velocity: 90 },
  pepperball: { damage: 18, fireRate: 350, velocity: 110 },
  vks: { damage: 22, fireRate: 400, velocity: 295 }
};

// Known PUBG base weapon stats (official damages, RPM & muzzle velocity in m/s)
const PUBG_KNOWN_STATS: Record<string, WeaponComputedStats> = {
  // Assault Rifles
  pubg_m416: { damage: 41, fireRate: 700, velocity: 880 },
  pubg_beryl: { damage: 45, fireRate: 698, velocity: 740 },
  pubg_akm: { damage: 47, fireRate: 600, velocity: 715 },
  pubg_scarl: { damage: 42, fireRate: 625, velocity: 870 },
  pubg_aug: { damage: 42, fireRate: 750, velocity: 890 },
  pubg_groza: { damage: 47, fireRate: 750, velocity: 715 },
  pubg_m16a4: { damage: 43, fireRate: 800, velocity: 900 },
  pubg_mutant: { damage: 49, fireRate: 600, velocity: 780 },
  pubg_g36c: { damage: 41, fireRate: 700, velocity: 870 },
  pubg_qbz: { damage: 42, fireRate: 650, velocity: 870 },
  pubg_ace32: { damage: 43, fireRate: 680, velocity: 720 },
  pubg_famas: { damage: 39, fireRate: 900, velocity: 960 },

  // DMRs & Sniper Rifles
  pubg_awm: { damage: 105, fireRate: 33, velocity: 910 },
  pubg_kar98k: { damage: 79, fireRate: 32, velocity: 760 },
  pubg_m24: { damage: 75, fireRate: 33, velocity: 790 },
  pubg_mosin: { damage: 79, fireRate: 32, velocity: 760 },
  pubg_slr: { damage: 56, fireRate: 300, velocity: 840 },
  pubg_sks: { damage: 53, fireRate: 333, velocity: 800 },
  pubg_mini14: { damage: 48, fireRate: 400, velocity: 990 },
  pubg_mk14: { damage: 61, fireRate: 700, velocity: 853 },
  pubg_qbu: { damage: 48, fireRate: 400, velocity: 945 },
  pubg_vss: { damage: 41, fireRate: 700, velocity: 330 },
  pubg_dragunov: { damage: 60, fireRate: 240, velocity: 830 },

  // SMGs
  pubg_vector: { damage: 31, fireRate: 1100, velocity: 350 },
  pubg_ump45: { damage: 41, fireRate: 670, velocity: 360 },
  pubg_uzi: { damage: 26, fireRate: 1250, velocity: 350 },
  pubg_tommy: { damage: 40, fireRate: 700, velocity: 280 },
  pubg_bizon: { damage: 36, fireRate: 700, velocity: 380 },
  pubg_mp5k: { damage: 33, fireRate: 900, velocity: 380 },
  pubg_p90: { damage: 35, fireRate: 1000, velocity: 1000 },
  pubg_js9: { damage: 34, fireRate: 900, velocity: 400 },

  // Shotguns
  pubg_s686: { damage: 216, fireRate: 200, velocity: 370 },
  pubg_s1897: { damage: 216, fireRate: 50, velocity: 360 },
  pubg_s12k: { damage: 198, fireRate: 200, velocity: 350 },
  pubg_dbs: { damage: 200, fireRate: 250, velocity: 360 },
  pubg_o12: { damage: 180, fireRate: 350, velocity: 310 },

  // Pistols
  pubg_p92: { damage: 35, fireRate: 450, velocity: 380 },
  pubg_p1911: { damage: 42, fireRate: 400, velocity: 250 },
  pubg_p18c: { damage: 23, fireRate: 1000, velocity: 375 },
  pubg_r45: { damage: 55, fireRate: 250, velocity: 330 },
  pubg_r1895: { damage: 55, fireRate: 150, velocity: 330 },
  pubg_deagle: { damage: 62, fireRate: 240, velocity: 450 },
  pubg_skorpion: { damage: 22, fireRate: 850, velocity: 350 },

  // LMGs
  pubg_m249: { damage: 45, fireRate: 800, velocity: 915 },
  pubg_dp28: { damage: 51, fireRate: 550, velocity: 715 },
  pubg_mg3: { damage: 40, fireRate: 990, velocity: 820 }
};

// Fallback estimation based on caliber and category
export const getWeaponStats = (weapon: any): WeaponComputedStats => {
  if (!weapon) return { damage: 50, fireRate: 600, velocity: 750 };

  // Explicit weapon stats if provided on the object
  if (typeof weapon.damage === 'number' && typeof weapon.fireRate === 'number') {
    const velocity = typeof weapon.velocity === 'number' ? weapon.velocity : 750;
    return { damage: weapon.damage, fireRate: weapon.fireRate, velocity };
  }

  const id = (weapon.id || '').toLowerCase();
  if (RON_KNOWN_STATS[id]) return RON_KNOWN_STATS[id];
  if (PUBG_KNOWN_STATS[id]) return PUBG_KNOWN_STATS[id];

  // Match by name if ID was dynamic
  const nameClean = (weapon.name || '').toLowerCase();
  for (const [key, stat] of Object.entries(RON_KNOWN_STATS)) {
    if (nameClean.includes(key.replace('w_', ''))) return stat;
  }
  for (const [key, stat] of Object.entries(PUBG_KNOWN_STATS)) {
    if (nameClean.includes(key.replace('pubg_', ''))) return stat;
  }

  // Heuristic estimation based on type & caliber
  const type = (weapon.type || weapon.pubgCategory || '').toLowerCase();
  const caliber = (weapon.caliber || '').toLowerCase();

  let damage = 50;
  let fireRate = 650;
  let velocity = 750;

  if (type.includes('sniper') || type.includes('sr')) {
    damage = caliber.includes('300') || caliber.includes('mag') ? 105 : 79;
    fireRate = 35;
    velocity = caliber.includes('300') ? 910 : 780;
  } else if (type.includes('dmr') || type.includes('marksman')) {
    damage = caliber.includes('7.62') ? 58 : 48;
    fireRate = 320;
    velocity = caliber.includes('7.62') ? 820 : 940;
  } else if (type.includes('shotgun')) {
    damage = 210;
    fireRate = 120;
    velocity = 360;
  } else if (type.includes('battle rifle') || caliber.includes('7.62x51')) {
    damage = 82;
    fireRate = 620;
    velocity = 800;
  } else if (type.includes('assault') || type.includes('ar')) {
    damage = caliber.includes('7.62') ? 47 : 42;
    fireRate = 720;
    velocity = caliber.includes('7.62') ? 730 : 880;
  } else if (type.includes('submachine') || type.includes('smg') || type.includes('pdw')) {
    damage = 35;
    fireRate = 950;
    velocity = 380;
  } else if (type.includes('pistol') || type.includes('handgun')) {
    damage = caliber.includes('45') ? 52 : 38;
    fireRate = 420;
    velocity = caliber.includes('45') ? 260 : 375;
  } else if (type.includes('less-lethal') || type.includes('lethal')) {
    damage = 20;
    fireRate = 250;
    velocity = 95;
  }

  return { damage, fireRate, velocity };
};

export type WeaponSortOption = 'damage' | 'fireRate' | 'alphabetical';

export const sortWeapons = (weapons: any[], sortOption: WeaponSortOption): any[] => {
  if (!Array.isArray(weapons)) return [];
  const list = [...weapons];

  switch (sortOption) {
    case 'damage':
      return list.sort((a, b) => {
        const statsA = getWeaponStats(a);
        const statsB = getWeaponStats(b);
        if (statsB.damage !== statsA.damage) {
          return statsB.damage - statsA.damage;
        }
        return (a.name || '').localeCompare(b.name || '');
      });
    case 'fireRate':
      return list.sort((a, b) => {
        const statsA = getWeaponStats(a);
        const statsB = getWeaponStats(b);
        if (statsB.fireRate !== statsA.fireRate) {
          return statsB.fireRate - statsA.fireRate;
        }
        return (a.name || '').localeCompare(b.name || '');
      });
    case 'alphabetical':
    default:
      return list.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
  }
};
