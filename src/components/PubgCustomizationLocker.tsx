import { onPersonalChange } from '../lib/personalData';
import { appStorage } from '../lib/appStorage';
import { localImage } from '../lib/localImage';
import { Img } from './Img';
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { splitCardLayout } from '../lib/cardLayout';
import type { PubgLockerFilter } from '../lib/pubgMenu';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles, HardHat, Package, ShieldCheck,
  Shirt, Layers, Smile, Hand, Footprints, Search,
  Check, CheckCircle2, ExternalLink, ArrowRight,
  Plus, X, Filter, Shield, Award,
  ChevronLeft, Eye, Box, User, Compass, Image, Truck,
  Flame, FileText, Tag, Coffee, HelpCircle, Archive, Key,
  Palette, Zap, Navigation, Edit, ChevronDown
} from 'lucide-react';
import { useLanguage } from '../lib/i18n';
import {
  PubgCustomizationItem,
  ALL_PUBG_CUSTOMIZATION_ITEMS,
  PUBG_CATEGORY_GROUPS,
  PUBG_RARITY_COLORS
} from '../data/Armory/pubg_customization';
import { COMPLETE_PUBG_WEAPONS } from '../data/Armory/pubg_weapons_skins';
import { parsePubgitemsUrl } from './PubgUrlScanner';
import { PUBG_LOCKER_KEY, readLocker } from '../lib/catalogStore';

interface PubgCustomizationLockerProps {
  onSelectWeapon?: (weapon: any) => void;
  equippedCustomization?: Record<string, string>;
  onEquipItem?: (item: PubgCustomizationItem, variant?: string) => void;
  isSuperadmin?: boolean;
  onEditItem: (item: PubgCustomizationItem) => void;
  onCreateItem: (preset?: Partial<PubgCustomizationItem>) => void;
  onImportItem: (item: PubgCustomizationItem) => void;
  /** Returns the weapon including its new skin. */
  onImportWeaponSkin: (weapon: any, skin: any) => any;
  onHoverBackground?: (img: string | null) => void;
  /** Filter and search are shared with the floating bottom menu. */
  filter: PubgLockerFilter;
  onFilterChange: React.Dispatch<React.SetStateAction<PubgLockerFilter>>;
  searchQuery: string;
  onSearchQueryChange: (query: string) => void;
}

const GlassCard: React.FC<{
  children: React.ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent) => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}> = ({ children, className = '', onClick, onMouseEnter, onMouseLeave }) => (
  <div
    onClick={onClick}
    data-tilt={onClick ? true : undefined}
    onMouseEnter={onMouseEnter}
    onMouseLeave={onMouseLeave}
    className={`relative group bg-[#080808]/90 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.8)] rounded-2xl md:rounded-[2rem] transition-all duration-300 overflow-hidden ${
      onClick ? 'cursor-pointer hover:border-yellow-500/30' : ''
    } ${splitCardLayout(className).outer}`}
  >
    <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/5 via-transparent to-transparent opacity-30 pointer-events-none group-hover:opacity-60 transition-opacity duration-500" />
    <div className={`relative z-10 w-full ${splitCardLayout(className).inner}`}>{children}</div>
  </div>
);

// Category Icon helper
const getCategoryIcon = (iconName: string, size = 15, className = '') => {
  switch (iconName) {
    case 'HardHat': return <HardHat size={size} className={className} />;
    case 'Shield': return <Shield size={size} className={className} />;
    case 'ShieldCheck': return <ShieldCheck size={size} className={className} />;
    case 'Package': return <Package size={size} className={className} />;
    case 'Layers': return <Layers size={size} className={className} />;
    case 'Navigation': return <Navigation size={size} className={className} />;
    case 'Shirt': return <Shirt size={size} className={className} />;
    case 'Footprints': return <Footprints size={size} className={className} />;
    case 'Hand': return <Hand size={size} className={className} />;
    case 'Smile': return <Smile size={size} className={className} />;
    case 'Eye': return <Eye size={size} className={className} />;
    case 'Box': return <Box size={size} className={className} />;
    case 'Archive': return <Archive size={size} className={className} />;
    case 'Key': return <Key size={size} className={className} />;
    case 'User': return <User size={size} className={className} />;
    case 'Palette': return <Palette size={size} className={className} />;
    case 'Zap': return <Zap size={size} className={className} />;
    case 'Award': return <Award size={size} className={className} />;
    case 'Image': return <Image size={size} className={className} />;
    case 'Truck': return <Truck size={size} className={className} />;
    case 'Flame': return <Flame size={size} className={className} />;
    case 'FileText': return <FileText size={size} className={className} />;
    case 'Coffee': return <Coffee size={size} className={className} />;
    case 'Tag': return <Tag size={size} className={className} />;
    case 'HelpCircle': return <HelpCircle size={size} className={className} />;
    default: return <Sparkles size={size} className={className} />;
  }
};

const CARDS_PER_STEP = 48;

export const PubgCustomizationLocker: React.FC<PubgCustomizationLockerProps> = ({
  equippedCustomization = {},
  onEquipItem,
  isSuperadmin = false,
  onEditItem,
  onCreateItem,
  onImportItem,
  onImportWeaponSkin,
  onHoverBackground,
  filter,
  onFilterChange,
  searchQuery,
  onSearchQueryChange: setSearchQuery
}) => {
  const { language } = useLanguage();
  const { group: selectedGroup, category: selectedCategory, level: selectedLevelFilter } = filter;
  const setSelectedGroup = (group: string) => onFilterChange(prev => ({ ...prev, group }));
  const setSelectedCategory = (category: string) => onFilterChange(prev => ({ ...prev, category }));
  const setSelectedLevelFilter = (level: number | 'all') => onFilterChange(prev => ({ ...prev, level }));
  const [rarityFilter, setRarityFilter] = useState<string>('all');
  const [unlockFilter, setUnlockFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('featured');
  
  // Inspection view state (Like RoN Armory & Locker)
  const [inspectedItem, setInspectedItem] = useState<PubgCustomizationItem | null>(null);
  const [inspectedVariantIdx, setInspectedVariantIdx] = useState<number>(0);
  const [justEquippedId, setJustEquippedId] = useState<string | null>(null);
  const showcaseTopRef = useRef<HTMLDivElement>(null);

  // Scroll to top instantly and reliably when an item or skin is inspected
  const scrollToTopReliably = () => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    const el = document.getElementById('pubg_skin_showcase_top') || showcaseTopRef.current;
    if (el) {
      el.scrollIntoView({ behavior: 'instant', block: 'start' });
    }
  };

  // Picking a category in the bottom menu leaves the detail view.
  useEffect(() => { setInspectedItem(null); }, [filter]);

  const handleInspectItem = (item: PubgCustomizationItem) => {
    setInspectedItem(item);
    setInspectedVariantIdx(0);
    scrollToTopReliably();
    requestAnimationFrame(scrollToTopReliably);
    setTimeout(scrollToTopReliably, 35);
    setTimeout(scrollToTopReliably, 120);
  };

  useEffect(() => {
    if (inspectedItem) {
      scrollToTopReliably();
      requestAnimationFrame(scrollToTopReliably);
      setTimeout(scrollToTopReliably, 40);
      setTimeout(scrollToTopReliably, 150);
    }
  }, [inspectedItem?.id]);

  // Hovered Lobby Background
  const [hoveredLobbyImage, setHoveredLobbyImage] = useState<string | null>(null);

  // State for Auto-Import from pubgitems.info Modal (Superadmin Only)
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [importInput, setImportInput] = useState('');
  const [importStatus, setImportStatus] = useState<string | null>(null);

  const [itemsList, setItemsList] = useState<PubgCustomizationItem[]>(() => readLocker(PUBG_LOCKER_KEY, ALL_PUBG_CUSTOMIZATION_ITEMS));
  useEffect(() => {
    const refresh = () => setItemsList(readLocker(PUBG_LOCKER_KEY, ALL_PUBG_CUSTOMIZATION_ITEMS));
    window.addEventListener('intactics-cloud-catalog', refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener('intactics-cloud-catalog', refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  // The open item follows edits and closes when it was deleted.
  useEffect(() => { setInspectedItem(open => (open && itemsList.find(item => item.id === open.id)) || null); }, [itemsList]);

  // A new item starts in the category that is open right now.
  const openGroup = PUBG_CATEGORY_GROUPS.find(group => group.id === selectedGroup);
  const openCategory = openGroup?.subcategories.find(cat => cat.id === selectedCategory) ?? openGroup?.subcategories[0];
  const createPreset = openCategory && { categoryGroup: openGroup.id, categoryKey: openCategory.id, category: openCategory.label };

  // Local equipped state
  const [localEquipped, setLocalEquipped] = useState<Record<string, string>>(() => {
    try {
      const saved = appStorage.getItem('INTACTICS_PUBG_EQUIPPED_SKINS');
      if (saved) return JSON.parse(saved);
    } catch (_) {}
    return {};
  });
  useEffect(() => onPersonalChange(() => {
    try { setLocalEquipped(JSON.parse(appStorage.getItem('INTACTICS_PUBG_EQUIPPED_SKINS') || '{}')); } catch (_) {}
  }), []);

  const activeEquippedMap = useMemo(() => {
    return { ...localEquipped, ...equippedCustomization };
  }, [localEquipped, equippedCustomization]);

  // Primary Category Group Definitions
  const categoryGroups = useMemo(() => [
    { id: 'all', label: 'All Items', labelDe: 'Alle Gegenstände', icon: 'Sparkles' },
    { id: 'equip', label: 'Equipment & Gear', labelDe: 'Ausrüstung & Gear', icon: 'ShieldCheck' },
    { id: 'clothing', label: 'Clothing & Apparel', labelDe: 'Kleidung & Mode', icon: 'Shirt' },
    { id: 'boxes', label: 'Crates & Sets', labelDe: 'Kisten & Sets', icon: 'Box' },
    { id: 'appearance', label: 'Appearance', labelDe: 'Aussehen & Emotes', icon: 'User' },
    { id: 'other', label: 'Other & Personalization', labelDe: 'Sonstiges & Lobbies', icon: 'Compass' },
  ], []);

  // Available Subcategories based on active group
  const availableSubcategories = useMemo(() => {
    if (selectedGroup === 'all') {
      const list: { id: string; label: string; labelDe: string; icon: string; count: number }[] = [];
      PUBG_CATEGORY_GROUPS.forEach(grp => {
        grp.subcategories.forEach(sub => {
          const cnt = itemsList.filter(it => it.categoryKey === sub.id).length;
          list.push({ id: sub.id, label: sub.label, labelDe: sub.labelDe, icon: sub.icon, count: cnt });
        });
      });
      return list;
    }

    const matchedGrp = PUBG_CATEGORY_GROUPS.find(g => g.id === selectedGroup);
    if (!matchedGrp) return [];

    return matchedGrp.subcategories.map(sub => {
      const cnt = itemsList.filter(it => it.categoryKey === sub.id).length;
      return { id: sub.id, label: sub.label, labelDe: sub.labelDe, icon: sub.icon, count: cnt };
    });
  }, [selectedGroup, itemsList]);

  // Check if current category supports level filtering (Helmets, Vests, Backpacks)
  const isLevelFilterApplicable = useMemo(() => {
    if (selectedGroup === 'equip') return true;
    if (selectedCategory === 'all') {
      return selectedGroup === 'all' || selectedGroup === 'equip';
    }
    return ['helmet', 'helmets', 'vest', 'armor', 'backpack', 'backpacks'].includes(selectedCategory);
  }, [selectedGroup, selectedCategory]);

  // Compute counts for Level 1, 2, and 3
  const levelCounts = useMemo(() => {
    let pool = itemsList.filter(it => typeof it.level === 'number');
    if (selectedGroup !== 'all' && selectedGroup !== 'equip') {
      pool = [];
    } else if (['helmet', 'helmets'].includes(selectedCategory)) {
      pool = itemsList.filter(it => it.categoryKey === 'helmet' && typeof it.level === 'number');
    } else if (['vest', 'armor'].includes(selectedCategory)) {
      pool = itemsList.filter(it => it.categoryKey === 'vest' && typeof it.level === 'number');
    } else if (['backpack', 'backpacks'].includes(selectedCategory)) {
      pool = itemsList.filter(it => it.categoryKey === 'backpack' && typeof it.level === 'number');
    }

    return {
      all: pool.length,
      1: pool.filter(it => it.level === 1).length,
      2: pool.filter(it => it.level === 2).length,
      3: pool.filter(it => it.level === 3).length,
    };
  }, [itemsList, selectedGroup, selectedCategory]);

  // Sibling items when inspecting an item
  const siblingItems = useMemo(() => {
    if (!inspectedItem) return [];
    return itemsList.filter(it => {
      if (it.id === inspectedItem.id) return false;
      if (inspectedItem.level) {
        return it.categoryKey === inspectedItem.categoryKey && it.level === inspectedItem.level;
      }
      return it.categoryKey === inspectedItem.categoryKey;
    }).slice(0, 24);
  }, [itemsList, inspectedItem]);

  // Filter items
  const filteredItems = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    const rarityRank: Record<string, number> = {
      'Contraband': 9, 'Progressive': 8, 'Legendary': 7, 'Epic': 6,
      'Elite': 5, 'Rare': 4, 'Special': 3, 'Classic': 2, 'Common': 1
    };

    let result = itemsList.filter(item => {
      // Group filter
      if (selectedGroup !== 'all' && item.categoryGroup !== selectedGroup) {
        return false;
      }

      // Subcategory filter
      if (selectedCategory !== 'all' && item.categoryKey !== selectedCategory) {
        return false;
      }

      // Level filter (for Helmets, Armor, Backpacks)
      if (isLevelFilterApplicable && selectedLevelFilter !== 'all') {
        if (item.level !== selectedLevelFilter) return false;
      }

      // Rarity filter
      if (rarityFilter !== 'all' && item.rarity !== rarityFilter) {
        return false;
      }

      // Unlock filter
      if (unlockFilter !== 'all') {
        if (unlockFilter === 'pass' && !item.crate?.toLowerCase().includes('pass') && item.unlockType !== 'pass') return false;
        if (unlockFilter === 'contraband' && item.rarity !== 'Contraband' && item.rarity !== 'Progressive' && !item.crate?.toLowerCase().includes('contraband')) return false;
        if (unlockFilter === 'esports' && !item.crate?.toLowerCase().includes('pgi') && !item.crate?.toLowerCase().includes('pcs') && item.unlockType !== 'esports') return false;
        if (unlockFilter === 'default' && item.unlockType !== 'default' && item.rarity !== 'Classic') return false;
      }

      // Search query
      if (q) {
        const matchName = item.name.toLowerCase().includes(q);
        const matchDesc = item.description?.toLowerCase().includes(q);
        const matchCrate = item.crate?.toLowerCase().includes(q);
        const matchRarity = item.rarity.toLowerCase().includes(q);
        const matchLevel = item.level ? `level ${item.level}`.includes(q) || `lvl ${item.level}`.includes(q) : false;
        if (!matchName && !matchDesc && !matchCrate && !matchRarity && !matchLevel) return false;
      }
      return true;
    });

    // Sort items
    result.sort((a, b) => {
      if (sortBy === 'name_asc') return a.name.localeCompare(b.name);
      if (sortBy === 'name_desc') return b.name.localeCompare(a.name);
      if (sortBy === 'rarity_desc') return (rarityRank[b.rarity] || 0) - (rarityRank[a.rarity] || 0);
      if (sortBy === 'rarity_asc') return (rarityRank[a.rarity] || 0) - (rarityRank[b.rarity] || 0);
      if (sortBy === 'level_desc') return (b.level || 0) - (a.level || 0);
      if (sortBy === 'year_desc') return (parseInt(b.releaseYear || '0') || 0) - (parseInt(a.releaseYear || '0') || 0);
      return 0; // featured default
    });

    return result;
  }, [itemsList, selectedGroup, selectedCategory, selectedLevelFilter, isLevelFilterApplicable, rarityFilter, unlockFilter, searchQuery, sortBy]);

  // The list is long, so cards are added while scrolling. Any filter change starts at the top again.
  const [visibleCount, setVisibleCount] = useState(CARDS_PER_STEP);
  const moreRef = useRef<HTMLDivElement>(null);
  useEffect(() => setVisibleCount(CARDS_PER_STEP), [selectedGroup, selectedCategory, selectedLevelFilter, rarityFilter, unlockFilter, searchQuery, sortBy]);
  useEffect(() => {
    const marker = moreRef.current;
    if (!marker) return;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) setVisibleCount(count => count + CARDS_PER_STEP);
    }, { rootMargin: '800px' });
    observer.observe(marker);
    return () => observer.disconnect();
  }, [visibleCount, filteredItems, inspectedItem]);

  const handleEquip = (item: PubgCustomizationItem, variant?: string) => {
    const targetKey = `item_${item.categoryKey}`;
    let stored = localEquipped;
    try { stored = JSON.parse(appStorage.getItem('INTACTICS_PUBG_EQUIPPED_SKINS') || '{}'); } catch (_) {}
    const nextEquipped = { ...stored, [targetKey]: item.id };
    setLocalEquipped(nextEquipped);
    try {
      appStorage.setItem('INTACTICS_PUBG_EQUIPPED_SKINS', JSON.stringify(nextEquipped));
    } catch (_) {}

    if (onEquipItem) {
      onEquipItem(item, variant || item.name);
    }

    setJustEquippedId(item.id);
    setTimeout(() => setJustEquippedId(null), 1500);
  };

  const isItemEquipped = (item: PubgCustomizationItem) => {
    const targetKey = `item_${item.categoryKey}`;
    return activeEquippedMap[targetKey] === item.id;
  };

  // Hover handlers for lobbies (fading lobby image into background like maps)
  const handleItemMouseEnter = (item: PubgCustomizationItem) => {
    if (item.categoryKey === 'lobby' || item.lobbyImage) {
      const bg = item.lobbyImage || item.image;
      setHoveredLobbyImage(bg);
      if (onHoverBackground) onHoverBackground(bg);
    }
  };

  const handleItemMouseLeave = () => {
    setHoveredLobbyImage(null);
    if (onHoverBackground) onHoverBackground(null);
  };

  // Auto-import handler using the pubgitems.info scanner parser
  const handleAutoImportFromPubgItems = (rawInput: string) => {
    const raw = rawInput.trim();
    if (!raw) return;

    // Use URL parser if URL
    if (raw.includes('pubgitems.info')) {
      const parsed = parsePubgitemsUrl(raw);
      if (parsed) {
        if (parsed.type === 'weapon_skin' && parsed.matchedWeapon) {
          try {
            const newSkinId = `skin_scan_${Date.now()}`;
            const newSkin = {
              id: newSkinId,
              name: parsed.title,
              rarity: parsed.rarity,
              crate: parsed.crate,
              image: parsed.image,
              desc: parsed.description,
              unlockedBy: parsed.rawUrl,
              releaseYear: '2024'
            };

            const targetWep = onImportWeaponSkin(parsed.matchedWeapon, newSkin);

            setImportStatus(language === 'de'
              ? `✓ Waffen-Skin "${parsed.title}" wurde automatisch der Waffe "${targetWep.name}" im Arsenal zugeordnet!`
              : `✓ Weapon skin "${parsed.title}" successfully assigned to "${targetWep.name}" in Weapons Arsenal!`
            );
            return;
          } catch (err) {
            setImportStatus('Error importing weapon skin.');
            return;
          }
        } else {
          // Locker item
          const newItem: PubgCustomizationItem = {
            id: `pubg_locker_imported_${Date.now()}`,
            name: parsed.title,
            category: parsed.categoryKey.toUpperCase(),
            categoryGroup: (parsed.categoryGroup as any) || 'other',
            categoryKey: parsed.categoryKey,
            level: parsed.level,
            description: parsed.description,
            unlockedBy: 'pubgitems.info Scanner',
            unlockType: 'rare',
            crate: parsed.crate,
            rarity: parsed.rarity,
            image: parsed.image,
            pubgItemsUrl: parsed.rawUrl,
            releaseYear: '2024'
          };

          onImportItem(newItem);

          setImportStatus(language === 'de'
            ? `✓ Gegenstand "${newItem.name}" wurde erfolgreich im Spind unter ${parsed.categoryKey} gespeichert!`
            : `✓ Item "${newItem.name}" successfully added to Locker under ${parsed.categoryKey}!`
          );
          return;
        }
      }
    }

    // Name fallback
    const lower = raw.toLowerCase();
    const matchedWeapon = COMPLETE_PUBG_WEAPONS.find(w => lower.includes(w.name.toLowerCase()) || lower.includes(w.id.replace('pubg_', '').toLowerCase()));
    if (matchedWeapon) {
      try {
        const newSkinId = `skin_imported_${Date.now()}`;
        const newSkin = {
          id: newSkinId,
          name: raw,
          rarity: 'Contraband' as const,
          crate: 'pubgitems.info Import',
          image: matchedWeapon.image,
          desc: `Imported from pubgitems.info for ${matchedWeapon.name}.`,
          unlockedBy: 'https://pubgitems.info/',
          releaseYear: '2024'
        };

        onImportWeaponSkin(matchedWeapon, newSkin);

        setImportStatus(language === 'de'
          ? `✓ Waffen-Skin "${newSkin.name}" wurde erfolgreich zu Waffe "${matchedWeapon.name}" im Arsenal hinzugefügt!`
          : `✓ Weapon skin "${newSkin.name}" successfully added to "${matchedWeapon.name}" in Weapons Arsenal!`
        );
      } catch (err) {
        setImportStatus('Error importing item.');
      }
    } else {
      const newItem: PubgCustomizationItem = {
        id: `pubg_locker_imported_${Date.now()}`,
        name: raw,
        category: 'GEAR',
        categoryGroup: 'equip',
        categoryKey: 'helmet',
        level: 3,
        description: `Imported item from pubgitems.info.`,
        unlockedBy: 'https://pubgitems.info/',
        unlockType: 'rare',
        crate: 'pubgitems.info Import',
        rarity: 'Contraband',
        image: 'https://raw.githubusercontent.com/pubg/api-assets/master/Assets/Item/Equipment/Headgear/Item_Head_G_01_Lv3_C.png',
        pubgItemsUrl: 'https://pubgitems.info/',
        releaseYear: '2024'
      };

      onImportItem(newItem);

      setImportStatus(language === 'de'
        ? `✓ Gegenstand "${newItem.name}" wurde im Spind gespeichert!`
        : `✓ Item "${newItem.name}" successfully saved in Locker!`
      );
    }
  };

  // =========================================================================
  // INSPECTED ITEM VIEW (Exactly like RoN Armory & RoN Locker)
  // =========================================================================
  const renderInspectedItem = () => {
    if (!inspectedItem) return null;
    const isEquipped = isItemEquipped(inspectedItem);
    const isJustEquipped = justEquippedId === inspectedItem.id;
    const currentImg = (inspectedItem.images && inspectedItem.images[inspectedVariantIdx]) || inspectedItem.image;
    const rarityStyle = PUBG_RARITY_COLORS[inspectedItem.rarity] || PUBG_RARITY_COLORS.Classic;

    return (
      <motion.div
        id="pubg_skin_showcase_top"
        ref={showcaseTopRef}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="space-y-6 md:space-y-8 pt-0 md:-mt-6 pb-32 md:pb-20 max-w-6xl mx-auto px-2 sm:px-4 text-left relative z-10"
      >
        {/* Dynamic ambient lobby hover background layer */}
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          <AnimatePresence mode="wait">
            {(inspectedItem.lobbyImage || hoveredLobbyImage) && (
              <motion.img
                key={inspectedItem.lobbyImage || hoveredLobbyImage}
                src={localImage(inspectedItem.lobbyImage || hoveredLobbyImage || '')}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 0.3, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25, ease: "linear" }}
                className="absolute inset-0 w-full h-full object-cover filter blur-[2px]"
              />
            )}
          </AnimatePresence>
        </div>

        {/* Top Back Navigation (Zurück zur Übersicht - NO Back to Arsenal) */}
        <div className="flex items-center justify-between gap-4 flex-wrap relative z-10">
          <button
            onClick={() => setInspectedItem(null)}
            className="flex items-center gap-2 text-white/70 hover:text-white bg-white/5 hover:bg-white/10 px-4 md:px-6 py-2.5 rounded-full backdrop-blur-xl border border-white/10 transition-all text-xs md:text-sm cursor-pointer shadow-lg active:scale-95"
          >
            <ChevronLeft size={18} />
            <span>{language === 'de' ? 'Zurück zur Übersicht' : 'Back to Selection'}</span>
          </button>

          <div className="flex items-center gap-2.5">
            {isSuperadmin && (
              <>
                <button
                  type="button"
                  onClick={() => onEditItem(inspectedItem)}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-yellow-500 hover:bg-yellow-400 text-black font-black uppercase text-xs tracking-wider transition-all shadow-[0_0_15px_rgba(234,179,8,0.25)] cursor-pointer active:scale-95 z-20"
                  title={language === 'de' ? 'Bearbeiten' : 'Edit'}
                >
                  <Edit size={14} />
                  <span>{language === 'de' ? 'Bearbeiten' : 'Edit'}</span>
                </button>
              </>
            )}
            <a
              href={inspectedItem.pubgItemsUrl || "https://pubgitems.info/"}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-yellow-400 hover:text-yellow-300 text-xs font-mono font-bold transition-all"
            >
              <span>pubgitems.info</span>
              <ExternalLink size={13} />
            </a>
          </div>
        </div>

        {/* Main Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-10 relative z-10">
          {/* Left: Large visual showcase */}
          <div className="lg:col-span-2 space-y-6 min-w-0">
            <GlassCard className="p-6 sm:p-8 md:p-10 relative bg-gradient-to-tr from-yellow-950/20 via-zinc-950 to-black border-yellow-500/20 min-w-0">
              {/* Atmospheric Background Glow */}
              <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
                <Img
                  src={inspectedItem.lobbyImage || currentImg}
                  className="w-[120%] max-w-none h-auto blur-2xl scale-110 object-contain"
                  alt=""
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Main Visual Display */}
              {inspectedItem.categoryKey === 'lobby' ? (
                <div className="relative z-10 space-y-4 mb-6 min-w-0">
                  <div className="relative h-[280px] sm:h-[360px] md:h-[420px] w-full rounded-2xl overflow-hidden border border-yellow-500/30 shadow-2xl bg-black group">
                    <Img
                      src={currentImg}
                      alt={inspectedItem.name}
                      className="w-full h-full object-cover object-center filter contrast-[1.05] transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent pointer-events-none" />
                    <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 pr-4 pointer-events-none z-20">
                      <div className="flex items-center gap-2 flex-wrap mb-2">
                        <span className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-black uppercase tracking-widest border ${rarityStyle.text} ${rarityStyle.border} ${rarityStyle.bg}`}>
                          {inspectedItem.rarity}
                        </span>
                        <span className="px-2.5 py-1 rounded-lg bg-yellow-500/20 border border-yellow-500/40 text-yellow-300 text-[10px] font-mono font-bold uppercase">
                          Lobby Theme
                        </span>
                        {isEquipped && (
                          <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[10px] font-mono font-black uppercase flex items-center gap-1">
                            <Check size={11} /> {language === 'de' ? 'Ausgerüstet' : 'Equipped'}
                          </span>
                        )}
                      </div>
                      <h1 className="text-2xl sm:text-3xl md:text-5xl font-black text-white italic uppercase tracking-tighter drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
                        {inspectedItem.name}
                      </h1>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 md:gap-8 mb-6 min-w-0">
                  <div className="w-full md:w-1/2 flex items-center justify-center p-4 min-h-[220px] max-h-[300px]">
                    <Img
                      src={currentImg}
                      alt={inspectedItem.name}
                      className="max-h-[240px] max-w-full object-contain filter drop-shadow-[0_15px_35px_rgba(0,0,0,0.9)] transition-transform duration-300 hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="w-full md:w-1/2 text-left space-y-3 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-black uppercase tracking-widest border ${rarityStyle.text} ${rarityStyle.border} ${rarityStyle.bg}`}>
                        {inspectedItem.rarity}
                      </span>
                      {inspectedItem.level && (
                        <span className="px-2.5 py-1 rounded-lg bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-[10px] font-mono font-bold">
                          Level {inspectedItem.level}
                        </span>
                      )}
                      {isEquipped && (
                        <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[10px] font-mono font-black uppercase flex items-center gap-1">
                          <Check size={11} /> {language === 'de' ? 'Ausgerüstet' : 'Equipped'}
                        </span>
                      )}
                    </div>

                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white italic uppercase tracking-tighter break-words">
                      {inspectedItem.name}
                    </h1>

                    {inspectedItem.crate && (
                      <p className="text-xs font-mono text-white/50">
                        {inspectedItem.crate}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Description & Tactical Lore */}
              {(inspectedItem.description_de || inspectedItem.description) && (
                <div className="relative z-10 pt-4 border-t border-white/10">
                  <h4 className="text-[10px] font-mono font-black uppercase tracking-widest text-white/40 mb-1.5">
                    {language === 'de' ? 'Beschreibung & Authentizität:' : 'Description & Authenticity:'}
                  </h4>
                  <p className="text-sm text-gray-300 leading-relaxed font-sans">
                    {language === 'de' ? inspectedItem.description_de || inspectedItem.description : inspectedItem.description}
                  </p>
                </div>
              )}

              {/* Sibling items in same tier / category */}
              {siblingItems.length > 0 && (
                <div className="relative z-10 mt-6 pt-6 border-t border-white/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-black uppercase tracking-wider text-yellow-400">
                      {language === 'de' ? 'Weitere Gegenstände in dieser Stufe / Kategorie:' : 'More items in this tier / category:'}
                    </span>
                    <span className="text-[10px] font-mono text-white/40">
                      {siblingItems.length} {language === 'de' ? 'Optionen' : 'options'}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 overflow-x-auto no-scrollbar py-2 px-1">
                    {siblingItems.map(sib => {
                      const isSibActive = sib.id === inspectedItem.id;
                      return (
                        <button
                          key={sib.id}
                          onClick={() => {
                            handleInspectItem(sib);
                          }}
                          className={`h-20 w-24 p-2 rounded-xl bg-black/80 border shrink-0 transition-all cursor-pointer flex flex-col items-center justify-between relative ${
                            isSibActive
                              ? 'border-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.5)] scale-105 bg-yellow-950/30'
                              : 'border-white/10 hover:border-white/30 hover:bg-black/90'
                          }`}
                          title={sib.name}
                        >
                          <Img src={sib.image} className="max-h-11 max-w-full object-contain" alt={sib.name} referrerPolicy="no-referrer" />
                          <span className="text-[8px] font-mono text-white/70 truncate w-full text-center">
                            {sib.name}
                          </span>
                          {isSibActive && (
                            <div className="absolute top-1 right-1 w-2 h-2 rounded-full bg-yellow-400 shadow-[0_0_6px_#eab308]" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </GlassCard>
          </div>

          {/* Right: Unlock Dossier & Action Card */}
          <div className="space-y-6">
            <GlassCard className="p-6 md:p-8 border-yellow-500/20">
              <h3 className="text-white/40 font-black uppercase text-[10px] tracking-widest mb-4 font-mono">
                {language === 'de' ? 'Freischalt-Dossier' : 'Unlock Dossier'}
              </h3>

              <div className="space-y-3.5 text-xs font-mono">
                <div className="p-3.5 rounded-2xl bg-black/60 border border-white/10 space-y-1.5">
                  <span className="text-[10px] text-yellow-400 uppercase font-black tracking-wider block">
                    {language === 'de' ? 'Freischaltbedingung / Kiste:' : 'Unlock Method / Origin:'}
                  </span>
                  <p className="text-white font-bold text-sm">{inspectedItem.unlockedBy}</p>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                  <span className="text-[10px] text-white/40 uppercase font-bold block">
                    {language === 'de' ? 'Seltenheitsstufe:' : 'Rarity Tier:'}
                  </span>
                  <p className={`font-bold ${rarityStyle.text}`}>
                    {inspectedItem.rarity}
                  </p>
                </div>

                {inspectedItem.level && (
                  <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                    <span className="text-[10px] text-white/40 uppercase font-bold block">
                      {language === 'de' ? 'Schutzstufe / Rucksack-Level:' : 'Protection / Capacity Tier:'}
                    </span>
                    <p className="text-yellow-400 font-bold text-sm">Level {inspectedItem.level}</p>
                  </div>
                )}

                {inspectedItem.releaseYear && (
                  <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                    <span className="text-[10px] text-white/40 uppercase font-bold block">
                      {language === 'de' ? 'Erscheinungsjahr / Season:' : 'Release Season / Year:'}
                    </span>
                    <p className="text-white">{inspectedItem.releaseYear}</p>
                  </div>
                )}

                {/* Big Equip Action Button */}
                <div className="pt-2">
                  <button
                    onClick={() => handleEquip(inspectedItem)}
                    className={`w-full py-3.5 px-4 rounded-2xl text-xs font-mono font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xl ${
                      isEquipped
                        ? 'bg-emerald-600/30 border border-emerald-500 text-emerald-300 hover:bg-emerald-600 hover:text-white'
                        : isJustEquipped
                        ? 'bg-emerald-500 text-white border-transparent scale-98 shadow-[0_0_20px_rgba(16,185,129,0.5)]'
                        : 'bg-yellow-500 hover:bg-yellow-400 text-black border border-yellow-300 shadow-[0_0_20px_rgba(234,179,8,0.3)] active:scale-98'
                    }`}
                  >
                    {isEquipped ? (
                      <>
                        <Check size={16} className="text-emerald-400" />
                        <span>{language === 'de' ? 'Im Spind Ausgerüstet' : 'Equipped in Locker'}</span>
                      </>
                    ) : isJustEquipped ? (
                      <>
                        <CheckCircle2 size={16} />
                        <span>{language === 'de' ? 'Erfolgreich Ausgerüstet!' : 'Equipped!'}</span>
                      </>
                    ) : (
                      <>
                        <Sparkles size={16} />
                        <span>{language === 'de' ? 'Gegenstand Ausrüsten' : 'Equip Item'}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </motion.div>
    );
  };

  // =========================================================================
  // MAIN LOCKER BROWSER VIEW
  // =========================================================================
  return (
    <>

      {inspectedItem ? (
        renderInspectedItem()
      ) : (
        <div className="space-y-6 md:space-y-8 pb-36 max-w-7xl mx-auto px-2 sm:px-4 text-left relative z-10">
      {/* Dynamic ambient lobby hover background layer (identical to maps background) */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <AnimatePresence mode="wait">
          {hoveredLobbyImage && (
            <motion.img
              key={hoveredLobbyImage}
              src={localImage(hoveredLobbyImage)}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 0.28, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25, ease: "linear" }}
              className="absolute inset-0 w-full h-full object-cover filter blur-[2px]"
            />
          )}
        </AnimatePresence>
      </div>

      {/* Top Header & Breadcrumb Info Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Sparkles size={20} className="text-yellow-400 animate-pulse" />
            <h1 className="text-2xl md:text-4xl font-black uppercase italic tracking-tight text-white">
              {language === 'de' ? 'PUBG Spind & Ausrüstungs-Locker' : 'PUBG Customization Locker & Gear'}
            </h1>
          </div>
          <p className="text-xs md:text-sm text-gray-300 max-w-2xl leading-relaxed">
            {language === 'de'
              ? 'Exklusive Auswahl aller Helme, Westen, Rucksäcke, Fallschirme, Outfits und Zubehörteile nach pubgitems.info. Waffen-Skins werden direkt bei den jeweiligen Waffen im Waffen-Arsenal verwaltet.'
              : 'Authoritative archive of all PUBG helmets, vests, backpacks, parachutes, outfits, and gear grounded from pubgitems.info. Weapon skins are managed directly under each weapon in the Weapons Arsenal.'}
          </p>
        </div>

        {/* Action Controls & Total stats pill (SUPERADMIN ONLY for "+ ADD from pubgitems.info" and "+ Item / Skin anlegen") */}
        <div className="flex items-center gap-2.5 text-xs font-mono flex-wrap shrink-0">
          {isSuperadmin && (
            <>
              <button
                onClick={() => onCreateItem(createPreset)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-yellow-500 hover:bg-yellow-400 text-black font-black uppercase text-xs tracking-wider transition-all shadow-[0_0_15px_rgba(234,179,8,0.25)] cursor-pointer"
              >
                <Plus size={14} />
                <span>{language === 'de' ? 'Neues Item' : 'New item'}</span>
              </button>
              <button
                onClick={() => {
                  setImportStatus(null);
                  setImportInput('');
                  setIsImportModalOpen(true);
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-black uppercase text-xs tracking-wider transition-all border border-white/10 cursor-pointer"
              >
                <ExternalLink size={14} />
                <span>{language === 'de' ? 'Aus pubgitems.info importieren' : 'Import from pubgitems.info'}</span>
              </button>
            </>
          )}

          <div className="px-3 py-1.5 rounded-xl bg-black/60 border border-white/10 text-white/70">
            <span className="text-yellow-400 font-bold">{filteredItems.length}</span> {language === 'de' ? 'Gegenstände' : 'Items'}
          </div>
        </div>
      </div>

      {/* Primary Category Groups Tabs (High-Level Sorted Navigation) */}
      <div className="hidden md:block space-y-3 relative z-10">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-mono uppercase font-black tracking-widest text-white/50 flex items-center gap-1.5">
            <Filter size={12} className="text-yellow-400" />
            {language === 'de' ? 'Haupt-Kategorien:' : 'Category Groups:'}
          </span>
          {(selectedGroup !== 'all' || selectedCategory !== 'all') && (
            <button
              onClick={() => {
                setSelectedGroup('all');
                setSelectedCategory('all');
                setSelectedLevelFilter('all');
              }}
              className="text-[10px] font-mono text-yellow-400 hover:underline cursor-pointer"
            >
              {language === 'de' ? 'Filter zurücksetzen' : 'Reset Category'}
            </button>
          )}
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {categoryGroups.map(grp => {
            const isGrpActive = selectedGroup === grp.id;
            return (
              <button
                key={grp.id}
                onClick={() => {
                  setSelectedGroup(grp.id);
                  setSelectedCategory('all');
                  setSelectedLevelFilter('all');
                }}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-bold whitespace-nowrap transition-all border shrink-0 cursor-pointer ${
                  isGrpActive
                    ? 'bg-yellow-500 text-black border-yellow-400 shadow-[0_0_15px_rgba(234,179,8,0.3)] font-black'
                    : 'bg-black/50 text-white/60 border-white/10 hover:border-white/30 hover:text-white'
                }`}
              >
                {getCategoryIcon(grp.icon, 14, isGrpActive ? 'text-black' : 'text-yellow-400/80')}
                <span>{language === 'de' ? grp.labelDe : grp.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Subcategory Pills Bar (Structured & Counted) */}
      <div className="hidden md:block space-y-2 relative z-10">
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
          <button
            onClick={() => {
              setSelectedCategory('all');
              setSelectedLevelFilter('all');
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap transition-all border shrink-0 cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-white/20 text-white border-white/40 font-bold'
                : 'bg-white/5 text-white/50 border-white/10 hover:text-white'
            }`}
          >
            {language === 'de' ? 'Alle Unterkategorien' : 'All Subcategories'}
          </button>
          {availableSubcategories.map(sub => {
            const isSubActive = selectedCategory === sub.id;
            return (
              <button
                key={sub.id}
                onClick={() => {
                  setSelectedCategory(sub.id);
                  setSelectedLevelFilter('all');
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap transition-all border shrink-0 cursor-pointer ${
                  isSubActive
                    ? 'bg-yellow-500/20 text-yellow-300 border-yellow-500/50 font-bold'
                    : 'bg-white/5 text-white/60 border-white/10 hover:text-white hover:border-white/20'
                }`}
              >
                {getCategoryIcon(sub.icon, 12, isSubActive ? 'text-yellow-300' : 'text-white/40')}
                <span>{language === 'de' ? sub.labelDe : sub.label}</span>
                <span className={`text-[9px] px-1.5 py-0.2 rounded-full ${
                  isSubActive ? 'bg-yellow-500/30 text-yellow-300 font-bold' : 'bg-white/10 text-white/40'
                }`}>
                  {sub.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Level Filter Bar for Helmets, Vests & Armor, and Backpacks (Level 1 / 2 / 3) */}
      {isLevelFilterApplicable && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="hidden md:block p-4 rounded-2xl bg-black/60 border border-yellow-500/25 space-y-2.5 relative z-10"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase font-black tracking-widest text-yellow-400 flex items-center gap-1.5">
              <ShieldCheck size={13} />
              {language === 'de' ? 'Stufen-Filter (Level 1 / Level 2 / Level 3):' : 'Level Tier Filter (Level 1 / Level 2 / Level 3):'}
            </span>
            <span className="text-[10px] font-mono text-white/40">
              {language === 'de' ? 'Wähle Schutz- oder Kapazitätsstufe' : 'Filter by protection or capacity tier'}
            </span>
          </div>

          <div className="flex gap-2 overflow-x-auto no-scrollbar py-1">
            <button
              onClick={() => setSelectedLevelFilter('all')}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold whitespace-nowrap transition-all border shrink-0 cursor-pointer flex items-center gap-1.5 ${
                selectedLevelFilter === 'all'
                  ? 'bg-yellow-500 text-black border-yellow-400 font-black shadow-[0_0_12px_rgba(234,179,8,0.3)]'
                  : 'bg-white/5 text-white/60 border-white/10 hover:text-white'
              }`}
            >
              <span>{language === 'de' ? 'Alle Stufen' : 'All Levels'}</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                selectedLevelFilter === 'all' ? 'bg-black/30 text-black font-black' : 'bg-white/10 text-white/60'
              }`}>
                {levelCounts.all}
              </span>
            </button>
            {[1, 2, 3].map(lvl => {
              const count = levelCounts[lvl as 1 | 2 | 3] || 0;
              const isSelected = selectedLevelFilter === lvl;
              return (
                <button
                  key={lvl}
                  onClick={() => setSelectedLevelFilter(lvl as 1 | 2 | 3)}
                  className={`px-4 py-2 rounded-xl text-xs font-mono font-bold whitespace-nowrap transition-all border shrink-0 flex items-center gap-2 cursor-pointer ${
                    isSelected
                      ? lvl === 3
                        ? 'bg-gradient-to-r from-amber-500 to-yellow-400 text-black border-amber-300 font-black shadow-[0_0_18px_rgba(245,158,11,0.45)]'
                        : lvl === 2
                        ? 'bg-gradient-to-r from-sky-500 to-blue-500 text-white border-sky-400 font-black shadow-[0_0_14px_rgba(14,165,233,0.4)]'
                        : 'bg-gradient-to-r from-emerald-600 to-teal-500 text-white border-emerald-400 font-black shadow-[0_0_14px_rgba(16,185,129,0.35)]'
                      : 'bg-white/5 text-white/70 border-white/10 hover:border-white/30 hover:text-white'
                  }`}
                >
                  <Shield size={13} className={isSelected ? (lvl === 3 ? 'text-black' : 'text-white') : (lvl === 3 ? 'text-yellow-400' : lvl === 2 ? 'text-sky-400' : 'text-emerald-400')} />
                  <span>Level {lvl}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isSelected
                      ? lvl === 3 ? 'bg-black/30 text-black font-black' : 'bg-black/30 text-white font-bold'
                      : 'bg-white/10 text-white/60'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* Search, Sort and Secondary Filter Controls Row */}
      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between relative z-10">
        {/* Search bar (phones search in the bottom menu) */}
        <div className="hidden md:block relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={language === 'de' ? 'Gegenstand, Level (z.B. Level 3), Kiste oder Seltenheit suchen...' : 'Search gear, level (e.g. Level 3), crate, rarity...'}
            className="w-full pl-10 pr-4 py-2.5 bg-black/60 border border-white/15 focus:border-yellow-500 rounded-xl text-xs text-white placeholder-white/30 focus:outline-none transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white text-xs cursor-pointer"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Sort, Rarity & Origin Filter Dropdowns */}
        <div className="flex items-center gap-2.5 flex-wrap">
          {/* Sort By */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none pl-3.5 pr-9 py-2.5 bg-black/60 border border-white/15 rounded-xl text-xs text-white focus:outline-none focus:border-yellow-500 font-mono cursor-pointer hover:border-white/30 transition-colors shadow-sm"
            >
              <option value="featured">{language === 'de' ? 'Sortierung: Empfohlen' : 'Sort: Featured'}</option>
              <option value="name_asc">{language === 'de' ? 'Name (A-Z)' : 'Name (A-Z)'}</option>
              <option value="name_desc">{language === 'de' ? 'Name (Z-A)' : 'Name (Z-A)'}</option>
              <option value="rarity_desc">{language === 'de' ? 'Seltenheit: Höchste zuerst' : 'Rarity: Highest first'}</option>
              <option value="rarity_asc">{language === 'de' ? 'Seltenheit: Niedrigste zuerst' : 'Rarity: Lowest first'}</option>
              <option value="level_desc">{language === 'de' ? 'Stufe: Level 3 zuerst' : 'Tier: Level 3 first'}</option>
              <option value="year_desc">{language === 'de' ? 'Erscheinungsjahr: Neueste' : 'Release: Newest'}</option>
            </select>
            <ChevronDown size={14} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/50 pointer-events-none transition-transform" />
          </div>

          {/* Rarity */}
          <div className="relative">
            <select
              value={rarityFilter}
              onChange={(e) => setRarityFilter(e.target.value)}
              className="appearance-none pl-3.5 pr-9 py-2.5 bg-black/60 border border-white/15 rounded-xl text-xs text-white focus:outline-none focus:border-yellow-500 font-mono cursor-pointer hover:border-white/30 transition-colors shadow-sm"
            >
              <option value="all">{language === 'de' ? 'Alle Seltenheiten' : 'All Rarities'}</option>
              <option value="Contraband">Contraband</option>
              <option value="Progressive">Progressive</option>
              <option value="Legendary">Legendary</option>
              <option value="Epic">Epic</option>
              <option value="Elite">Elite</option>
              <option value="Rare">Rare</option>
              <option value="Special">Special</option>
              <option value="Classic">Classic / Standard</option>
            </select>
            <ChevronDown size={14} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/50 pointer-events-none transition-transform" />
          </div>

          {/* Origin */}
          <div className="relative">
            <select
              value={unlockFilter}
              onChange={(e) => setUnlockFilter(e.target.value)}
              className="appearance-none pl-3.5 pr-9 py-2.5 bg-black/60 border border-white/15 rounded-xl text-xs text-white focus:outline-none focus:border-yellow-500 font-mono cursor-pointer hover:border-white/30 transition-colors shadow-sm"
            >
              <option value="all">{language === 'de' ? 'Alle Quellen' : 'All Origins'}</option>
              <option value="contraband">Contraband Hideout</option>
              <option value="pass">Survivor Pass</option>
              <option value="esports">Esports (PGI / PCS)</option>
              <option value="default">{language === 'de' ? 'Standard / Militär' : 'Standard Issue'}</option>
            </select>
            <ChevronDown size={14} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/50 pointer-events-none transition-transform" />
          </div>
        </div>
      </div>

      {/* Grid of Items */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 relative z-10">
        {filteredItems.length === 0 ? (
          <div className="col-span-full py-16 text-center text-white/30 italic text-sm">
            {language === 'de' ? 'Keine Gegenstände gefunden für die gewählten Filter.' : 'No items found matching the selected filters.'}
          </div>
        ) : (
          filteredItems.slice(0, visibleCount).map(item => {
            const isEquipped = isItemEquipped(item);
            const rarityStyle = PUBG_RARITY_COLORS[item.rarity] || PUBG_RARITY_COLORS.Classic;

            return (
              <GlassCard
                key={item.id}
                onClick={() => handleInspectItem(item)}
                onMouseEnter={() => handleItemMouseEnter(item)}
                onMouseLeave={handleItemMouseLeave}
                className={`[content-visibility:auto] [contain-intrinsic-size:auto_360px] p-5 flex flex-col justify-between border transition-all duration-300 relative group overflow-hidden cursor-pointer ${
                  isEquipped
                    ? 'border-emerald-500/60 shadow-[0_0_15px_rgba(16,185,129,0.2)] bg-emerald-950/10'
                    : 'border-white/10 hover:border-yellow-500/40'
                }`}
              >
                {/* Rarity top line accent */}
                <div className={`absolute -top-5 -inset-x-5 h-[2.5px] ${
                  item.rarity === 'Contraband' ? 'bg-yellow-400 shadow-[0_0_10px_#facc15]' :
                  item.rarity === 'Progressive' ? 'bg-amber-400 shadow-[0_0_10px_#fbbf24]' :
                  item.rarity === 'Legendary' ? 'bg-rose-500' :
                  item.rarity === 'Epic' ? 'bg-fuchsia-500' :
                  item.rarity === 'Elite' ? 'bg-indigo-500' :
                  item.rarity === 'Rare' ? 'bg-sky-500' :
                  item.rarity === 'Special' ? 'bg-emerald-500' : 'bg-zinc-600'
                }`} />

                {/* Top Badges */}
                <div className="flex items-center justify-between gap-2 mb-3.5">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className={`text-[9px] font-mono uppercase font-black px-2.5 py-1 rounded-md border ${rarityStyle.text} ${rarityStyle.border} ${rarityStyle.bg}`}>
                      {item.rarity}
                    </span>
                    {item.level && (
                      <span className="text-[9px] font-mono text-yellow-400 bg-yellow-500/10 border border-yellow-500/30 px-2 py-1 rounded-md font-bold">
                        Lvl {item.level}
                      </span>
                    )}
                  </div>

                  <a
                    href={item.pubgItemsUrl || "https://pubgitems.info/"}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-1 text-[9px] font-mono text-yellow-400/80 hover:text-yellow-400 bg-white/5 hover:bg-white/10 px-2.5 py-1 rounded-md border border-white/10 transition-all shadow-sm"
                    title="View on pubgitems.info"
                  >
                    <span>pubgitems</span>
                    <ExternalLink size={9} />
                  </a>
                </div>

                {/* Item Image Display */}
                <div className="h-40 w-full flex items-center justify-center p-3 relative rounded-xl bg-black/40 border border-white/5 overflow-hidden mb-4 group-hover:border-yellow-500/30 transition-all">
                  <Img
                    src={item.image}
                    alt={item.name}
                    className="max-h-full max-w-full object-contain filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)] transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  {item.categoryKey === 'lobby' && (
                    <div className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/80 border border-yellow-500/40 text-[8px] font-mono text-yellow-400 uppercase font-bold">
                      Lobby
                    </div>
                  )}
                </div>

                {/* Item Title & Crate */}
                <div className="space-y-1.5 mb-4 text-left">
                  <h3 className="text-sm font-black uppercase italic tracking-tight text-white group-hover:text-yellow-400 transition-colors line-clamp-1">
                    {item.name}
                  </h3>
                  {item.crate && (
                    <p className="text-[10px] font-mono text-white/40 truncate">
                      {item.crate}
                    </p>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="pt-2 border-t border-white/5 flex items-center justify-between gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleEquip(item);
                    }}
                    className={`flex-1 py-2 px-3 rounded-xl text-[10px] font-mono font-bold uppercase transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                      isEquipped
                        ? 'bg-emerald-600/30 text-emerald-300 border border-emerald-500/50'
                        : 'bg-white/5 hover:bg-yellow-500 hover:text-black border border-white/10 text-white/70'
                    }`}
                  >
                    {isEquipped ? (
                      <>
                        <Check size={12} />
                        <span>{language === 'de' ? 'Ausgerüstet' : 'Equipped'}</span>
                      </>
                    ) : (
                      <>
                        <Sparkles size={12} />
                        <span>{language === 'de' ? 'Ausrüsten' : 'Equip'}</span>
                      </>
                    )}
                  </button>

                  {isSuperadmin && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onEditItem(item);
                      }}
                      className="p-2 px-2.5 rounded-xl bg-yellow-500/20 hover:bg-yellow-500 hover:text-black border border-yellow-500/40 text-yellow-300 transition-all cursor-pointer flex items-center gap-1 active:scale-95"
                      title={language === 'de' ? 'Bearbeiten' : 'Edit'}
                    >
                      <Edit size={13} />
                      <span className="text-[10px] font-bold font-mono uppercase">{language === 'de' ? 'Bearbeiten' : 'Edit'}</span>
                    </button>
                  )}

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleInspectItem(item);
                    }}
                    className="p-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-white/60 hover:text-white transition-all cursor-pointer"
                    title={language === 'de' ? 'Vorschau & Details' : 'Inspect details'}
                  >
                    <ArrowRight size={13} />
                  </button>
                </div>
              </GlassCard>
            );
          })
        )}
        {visibleCount < filteredItems.length && <div ref={moreRef} className="col-span-full h-px" />}
      </div>
    </div>
  )}

      {/* Auto-Import Modal for pubgitems.info (Superadmin Only) */}
      <AnimatePresence>
        {isImportModalOpen && isSuperadmin && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg bg-[#0e0e0e] border border-yellow-500/40 rounded-3xl p-6 md:p-8 space-y-6 shadow-2xl relative"
            >
              <button
                onClick={() => setIsImportModalOpen(false)}
                className="absolute top-5 right-5 text-white/50 hover:text-white p-2 rounded-full hover:bg-white/5 transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <ExternalLink size={20} className="text-yellow-400" />
                  <h3 className="text-xl font-black uppercase italic tracking-tight text-white">
                    {language === 'de' ? 'Automatisch von pubgitems.info importieren' : 'Auto-Import from pubgitems.info'}
                  </h3>
                </div>
                <p className="text-xs text-gray-300 leading-relaxed font-sans">
                  {language === 'de'
                    ? 'Gib einen Skin-Namen oder Link von pubgitems.info ein. Waffen-Skins werden automatisch der richtigen Waffe im Waffen-Arsenal zugeordnet. Helme, Westen, Rucksäcke und Outfits werden direkt im Spind gespeichert.'
                    : 'Enter an item name or URL from pubgitems.info. Weapon skins will automatically be assigned to the correct weapon in the Weapons Arsenal. Helmets, vests, backpacks, and apparel will be stored directly in the Locker.'}
                </p>
              </div>

              <div className="space-y-3 font-mono">
                <label className="text-[10px] text-yellow-400 font-bold uppercase tracking-wider block">
                  {language === 'de' ? 'Link oder Name des Gegenstands (pubgitems.info):' : 'URL or Item Name from pubgitems.info:'}
                </label>
                <input
                  type="text"
                  value={importInput}
                  onChange={(e) => setImportInput(e.target.value)}
                  placeholder="https://pubgitems.info/weapons/ar oder z.B. Glacier M416, Spetsnaz Helmet Lvl 3..."
                  className="w-full bg-black/60 border border-white/20 focus:border-yellow-500 rounded-xl px-4 py-3 text-xs text-white placeholder-white/30 focus:outline-none"
                />

                {/* Quick suggestions chips */}
                <div className="space-y-1.5 pt-2">
                  <span className="text-[9px] text-white/40 uppercase block">
                    {language === 'de' ? 'Schnellauswahl-Vorschläge:' : 'Quick Presets from pubgitems.info:'}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {['Glacier M416', 'Gold Plate Beryl M762', 'Redline Dragunov', 'Level 3 Golden Spetsnaz', 'Pink Piggy Helmet Lvl 2', 'Titan Heavy Vest Lvl 3', 'Chicken Dinner Backpack Lvl 3'].map(preset => (
                      <button
                        key={preset}
                        onClick={() => setImportInput(preset)}
                        className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-yellow-500/20 hover:text-yellow-400 border border-white/10 text-[9px] text-white/70 transition-all cursor-pointer"
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                </div>

                {importStatus && (
                  <div className={`p-3 rounded-xl text-xs font-mono border ${
                    importStatus.startsWith('✓') ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300' : 'bg-red-950/40 border-red-500/40 text-red-300'
                  }`}>
                    {importStatus}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={() => handleAutoImportFromPubgItems(importInput)}
                  className="flex-1 py-3 bg-yellow-500 hover:bg-yellow-400 text-black font-black uppercase text-xs rounded-xl tracking-wider transition-all shadow-[0_0_15px_rgba(234,179,8,0.3)] cursor-pointer"
                >
                  {language === 'de' ? 'Automatisch Importieren' : 'Auto-Import Item'}
                </button>
                <a
                  href="https://pubgitems.info/"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-3 bg-white/5 hover:bg-white/10 text-white border border-white/15 font-mono text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all"
                >
                  <span>pubgitems.info</span>
                  <ExternalLink size={13} />
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
