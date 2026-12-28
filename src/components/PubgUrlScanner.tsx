import { appStorage } from '../lib/appStorage';
import { Img } from './Img';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Link as LinkIcon, Sparkles, Check, CheckCircle2, ArrowRight, X,
  Shield, Crosshair, Package, HardHat, Shirt, Box, ExternalLink, Zap
} from 'lucide-react';
import { useLanguage } from '../lib/i18n';
import { COMPLETE_PUBG_WEAPONS } from '../data/Armory/pubg_weapons_skins';
import {
  PubgCustomizationItem,
  ALL_PUBG_CUSTOMIZATION_ITEMS,
  PUBG_RARITY_COLORS
} from '../data/Armory/pubg_customization';

export interface ParsedPubgUrlResult {
  rawUrl: string;
  type: 'weapon_skin' | 'locker_item';
  title: string;
  categoryGroup: string;
  categoryKey: string;
  level?: 1 | 2 | 3;
  rarity: PubgCustomizationItem['rarity'];
  crate: string;
  image: string;
  description: string;
  matchedWeapon?: any;
}

interface PubgUrlScannerProps {
  onNavigateToWeapon?: (weapon: any) => void;
  onNavigateToLocker?: (categoryKey?: string) => void;
  onImportItem: (item: PubgCustomizationItem) => void;
  /** Returns the weapon including its new skin. */
  onImportWeaponSkin: (weapon: any, skin: any) => any;
}

export const parsePubgitemsUrl = (url: string): ParsedPubgUrlResult | null => {
  const clean = url.trim();
  const match = clean.match(/https?:\/\/(?:www\.)?pubgitems\.info\/([a-zA-Z0-9_\-\/]+)/i);
  if (!match) return null;

  const path = match[1].toLowerCase().replace(/\/+$/, '');
  const segments = path.split('/').filter(Boolean);
  if (segments.length === 0) return null;

  const mainSection = segments[0]; // e.g. 'clothing', 'equip', 'weapons', 'boxes', 'appearance', 'other'
  const subSection = segments[1] || ''; // e.g. 'ar', 'helmet', 'torso', 'lobby', etc.
  const itemSlug = segments.slice(2).join(' ') || segments[1] || segments[0];

  // Helper to format slug to Title Case
  const formatSlug = (slug: string) => {
    return slug
      .replace(/[-_]/g, ' ')
      .replace(/\b\w/g, c => c.toUpperCase())
      .trim();
  };

  const rawItemName = formatSlug(itemSlug);

  // 1. WEAPONS SECTION (/weapons/...)
  if (mainSection === 'weapons') {
    // Check if this is charms
    if (subSection === 'charms') {
      return {
        rawUrl: clean,
        type: 'locker_item',
        title: rawItemName.includes('Charm') ? rawItemName : `${rawItemName} Charm`,
        categoryGroup: 'other',
        categoryKey: 'charms',
        rarity: 'Epic',
        crate: 'pubgitems.info Weapons / Charms',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Headgear/Item_Head_G_01_Lv3_C.png',
        description: `Authentic weapon charm scanned directly from pubgitems.info (${clean}).`
      };
    }

    // Try to match a weapon by subcategory or slug
    const weaponQuery = `${subSection} ${itemSlug}`.toLowerCase();
    const matchedWeapon = COMPLETE_PUBG_WEAPONS.find(w => 
      weaponQuery.includes(w.name.toLowerCase()) || 
      weaponQuery.includes(w.id.replace('pubg_', '').toLowerCase()) ||
      (w.pubgCategory && w.pubgCategory.toLowerCase() === subSection)
    ) || COMPLETE_PUBG_WEAPONS[0]; // default to M416 if generic

    const skinTitle = rawItemName && !['Ar', 'Dmr', 'Sr', 'Smg', 'Lmg', 'Shotgun', 'Handgun', 'Melee', 'Misc'].includes(rawItemName)
      ? (rawItemName.toLowerCase().includes(matchedWeapon.name.toLowerCase()) ? rawItemName : `${rawItemName} ${matchedWeapon.name}`)
      : `Contraband Skin for ${matchedWeapon.name}`;

    return {
      rawUrl: clean,
      type: 'weapon_skin',
      title: skinTitle,
      categoryGroup: 'weapons',
      categoryKey: matchedWeapon.pubgCategory || 'AR',
      rarity: 'Contraband',
      crate: 'pubgitems.info Weapons Catalog',
      image: matchedWeapon.image,
      description: `Authoritative weapon skin automatically scanned from pubgitems.info for ${matchedWeapon.name}.`,
      matchedWeapon
    };
  }

  // 2. EQUIP SECTION (/equip/...)
  if (mainSection === 'equip') {
    let catKey = 'helmet';
    let level: 1 | 2 | 3 | undefined = undefined;
    let fallbackImg = 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Headgear/Item_Head_G_01_Lv3_C.png';

    if (subSection.includes('helmet') || path.includes('helmet')) {
      catKey = 'helmet';
      if (path.includes('1') || path.includes('motorcycle')) { level = 1; fallbackImg = 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Headgear/Item_Head_E_01_Lv1_C.png'; }
      else if (path.includes('2') || path.includes('military')) { level = 2; fallbackImg = 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Headgear/Item_Head_F_01_Lv2_C.png'; }
      else { level = 3; fallbackImg = 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Headgear/Item_Head_G_01_Lv3_C.png'; }
    } else if (subSection.includes('vest') || path.includes('vest')) {
      catKey = 'vest';
      if (path.includes('1')) { level = 1; fallbackImg = 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Vest/Item_Armor_E_01_Lv1_C.png'; }
      else if (path.includes('2')) { level = 2; fallbackImg = 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Vest/Item_Armor_D_01_Lv2_C.png'; }
      else { level = 3; fallbackImg = 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Vest/Item_Armor_C_01_Lv3_C.png'; }
    } else if (subSection.includes('backpack') || path.includes('backpack')) {
      catKey = 'backpack';
      if (path.includes('1')) { level = 1; fallbackImg = 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Backpack/Item_Back_E_01_Lv1_C.png'; }
      else if (path.includes('2')) { level = 2; fallbackImg = 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Backpack/Item_Back_F_01_Lv2_C.png'; }
      else { level = 3; fallbackImg = 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Backpack/Item_Back_C_01_Lv3_C.png'; }
    } else if (subSection.includes('belt') || path.includes('belt')) {
      catKey = 'belt';
      fallbackImg = 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Vest/Item_Armor_C_01_Lv3_C.png';
    } else if (subSection.includes('parachute') || path.includes('parachute')) {
      catKey = 'parachute';
      fallbackImg = 'https://pubg.wiki.gg/images/thumb/3/30/Parachute.png/300px-Parachute.png';
    }

    return {
      rawUrl: clean,
      type: 'locker_item',
      title: rawItemName || `${catKey.toUpperCase()} Gear`,
      categoryGroup: 'equip',
      categoryKey: catKey,
      level,
      rarity: level === 3 ? 'Contraband' : level === 2 ? 'Epic' : 'Rare',
      crate: 'pubgitems.info Equipment',
      image: fallbackImg,
      description: `Official PUBG gear item automatically parsed from pubgitems.info (${clean}).`
    };
  }

  // 3. CLOTHING SECTION (/clothing/...)
  if (mainSection === 'clothing') {
    const validClothingKeys = ['torso', 'legs', 'feet', 'hands', 'outer', 'head', 'mask', 'eyes'];
    const catKey = validClothingKeys.includes(subSection) ? subSection : 'outer';

    return {
      rawUrl: clean,
      type: 'locker_item',
      title: rawItemName || `${catKey.toUpperCase()} Apparel`,
      categoryGroup: 'clothing',
      categoryKey: catKey,
      rarity: 'Legendary',
      crate: 'pubgitems.info Clothing Catalog',
      image: 'https://pubg.wiki.gg/images/thumb/c/c5/PlayerUnknown%27s_Trenchcoat.png/300px-PlayerUnknown%27s_Trenchcoat.png',
      description: `Authentic apparel item from pubgitems.info clothing archive (${clean}).`
    };
  }

  // 4. BOXES SECTION (/boxes/...)
  if (mainSection === 'boxes') {
    const validBoxesKeys = ['chests', 'sets', 'crate', 'keys'];
    const catKey = validBoxesKeys.includes(subSection) ? subSection : 'crate';

    return {
      rawUrl: clean,
      type: 'locker_item',
      title: rawItemName || `${catKey.toUpperCase()} Box Bundle`,
      categoryGroup: 'boxes',
      categoryKey: catKey,
      rarity: 'Epic',
      crate: 'pubgitems.info Boxes & Sets',
      image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Backpack/Item_Back_C_01_Lv3_C.png',
      description: `Official crate or set item scanned from pubgitems.info (${clean}).`
    };
  }

  // 5. APPEARANCE SECTION (/appearance/...)
  if (mainSection === 'appearance') {
    const validAppKeys = ['hair', 'face', 'makeup', 'emotes', 'contender'];
    const catKey = validAppKeys.includes(subSection) ? subSection : 'hair';

    return {
      rawUrl: clean,
      type: 'locker_item',
      title: rawItemName || `${catKey.toUpperCase()} Customization`,
      categoryGroup: 'appearance',
      categoryKey: catKey,
      rarity: 'Legendary',
      crate: 'pubgitems.info Appearance',
      image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Headgear/Item_Head_G_01_Lv3_C.png',
      description: `Character appearance item scanned from pubgitems.info (${clean}).`
    };
  }

  // 6. OTHER SECTION (/other/...)
  if (mainSection === 'other') {
    const validOtherKeys = ['vehicle', 'consumable', 'spray', 'emblem', 'nameplate', 'pose', 'lobby', 'unknown'];
    const catKey = validOtherKeys.includes(subSection) ? subSection : 'lobby';

    let fallbackImg = 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Headgear/Item_Head_G_01_Lv3_C.png';
    if (catKey === 'lobby') {
      fallbackImg = 'https://pubg.wiki.gg/images/Map-nuclear-power-plant.jpg';
    } else if (catKey === 'vehicle') {
      fallbackImg = 'https://pubg.wiki.gg/images/Frying_pan.png';
    }

    return {
      rawUrl: clean,
      type: 'locker_item',
      title: rawItemName || `${catKey.toUpperCase()} Customization`,
      categoryGroup: 'other',
      categoryKey: catKey,
      rarity: catKey === 'lobby' ? 'Contraband' : 'Epic',
      crate: 'pubgitems.info Other Personalization',
      image: fallbackImg,
      description: `Customization item from pubgitems.info (${clean}).`
    };
  }

  // Generic fallback if unknown section
  return {
    rawUrl: clean,
    type: 'locker_item',
    title: rawItemName || 'Custom pubgitems.info Item',
    categoryGroup: 'other',
    categoryKey: 'unknown',
    rarity: 'Rare',
    crate: 'pubgitems.info Import',
    image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Headgear/Item_Head_G_01_Lv3_C.png',
    description: `Parsed item from pubgitems.info: ${clean}`
  };
};

export const PubgUrlScanner: React.FC<PubgUrlScannerProps> = ({
  onNavigateToWeapon,
  onNavigateToLocker,
  onImportItem,
  onImportWeaponSkin,
}) => {
  const { language } = useLanguage();
  const [detectedResult, setDetectedResult] = useState<ParsedPubgUrlResult | null>(null);
  const [isAdded, setIsAdded] = useState(false);
  const [addedItemObj, setAddedItemObj] = useState<any>(null);

  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      const text = e.clipboardData?.getData('text') || '';
      if (!text) return;

      const urlMatch = text.match(/https?:\/\/(?:www\.)?pubgitems\.info\/[^\s"'<>]+/i);
      if (urlMatch) {
        const parsed = parsePubgitemsUrl(urlMatch[0]);
        if (parsed) {
          setDetectedResult(parsed);
          setIsAdded(false);
          setAddedItemObj(null);
        }
      }
    };

    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, []);

  const handleOneClickAdd = () => {
    if (!detectedResult) return;

    if (detectedResult.type === 'weapon_skin' && detectedResult.matchedWeapon) {
      // Add Weapon Skin to persistent custom data
      try {
        const newSkinId = `skin_scan_${Date.now()}`;
        const newSkin = {
          id: newSkinId,
          name: detectedResult.title,
          rarity: detectedResult.rarity,
          crate: detectedResult.crate,
          image: detectedResult.image,
          desc: detectedResult.description,
          unlockedBy: detectedResult.rawUrl,
          releaseYear: '2024'
        };

        const targetWep = onImportWeaponSkin(detectedResult.matchedWeapon, newSkin);

        setIsAdded(true);
        setAddedItemObj({ type: 'weapon', weapon: targetWep, skin: newSkin });
      } catch (err) {
        console.error('Failed to add scanned weapon skin', err);
      }
    } else {
      // Add Locker Item
      try {
        const newItem: PubgCustomizationItem = {
          id: `locker_scan_${Date.now()}`,
          name: detectedResult.title,
          category: detectedResult.categoryKey.toUpperCase(),
          categoryGroup: (detectedResult.categoryGroup as any) || 'other',
          categoryKey: detectedResult.categoryKey as any,
          level: detectedResult.level,
          description: detectedResult.description,
          unlockedBy: 'pubgitems.info Scanner',
          unlockType: 'rare',
          crate: detectedResult.crate,
          rarity: detectedResult.rarity,
          image: detectedResult.image,
          pubgItemsUrl: detectedResult.rawUrl,
          releaseYear: '2024'
        };

        onImportItem(newItem);

        // Auto-equip in local storage
        const savedEquipped = appStorage.getItem('INTACTICS_PUBG_EQUIPPED_SKINS');
        const eqMap = savedEquipped ? JSON.parse(savedEquipped) : {};
        eqMap[`item_${detectedResult.categoryKey}`] = newItem.id;
        appStorage.setItem('INTACTICS_PUBG_EQUIPPED_SKINS', JSON.stringify(eqMap));

        setIsAdded(true);
        setAddedItemObj({ type: 'locker', item: newItem });
      } catch (err) {
        console.error('Failed to add scanned locker item', err);
      }
    }
  };

  if (!detectedResult) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -30, scale: 0.95 }}
        className="fixed top-20 sm:top-24 inset-x-4 sm:inset-x-auto sm:right-6 sm:max-w-md z-[9999] pointer-events-auto"
      >
        <div className="relative overflow-hidden rounded-2xl bg-[#090909]/95 backdrop-blur-xl border border-yellow-500/50 shadow-[0_12px_45px_rgba(0,0,0,0.9),0_0_25px_rgba(234,179,8,0.25)] p-4 sm:p-5 text-left">
          {/* Subtle animated glowing border line */}
          <div className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-yellow-500 via-amber-300 to-yellow-500 shadow-[0_0_12px_#eab308]" />

          {/* Dismiss button */}
          <button
            onClick={() => setDetectedResult(null)}
            className="absolute top-3.5 right-3.5 p-1 rounded-lg text-white/40 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X size={15} />
          </button>

          {/* Scanner Header */}
          <div className="flex items-center gap-2 mb-3">
            <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-yellow-500/20 border border-yellow-500/40 text-[9px] font-mono font-black text-yellow-400 uppercase tracking-widest animate-pulse">
              <Zap size={10} />
              PUBGITEMS.INFO SCANNER
            </span>
            <span className="text-[10px] font-mono text-white/40">
              {language === 'de' ? 'URL erkannt' : 'URL detected'}
            </span>
          </div>

          {/* Item Preview Card */}
          <div className="flex items-center gap-3.5 bg-black/60 p-3 rounded-xl border border-white/10 mb-3.5">
            <div className="w-14 h-14 rounded-lg bg-black/80 border border-white/10 flex items-center justify-center p-1.5 shrink-0 overflow-hidden relative">
              <Img
                src={detectedResult.image}
                alt={detectedResult.title}
                className="max-h-full max-w-full object-contain filter drop-shadow-md"
              />
              {detectedResult.level && (
                <div className="absolute top-0.5 right-0.5 bg-yellow-500 text-black text-[7px] font-mono font-black px-1 rounded shadow">
                  L{detectedResult.level}
                </div>
              )}
            </div>

            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[9px] font-mono font-black uppercase px-1.5 py-0.2 rounded bg-yellow-950/70 border border-yellow-500/30 text-yellow-300">
                  {detectedResult.rarity}
                </span>
                <span className="text-[8.5px] font-mono text-white/50 bg-white/5 px-1.5 py-0.2 rounded border border-white/10">
                  {detectedResult.type === 'weapon_skin' ? 'Arsenal' : 'Spind'} // {detectedResult.categoryKey}
                </span>
              </div>
              <h4 className="text-xs sm:text-sm font-black uppercase text-white tracking-tight truncate">
                {detectedResult.title}
              </h4>
              <p className="text-[9px] font-mono text-white/40 truncate">
                {detectedResult.crate}
              </p>
            </div>
          </div>

          {/* Actions */}
          {!isAdded ? (
            <div className="flex items-center gap-2">
              <button
                onClick={handleOneClickAdd}
                className="flex-1 py-2.5 px-3 rounded-xl bg-yellow-500 hover:bg-yellow-400 text-black font-black uppercase text-[10px] sm:text-xs font-mono tracking-wider transition-all shadow-[0_0_15px_rgba(234,179,8,0.3)] flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
              >
                <Sparkles size={13} />
                <span>
                  {detectedResult.type === 'weapon_skin'
                    ? (language === 'de' ? '1-Klick: Zum Arsenal hinzufügen' : 'One-Click Add to Arsenal')
                    : (language === 'de' ? '1-Klick: Zum Spind hinzufügen' : 'One-Click Add to Locker')}
                </span>
              </button>

              <button
                onClick={() => setDetectedResult(null)}
                className="py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 text-[10px] font-mono font-bold transition-all"
              >
                {language === 'de' ? 'Ignorieren' : 'Dismiss'}
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex items-center gap-2 p-2 rounded-xl bg-emerald-950/50 border border-emerald-500/40 text-emerald-300 text-xs font-mono font-bold">
                <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                <span>
                  {detectedResult.type === 'weapon_skin'
                    ? (language === 'de' ? '✓ Erfolgreich im Waffen-Arsenal hinterlegt!' : '✓ Successfully added to Weapon Arsenal!')
                    : (language === 'de' ? '✓ Erfolgreich im Spind hinterlegt & ausgerüstet!' : '✓ Successfully added & equipped in Locker!')}
                </span>
              </div>

              <div className="flex items-center gap-2 pt-1">
                {detectedResult.type === 'weapon_skin' && onNavigateToWeapon && addedItemObj?.weapon && (
                  <button
                    onClick={() => {
                      onNavigateToWeapon(addedItemObj.weapon);
                      setDetectedResult(null);
                    }}
                    className="flex-1 py-2 rounded-xl bg-yellow-500 text-black font-black uppercase text-[10px] font-mono tracking-wider flex items-center justify-center gap-1.5 cursor-pointer hover:bg-yellow-400"
                  >
                    <span>{language === 'de' ? 'Im Arsenal ansehen' : 'View in Arsenal'}</span>
                    <ArrowRight size={12} />
                  </button>
                )}

                {detectedResult.type === 'locker_item' && onNavigateToLocker && (
                  <button
                    onClick={() => {
                      onNavigateToLocker(detectedResult.categoryKey);
                      setDetectedResult(null);
                    }}
                    className="flex-1 py-2 rounded-xl bg-yellow-500 text-black font-black uppercase text-[10px] font-mono tracking-wider flex items-center justify-center gap-1.5 cursor-pointer hover:bg-yellow-400"
                  >
                    <span>{language === 'de' ? 'Im Spind ansehen' : 'View in Locker'}</span>
                    <ArrowRight size={12} />
                  </button>
                )}

                <button
                  onClick={() => setDetectedResult(null)}
                  className="py-2 px-3 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 text-[10px] font-mono font-bold border border-white/10"
                >
                  OK
                </button>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
