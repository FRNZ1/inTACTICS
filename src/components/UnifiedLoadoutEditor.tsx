import { appStorage } from '../lib/appStorage';
import { Img } from './Img';
import React, { useState, useMemo } from 'react';
import { splitCardLayout } from '../lib/cardLayout';
import { motion, AnimatePresence } from 'motion/react';
import {
  Shield, Edit3, X, CheckSquare, ChevronRight, Zap, Layers, HardHat, Minus, Plus, Target,
  Sparkles, Palette, Shirt, Clock
} from 'lucide-react';
import { useLanguage } from '../lib/i18n';
import { RON_WEAPONS } from '../data/Armory/ron_weapons.js';
import {
  RON_HEADWEAR_OPTIONS, RON_ARMOR_OPTIONS, RON_UTILITIES
} from '../data/Armory/loadout_constants.js';
import { RON_CUSTOMIZATION_ITEMS } from '../data/Armory/ron_customization';

// --- UTILITY LOADOUT HELPERS ---

export const getArmorSlots = (armorId: string, customArmorList?: any[]) => {
  const list = customArmorList || RON_ARMOR_OPTIONS;
  const found = list?.find((a: any) => a.id === armorId);
  if (found && typeof found.slots === 'number') {
    return found.slots;
  }
  switch (armorId) {
    case 'stab_vest': return 15;
    case 'light': return 13;
    case 'heavy': return 11;
    case 'none': return 9;
    default: return 13;
  }
};

export const getUsedSlots = (loadout) => {
  const throwablesTotal = Object.values(loadout.throwables || {}).reduce((a: any, b: any) => a + b, 0);
  const devicesTotal = Object.values(loadout.devices || {}).reduce((a: any, b: any) => a + b, 0);
  return (loadout.primaryMagsAP || 0) + (loadout.primaryMagsJHP || 0) +
    (loadout.secondaryMagsAP || 0) + (loadout.secondaryMagsJHP || 0) +
    throwablesTotal + devicesTotal;
};

export const autoAdjustSlots = (loadout, maxSlots) => {
  let newLoadout = JSON.parse(JSON.stringify(loadout));
  if (!newLoadout.devices) newLoadout.devices = { util_c2: 0, util_taser: 0, util_lockpick: 0 };
  if (!newLoadout.throwables) newLoadout.throwables = { util_flash: 0, util_cs: 0, util_stinger: 0, util_9bang: 0 };

  const reductionOrder = [
    { obj: newLoadout.devices, key: 'util_lockpick' },
    { obj: newLoadout.devices, key: 'util_taser' },
    { obj: newLoadout.devices, key: 'util_c2' },
    { obj: newLoadout.devices, key: 'util_spray' },
    { obj: newLoadout.throwables, key: 'util_stinger' },
    { obj: newLoadout.throwables, key: 'util_9bang' },
    { obj: newLoadout.throwables, key: 'util_cs' },
    { obj: newLoadout.throwables, key: 'util_flash' },
    { obj: newLoadout, key: 'secondaryMagsJHP' },
    { obj: newLoadout, key: 'secondaryMagsAP' },
    { obj: newLoadout, key: 'primaryMagsJHP' },
    { obj: newLoadout, key: 'primaryMagsAP' }
  ];

  while (getUsedSlots(newLoadout) > maxSlots) {
    let reduced = false;
    for (let item of reductionOrder) {
      if (item.obj[item.key] > 0) {
        item.obj[item.key]--;
        reduced = true;
        break;
      }
    }
    if (!reduced) break;
  }
  return newLoadout;
};

export const validateHeadwear = (currentList: any, toggledId: any) => {
  const isHelmet = (id: string) => id.includes('helmet') || id.includes('sallet') || id.includes('caiman') || id.includes('aeroframe');
  const isNVG = (id: string) => id.includes('nvg') || id.includes('pvs');
  const isGasmask = (id: string) => id.includes('gasmask') || id.includes('respirator');
  const isFlash = (id: string) => id.includes('flashgoggles') || id.includes('goggles');
  const isMask = (id: string) => id.includes('ballistic_mask') || id.includes('mask_ballistic') || id.includes('mandibles');

  let result = [...(currentList || [])];

  if (result.includes(toggledId)) {
    return result.filter(id => id !== toggledId);
  }

  result.push(toggledId);

  if (isHelmet(toggledId)) {
    result = result.filter(id => !isHelmet(id) || id === toggledId);
  }
  if (isNVG(toggledId)) {
    result = result.filter(id => !isNVG(id) || id === toggledId);
  }
  if (isGasmask(toggledId)) {
    result = result.filter(id => !isFlash(id) && !isMask(id) && (!isGasmask(id) || id === toggledId));
  }
  if (isFlash(toggledId)) {
    result = result.filter(id => !isGasmask(id) && !isMask(id) && (!isFlash(id) || id === toggledId));
  }
  if (isMask(toggledId)) {
    result = result.filter(id => !isGasmask(id) && !isFlash(id) && (!isMask(id) || id === toggledId));
  }

  return result;
};

// --- PRIVATE SUBCOMPONENTS ---

interface GlassProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

const GlassCard: React.FC<GlassProps> = ({ children, className = '', ...props }) => (
  <div
    className={`relative group bg-[#0a0a0a]/50 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.7)] rounded-[1.5rem] md:rounded-[2rem] transition-all duration-300 overflow-hidden ${props.onClick ? 'cursor-pointer hover:bg-white/[0.05] hover:border-white/20' : ''} ${splitCardLayout(className).outer}`}
    {...props}
  >
    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-20 pointer-events-none group-hover:opacity-40 transition-opacity duration-500" />
    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none opacity-30 group-hover:opacity-70 transition-opacity duration-500" />
    <div className={`relative z-10 h-full ${splitCardLayout(className).inner}`}>{children}</div>
  </div>
);

const ClickableItemCard = ({ label, item, onClick, displayImageOverride }: { label: string; item: any; onClick?: any; displayImageOverride?: string }) => (
  <div onClick={onClick} className="flex items-center gap-2.5 sm:gap-3.5 bg-black/40 border border-white/10 hover:border-white/30 rounded-xl p-2.5 sm:p-3 cursor-pointer transition-all shadow-lg group min-w-0">
    <div className="w-16 sm:w-20 md:w-24 h-13 sm:h-15 md:h-16 bg-white/5 rounded-lg p-1.5 sm:p-2 flex items-center justify-center border border-white/5 shrink-0">
      {item ? <Img src={displayImageOverride || item.image} className="max-h-full max-w-full object-contain transition-transform group-hover:scale-110" style={{ filter: 'drop-shadow(0px 3px 6px rgba(0,0,0,0.5))' }} alt={item.name} /> : <span className="text-white/20 text-[10px] sm:text-xs uppercase font-bold text-center">No Item</span>}
    </div>
    <div className="flex-1 min-w-0 overflow-hidden">
      <p className="text-[9px] sm:text-[10px] text-white/40 uppercase font-black tracking-widest mb-0.5 truncate">{label}</p>
      <p className="text-xs sm:text-sm font-bold text-white uppercase truncate">{item ? item.name : 'Not Equipped'}</p>
    </div>
    <ChevronRight className="text-white/20 group-hover:text-white/60 transition-colors mr-1 shrink-0" size={16} />
  </div>
);

const VisualMultiSelectGrid = ({ items, selectedIds, preferredSkins, onToggle }: any) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'helmet' | 'nvg' | 'mask' | 'goggles'>('all');

  const filteredItems = useMemo(() => {
    const isMandibles = (item: any) => {
      const id = (item.id || '').toLowerCase();
      const name = (item.name || '').toLowerCase();
      return id.includes('mandible') || name.includes('mandible');
    };
    const isMask = (item: any) => {
      const id = (item.id || '').toLowerCase();
      const type = (item.type || '').toLowerCase();
      const name = (item.name || '').toLowerCase();
      return type === 'gasmask' || type === 'ballistic_mask' || type === 'mask' ||
             id.includes('gasmask') || name.includes('gasmask') || 
             id.includes('respirator') || name.includes('respirator') ||
             id.includes('sf10') || id.includes('sotr') || id.includes('fm53') || id.includes('m50') ||
             id.includes('mask') || name.includes('mask') || isMandibles(item);
    };
    const isGoggles = (item: any) => {
      const id = (item.id || '').toLowerCase();
      const type = (item.type || '').toLowerCase();
      const name = (item.name || '').toLowerCase();
      if (isMask(item)) return false;
      return type === 'flashgoggles' || type === 'eyewear' || type === 'goggles' || 
             id.includes('goggles') || id.includes('flash') || 
             name.includes('goggles') || name.includes('flash') || name.includes('anti-flash');
    };

    let result = items.filter((item: any) => {
      const id = item.id.toLowerCase();
      const type = (item.type || '').toLowerCase();
      if (activeFilter === 'all') return true;
      if (activeFilter === 'helmet') return type === 'helmet' || id.includes('helmet') || id.includes('caiman') || id.includes('sallet') || id.includes('aeroframe') || id.includes('fast') || id.includes('mich') || id.includes('egress') || id.includes('ert');
      if (activeFilter === 'nvg') return type === 'nvg' || id.includes('nvg') || id.includes('pvs') || id.includes('gpnvg');
      if (activeFilter === 'mask') return isMask(item);
      if (activeFilter === 'goggles') return isGoggles(item);
      return true;
    });

    return [...result].sort((a: any, b: any) => {
      const aIsMandibles = isMandibles(a);
      const bIsMandibles = isMandibles(b);
      if (aIsMandibles && !bIsMandibles) return -1;
      if (!aIsMandibles && bIsMandibles) return 1;

      if (activeFilter === 'mask') {
        const aIsBallistic = (a.id || '').toLowerCase().includes('ballistic') || (a.type || '').toLowerCase().includes('ballistic');
        const bIsBallistic = (b.id || '').toLowerCase().includes('ballistic') || (b.type || '').toLowerCase().includes('ballistic');
        if (aIsBallistic && !bIsBallistic) return -1;
        if (!aIsBallistic && bIsBallistic) return 1;
      }
      return 0;
    });
  }, [items, activeFilter]);

  return (
    <div className="space-y-2.5">
      {/* Category Filter Pills for Headwear */}
      <div className="flex gap-1 overflow-x-auto no-scrollbar pb-0.5">
        {[
          { id: 'all', label: 'All' },
          { id: 'helmet', label: 'Helmets' },
          { id: 'nvg', label: "NVG's" },
          { id: 'mask', label: 'Mask' },
          { id: 'goggles', label: 'Antiflash Goggles' }
        ].map(tab => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveFilter(tab.id as any)}
            className={`px-2 py-1 rounded-lg text-[9px] font-black uppercase tracking-wider whitespace-nowrap transition-all border ${
              activeFilter === tab.id
                ? 'bg-blue-600 text-white border-blue-400 shadow-sm'
                : 'bg-white/5 text-white/50 border-white/5 hover:text-white hover:bg-white/10'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2 sm:gap-3 max-h-[380px] lg:max-h-[640px] overflow-y-auto pr-1 no-scrollbar">
        {filteredItems.map((item: any) => {
          const isChecked = selectedIds.includes(item.id);
          const activeSkinId = preferredSkins?.[item.id] || item.skins?.[0]?.id;
          const displayImage = item.skins?.find((s: any) => s.id === activeSkinId)?.image || item.image;
          return (
            <div
              key={item.id}
              onClick={() => onToggle(item.id)}
              className={`flex flex-col relative rounded-xl border cursor-pointer transition-all overflow-hidden min-w-0 ${isChecked ? 'bg-blue-600/10 border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.3)]' : 'bg-black/40 border-white/5 hover:border-white/20'}`}
            >
              <div className="h-14 sm:h-16 md:h-20 p-2 flex items-center justify-center bg-white/5 border-b border-white/5 relative">
                <Img src={displayImage} alt={item.name} className="max-h-full max-w-full object-contain" style={{ filter: 'drop-shadow(0px 2px 4px rgba(0,0,0,0.5))' }} />
                {isChecked && (
                  <div className="absolute top-1.5 right-1.5 sm:top-2 sm:right-2 bg-[#010101] rounded border border-blue-500 shadow-lg">
                    <CheckSquare size={13} className="text-blue-500 bg-blue-500/10 rounded" />
                  </div>
                )}
              </div>
              <div className="p-1.5 sm:p-2.5 flex flex-col items-center justify-center text-center min-h-[38px] sm:min-h-[44px]">
                <p className={`text-[8.5px] sm:text-[9.5px] md:text-[10px] font-bold uppercase leading-tight line-clamp-2 ${isChecked ? 'text-white' : 'text-white/60'}`}>{item.name}</p>
                {item.unlockedBy && item.unlockedBy !== 'Default' && (
                  <span className="text-[7.5px] font-mono text-amber-400/90 truncate w-full mt-0.5" title={item.unlockedBy}>{item.unlockedBy}</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const VisualCounterGrid = ({ items, loadout, fieldObj, maxSlots, usedSlots, onChange, showError }) => {
  const handleInc = (id) => {
    if (usedSlots < maxSlots) {
      if (fieldObj) {
        const currentItems = loadout[fieldObj] || {};
        onChange(fieldObj, { ...currentItems, [id]: (currentItems[id] || 0) + 1 });
      } else {
        onChange(id, (loadout[id] || 0) + 1);
      }
    } else {
      if (showError) {
        showError("Maximum capacity reached! Reduce ammunition or other gear to add more.");
      }
    }
  };

  const handleDec = (id) => {
    const currentItems = fieldObj ? (loadout[fieldObj] || {}) : loadout;
    const currentVal = fieldObj ? (currentItems[id] || 0) : (loadout[id] || 0);
    if (currentVal > 0) {
      if (fieldObj) {
        onChange(fieldObj, { ...currentItems, [id]: currentVal - 1 });
      } else {
        onChange(id, currentVal - 1);
      }
    }
  };

  return (
    <div className="grid grid-cols-2 gap-2 sm:gap-3">
      {items.map(item => {
        const val = fieldObj ? (loadout[fieldObj]?.[item.id] || 0) : (loadout[item.id] || 0);
        const canIncrement = usedSlots < maxSlots;
        const canDecrement = val > 0;
        return (
          <div key={item.id} className="flex flex-col bg-black/40 rounded-xl border border-white/5 overflow-hidden min-w-0">
            <div className="h-14 sm:h-16 p-2 flex items-center justify-center bg-white/5 relative border-b border-white/5">
              <Img src={item.image} alt={item.name} className="max-h-full max-w-full object-contain" style={{ filter: 'drop-shadow(0px 2px 4px rgba(0,0,0,0.5))' }} />
              {val > 0 && <div className="absolute top-1 right-1 bg-green-500 text-black text-[9px] font-black px-1.5 py-0.5 rounded shadow-lg">{val}x</div>}
            </div>
            <div className="p-1.5 sm:p-2.5 flex flex-col items-center gap-1.5 sm:gap-2">
              <p className="text-[9px] sm:text-[10px] font-bold uppercase text-white/60 truncate w-full text-center">{item.name}</p>
              <div className="flex items-center w-full bg-black/60 rounded-xl p-0.5 border border-white/5">
                <button 
                  type="button" 
                  onClick={() => handleDec(item.id)} 
                  className={`w-6 sm:w-7 h-6 sm:h-7 flex items-center justify-center rounded-lg transition-colors flex-shrink-0 border border-white/10 ${canDecrement ? 'bg-red-500/10 hover:bg-red-500/20 text-red-400 cursor-pointer hover:border-red-500/30' : 'bg-white/5 text-white/20 cursor-not-allowed'}`}
                >
                  <Minus size={11} className="stroke-[3px]" />
                </button>
                <span className="text-xs font-mono font-bold text-white text-center flex-1 min-w-0 select-none px-0.5">{val}</span>
                <button 
                  type="button" 
                  onClick={() => handleInc(item.id)} 
                  className={`w-6 sm:w-7 h-6 sm:h-7 flex items-center justify-center rounded-lg transition-colors flex-shrink-0 border border-white/10 ${canIncrement ? 'bg-green-500/10 hover:bg-green-500/20 text-green-400 cursor-pointer hover:border-green-500/30 shadow-[0_0_8px_rgba(34,197,94,0.1)]' : 'bg-white/5 text-white/50 hover:bg-white/10 cursor-pointer'}`}
                >
                  <Plus size={11} className="stroke-[3px]" />
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

const MagCounter = ({ label, type, val, onInc, onDec, disabled }) => (
  <div className="flex flex-col bg-black/40 rounded-xl border border-white/5 overflow-hidden flex-1 shadow-lg min-w-0">
    <div className="h-7 sm:h-8 flex items-center justify-center bg-white/5 gap-1.5 px-1 border-b border-white/5">
      <div className={`w-2 h-2.5 sm:h-3 rounded-t-full ${type === 'AP' ? 'bg-red-500' : 'bg-blue-400'} shrink-0`}></div>
      <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-wider text-white/80 truncate">{label}</span>
    </div>
    <div className="p-1.5 sm:p-2">
      <div className="flex items-center justify-between bg-black/60 rounded-xl p-0.5 sm:p-1 border border-white/5">
        <button 
          type="button" 
          onClick={onDec} 
          className="w-6 sm:w-7 h-6 sm:h-7 hover:bg-red-500/20 text-red-400 hover:text-red-300 transition-colors rounded-lg flex items-center justify-center cursor-pointer shrink-0"
        >
          <Minus size={12} className="stroke-[3px]" />
        </button>
        <span className="text-xs sm:text-sm font-mono font-bold text-white px-0.5 text-center min-w-0 flex-1 select-none">{val}</span>
        <button 
          type="button" 
          onClick={onInc} 
          className={`w-6 sm:w-7 h-6 sm:h-7 rounded-lg transition-colors flex items-center justify-center shrink-0 ${!disabled ? 'hover:bg-green-500/20 text-green-400 hover:text-green-300 cursor-pointer' : 'text-white/10 cursor-not-allowed'}`}
        >
          <Plus size={12} className="stroke-[3px]" />
        </button>
      </div>
    </div>
  </div>
);

const ItemSelectionModal = ({ isOpen, onClose, items, selectedId, onSelect, title, isWeapon = false, preferredSkins }: { isOpen: boolean; onClose: () => void; items: any[]; selectedId: any; onSelect: (id: any) => void; title: string; isWeapon?: boolean; preferredSkins?: any }) => {
  if (!isOpen) return null;

  const groupedItems = isWeapon ? items.reduce((acc, item) => {
    if (!acc[item.type]) acc[item.type] = [];
    acc[item.type].push(item);
    return acc;
  }, {}) : { 'All Items': items };

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9999] bg-black/90 backdrop-blur-xl flex flex-col"
    >
      <div className="flex items-center justify-between p-6 border-b border-white/10 bg-black/50">
        <h2 className="text-2xl font-black uppercase italic tracking-tighter text-white flex items-center gap-3">
          <Edit3 className="text-blue-500" /> {title}
        </h2>
        <button onClick={onClose} className="p-2 bg-white/10 hover:bg-red-500 text-white rounded-full transition-colors">
          <X size={24} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 md:p-10 space-y-12">
        {Object.entries(groupedItems).map(([groupName, groupItems]: any) => (
          <div key={groupName}>
            {isWeapon && <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-white/40 mb-6 border-l-2 border-blue-500 pl-3">{groupName}</h3>}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {groupItems.map(item => {
                const activeSkinId = preferredSkins?.[item.id] || item.skins?.[0]?.id;
                const displayImage = item.skins?.find(s => s.id === activeSkinId)?.image || item.image;
                return (
                  <GlassCard
                    key={item.id}
                    onClick={() => { onSelect(item.id); onClose(); }}
                    className={`flex flex-col h-[200px] border cursor-pointer group transition-all ${selectedId === item.id ? 'bg-blue-600/20 border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.3)]' : 'bg-black/60 border-white/5 hover:bg-white/10 hover:border-white/20'}`}
                  >
                    <div className="h-2/3 p-4 flex items-center justify-center bg-white/5">
                      <Img src={displayImage} alt={item.name} className="max-h-full max-w-full object-contain transition-transform group-hover:scale-110" style={{ filter: 'drop-shadow(0px 5px 10px rgba(0,0,0,0.5))' }} />
                    </div>
                    <div className="h-1/3 p-3 flex flex-col justify-center text-center border-t border-white/5 relative">
                      <p className="text-[10px] md:text-xs font-bold uppercase text-white truncate px-2">{item.name}</p>
                      {item.slots && <p className="text-[9px] text-white/40 uppercase mt-0.5">{item.slots} Slots</p>}
                      {item.unlockedBy && item.unlockedBy !== 'Default' && (
                        <p className="text-[8px] font-mono text-amber-400/90 truncate px-2 mt-0.5">{item.unlockedBy}</p>
                      )}
                      {selectedId === item.id && <CheckSquare size={16} className="text-blue-500 absolute top-2 right-2" />}
                    </div>
                  </GlassCard>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

interface UnifiedLoadoutEditorProps {
  loadout: any;
  onChange: (field: string, val: any) => void;
  title: string;
  showRecommendationBtn?: boolean;
  onLoadRecommendation?: () => void;
  preferredSkins?: any;
  headwearOptions?: any[];
  armorOptions?: any[];
  utilitiesOptions?: any[];
  customization?: Record<string, string>;
  /** The mounted attachments of a weapon in one line. */
  weaponSetupLine?: (weaponId: string) => string;
  onOpenGunsmith?: (weaponId: string) => void;
  onOpenCustomization?: () => void;
}

export const UnifiedLoadoutEditor: React.FC<UnifiedLoadoutEditorProps> = ({
  loadout, 
  onChange, 
  title, 
  showRecommendationBtn, 
  onLoadRecommendation, 
  preferredSkins = {}, 
  headwearOptions,
  armorOptions,
  utilitiesOptions,
  customization = {},
  onOpenCustomization,
  weaponSetupLine,
  onOpenGunsmith
}) => {
  const currentArmorList = armorOptions || RON_ARMOR_OPTIONS;
  const maxSlots = getArmorSlots(loadout.armor, currentArmorList);
  const usedSlots = getUsedSlots(loadout);

  const gunsmithRow = (weaponId: string) => {
    if (!weaponId || !onOpenGunsmith) return null;
    const mounted = weaponSetupLine?.(weaponId);
    return (
      <button type="button" data-open-gunsmith={weaponId} onClick={() => onOpenGunsmith(weaponId)} className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-left transition-colors cursor-pointer">
        <span className="min-w-0 text-xs text-white/75">{mounted || (language === 'de' ? 'Ohne Aufsätze' : 'No attachments')}</span>
        <span className="shrink-0 text-xs font-bold text-white">{language === 'de' ? 'Gunsmith öffnen' : 'Open Gunsmith'}</span>
      </button>
    );
  };

  const getCombinedWeapons = () => {
    let username = '';
    try {
      const loggedUserStr = appStorage.getItem('INTACTICS_LOGGED_IN_USER');
      if (loggedUserStr) {
        username = JSON.parse(loggedUserStr).username;
      }
    } catch (_) {}
    let customWeapons = [];
    try {
      const publicSaved = appStorage.getItem('INTACTICS_PUBLIC_PUBLISHED');
      const draftSaved = appStorage.getItem('INTACTICS_SUPERADMIN_DRAFT');
      const backupSaved = appStorage.getItem('INTACTICS_CUSTOM_COLLECTIONS_BACKUP');
      const parsedPublic = publicSaved ? JSON.parse(publicSaved) : null;
      const parsedDraft = draftSaved ? JSON.parse(draftSaved) : null;
      const parsedBackup = backupSaved ? JSON.parse(backupSaved) : null;
      
      const pTime = parsedPublic?.updatedAt || 0;
      const dTime = parsedDraft?.updatedAt || 0;
      const bTime = parsedBackup?.updatedAt || 0;
      
      const best = (dTime >= pTime && dTime >= bTime) ? parsedDraft : ((pTime >= bTime) ? parsedPublic : parsedBackup);
      if (best?.ronWeapons && Array.isArray(best.ronWeapons)) {
        customWeapons = best.ronWeapons;
      }
    } catch (_) {}
    return [...RON_WEAPONS, ...customWeapons];
  };

  const currentMergedWeapons = getCombinedWeapons();
  const primaries = currentMergedWeapons.filter(w => {
    const typeValue = (w.type || '').toLowerCase();
    return typeValue !== 'pistol' && typeValue !== 'pistol-less-lethal';
  });
  const secondaries = currentMergedWeapons.filter(w => {
    const typeValue = (w.type || '').toLowerCase();
    return typeValue === 'pistol' || typeValue === 'pistol-less-lethal';
  });

  const currentUtilitiesList = utilitiesOptions || RON_UTILITIES;

  const throwablesList = currentUtilitiesList.filter(u => u.slotType === 'throwable');
  const devicesList = currentUtilitiesList.filter(u => u.slotType === 'device');
  const longTacticals = currentUtilitiesList.filter(u => u.slotType === 'long_tactical');

  interface ModalState {
    isOpen: boolean;
    type: 'primary' | 'secondary' | 'armor' | 'long_tactical' | null;
  }

  const [modalState, setModalState] = useState<ModalState>({ isOpen: false, type: null });
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const showError = (msg: string) => {
    setErrorMsg(msg);
    setTimeout(() => {
      setErrorMsg(null);
    }, 4500);
  };

  const handleMagChange = (field, delta) => {
    const newVal = (loadout[field] || 0) + delta;
    if (newVal >= 0 && (delta < 0 || usedSlots < maxSlots)) {
      onChange(field, newVal);
    }
  };

  const getSelectedItem = (list, id) => list.find(i => i.id === id);

  const activeArmorSkinId = preferredSkins?.[loadout.armor] || getSelectedItem(currentArmorList, loadout.armor)?.skins?.[0]?.id;
  const activeArmorImage = getSelectedItem(currentArmorList, loadout.armor)?.skins?.find(s => s.id === activeArmorSkinId)?.image || getSelectedItem(currentArmorList, loadout.armor)?.image;

  const { language } = useLanguage();

  return (
    <>
      <GlassCard className="p-4 sm:p-6 md:p-10 bg-black/40 border-white/5 relative overflow-visible">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 sm:mb-8">
          <h3 className="text-xl md:text-2xl font-black uppercase italic tracking-tighter border-l-4 border-green-500 pl-4">{title}</h3>
          {showRecommendationBtn && (
            <button onClick={onLoadRecommendation} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-full text-[10px] md:text-xs font-black uppercase tracking-widest transition-all shadow-[0_0_20px_rgba(37,99,235,0.4)] w-fit shrink-0">
              <Zap size={14} /> {language === 'de' ? 'Empfohlen' : 'Recommended'}
            </button>
          )}
        </div>

        <AnimatePresence>
          {errorMsg && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -10 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={{ opacity: 0, height: 0, y: -10 }}
              className="mb-6 p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 overflow-hidden shadow-lg"
            >
              <span className="text-sm">⚠️</span> {errorMsg}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mb-6 sm:mb-8 border border-white/10 pb-0 flex flex-col sm:flex-row justify-between items-start sm:items-center bg-black/30 p-4 md:p-6 rounded-2xl gap-4">
          <div>
            <p className="text-xs uppercase font-black tracking-[0.2em] text-white/50 mb-1">Equipment Capacity</p>
            <p className="text-[10px] text-white/40 leading-relaxed max-w-sm">
              {language === 'de' 
                ? 'Grund-Slots werden durch die getragene Schutzweste bestimmt. Kopfbedeckung und Long Tacticals verbrauchen keine Slots.' 
                : 'Base slots are defined by the equipped plate carrier / armor. Headwear and long tacticals do not consume inventory slots.'}
            </p>
          </div>
          <div className={`text-2xl md:text-3xl font-mono font-black px-6 py-3 rounded-2xl border flex items-center gap-3 shrink-0 ${usedSlots === maxSlots ? 'bg-orange-500/10 text-orange-500 border-orange-500/30 shadow-[0_0_20px_rgba(249,115,22,0.2)]' : 'bg-green-500/10 text-green-500 border-green-500/30 shadow-[0_0_20px_rgba(34,197,94,0.2)]'}`}>
            <Layers size={24} /> {usedSlots} / {maxSlots}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {/* COL 1: WEAPONS, LONG TACTICAL */}
          <div className="flex flex-col gap-6 md:gap-8 min-w-0">
            <div className="space-y-3">
              <h4 className="text-[10px] uppercase font-black tracking-[0.2em] text-white/40 border-b border-white/10 pb-2">
                {language === 'de' ? 'Primärwaffe' : 'Primary Weapon'}
              </h4>
              <ClickableItemCard
                 label={language === 'de' ? 'Primär wählen' : 'Select Primary'}
                 item={getSelectedItem(primaries, loadout.primary)}
                 onClick={() => setModalState({ isOpen: true, type: 'primary' })}
              />
              {gunsmithRow(loadout.primary)}
              <div className="flex gap-2 sm:gap-3">
                <MagCounter label="AP Ammo" type="AP" val={loadout.primaryMagsAP} onDec={() => handleMagChange('primaryMagsAP', -1)} onInc={() => handleMagChange('primaryMagsAP', 1)} disabled={usedSlots >= maxSlots} />
                <MagCounter label="JHP Ammo" type="JHP" val={loadout.primaryMagsJHP} onDec={() => handleMagChange('primaryMagsJHP', -1)} onInc={() => handleMagChange('primaryMagsJHP', 1)} disabled={usedSlots >= maxSlots} />
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-[10px] uppercase font-black tracking-[0.2em] text-white/40 border-b border-white/10 pb-2">
                {language === 'de' ? 'Sekundärwaffe' : 'Secondary Weapon'}
              </h4>
              <ClickableItemCard
                label={language === 'de' ? 'Sekundär wählen' : 'Select Secondary'}
                item={getSelectedItem(secondaries, loadout.secondary)}
                onClick={() => setModalState({ isOpen: true, type: 'secondary' })}
              />
              {gunsmithRow(loadout.secondary)}
              <div className="flex gap-2 sm:gap-3">
                <MagCounter label="AP Ammo" type="AP" val={loadout.secondaryMagsAP} onDec={() => handleMagChange('secondaryMagsAP', -1)} onInc={() => handleMagChange('secondaryMagsAP', 1)} disabled={usedSlots >= maxSlots} />
                <MagCounter label="JHP Ammo" type="JHP" val={loadout.secondaryMagsJHP} onDec={() => handleMagChange('secondaryMagsJHP', -1)} onInc={() => handleMagChange('secondaryMagsJHP', 1)} disabled={usedSlots >= maxSlots} />
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-[10px] uppercase font-black tracking-[0.2em] text-white/40 border-b border-white/10 pb-2">
                Long Tactical
              </h4>
              <ClickableItemCard
                label={language === 'de' ? 'Ausrüstung wählen' : 'Select Equipment'}
                item={getSelectedItem(longTacticals, loadout.longTactical)}
                onClick={() => setModalState({ isOpen: true, type: 'long_tactical' })}
              />
            </div>
          </div>

          {/* COL 2: ARMOR, THROWABLES, DEVICES */}
          <div className="flex flex-col gap-6 md:gap-8 min-w-0">
            <div className="space-y-3">
              <h4 className="text-[10px] uppercase font-black tracking-[0.2em] text-white/40 border-b border-white/10 pb-2">
                {language === 'de' ? 'Schutzweste / Armor' : 'Plate / Armor'}
              </h4>
              <ClickableItemCard
                label={language === 'de' ? 'Weste wählen' : 'Select Armor'}
                item={getSelectedItem(currentArmorList, loadout.armor)}
                displayImageOverride={activeArmorImage}
                onClick={() => setModalState({ isOpen: true, type: 'armor' })}
              />
            </div>

            <div className="space-y-3">
              <h4 className="text-[10px] uppercase font-black tracking-[0.2em] text-white/40 border-b border-white/10 pb-2">
                {language === 'de' ? 'Wurfmittel (Slots)' : 'Throwables (Slots)'}
              </h4>
              <VisualCounterGrid items={throwablesList} loadout={loadout} fieldObj="throwables" maxSlots={maxSlots} usedSlots={usedSlots} onChange={onChange} showError={showError} />
            </div>

            <div className="space-y-3">
              <h4 className="text-[10px] uppercase font-black tracking-[0.2em] text-white/40 border-b border-white/10 pb-2">
                {language === 'de' ? 'Taktische Geräte (Slots)' : 'Devices (Slots)'}
              </h4>
              <VisualCounterGrid items={devicesList} loadout={loadout} fieldObj="devices" maxSlots={maxSlots} usedSlots={usedSlots} onChange={onChange} showError={showError} />
            </div>
          </div>

          {/* COL 3: HEADWEAR */}
          <div className="flex flex-col gap-6 md:gap-8 md:col-span-2 lg:col-span-1 min-w-0">
            <div className="space-y-3">
              <h4 className="text-[10px] uppercase font-black tracking-[0.2em] text-white/40 border-b border-white/10 pb-2">
                {language === 'de' ? 'Kopfbedeckung (Kombinierbar)' : 'Headwear (Combinable)'}
              </h4>
              <VisualMultiSelectGrid items={headwearOptions || RON_HEADWEAR_OPTIONS} selectedIds={loadout.headwear} preferredSkins={preferredSkins} onToggle={(id) => onChange('headwear', validateHeadwear(loadout.headwear, id))} />
            </div>
          </div>
        </div>

        {/* OPERATOR UNIFORM & CUSTOMIZATION CONNECTION SECTION */}
        <div className="mt-8 pt-8 border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <div>
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-purple-400" />
                <h4 className="text-sm font-black uppercase tracking-wider text-white">
                  {language === 'de' ? 'Operator Uniform & Freigeschaltete Skins' : 'Operator Uniform & Customization'}
                </h4>
              </div>
              <p className="text-[10px] text-white/50 mt-0.5">
                {language === 'de'
                  ? 'Verknüpft mit dem LSPD Spind (167 freischaltbare Gegenstände nach wiki.gg Kategorien)'
                  : 'Connected with the LSPD Locker (167 unlockable items following wiki.gg categories)'}
              </p>
            </div>
            {onOpenCustomization && (
              <button
                onClick={onOpenCustomization}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600/20 hover:bg-purple-600 border border-purple-500/40 text-purple-300 hover:text-white text-xs font-black uppercase tracking-wider transition-all cursor-pointer shadow-lg w-fit shrink-0"
              >
                <Palette size={14} />
                <span>{language === 'de' ? 'Spind & Skins öffnen' : 'Open Locker & Skins'}</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-3">
            {[
              { key: 'shirts', label: language === 'de' ? 'Shirt' : 'Shirt', defaultName: 'Button-up Shirt' },
              { key: 'pants', label: language === 'de' ? 'Hose' : 'Pants', defaultName: 'TacTec Pants' },
              { key: 'watch', label: language === 'de' ? 'Uhr' : 'Watch', defaultName: 'Oath Bearer' },
              { key: 'gloves', label: language === 'de' ? 'Handschuhe' : 'Gloves', defaultName: 'No Gloves' },
              { key: 'boots', label: language === 'de' ? 'Stiefel' : 'Boots', defaultName: 'Alto Maritime' },
              { key: 'eyewear', label: language === 'de' ? 'Brille' : 'Eyewear', defaultName: 'None' },
              { key: 'facewear', label: language === 'de' ? 'Maske' : 'Facewear', defaultName: 'Goggles Clear' },
              { key: 'tattoo', label: language === 'de' ? 'Tattoo' : 'Tattoo', defaultName: 'None' },
            ].map(slot => {
              const equippedId = customization[slot.key];
              const item = equippedId ? RON_CUSTOMIZATION_ITEMS.find(it => it.id === equippedId) : null;
              const displayName = item ? item.name : slot.defaultName;
              const displayImg = item ? item.image : '';

              return (
                <div
                  key={slot.key}
                  onClick={onOpenCustomization}
                  className="bg-black/50 border border-white/10 hover:border-purple-500/40 rounded-xl p-2.5 flex flex-col items-center text-center cursor-pointer group transition-all"
                >
                  <span className="text-[8.5px] font-mono font-bold uppercase tracking-wider text-purple-400/80 mb-1">
                    {slot.label}
                  </span>
                  <div className="w-11 h-11 rounded-lg bg-black/60 border border-white/5 flex items-center justify-center p-1 mb-1.5 overflow-hidden group-hover:scale-105 transition-transform">
                    {displayImg ? (
                      <Img src={displayImg} alt={displayName} className="max-h-full max-w-full object-contain" />
                    ) : (
                      <Shirt size={18} className="text-white/20" />
                    )}
                  </div>
                  <span className="text-[10px] font-bold text-white uppercase truncate max-w-full leading-tight">
                    {displayName}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </GlassCard>

      <AnimatePresence>
        {modalState.isOpen && modalState.type === 'primary' && (
          <ItemSelectionModal isOpen={true} onClose={() => setModalState({ isOpen: false, type: null })} items={primaries} selectedId={loadout.primary} onSelect={(id) => onChange('primary', id)} title="Primary Weapon" isWeapon={true} />
        )}
        {modalState.isOpen && modalState.type === 'secondary' && (
          <ItemSelectionModal isOpen={true} onClose={() => setModalState({ isOpen: false, type: null })} items={secondaries} selectedId={loadout.secondary} onSelect={(id) => onChange('secondary', id)} title="Secondary Weapon" isWeapon={true} />
        )}
        {modalState.isOpen && modalState.type === 'armor' && (
          <ItemSelectionModal isOpen={true} onClose={() => setModalState({ isOpen: false, type: null })} items={currentArmorList} selectedId={loadout.armor} preferredSkins={preferredSkins} onSelect={(id) => onChange('armor', id)} title="Plate / Armor" />
        )}
        {modalState.isOpen && modalState.type === 'long_tactical' && (
          <ItemSelectionModal isOpen={true} onClose={() => setModalState({ isOpen: false, type: null })} items={longTacticals} selectedId={loadout.longTactical} onSelect={(id) => onChange('longTactical', id)} title="Long Tactical" />
        )}
      </AnimatePresence>
    </>
  );
};
