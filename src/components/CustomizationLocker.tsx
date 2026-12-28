import { Img } from './Img';
import React, { useState, useMemo } from 'react';
import { splitCardLayout } from '../lib/cardLayout';
import { APPAREL_CATEGORIES, PERSONAL_CATEGORIES } from '../lib/loadoutMenu';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronLeft, Sparkles, Shirt, Layers, Smile, Eye, Hand, Footprints,
  Shield, ShieldCheck, HardHat, Feather, Glasses, Clock, Lock, Unlock,
  Check, CheckCircle2, Search, Filter, Award, Palette, ExternalLink, HelpCircle,
  Tag, Info, ArrowUpRight, Plus, Edit
} from 'lucide-react';
import { useLanguage } from '../lib/i18n';
import {
  CUSTOMIZATION_CATEGORIES,
  CustomizationItem,
  RON_CUSTOMIZATION_ITEMS
} from '../data/Armory/ron_customization';
import { RON_LOCKER_KEY, readLocker } from '../lib/catalogStore';

interface CustomizationLockerProps {
  onBack: () => void;
  equippedCustomization?: Record<string, string>;
  onEquipItem?: (item: CustomizationItem, variant?: string) => void;
  equippedVariants?: Record<string, string>;
  onSelectCategory?: (cat: string) => void;
  isSuperadmin?: boolean;
  onEditItem: (item: CustomizationItem) => void;
  onCreateItem: (preset?: Partial<CustomizationItem>) => void;
  /** Owned by the page, because the floating bottom menu switches it too. */
  selectedCategory: string;
  onSelectedCategoryChange: (category: string) => void;
}

const GlassCard: React.FC<{
  children: React.ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent) => void;
}> = ({ children, className = '', onClick }) => (
  <div
    onClick={onClick}
    className={`relative group bg-[#0a0a0a]/60 backdrop-blur-md border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.7)] rounded-2xl md:rounded-[2rem] transition-all duration-300 overflow-hidden ${
      onClick ? 'cursor-pointer hover:bg-white/[0.06] hover:border-white/20' : ''
    } ${splitCardLayout(className).outer}`}
  >
    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-20 pointer-events-none group-hover:opacity-40 transition-opacity duration-500" />
    <div className={`relative z-10 w-full ${splitCardLayout(className).inner}`}>{children}</div>
  </div>
);

export const CustomizationLocker: React.FC<CustomizationLockerProps> = ({
  onBack,
  equippedCustomization = {},
  onEquipItem,
  equippedVariants = {},
  onSelectCategory,
  isSuperadmin = false,
  onEditItem,
  onCreateItem,
  selectedCategory,
  onSelectedCategoryChange: setSelectedCategory
}) => {
  const { language } = useLanguage();
  const [unlockFilter, setUnlockFilter] = useState<'all' | 'default' | 'rank' | 'dlc' | 'challenge'>('all');
  const [missionFilter, setMissionFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedVariants, setSelectedVariants] = useState<Record<string, number>>({});
  const [justEquippedId, setJustEquippedId] = useState<string | null>(null);

  const [itemsList, setItemsList] = useState<CustomizationItem[]>(() => readLocker(RON_LOCKER_KEY, RON_CUSTOMIZATION_ITEMS));
  React.useEffect(() => {
    const refresh = () => setItemsList(readLocker(RON_LOCKER_KEY, RON_CUSTOMIZATION_ITEMS));
    window.addEventListener('intactics-cloud-catalog', refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener('intactics-cloud-catalog', refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  // A new item starts in the category that is open right now.
  const openCategory = CUSTOMIZATION_CATEGORIES.find(cat => cat.id === selectedCategory && cat.id !== 'all');
  const createPreset = openCategory && { categoryKey: openCategory.id, category: openCategory.label };

  // Inspected Item state (like Armory inspect view)
  const [inspectedItem, setInspectedItem] = useState<CustomizationItem | null>(null);
  // The open item follows edits and closes when it was deleted.
  React.useEffect(() => { setInspectedItem(open => (open && itemsList.find(item => item.id === open.id)) || null); }, [itemsList]);
  // Picking a category in the bottom menu leaves the detail view.
  React.useEffect(() => { setInspectedItem(null); }, [selectedCategory]);
  const [inspectedVariantIdx, setInspectedVariantIdx] = useState<number>(0);

  // List of unique missions from unlock requirements
  const availableMissions = useMemo(() => {
    const set = new Set<string>();
    itemsList.forEach(it => {
      if (it.mission) set.add(it.mission);
    });
    return Array.from(set).sort();
  }, [itemsList]);

  // Category Icon helper
  const getCategoryIcon = (iconName: string, size = 16, className = '') => {
    switch (iconName) {
      case 'Shirt': return <Shirt size={size} className={className} />;
      case 'Layers': return <Layers size={size} className={className} />;
      case 'Smile': return <Smile size={size} className={className} />;
      case 'Eye': return <Eye size={size} className={className} />;
      case 'Hand': return <Hand size={size} className={className} />;
      case 'Footprints': return <Footprints size={size} className={className} />;
      case 'Shield': return <Shield size={size} className={className} />;
      case 'ShieldCheck': return <ShieldCheck size={size} className={className} />;
      case 'HardHat': return <HardHat size={size} className={className} />;
      case 'Feather': return <Feather size={size} className={className} />;
      case 'Glasses': return <Glasses size={size} className={className} />;
      case 'Clock': return <Clock size={size} className={className} />;
      default: return <Sparkles size={size} className={className} />;
    }
  };

  // Filtered items
  const filteredItems = useMemo(() => {
    return itemsList.filter(item => {
      if (selectedCategory !== 'all' && item.categoryKey !== selectedCategory) {
        return false;
      }
      if (unlockFilter !== 'all' && item.unlockType !== unlockFilter) {
        return false;
      }
      if (missionFilter !== 'all' && item.mission !== missionFilter) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(q);
        const matchesDesc = item.description.toLowerCase().includes(q);
        const matchesUnlock = item.unlockedBy.toLowerCase().includes(q);
        const matchesMission = (item.mission || '').toLowerCase().includes(q);
        if (!matchesName && !matchesDesc && !matchesUnlock && !matchesMission) {
          return false;
        }
      }
      return true;
    });
  }, [itemsList, selectedCategory, unlockFilter, missionFilter, searchQuery]);

  // Group items by requested Category Areas:
  // Area 1: Shirts, Pants, Gloves, Boots, Belts
  const apparelKeySet = useMemo(() => new Set(['shirts', 'pants', 'gloves', 'boots', 'belts']), []);
  // Area 2: Tattoo, Watch (Facewear removed from Category 2 as relocated to Tactical Loadout Headwear)
  const personalKeySet = useMemo(() => new Set(['tattoo', 'watch']), []);

  const apparelItems = useMemo(() => {
    return filteredItems.filter(it => apparelKeySet.has(it.categoryKey));
  }, [filteredItems, apparelKeySet]);

  const personalItems = useMemo(() => {
    return filteredItems.filter(it => personalKeySet.has(it.categoryKey));
  }, [filteredItems, personalKeySet]);

  // Counts by category
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: itemsList.length };
    itemsList.forEach(it => {
      counts[it.categoryKey] = (counts[it.categoryKey] || 0) + 1;
    });
    return counts;
  }, [itemsList]);

  const handleEquip = (item: CustomizationItem, variantIdx?: number) => {
    if (onEquipItem) {
      const variantName = variantIdx !== undefined && item.variants && item.variants[variantIdx]
        ? item.variants[variantIdx]
        : undefined;
      onEquipItem(item, variantName);
      setJustEquippedId(item.id);
      setTimeout(() => setJustEquippedId(null), 1800);
    }
  };

  const getUnlockBadge = (type: CustomizationItem['unlockType'], unlockedBy: string) => {
    switch (type) {
      case 'default':
        return (
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-[10px] font-mono font-bold">
            <Unlock size={13} className="shrink-0" />
            <span className="leading-tight">{language === 'de' ? 'Standardmäßig freigeschaltet' : 'Unlocked by Default'}</span>
          </div>
        );
      case 'rank':
        return (
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[10px] font-mono font-bold">
            <Award size={13} className="shrink-0 text-amber-400" />
            <span className="leading-tight">{unlockedBy}</span>
          </div>
        );
      case 'dlc':
        return (
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-500/10 border border-purple-500/30 text-purple-300 text-[10px] font-mono font-bold">
            <Sparkles size={13} className="shrink-0 text-purple-400" />
            <span className="leading-tight">{unlockedBy}</span>
          </div>
        );
      case 'challenge':
        return (
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-[10px] font-mono font-bold">
            <Lock size={13} className="shrink-0 text-red-400" />
            <span className="leading-tight">{unlockedBy}</span>
          </div>
        );
    }
  };

  // Helper to open an item in detail view
  const openItemInspect = (item: CustomizationItem) => {
    setInspectedItem(item);
    setInspectedVariantIdx(selectedVariants[item.id] || 0);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // ----------------------------------------------------
  // ITEM DETAIL / INSPECT VIEW (like Armory Items)
  // ----------------------------------------------------
  if (inspectedItem) {
    const isEquipped = equippedCustomization[inspectedItem.categoryKey] === inspectedItem.id;
    const currentImg = (inspectedItem.images && inspectedItem.images[inspectedVariantIdx]) || inspectedItem.image;
    const isJustEquipped = justEquippedId === inspectedItem.id;

    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        className="space-y-6 md:space-y-8 pt-0 md:-mt-6 pb-36 max-w-6xl mx-auto px-2 sm:px-4"
      >
        {/* Back Navigation with tightened spacing */}
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <button
            onClick={() => setInspectedItem(null)}
            className="flex items-center gap-2 text-white/70 hover:text-white bg-white/5 hover:bg-white/10 px-4 md:px-6 py-2.5 rounded-full backdrop-blur-xl border border-white/10 transition-all text-xs md:text-sm cursor-pointer shadow-lg active:scale-95"
          >
            <ChevronLeft size={18} />
            <span>{language === 'de' ? 'Zurück zum Spind' : 'Back to Selection'}</span>
          </button>

          <div className="flex items-center gap-2.5">
            {isSuperadmin && (
              <button
                onClick={() => onEditItem(inspectedItem)}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500 text-amber-300 hover:text-black border border-amber-500/30 text-xs font-bold transition-all cursor-pointer shadow-lg active:scale-95"
              >
                <Edit size={14} />
                <span>{language === 'de' ? 'Item bearbeiten' : 'Edit item'}</span>
              </button>
            )}

            <a
              href="https://readyornot.wiki.gg/wiki/Customization"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/50 hover:text-white text-xs font-mono font-bold transition-all"
            >
              <span>wiki.gg</span>
              <ExternalLink size={13} />
            </a>
          </div>
        </div>

        {/* Main Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-10">
          {/* Left: Large visual showcase */}
          <div className="lg:col-span-2 space-y-6 min-w-0">
            <GlassCard className="p-5 sm:p-7 md:p-10 relative bg-gradient-to-tr from-purple-950/30 via-zinc-950 to-black border-purple-500/20 min-w-0 pb-12">
              {/* Atmospheric Background Glow */}
              <div className="absolute inset-0 flex items-center justify-center opacity-25 pointer-events-none">
                <Img
                  src={currentImg}
                  className="w-[120%] max-w-none h-auto blur-2xl scale-110 object-contain"
                  alt=""
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Main Visual Display */}
              <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 md:gap-8 mb-6 min-w-0">
                {/* Big Image with Horizontal Scroll for Screenshots / Different Views */}
                {(() => {
                  const selectedSkinImg = (inspectedItem.images && inspectedItem.images[inspectedVariantIdx]) || inspectedItem.image;
                  const selectedVariantName = (inspectedItem.variants && inspectedItem.variants[inspectedVariantIdx]) || inspectedItem.variants?.[0] || inspectedItem.name;
                  
                  // Screenshots specifically for this selected colored skin:
                  const skinScreenshots = [
                    { url: selectedSkinImg, label: `${selectedVariantName} (Front / Primary View)` },
                    { url: selectedSkinImg, label: `${selectedVariantName} (Side Profile & Tactical Angle)` },
                    { url: selectedSkinImg, label: `${selectedVariantName} (Rear Perspective & Loadout Context)` }
                  ];
                  
                  if (Array.isArray(inspectedItem.extraImages)) {
                    inspectedItem.extraImages.forEach((img: string, i: number) => {
                      skinScreenshots.push({ url: img, label: `${selectedVariantName} Screenshot #${i + 1}` });
                    });
                  }

                  return (
                    <div className="w-full md:w-1/2 flex flex-col items-center min-w-0">
                      <div className="w-full relative min-h-[220px] max-h-[320px] p-4 bg-black/50 rounded-2xl border border-white/10 flex items-center overflow-x-auto snap-x snap-mandatory no-scrollbar space-x-4">
                        {skinScreenshots.map((itemObj, sIdx) => (
                          <div key={sIdx} className="w-full min-w-full flex-shrink-0 snap-center flex items-center justify-center h-[260px] relative">
                            <Img
                              src={itemObj.url}
                              alt={`${inspectedItem.name} ${itemObj.label}`}
                              className="max-h-[250px] max-w-full object-contain filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.9)] transition-transform duration-300 hover:scale-105"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute bottom-2 right-2 px-2.5 py-0.5 rounded-lg bg-black/80 backdrop-blur-md text-[9px] font-mono text-white/70 border border-white/10 flex items-center gap-1 shadow-md">
                              <span className="text-purple-300 font-bold">{sIdx + 1}/{skinScreenshots.length}</span>
                              <span className="text-purple-400">→</span>
                            </div>
                            <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md text-[8.5px] font-mono text-white/50 border border-white/5">
                              {itemObj.label}
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="w-full flex items-center justify-between text-[9px] font-mono text-white/40 mt-1.5 px-1">
                        <span>← {language === 'de' ? 'Nach rechts scrollen für Screenshots dieses Skins' : 'Scroll right for screenshots of this skin'} →</span>
                        <span className="text-purple-300 font-bold">{skinScreenshots.length} {language === 'de' ? 'Screenshots' : 'Views'}</span>
                      </div>
                    </div>
                  );
                })()}

                <div className="w-full md:w-1/2 text-left space-y-2 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2.5 py-1 rounded-lg bg-purple-500/10 border border-purple-500/25 text-purple-300 text-[10px] font-mono font-black uppercase tracking-widest">
                      {inspectedItem.category}
                    </span>
                    {isEquipped && (
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[10px] font-mono font-black uppercase flex items-center gap-1">
                        <Check size={11} /> {language === 'de' ? 'Ausgerüstet' : 'Equipped'}
                      </span>
                    )}
                  </div>
                  <h1 className="text-2xl sm:text-3xl md:text-5xl font-black text-white italic uppercase tracking-tighter break-words">
                    {inspectedItem.name}
                  </h1>
                  {inspectedItem.variants && inspectedItem.variants.length > 0 && (
                    <p className="text-xs font-mono text-white/50">
                      {language === 'de' ? 'Ausgewählte Farbvariante:' : 'Current Color Variant:'}{' '}
                      <span className="text-purple-300 font-bold">
                        {inspectedItem.variants[inspectedVariantIdx] || inspectedItem.variants[0]}
                      </span>
                    </p>
                  )}

                  {/* Shirts-to-Plates link if viewing a shirt */}
                  {(inspectedItem.categoryKey === 'shirts' || inspectedItem.category.toLowerCase().includes('shirt')) && onSelectCategory && (
                    <div className="pt-2">
                      <button
                        onClick={() => onSelectCategory('armor')}
                        className="px-3 py-1.5 rounded-xl bg-purple-600/20 hover:bg-purple-600 border border-purple-500/30 text-purple-200 hover:text-white text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-md"
                      >
                        <Shield size={13} />
                        <span>{language === 'de' ? '→ Zu den Plate / Armor Westen wechseln' : '→ Switch to Plate / Armor Carriers'}</span>
                      </button>
                    </div>
                  )}

                  {/* Plates-to-Shirts link if viewing plate/armor */}
                  {(inspectedItem.categoryKey === 'armor' || inspectedItem.category.toLowerCase().includes('armor') || inspectedItem.category.toLowerCase().includes('plate') || inspectedItem.category.toLowerCase().includes('weste')) && (
                    <div className="pt-2">
                      <button
                        onClick={() => setSelectedCategory('shirts')}
                        className="px-3 py-1.5 rounded-xl bg-purple-600/20 hover:bg-purple-600 border border-purple-500/30 text-purple-200 hover:text-white text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-md"
                      >
                        <Shirt size={13} />
                        <span>{language === 'de' ? '→ Zu den Shirts & Uniformen wechseln' : '→ Switch to Shirts & Uniforms'}</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* In-Game Lore / Description - Uncut */}
              {inspectedItem.description && (
                <div className="relative z-10 pt-4 border-t border-white/10">
                  <h4 className="text-[10px] font-mono font-black uppercase tracking-widest text-white/40 mb-1">
                    {language === 'de' ? 'Beschreibung & Einsatzzweck:' : 'Description & Tactical Lore:'}
                  </h4>
                  <p className="text-sm text-gray-300 leading-relaxed font-sans">
                    {inspectedItem.description}
                  </p>
                </div>
              )}

              {/* Mini Vorschau der Skins & Farbauswahl direkt darunter */}
              {inspectedItem.variants && inspectedItem.variants.length > 0 && (
                <div className="relative z-10 mt-6 pt-6 border-t border-white/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-black uppercase tracking-wider text-white/50 block">
                      {language === 'de' ? 'Mini-Vorschau der Skins & Farbvarianten:' : 'Skin Mini-Preview & Variations:'}
                    </span>
                    <span className="text-[10px] font-mono text-purple-300 font-bold">
                      {inspectedItem.variants[inspectedVariantIdx] || inspectedItem.variants[0]}
                    </span>
                  </div>

                  {/* Mini-Vorschau Thumbnails der Skins */}
                  <div className="flex items-center gap-3 overflow-x-auto no-scrollbar py-3 px-3.5 -mx-2">
                    {inspectedItem.variants.map((v, vIdx) => {
                      const isVarSelected = inspectedVariantIdx === vIdx;
                      const thumbImg = (inspectedItem.images && inspectedItem.images[vIdx]) || inspectedItem.image;
                      return (
                        <button
                          key={vIdx}
                          onClick={() => {
                            setInspectedVariantIdx(vIdx);
                            setSelectedVariants(prev => ({ ...prev, [inspectedItem.id]: vIdx }));
                          }}
                          className={`h-16 w-16 p-1.5 rounded-xl bg-black/60 border shrink-0 transition-all cursor-pointer flex flex-col items-center justify-center relative ${
                            isVarSelected
                              ? 'border-purple-500 shadow-[0_0_14px_rgba(168,85,247,0.55)] scale-105 bg-purple-950/30'
                              : 'border-white/10 hover:border-white/30 hover:bg-black/80'
                          }`}
                          title={v}
                        >
                          <Img src={thumbImg} className="max-h-full max-w-full object-contain" alt={v} />
                          {isVarSelected && (
                            <div className="absolute top-1 right-1 w-2 h-2 rounded-full bg-purple-400 shadow-[0_0_6px_#a855f7]" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Farbauswahl-Buttons direkt unter der Mini-Vorschau */}
                  <div className="flex items-center gap-2 flex-wrap pt-1">
                    {inspectedItem.variants.map((v, vIdx) => {
                      const isVarSelected = inspectedVariantIdx === vIdx;
                      return (
                        <button
                          key={`${v}-${vIdx}`}
                          onClick={() => {
                            setInspectedVariantIdx(vIdx);
                            setSelectedVariants(prev => ({ ...prev, [inspectedItem.id]: vIdx }));
                          }}
                          className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold uppercase transition-all cursor-pointer border ${
                            isVarSelected
                              ? 'bg-purple-600 text-white border-purple-400 shadow-[0_0_12px_rgba(168,85,247,0.5)]'
                              : 'bg-white/5 text-white/60 border-white/10 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          {v}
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
            <GlassCard className="p-6 md:p-8 border-purple-500/20">
              <h3 className="text-white/40 font-black uppercase text-[10px] tracking-widest mb-4">
                {language === 'de' ? 'Freischalt-Dossier' : 'Unlock Dossier'}
              </h3>

              {/* Unlock Requirement details - Unabbreviated */}
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-black/60 border border-white/10 space-y-2">
                  <span className="text-[10px] font-mono font-black uppercase tracking-wider text-purple-400 block">
                    {language === 'de' ? 'Freischaltbedingung (wiki.gg):' : 'Unlock Requirement (wiki.gg):'}
                  </span>
                  <div>
                    {getUnlockBadge(inspectedItem.unlockType, inspectedItem.unlockedBy)}
                  </div>
                  {inspectedItem.mission && (
                    <div className="pt-2 border-t border-white/5 mt-2 flex items-center justify-between text-xs font-mono">
                      <span className="text-white/40">{language === 'de' ? 'Einsatz:' : 'Mission:'}</span>
                      <span className="text-white font-bold">{inspectedItem.mission}</span>
                    </div>
                  )}
                </div>

                {/* Tactical Loadout Integration info */}
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1.5">
                  <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-white/40">
                    {language === 'de' ? 'Taktik-Loadout Kopplung' : 'Tactical Loadout Link'}
                  </span>
                  <p className="text-xs text-white/80 font-sans">
                    {language === 'de'
                      ? `Rüstet dieses Item für den Slot „${inspectedItem.category}“ im aktiven Einsatzloadout aus.`
                      : `Equips this item to your active „${inspectedItem.category}“ tactical loadout slot.`}
                  </p>
                </div>

                {/* Big Equip Action Button */}
                <button
                  onClick={() => handleEquip(inspectedItem, inspectedVariantIdx)}
                  className={`w-full py-3.5 px-4 rounded-2xl text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xl ${
                    isEquipped
                      ? 'bg-emerald-600/30 border border-emerald-500 text-emerald-300 hover:bg-emerald-600 hover:text-white'
                      : isJustEquipped
                      ? 'bg-emerald-500 text-white border-transparent scale-98 shadow-[0_0_20px_rgba(16,185,129,0.5)]'
                      : 'bg-purple-600 hover:bg-purple-500 text-white border border-purple-400/50 shadow-[0_0_20px_rgba(168,85,247,0.3)] active:scale-98'
                  }`}
                >
                  {isEquipped ? (
                    <>
                      <Check size={16} className="text-emerald-400" />
                      <span>{language === 'de' ? 'Im Loadout Ausgerüstet' : 'Equipped in Loadout'}</span>
                    </>
                  ) : isJustEquipped ? (
                    <>
                      <CheckCircle2 size={16} />
                      <span>{language === 'de' ? 'Erfolgreich Ausgerüstet!' : 'Equipped!'}</span>
                    </>
                  ) : (
                    <>
                      <Palette size={16} />
                      <span>{language === 'de' ? 'In Loadout ausrüsten' : 'Equip to Loadout'}</span>
                    </>
                  )}
                </button>
              </div>
            </GlassCard>
          </div>
        </div>
      </motion.div>
    );
  }

  // ----------------------------------------------------
  // MAIN LOCKER BROWSER VIEW
  // ----------------------------------------------------
  return (
    <div className="space-y-8 pb-36 max-w-7xl mx-auto px-2 sm:px-4">
      {/* Top Header & Navigation */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-white/70 hover:text-white font-black text-xs uppercase px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 w-fit transition-all hover:bg-white/10 cursor-pointer shadow-lg active:scale-95"
        >
          <ChevronLeft size={16} />
          {language === 'de' ? 'Zurück zur Übersicht' : 'Back to Overview'}
        </button>

        <div className="flex items-center gap-3 flex-wrap">
          {isSuperadmin && (
            <button
              onClick={() => onCreateItem(createPreset)}
              className="px-3.5 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500 text-amber-300 hover:text-black border border-amber-500/30 text-[11px] font-black uppercase flex items-center gap-1.5 transition-all cursor-pointer shadow-lg active:scale-95"
            >
              <Plus size={14} />
              <span>{language === 'de' ? 'Neues Item' : 'New item'}</span>
            </button>
          )}

          <div className="px-3.5 py-1.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-300 text-[11px] font-mono font-bold flex items-center gap-2">
            <Palette size={14} className="text-purple-400" />
            <span>{itemsList.length} {language === 'de' ? 'Skins & Gegenstände' : 'Customization Items'}</span>
          </div>

          <a
            href="https://readyornot.wiki.gg/wiki/Customization"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/50 hover:text-white text-[10px] font-mono font-bold transition-all"
            title="Official wiki.gg database reference"
          >
            <span>wiki.gg</span>
            <ExternalLink size={12} />
          </a>
        </div>
      </div>

      {/* On phones a chosen category goes straight to its items, so intro and banner step aside. */}
      {/* Hero Title & Active Loadout Connection Summary - Adjusted to eliminate clipping on all screen sizes */}
      <div className={`relative overflow-hidden bg-gradient-to-br from-purple-950/25 via-black/60 to-black/80 border border-purple-500/20 rounded-3xl p-5 sm:p-7 md:p-8 backdrop-blur-xl shadow-2xl ${selectedCategory === 'all' ? '' : 'max-md:hidden'}`}>
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 w-full min-w-0">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
              <span className="text-[10px] font-mono font-black uppercase tracking-[0.25em] text-purple-400">
                {language === 'de' ? 'LSPD SPIND & UNIFORMEN // FREISCHALTBARE OBJEKTE' : 'LSPD LOCKER & CUSTOMIZATION // UNLOCKABLE ITEMS'}
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl font-black italic uppercase tracking-tight text-white break-words">
              {language === 'de' ? 'Uniform & Skin-Katalog' : 'Customization & Locker'}
            </h1>
            <p className="text-white/60 text-xs md:text-sm mt-2 max-w-2xl leading-relaxed break-words">
              {language === 'de'
                ? 'Klicke auf ein beliebiges Item, um die detaillierte Ansicht mit Großansicht, Farbvarianten und genauen Freischaltbedingungen zu öffnen. Ausgerüstete Skins werden sofort in dein Taktik-Loadout übernommen.'
                : 'Click any item to open its detailed inspect view with high-res previews, color variants, and unlock requirements. Equipped items sync directly to your active tactical loadout.'}
            </p>
          </div>

          {/* Connected Tactical Loadout Status Badge - Fluid width, no cut-off on any screen size */}
          <div className="bg-black/60 border border-white/10 rounded-2xl p-4 sm:p-5 flex flex-col gap-2 w-full lg:w-auto lg:min-w-[300px] lg:max-w-md shrink-0 min-w-0 shadow-lg">
            <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-white/40">
              {language === 'de' ? 'Aktiver Taktik-Status' : 'Active Loadout Uniform'}
            </span>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
              <span className="text-xs font-bold text-white uppercase font-sans break-words">
                {Object.keys(equippedCustomization).length > 0
                  ? `${Object.keys(equippedCustomization).length} ${language === 'de' ? 'Skins ausgerüstet' : 'Skins Equipped'}`
                  : (language === 'de' ? 'Standard-LSPD Uniform' : 'Standard LSPD Issue')}
              </span>
            </div>
            <p className="text-[11px] text-white/60 leading-relaxed font-sans break-words whitespace-normal">
              {language === 'de'
                ? 'Ausgerüstete Skins werden sofort im Tactical Loadout übernommen.'
                : 'Equipped items sync directly with your Tactical Loadout.'}
            </p>
          </div>
        </div>
      </div>

      {/* Relocation Notification Banner (Headwear & Armor now in Tactical Loadout) */}
      <div className={`p-4 rounded-2xl bg-blue-950/20 border border-blue-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs ${selectedCategory === 'all' ? '' : 'max-md:hidden'}`}>
        <div className="flex items-center gap-3 text-blue-300">
          <HardHat size={20} className="text-blue-400 shrink-0" />
          <span className="leading-relaxed">
            {language === 'de'
              ? 'Helme, NVGs & Gasmasken wurden zum Slot „Kopfbedeckung“ (Headwear) und alle Westen zum Slot „Weste / Plate“ der Taktik-Ausrüstung umgelagert.'
              : 'Helmets, NVGs & Gas masks have been relocated to the „Headwear“ slot and all body vests to the „Plate / Armor“ slot in Tactical Loadout.'}
          </span>
        </div>
        {onSelectCategory && (
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => onSelectCategory('headwear')}
              className="px-3 py-1.5 rounded-xl bg-blue-600/30 hover:bg-blue-600 text-blue-200 hover:text-white font-black text-[10px] uppercase transition-all cursor-pointer"
            >
              {language === 'de' ? 'Zu Kopfbedeckung' : 'To Headwear'}
            </button>
            <button
              onClick={() => onSelectCategory('armor')}
              className="px-3 py-1.5 rounded-xl bg-green-600/30 hover:bg-green-600 text-green-200 hover:text-white font-black text-[10px] uppercase transition-all cursor-pointer"
            >
              {language === 'de' ? 'Zu Plate / Armor' : 'To Plate'}
            </button>
          </div>
        )}
      </div>

      {/* CATEGORIES SELECTION WITH NAMED SECTIONS & LINE BREAK */}
      <div className="hidden md:block bg-black/40 border border-white/10 rounded-2xl p-5 backdrop-blur-md space-y-5">
        <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
          <span className="text-xs font-mono font-black uppercase tracking-wider text-white/50 flex items-center gap-2">
            <Filter size={14} className="text-purple-400" />
            {language === 'de' ? 'Kategorien-Navigation' : 'Category Navigation'}
          </span>
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1 rounded-lg text-xs font-black uppercase transition-all cursor-pointer border ${
              selectedCategory === 'all'
                ? 'bg-purple-600 text-white border-purple-400 shadow-[0_0_12px_rgba(168,85,247,0.4)]'
                : 'bg-white/5 text-white/60 border-white/10 hover:text-white hover:bg-white/10'
            }`}
          >
            {language === 'de' ? 'Alle anzeigen' : 'Show All'} ({itemsList.length})
          </button>
        </div>

        {/* Gruppe 1: Bekleidung & Uniform (Shirts, Pants, Gloves, Boots, Belts) */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono font-black uppercase tracking-wider text-purple-400 flex items-center gap-2">
              <Shirt size={14} />
              {language === 'de'
                ? 'Kategorie 1: Bekleidung & Uniform (Shirts / Pants / Gloves / Boots / Belts)'
                : 'Category 1: Apparel & Uniform (Shirts / Pants / Gloves / Boots / Belts)'}
            </span>
          </div>

          <div className="flex flex-wrap gap-2 py-1">
            {APPAREL_CATEGORIES.map(cat => {
              const isActive = selectedCategory === cat.id;
              const count = categoryCounts[cat.id] || 0;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-black uppercase whitespace-nowrap transition-all cursor-pointer border ${
                    isActive
                      ? 'bg-purple-600 text-white border-purple-400 shadow-[0_0_16px_rgba(147,51,234,0.4)]'
                      : 'bg-white/5 text-white/60 border-white/10 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {getCategoryIcon(cat.icon, 14, isActive ? 'text-white' : 'text-purple-400')}
                  <span>{language === 'de' ? cat.labelDe : cat.label}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-md font-mono ${
                    isActive ? 'bg-black/40 text-purple-200' : 'bg-white/5 text-white/40'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* EXPLICIT LINE BREAK / SECTION DIVIDER */}
        <div className="relative py-2">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-purple-500/20" />
          </div>
          <div className="relative flex justify-center">
            <span className="bg-[#0f0f12] px-3 text-[10px] font-mono uppercase tracking-widest text-white/30">
              {language === 'de' ? 'Abschnittstrennung // Neuer Bereich' : 'Section Divider // New Area'}
            </span>
          </div>
        </div>

        {/* Gruppe 2: Personalisierung & Accessoires (Tattoo, Watch) - Facewear removed */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono font-black uppercase tracking-wider text-purple-400 flex items-center gap-2">
              <Clock size={14} />
              {language === 'de'
                ? 'Kategorie 2: Personalisierung & Accessoires (Tattoos / Uhren)'
                : 'Category 2: Personal & Accessories (Tattoos / Watches)'}
            </span>
          </div>

          <div className="flex flex-wrap gap-2 py-1">
            {PERSONAL_CATEGORIES.map(cat => {
              const isActive = selectedCategory === cat.id;
              const count = categoryCounts[cat.id] || 0;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-black uppercase whitespace-nowrap transition-all cursor-pointer border ${
                    isActive
                      ? 'bg-purple-600 text-white border-purple-400 shadow-[0_0_16px_rgba(147,51,234,0.4)]'
                      : 'bg-white/5 text-white/60 border-white/10 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {getCategoryIcon(cat.icon, 14, isActive ? 'text-white' : 'text-purple-400')}
                  <span>{language === 'de' ? cat.labelDe : cat.label}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-md font-mono ${
                    isActive ? 'bg-black/40 text-purple-200' : 'bg-white/5 text-white/40'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Search & Unlock Requirement Filters */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 bg-black/40 border border-white/10 rounded-2xl p-4 backdrop-blur-md">
        {/* Search */}
        <div className="md:col-span-5 relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={language === 'de' ? 'Suche nach Skin, Mission, Rang...' : 'Search skins, missions, ranks...'}
            className="w-full pl-10 pr-4 py-2.5 bg-black/50 border border-white/10 rounded-xl text-xs text-white placeholder-white/40 focus:outline-none focus:border-purple-500 font-sans"
          />
        </div>

        {/* Unlock Type Filter */}
        <div className="md:col-span-4 flex items-center gap-1 overflow-x-auto no-scrollbar">
          {[
            { id: 'all', label: language === 'de' ? 'Alle Status' : 'All Status' },
            { id: 'default', label: language === 'de' ? 'Standard' : 'Default' },
            { id: 'rank', label: language === 'de' ? 'Rang (A/B/S)' : 'Ranked' },
            { id: 'dlc', label: 'DLC' },
            { id: 'challenge', label: language === 'de' ? 'Herausforderung' : 'Challenge' },
          ].map(flt => (
            <button
              key={flt.id}
              onClick={() => setUnlockFilter(flt.id as any)}
              className={`px-3 py-2 rounded-xl text-[10px] font-black uppercase whitespace-nowrap transition-all border ${
                unlockFilter === flt.id
                  ? 'bg-purple-600/40 text-purple-200 border-purple-500'
                  : 'bg-white/5 text-white/50 border-white/5 hover:text-white'
              }`}
            >
              {flt.label}
            </button>
          ))}
        </div>

        {/* Mission Filter */}
        <div className="md:col-span-3">
          <select
            value={missionFilter}
            onChange={(e) => setMissionFilter(e.target.value)}
            className="w-full px-3 py-2.5 bg-black/50 border border-white/10 rounded-xl text-xs text-white/80 focus:outline-none focus:border-purple-500 font-mono"
          >
            <option value="all">{language === 'de' ? 'Alle Missionen' : 'All Missions'}</option>
            {availableMissions.map(m => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>
      </div>

      {/* ITEMS RENDERING - ADAPTED AREA SO NOTHING IS CUT OFF */}
      {filteredItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12 bg-black/40 border border-white/10 rounded-3xl text-center">
          <HelpCircle size={40} className="text-white/30 mb-3" />
          <h3 className="text-lg font-bold text-white uppercase">
            {language === 'de' ? 'Keine Gegenstände gefunden' : 'No Items Found'}
          </h3>
          <p className="text-xs text-white/40 mt-1">
            {language === 'de'
              ? 'Passe deine Suchbegriffe oder Filter an.'
              : 'Adjust your search query or filter options.'}
          </p>
          <button
            onClick={() => { setSelectedCategory('all'); setUnlockFilter('all'); setMissionFilter('all'); setSearchQuery(''); }}
            className="mt-4 px-4 py-2 bg-purple-600/30 hover:bg-purple-600 border border-purple-500/40 text-purple-200 text-xs font-bold uppercase rounded-xl transition-all cursor-pointer"
          >
            {language === 'de' ? 'Filter zurücksetzen' : 'Reset Filters'}
          </button>
        </div>
      ) : selectedCategory === 'all' ? (
        /* Display with named category sections and line break */
        <div className="space-y-12">
          {/* BEREICH 1: BEKLEIDUNG & UNIFORM */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-purple-500/20 pb-3">
              <h3 className="text-xl md:text-2xl font-black uppercase italic tracking-tight text-white flex items-center gap-3">
                <Shirt className="text-purple-400" size={24} />
                <span>
                  {language === 'de'
                    ? 'Bekleidung & Uniform (Shirts, Hosen, Handschuhe, Stiefel, Gürtel)'
                    : 'Apparel & Uniform (Shirts, Pants, Gloves, Boots, Belts)'}
                </span>
              </h3>
              <span className="text-xs font-mono font-bold text-purple-300 bg-purple-500/10 px-3 py-1 rounded-lg border border-purple-500/20">
                {apparelItems.length} {language === 'de' ? 'Gegenstände' : 'Items'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {apparelItems.map(item => renderItemCard(item))}
            </div>
          </div>

          {/* ZEILENBRUCH & ABSCHNITTSTRENNUNG */}
          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-purple-500/20" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-[#0a0a0c] px-4 text-xs font-mono font-bold uppercase tracking-widest text-purple-400/60 border border-purple-500/20 rounded-full py-1">
                {language === 'de' ? 'Bereichswechsel // Zweite Kategorie' : 'Section Break // Second Category'}
              </span>
            </div>
          </div>

          {/* BEREICH 2: PERSONALISIERUNG & ACCESSOIRES (Tattoos, Uhren) */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-purple-500/20 pb-3">
              <h3 className="text-xl md:text-2xl font-black uppercase italic tracking-tight text-white flex items-center gap-3">
                <Clock className="text-purple-400" size={24} />
                <span>
                  {language === 'de'
                    ? 'Personalisierung & Accessoires (Tattoos, Uhren)'
                    : 'Personal Gear & Accessories (Tattoos, Watches)'}
                </span>
              </h3>
              <span className="text-xs font-mono font-bold text-purple-300 bg-purple-500/10 px-3 py-1 rounded-lg border border-purple-500/20">
                {personalItems.length} {language === 'de' ? 'Gegenstände' : 'Items'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {personalItems.map(item => renderItemCard(item))}
            </div>
          </div>
        </div>
      ) : (
        /* Individual Category Selected */
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-purple-500/20 pb-3">
            <h3 className="text-xl md:text-2xl font-black uppercase italic tracking-tight text-white flex items-center gap-2">
              <Sparkles className="text-purple-400" size={22} />
              <span>
                {language === 'de'
                  ? `Kategorie: ${filteredItems[0]?.category || selectedCategory}`
                  : `Category: ${filteredItems[0]?.category || selectedCategory}`}
              </span>
            </h3>
            <span className="text-xs font-mono font-bold text-purple-300 bg-purple-500/10 px-3 py-1 rounded-lg border border-purple-500/20">
              {filteredItems.length} {language === 'de' ? 'Gegenstände' : 'Items'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredItems.map(item => renderItemCard(item))}
          </div>
        </div>
      )}
    </div>
  );

  // Helper renderer for individual item cards
  function renderItemCard(item: CustomizationItem) {
    const isEquipped = equippedCustomization[item.categoryKey] === item.id;
    const currentVariantIdx = selectedVariants[item.id] || 0;
    const currentImg = (item.images && item.images[currentVariantIdx]) || item.image;
    const isJustEquipped = justEquippedId === item.id;

    return (
      <motion.div
        key={item.id}
        layout
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        onClick={() => openItemInspect(item)}
        className={`relative group flex flex-col justify-between bg-black/50 backdrop-blur-md border rounded-2xl p-5 overflow-hidden transition-all duration-300 shadow-xl cursor-pointer ${
          isEquipped
            ? 'border-emerald-500/50 shadow-[0_0_25px_rgba(16,185,129,0.15)] bg-gradient-to-b from-emerald-950/20 to-black/60'
            : 'border-white/10 hover:border-purple-500/40 hover:bg-white/[0.04] hover:scale-[1.01]'
        }`}
      >
        {/* Equipped Status Indicator Ribbon */}
        {isEquipped && (
          <div className="absolute top-0 right-0 bg-emerald-600 text-white font-mono text-[9px] font-black uppercase tracking-wider px-3 py-1 rounded-bl-xl shadow-md flex items-center gap-1 z-20">
            <Check size={11} />
            <span>{language === 'de' ? 'AUSGERÜSTET' : 'EQUIPPED'}</span>
          </div>
        )}

        <div>
          {/* Category Pill & Variants Count */}
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded-md border border-purple-500/20">
              {item.category}
            </span>
            {item.variants && item.variants.length > 1 && (
              <span className="text-[9px] font-mono text-white/40">
                {item.variants.length} {language === 'de' ? 'Varianten' : 'Variants'}
              </span>
            )}
          </div>

          {/* Item Image Preview */}
          <div className="h-44 w-full flex items-center justify-center p-3 relative rounded-xl bg-black/40 border border-white/5 overflow-hidden mb-4 group-hover:border-purple-500/30 transition-all">
            {currentImg ? (
              <Img
                src={currentImg}
                alt={item.name}
                className="max-h-full max-w-full object-contain filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)] transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="flex flex-col items-center justify-center text-white/20">
                <Sparkles size={28} className="mb-1" />
                <span className="text-[10px] font-mono uppercase">{item.name}</span>
              </div>
            )}
          </div>

          {/* Interactive Variant Color Switcher */}
          {item.variants && item.variants.length > 1 && (
            <div
              className="flex items-center gap-1.5 flex-wrap mb-3"
              onClick={(e) => e.stopPropagation()}
            >
              {item.variants.map((v, vIdx) => {
                const isVarSelected = currentVariantIdx === vIdx;
                return (
                  <button
                    key={`${v}-${vIdx}`}
                    type="button"
                    onClick={() => setSelectedVariants(prev => ({ ...prev, [item.id]: vIdx }))}
                    className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase transition-all cursor-pointer border ${
                      isVarSelected
                        ? 'bg-purple-600 text-white border-purple-400 shadow-sm'
                        : 'bg-white/5 text-white/50 border-white/10 hover:text-white'
                    }`}
                  >
                    {v}
                  </button>
                );
              })}
            </div>
          )}

          {/* Item Title & In-Game Description */}
          <h4 className="text-base font-black uppercase text-white leading-tight mb-1 group-hover:text-purple-300 transition-colors">
            {item.name}
          </h4>

          {item.description && (
            <p className="text-[11px] text-white/50 leading-relaxed mb-4 font-sans line-clamp-3">
              {item.description}
            </p>
          )}
        </div>

        {/* Bottom Section: Unlock Info & Equip CTA */}
        <div className="space-y-3 pt-3 border-t border-white/10 mt-2">
          {/* Unlock Requirement (Wrapping cleanly without ellipses truncation) */}
          <div className="space-y-1">
            <span className="text-[9px] font-mono font-black uppercase tracking-wider text-white/40 block">
              {language === 'de' ? 'Freischaltbedingung:' : 'How to Unlock:'}
            </span>
            <div className="w-full">
              {getUnlockBadge(item.unlockType, item.unlockedBy)}
            </div>
          </div>

          {/* Action buttons: Inspect, Equip & Admin Edit */}
          <div className="flex gap-2 pt-1">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleEquip(item, currentVariantIdx);
              }}
              className={`flex-1 py-2 px-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md ${
                isEquipped
                  ? 'bg-emerald-600/20 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-600 hover:text-white'
                  : isJustEquipped
                  ? 'bg-emerald-500 text-white border-transparent scale-98'
                  : 'bg-white/5 hover:bg-purple-600 hover:text-white border border-white/10 hover:border-purple-400 text-white/80 active:scale-98'
              }`}
            >
              {isEquipped ? (
                <>
                  <Check size={13} className="text-emerald-400" />
                  <span>{language === 'de' ? 'Ausgerüstet' : 'Equipped'}</span>
                </>
              ) : isJustEquipped ? (
                <>
                  <CheckCircle2 size={13} />
                  <span>{language === 'de' ? 'Ausgerüstet!' : 'Done!'}</span>
                </>
              ) : (
                <>
                  <Palette size={13} />
                  <span>{language === 'de' ? 'Ausrüsten' : 'Equip'}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => openItemInspect(item)}
              className="px-3 py-2 rounded-xl bg-purple-500/10 hover:bg-purple-500/25 border border-purple-500/30 text-purple-300 hover:text-white text-xs font-mono font-bold transition-all cursor-pointer"
              title={language === 'de' ? 'Details & Großansicht ansehen' : 'View details & full size'}
            >
              <Info size={14} />
            </button>

            {isSuperadmin && (
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); onEditItem(item); }}
                className="px-2.5 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500 text-amber-300 hover:text-black border border-amber-500/30 text-xs font-mono font-bold transition-all cursor-pointer"
                title={language === 'de' ? 'Item bearbeiten' : 'Edit item'}
              >
                <Edit size={14} />
              </button>
            )}
          </div>
        </div>
      </motion.div>
    );
  }
};
