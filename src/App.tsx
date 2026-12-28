import { appStorage, getStorageInfo, keepStorage, onStorageError } from './lib/appStorage';
import { localImage } from './lib/localImage';
import { Img } from './components/Img';
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Home, Crosshair, Shield, ChevronLeft, Target, 
  Info, X, Activity, Zap, Clock, FileText, AlertTriangle,
  Search, ZoomIn, ChevronRight, HardHat, User, ShieldCheck, LogOut, Save, ChevronDown, Radio, Edit,
  Trash2, Plus, Settings, Upload, Truck, ArrowRightLeft, ChevronUp,
  Check, CheckCircle2, Layers, Image as ImageIcon, Sparkles, Palette, Menu,
  MapPin, Compass, Shirt, Tag, ExternalLink, Images, HardDriveDownload
} from 'lucide-react';

import { doc, setDoc, onSnapshot, collection } from 'firebase/firestore';
import {
  auth,
  db,
  handleFirestoreError,
  OperationType,
  attemptSuperadminEmailAuth,
  signOutCloudAuth,
  isQuickAdminWriteReady,
} from './lib/firebase';
import {
  subscribePublicCatalog,
  saveCatalogConfigToCloud,
  saveLoadoutOptionsToCloud,
  saveMapToCloud,
  deleteMapFromCloud,
  saveWeaponToCloud,
  deleteWeaponFromCloud,
  saveVehicleToCloud,
  deleteVehicleFromCloud,
  saveAttachmentToCloud,
  deleteAttachmentFromCloud,
  saveRonLockerItemToCloud,
  deleteRonLockerItemFromCloud,
  savePubgLockerItemToCloud,
  deletePubgLockerItemFromCloud,
  setCatalogEditor,
  syncAllLocalToCloud,
  normalizeDlcsOrder,
} from './lib/cloudCatalog';

// --- DATA & CONSTANTS ---
import { RON_MAPS } from "./data/Maps/ron_maps.js";
import { arrangePlans } from "./lib/planLayout";
import { MissionCaseFile } from "./components/MissionCaseFile";
import { MapEditorDrawer, type MapEditorTab } from "./components/MapEditorDrawer";
import { BackupDialog } from "./components/BackupDialog";
import { ItemEditorDrawer, type ItemEditorTab, type ItemKind } from "./components/ItemEditorDrawer";
import { PUBG_LOCKER_KEY, RON_LOCKER_KEY, removeLockerItem, saveLockerItem, withBuiltIns } from "./lib/catalogStore";
import { logSuperadminAction } from "./lib/activityLog";
import { EditModeToggle, EditPill } from "./components/EditModeToggle";
import { IntelArticle, IntelFeed, buildFeed, type FeedEntry } from "./components/IntelFeed";
import { splitCardLayout } from "./lib/cardLayout";
import { hashSecret, isSuperadminSecret } from "./lib/secrets";
import { RON_WEAPONS } from "./data/Armory/ron_weapons.js";
import { TacticalBlueprint, getMapPlans, DEFAULT_PLANS } from "./data/Maps/objects.tsx";
import {
  RON_HEADWEAR_OPTIONS, RON_ARMOR_OPTIONS, RON_UTILITIES, DEFAULT_STANDARD_LOADOUT,
  RON_ARMOR_SKIN_PRESETS
} from "./data/Armory/loadout_constants.js";

// --- COMPONENTS ---
import { ProfileModal } from "./components/ProfileModal.tsx";
import { MobileNavDrawer } from "./components/MobileNavDrawer.tsx";
import { PubgWeaponComparisonModal } from "./components/PubgWeaponComparisonModal.tsx";
import { OperatorHub } from "./components/OperatorHub.tsx";
import { MissionClock } from "./components/MissionClock.tsx";
import { MapPerformanceChart } from "./components/MapPerformanceChart.tsx";
import { TacticalSketchpad } from "./components/TacticalSketchpad.tsx";
import { POIViewer } from "./components/POIViewer.tsx";
import { POIManagerModal } from "./components/POIManagerModal.tsx";
import { MediaLightbox, type LightboxState } from './components/MediaLightbox';
import { AudioLogViewer } from "./components/AudioLogViewer.tsx";
import { MissionObjectives } from "./components/MissionObjectives.tsx";
import { SwatOperatorUI } from "./components/SwatOperatorUI.tsx";
import { WeaponGunsmith } from "./components/WeaponGunsmith.tsx";
import { UnifiedLoadoutEditor, getArmorSlots, getUsedSlots, autoAdjustSlots } from "./components/UnifiedLoadoutEditor.tsx";
import { getUserSquads, getOperatorByUsername, acceptInboxItem, declineInboxItem, squadIdentity } from "./lib/squadDb";
import { claimCallsign, cloudCallsign, connectSquadCloud, publishOperator } from "./lib/squadCloud";
import { useSquads } from "./lib/useSquads";
import { GoogleLoginButton } from "./components/GoogleLoginButton.tsx";
import { LegalDialog } from "./components/LegalDialog";
import { LegalLinks, TrademarkNotice } from "./components/FooterLegal";
import { decodePlan } from "./lib/plan";
import { getStoredAccountsSync, saveStoredAccountsSync, initPermanentAccountsVault } from "./lib/accountPersistence";
import { sortWeapons, getWeaponStats, WeaponSortOption } from "./lib/weaponStats";
import { WeaponSortDropdown } from "./components/WeaponSortDropdown";
import { CustomizationLocker } from "./components/CustomizationLocker";
import { EMPTY_LOCKER_FILTER, PUBG_LOCATIONS, PUBG_MAP_NAMES, PUBG_MAP_SIZES, PUBG_WEAPON_CATEGORIES, lockerHasLevels, pubgLevelMenu, pubgLocationMenu, pubgLockerCategoryMenu, pubgLockerGroupMenu, pubgMapMenu, pubgSizeMenu, pubgVehicleMenu, pubgWeaponMenu, type PubgLockerFilter } from './lib/pubgMenu';
import { MenuChips } from './components/MenuChips';
import { UTILITY_CATEGORIES, WEAPON_MENU, headwearMenu, loadoutSections, lockerMenu, utilitiesMenu, weaponMenuId, type MenuEntry } from './lib/loadoutMenu';
import { PubgCustomizationLocker } from "./components/PubgCustomizationLocker";
import { PubgUrlScanner } from "./components/PubgUrlScanner";
import { RON_CUSTOMIZATION_ITEMS, type CustomizationItem } from "./data/Armory/ron_customization";
import { ALL_PUBG_CUSTOMIZATION_ITEMS } from "./data/Armory/pubg_customization";
import { PUBG_MAPS } from "./data/Maps/pubg_maps";
import { PUBG_VEHICLES } from "./data/Armory/pubg_vehicles";
import { COMPLETE_PUBG_WEAPONS } from "./data/Armory/pubg_weapons_skins";
import { useLanguage, getLocalizedMapField, getLocalizedWeaponDesc, getLocalizedPubgMapField, getLocalizedVehicleDesc } from "./lib/i18n.tsx";
import { TacticalGlobalToast, showTacticalToast, requestTacticalConfirm } from "./components/TacticalGlobalToast";

// --- CONSTANTS ---
const DIFFICULTIES = ['Easy', 'Moderate', 'Hard'];
const RANKS = ['S', 'A', 'B', 'C', 'D', 'E', 'F'];

const getRankColor = (rank) => {
  switch (rank) {
    case 'S': return 'text-blue-400 bg-blue-500/10 border border-blue-400/30';
    case 'A': return 'text-green-400 bg-green-500/10 border border-green-400/30';
    case 'B': case 'C': return 'text-yellow-400 bg-yellow-500/10 border border-yellow-400/30';
    case 'D': case 'E': return 'text-orange-400 bg-orange-500/10 border border-orange-400/30';
    case 'F': return 'text-red-500 bg-red-500/10 border border-red-500/30';
    default: return 'text-white bg-white/10 border border-white/20';
  }
};

const PUBG_WEAPONS = COMPLETE_PUBG_WEAPONS;

const SECOND_MAP_PLACEHOLDER = [
];

// Base plates only: skins stored as separate armor options belong to the locker.
const isBasePlate = (a: any) => ['light', 'heavy', 'stab_vest', 'none'].includes(a.id) || (!a.id.startsWith('armor_') && !a.id.includes('skin'));

const WEAPON_CATEGORIES = [
  { id: 'Assault Rifle', label: 'Assault Rifle' },
  { id: 'Battle Rifle', label: 'Battle Rifle' },
  { id: 'PDW', label: 'PDW' },
  { id: 'Submachine Gun', label: 'Submachine Gun' },
  { id: 'Shotgun', label: 'Shotgun' },
  { id: 'Less-Lethal', label: 'Less-Lethal' },
  { id: 'Pistol', label: 'Pistol' }
];

/** Message in the site's own toast instead of a browser dialog. */
const notify = (message: string) => {
  const failed = /error|fehler|required|please|bitte|muss|already|bereits|existiert/i.test(message);
  showTacticalToast(message, failed ? 'warning' : 'success');
};

const SESSION_TIMEOUT = 10 * 60 * 1000;
const STORAGE_KEY_STATE = 'inTactics_app_state_v16';
const STORAGE_KEY_TIME = 'inTactics_last_active_v16';

const appId = "dae68421-3d9f-4f25-a8f6-f1c6897131dc";
const isVerifiedOwnerSession = (uid?: string | null) =>
  Boolean(auth?.currentUser && uid && auth.currentUser.uid === uid && auth.currentUser.emailVerified);

// --- LIQUID GLASS CARD ---
interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  onClick?: (e?: any) => void;
}

const GlassCard: React.FC<GlassCardProps> = ({ children, className = '', onClick, ...props }) => (
  <motion.div
    whileHover={onClick ? { y: -6, scale: 1.015, boxShadow: "0 30px 60px rgba(0, 0, 0, 0.95), inset 0 1px 0 rgba(255, 255, 255, 0.22), 0 0 25px rgba(37,99,235,0.15)" } : {}}
    whileTap={onClick ? { scale: 0.975 } : {}}
    onClick={onClick}
    className={`relative group bg-[#070707]/35 backdrop-blur-3xl border border-white/10 border-t-white/30 border-l-white/30 shadow-[0_15px_50px_rgba(0,0,0,0.9)] rounded-[1.5rem] md:rounded-[2rem] transition-all duration-350 overflow-hidden ${onClick ? 'cursor-pointer hover:bg-white/[0.05]' : ''} ${splitCardLayout(className).outer}`}
    {...props}
  >
    {/* High-fidelity Glass Sheen Overlay */}
    <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.01] via-white/[0.03] to-white/[0.08] opacity-50 pointer-events-none" />
    <div className="absolute inset-0 bg-gradient-to-br from-white/[0.12] via-transparent to-transparent opacity-35 pointer-events-none group-hover:opacity-60 transition-opacity duration-500" />
    
    {/* Ultra sharp liquid glass reflections */}
    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none opacity-50 group-hover:opacity-90 transition-opacity duration-500" />
    <div className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-white/35 to-transparent pointer-events-none opacity-40 group-hover:opacity-70 transition-opacity duration-500" />
    
    <div className={`relative z-10 h-full ${splitCardLayout(className).inner}`}>{children}</div>
  </motion.div>
);

interface DynamicNavItemProps {
  id: string;
  icon: React.ComponentType<any>;
  label: string;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const DynamicNavItem: React.FC<DynamicNavItemProps> = ({ id, icon: Icon, label, activeTab, setActiveTab }) => {
  const isActive = activeTab === id;
  return (
    <button 
      onClick={() => setActiveTab(id)} 
      className="relative w-full h-full rounded-full flex items-center justify-center gap-1.5 md:gap-2 group outline-none z-10 transition-colors select-none px-1"
    >
      {isActive && (
        <motion.div 
          layoutId="nav-active-pill" 
          className="absolute inset-0 bg-white/10 backdrop-blur-3xl border border-white/20 rounded-full shadow-[0_2px_10px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.12)]" 
          transition={{ type: "spring", stiffness: 450, damping: 35 }} 
        />
      )}
      <Icon className={`relative z-10 transition-colors duration-300 w-4 h-4 md:w-4.5 md:h-4.5 shrink-0 ${isActive ? 'text-blue-400' : 'text-gray-400 group-hover:text-gray-200'}`} />
      <span className={`relative z-10 font-black tracking-widest uppercase text-[9px] md:text-xs transition-colors duration-300 ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-gray-200'}`}>
        {label}
      </span>
    </button>
  );
};

interface GlobalSearchBarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  placeholder: string;
  className?: string;
  inputClassName?: string;
}

const GlobalSearchBar: React.FC<GlobalSearchBarProps> = ({ searchQuery, setSearchQuery, placeholder, className = "mb-8 md:mb-12", inputClassName = "" }) => (
  <div className={`relative w-full max-w-sm mx-auto group ${className}`}>
    <input
      type="text"
      placeholder={placeholder}
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
      className={`w-full bg-white/10 border border-white/10 hover:border-white/20 focus:border-blue-500/50 rounded-xl px-4 py-2 pl-10 text-white placeholder-white/40 outline-none transition-all backdrop-blur-xl shadow-xl text-xs h-10 ${inputClassName}`}
    />
    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-blue-400 transition-colors" size={14} />
    {searchQuery && (
      <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white">
        <X size={14} />
      </button>
    )}
  </div>
);

// Helper function to return beautiful high-resolution vertical/horizontal screenshots for each map
const getMapScreenshots = (map: any) => {
  const floors = (map.blueprints || []).map((bp: any) => bp.url);
  const shots = [map.image, ...(map.screenshots || []), ...(map.game === 'pubg' ? floors : [])].filter(Boolean);
  const unique = Array.from(new Set(shots)) as string[];
  // Overview cards show a few photos only, the dossier has all of them (the wiki limits mass requests).
  return map.game === 'ron' ? unique.slice(0, 4) : unique;
};

const deduplicateById = (arr: any[]) => {
  if (!Array.isArray(arr)) return [];
  const seen = new Set();
  return arr.filter(item => {
    if (!item || !item.id) return false;
    if (seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
};

const mergeCollectionsByLatest = (lists: (any[] | undefined | null)[]) => {
  const itemMap = new Map<string, any>();
  lists.forEach(list => {
    (list || []).forEach(item => {
      if (!item || !item.id) return;
      const existing = itemMap.get(item.id);
      if (!existing) {
        itemMap.set(item.id, item);
      } else {
        const existingTime = Number(existing.updatedAt) || 0;
        const itemTime = Number(item.updatedAt) || 0;
        if (itemTime >= existingTime) {
          itemMap.set(item.id, { ...existing, ...item });
        } else {
          itemMap.set(item.id, { ...item, ...existing });
        }
      }
    });
  });
  return Array.from(itemMap.values());
};

const BUILT_IN_ITEMS: Record<ItemKind, any[]> = {
  'ron-weapon': RON_WEAPONS,
  'pubg-weapon': PUBG_WEAPONS,
  vehicle: PUBG_VEHICLES,
  armor: RON_ARMOR_OPTIONS,
  headwear: RON_HEADWEAR_OPTIONS,
  utility: RON_UTILITIES,
  attachment: [],
  'ron-locker': RON_CUSTOMIZATION_ITEMS,
  'pubg-locker': ALL_PUBG_CUSTOMIZATION_ITEMS,
};

const mergeWithCustomOverrides = (baseItems: any[], customItems: any[]) => {
  const customMap = new Map((customItems || []).map(item => [item?.id, item]));
  const merged = baseItems.map(item => {
    if (item && customMap.has(item.id)) {
      const customItem = customMap.get(item.id);
      customMap.delete(item.id);
      return {
        ...item,
        ...customItem,
        entryPoints: Array.isArray(customItem.entryPoints)
          ? customItem.entryPoints 
          : (item.entryPoints || []),
        mapObjectivesDetails: Array.isArray(customItem.mapObjectivesDetails)
          ? customItem.mapObjectivesDetails
          : (item.mapObjectivesDetails || []),
        poi: customItem.poi ? customItem.poi : (item.poi || { civilians: [], suspects: [] }),
        blue1Image: customItem.blue1Image || item.blue1Image,
        blue2Image: customItem.blue2Image || item.blue2Image,
        planAImage: customItem.planAImage || item.planAImage,
        planBImage: customItem.planBImage || item.planBImage,
        plans: customItem.plans && customItem.plans.length > 0 ? customItem.plans : item.plans,
        blueprints: (() => {
          const baseBps = item.blueprints || [];
          if (Array.isArray(customItem.blueprints) && customItem.blueprints.length > 0) {
            return customItem.blueprints;
          }
          return baseBps.length > 0 ? baseBps : [{ name: 'Ground Floor', url: item.image || '' }];
        })()
      };
    }
    return item;
  });
  return [...merged, ...customMap.values()];
};

interface MapLoadoutAndVehiclesPreviewProps {
  map: any;
  allWeapons: any[];
  allVehicles: any[];
  onWeaponClick: (mapName: string) => void;
  onVehicleClick: (mapName: string) => void;
}

const MapLoadoutAndVehiclesPreview: React.FC<MapLoadoutAndVehiclesPreviewProps> = ({
  map,
  allWeapons,
  allVehicles,
  onWeaponClick,
  onVehicleClick
}) => {
  const mapWeapons = allWeapons.filter(w => (w.maps && w.maps.includes(map.name)) || (map.name === 'Erangel' && !w.maps));
  const mapVehicles = allVehicles.filter(v => (v.maps && v.maps.includes(map.name)) || (map.name === 'Erangel' && !v.maps));

  return (
    <div className="space-y-4 pt-4 border-t border-white/10 text-left">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Loadout Weapons */}
        <GlassCard className="p-4 border border-white/5 bg-white/[0.01]">
          <div className="flex items-center justify-between mb-3 border-b border-white/10 pb-2">
            <h4 className="text-xs font-black italic uppercase text-yellow-500 tracking-tight flex items-center gap-1.5">
              <Crosshair size={12} className="text-yellow-500 animate-pulse" /> Map Loadout (Weapons)
            </h4>
            <span className="text-[9px] bg-yellow-500/10 border border-yellow-500/25 text-yellow-500 px-2 py-0.5 rounded-md font-mono font-black uppercase">
              {mapWeapons.length} Weapons
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 max-h-[140px] overflow-y-auto pr-1">
            {mapWeapons.length > 0 ? (
              mapWeapons.map((w, wIdx) => (
                <div 
                  key={`map-wep-${w.id || 'w'}-${wIdx}`} 
                  onClick={() => onWeaponClick(map.name)}
                  className="p-1.5 bg-black/40 hover:bg-yellow-500/10 active:scale-[0.98] border border-white/5 hover:border-yellow-500/25 rounded-lg transition-all flex items-center gap-2 cursor-pointer group shadow-sm text-left animate-in fade-in zoom-in duration-200"
                >
                  {w.image ? (
                    <Img src={w.image} className="w-8 h-6 object-contain shrink-0 filter brightness-90 group-hover:brightness-110 group-hover:scale-105 transition-all" alt={w.name} referrerPolicy="no-referrer" />
                  ) : (
                    <div className="w-8 h-6 bg-white/5 border border-white/10 rounded flex items-center justify-center shrink-0">
                      <Crosshair size={10} className="text-white/30" />
                    </div>
                  )}
                  <div className="min-w-0 leading-tight">
                    <span className="font-bold text-[10px] text-white block truncate group-hover:text-yellow-400 transition-colors">{w.name}</span>
                    <span className="text-[7px] text-white/35 font-mono block uppercase truncate">{w.pubgCategory || w.type}</span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-[10px] text-white/30 italic col-span-2 py-2">No linked weapons recorded.</p>
            )}
          </div>
        </GlassCard>

        {/* Vehicles */}
        <GlassCard className="p-4 border border-white/5 bg-white/[0.01]">
          <div className="flex items-center justify-between mb-3 border-b border-white/10 pb-2">
            <h4 className="text-xs font-black italic uppercase text-yellow-500 tracking-tight flex items-center gap-1.5">
              <Truck size={12} className="text-yellow-500 animate-pulse" /> Map Vehicles
            </h4>
            <span className="text-[9px] bg-yellow-500/10 border border-yellow-500/25 text-yellow-500 px-2 py-0.5 rounded-md font-mono font-black uppercase">
              {mapVehicles.length} Vehicles
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 max-h-[140px] overflow-y-auto pr-1">
            {mapVehicles.length > 0 ? (
              mapVehicles.map((v, vIdx) => (
                <div 
                  key={`map-veh-${v.id || 'v'}-${vIdx}`} 
                  onClick={() => onVehicleClick(map.name)}
                  className="p-1.5 bg-black/40 hover:bg-yellow-500/10 active:scale-[0.98] border border-white/5 hover:border-yellow-500/25 rounded-lg transition-all flex items-center gap-2 cursor-pointer group shadow-sm text-left animate-in fade-in zoom-in duration-200"
                >
                  {v.image ? (
                    <Img src={v.image} className="w-8 h-6 object-contain shrink-0 filter brightness-90 group-hover:brightness-110 group-hover:scale-105 transition-all" alt={v.name} referrerPolicy="no-referrer" />
                  ) : (
                    <div className="w-8 h-6 bg-white/5 border border-white/10 rounded flex items-center justify-center shrink-0">
                      <Truck size={10} className="text-white/30" />
                    </div>
                  )}
                  <div className="min-w-0 leading-tight">
                    <span className="font-bold text-[10px] text-white block truncate group-hover:text-yellow-400 transition-colors">{v.name}</span>
                    <span className="text-[7px] text-white/35 font-mono block uppercase truncate">{v.type}</span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-[10px] text-white/30 italic col-span-2 py-2">No linked vehicles recorded.</p>
            )}
          </div>
        </GlassCard>

      </div>
    </div>
  );
};

export default function App() {
  const { language, t } = useLanguage();
  const [dbUser, setDbUser] = useState<any>(null);
  const [currentUser, setCurrentUser] = useState<any>(() => {
    try {
      const saved = appStorage.getItem('INTACTICS_LOGGED_IN_USER');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.username) return parsed;
      }
    } catch (_) {}
    return { username: 'Anonymous Operator', pbUrl: null };
  });

  const isSuperadminUser = Boolean(
    (currentUser?.username?.toLowerCase() === 'superadminfortac') ||
    (currentUser?.username?.toLowerCase() === 'franzmichaelb') ||
    (currentUser?.username?.toLowerCase() === 'admin') ||
    (currentUser?.role === 'admin') ||
    (currentUser?.isAdmin) ||
    (dbUser?.email?.toLowerCase() === 'franzmichaelb@gmail.com') ||
    (dbUser?.email?.toLowerCase().startsWith('superadminfortac')) ||
    (dbUser?.role === 'admin') ||
    (dbUser?.isAdmin) ||
    (appStorage.getItem('INTACTICS_ADMIN_MODE') === 'true') ||
    (() => {
      try {
        const savedUser = appStorage.getItem('INTACTICS_LOGGED_IN_USER');
        if (!savedUser) return false;
        const parsed = JSON.parse(savedUser);
        const u = parsed.username?.toLowerCase();
        const em = parsed.email?.toLowerCase();
        return u === 'superadminfortac' || u === 'franzmichaelb' || u === 'admin' || em === 'franzmichaelb@gmail.com' || parsed.role === 'admin' || parsed.isAdmin === true;
      } catch (_) {
        return false;
      }
    })()
  );

  // Editing tools stay hidden until the Superadmin turns them on with the pencil.
  const [isEditMode, setIsEditMode] = useState(false);
  const isSuperadmin = isSuperadminUser && isEditMode;
  setCatalogEditor(isSuperadminUser);
  const [mapEditor, setMapEditor] = useState<{ map: any; isNew?: boolean; tab?: MapEditorTab } | null>(null);
  const openMapEditor = (map: any, tab?: MapEditorTab) => setMapEditor({ map, tab });

  const [userMapReports, setUserMapReports] = useState<any>({});

  const [activePistolSubCat, setActivePistolSubCat] = useState<string | null>('Pistol');
  const [activeLessLethalSubCat, setActiveLessLethalSubCat] = useState<string | null>('Less-Lethal');

  // Weapon sorting states for RoN and PUBG armories
  const [ronWeaponSort, setRonWeaponSortState] = useState<WeaponSortOption>(() => {
    try {
      const saved = appStorage.getItem('INTACTICS_RON_WEAPON_SORT');
      if (saved === 'damage' || saved === 'fireRate' || saved === 'alphabetical') return saved;
    } catch (_) {}
    return 'alphabetical';
  });
  const [pubgWeaponSort, setPubgWeaponSortState] = useState<WeaponSortOption>(() => {
    try {
      const saved = appStorage.getItem('INTACTICS_PUBG_WEAPON_SORT');
      if (saved === 'damage' || saved === 'fireRate' || saved === 'alphabetical') return saved;
    } catch (_) {}
    return 'alphabetical';
  });

  const setRonWeaponSort = (option: WeaponSortOption) => {
    setRonWeaponSortState(option);
    try {
      appStorage.setItem('INTACTICS_RON_WEAPON_SORT', option);
    } catch (_) {}
  };

  const setPubgWeaponSort = (option: WeaponSortOption) => {
    setPubgWeaponSortState(option);
    try {
      appStorage.setItem('INTACTICS_PUBG_WEAPON_SORT', option);
    } catch (_) {}
  };

  // Superadmin & stopped status states
  const [isTacticalStopped, setIsTacticalStopped] = useState(() => appStorage.getItem('INTACTICS_SUPERADMIN_STOPPED') === 'true');
  const [isDraftSecured, setIsDraftSecured] = useState(false);

  // Dynamic custom maps and weapons - synchronously loaded from storage with multi-layer persistence
  const [customRonMaps, setCustomRonMaps] = useState<any[]>(() => {
    try {
      const draftSaved = appStorage.getItem('INTACTICS_SUPERADMIN_DRAFT');
      const publicSaved = appStorage.getItem('INTACTICS_PUBLIC_PUBLISHED');
      const backupSaved = appStorage.getItem('INTACTICS_CUSTOM_COLLECTIONS_BACKUP');
      const parsedDraft = draftSaved ? JSON.parse(draftSaved) : {};
      const parsedPublic = publicSaved ? JSON.parse(publicSaved) : {};
      const parsedBackup = backupSaved ? JSON.parse(backupSaved) : {};
      let maps = mergeCollectionsByLatest([parsedDraft.ronMaps, parsedPublic.ronMaps, parsedBackup.ronMaps]);
      for (let i = 0; i < appStorage.length; i++) {
        const key = appStorage.key(i);
        if (key && (key.startsWith('MAP_OVERRIDE_') || key.startsWith('INTACTICS_MAP_DATA_'))) {
          try {
            const raw = appStorage.getItem(key);
            if (raw) {
              const singleMap = JSON.parse(raw);
              if (singleMap && singleMap.id && singleMap.game !== 'pubg') {
                const idx = maps.findIndex(m => m.id === singleMap.id);
                if (idx >= 0) {
                  const curTime = Number(maps[idx].updatedAt) || 0;
                  const overrideTime = Number(singleMap.updatedAt) || 0;
                  if (overrideTime >= curTime) {
                    maps[idx] = { ...maps[idx], ...singleMap };
                  }
                } else {
                  maps.push(singleMap);
                }
              }
            }
          } catch (_) {}
        }
      }
      return deduplicateById(maps);
    } catch (_) {}
    return [];
  });
  const [customRonWeapons, setCustomRonWeapons] = useState<any[]>(() => {
    try {
      const draftSaved = appStorage.getItem('INTACTICS_SUPERADMIN_DRAFT');
      const publicSaved = appStorage.getItem('INTACTICS_PUBLIC_PUBLISHED');
      const backupSaved = appStorage.getItem('INTACTICS_CUSTOM_COLLECTIONS_BACKUP');
      const parsedDraft = draftSaved ? JSON.parse(draftSaved) : {};
      const parsedPublic = publicSaved ? JSON.parse(publicSaved) : {};
      const parsedBackup = backupSaved ? JSON.parse(backupSaved) : {};
      return mergeCollectionsByLatest([parsedDraft.ronWeapons, parsedPublic.ronWeapons, parsedBackup.ronWeapons]);
    } catch (_) {}
    return [];
  });
  const [customPubgMaps, setCustomPubgMaps] = useState<any[]>(() => {
    try {
      const draftSaved = appStorage.getItem('INTACTICS_SUPERADMIN_DRAFT');
      const publicSaved = appStorage.getItem('INTACTICS_PUBLIC_PUBLISHED');
      const backupSaved = appStorage.getItem('INTACTICS_CUSTOM_COLLECTIONS_BACKUP');
      const parsedDraft = draftSaved ? JSON.parse(draftSaved) : {};
      const parsedPublic = publicSaved ? JSON.parse(publicSaved) : {};
      const parsedBackup = backupSaved ? JSON.parse(backupSaved) : {};
      let maps = mergeCollectionsByLatest([parsedDraft.pubgMaps, parsedPublic.pubgMaps, parsedBackup.pubgMaps]);
      for (let i = 0; i < appStorage.length; i++) {
        const key = appStorage.key(i);
        if (key && (key.startsWith('MAP_OVERRIDE_') || key.startsWith('INTACTICS_MAP_DATA_'))) {
          try {
            const raw = appStorage.getItem(key);
            if (raw) {
              const singleMap = JSON.parse(raw);
              if (singleMap && singleMap.id && (singleMap.game === 'pubg' || singleMap.id.startsWith('pubg'))) {
                const idx = maps.findIndex(m => m.id === singleMap.id);
                if (idx >= 0) {
                  const curTime = Number(maps[idx].updatedAt) || 0;
                  const overrideTime = Number(singleMap.updatedAt) || 0;
                  if (overrideTime >= curTime) {
                    maps[idx] = { ...maps[idx], ...singleMap };
                  }
                } else {
                  maps.push(singleMap);
                }
              }
            }
          } catch (_) {}
        }
      }
      return deduplicateById(maps);
    } catch (_) {}
    return [];
  });
  const [customPubgWeapons, setCustomPubgWeapons] = useState<any[]>(() => {
    try {
      const draftSaved = appStorage.getItem('INTACTICS_SUPERADMIN_DRAFT');
      const publicSaved = appStorage.getItem('INTACTICS_PUBLIC_PUBLISHED');
      const backupSaved = appStorage.getItem('INTACTICS_CUSTOM_COLLECTIONS_BACKUP');
      const parsedDraft = draftSaved ? JSON.parse(draftSaved) : {};
      const parsedPublic = publicSaved ? JSON.parse(publicSaved) : {};
      const parsedBackup = backupSaved ? JSON.parse(backupSaved) : {};
      return mergeCollectionsByLatest([parsedDraft.pubgWeapons, parsedPublic.pubgWeapons, parsedBackup.pubgWeapons]);
    } catch (_) {}
    return [];
  });
  const [customPubgVehicles, setCustomPubgVehicles] = useState<any[]>(() => {
    try {
      const draftSaved = appStorage.getItem('INTACTICS_SUPERADMIN_DRAFT');
      const publicSaved = appStorage.getItem('INTACTICS_PUBLIC_PUBLISHED');
      const backupSaved = appStorage.getItem('INTACTICS_CUSTOM_COLLECTIONS_BACKUP');
      const parsedDraft = draftSaved ? JSON.parse(draftSaved) : {};
      const parsedPublic = publicSaved ? JSON.parse(publicSaved) : {};
      const parsedBackup = backupSaved ? JSON.parse(backupSaved) : {};
      return mergeCollectionsByLatest([parsedDraft.pubgVehicles, parsedPublic.pubgVehicles, parsedBackup.pubgVehicles]);
    } catch (_) {}
    return [];
  });

  const [deletedBaseWeaponIds, setDeletedBaseWeaponIds] = useState<string[]>(() => {
    try {
      const saved = appStorage.getItem('INTACTICS_DELETED_BASE_WEAPONS');
      return saved ? JSON.parse(saved) : [];
    } catch (_) {
      return [];
    }
  });

  const saveDeletedBaseWeapons = (ids: string[]) => {
    setDeletedBaseWeaponIds(ids);
    try {
      appStorage.setItem('INTACTICS_DELETED_BASE_WEAPONS', JSON.stringify(ids));
    } catch (_) {}
    saveCatalogConfigToCloud({ deletedBaseWeaponIds: ids }).catch(reportCloudError);
  };

  const [deletedBaseMapIds, setDeletedBaseMapIds] = useState<string[]>(() => {
    try {
      const saved = appStorage.getItem('INTACTICS_DELETED_BASE_MAPS');
      return saved ? JSON.parse(saved) : [];
    } catch (_) {
      return [];
    }
  });

  const saveDeletedBaseMaps = (ids: string[]) => {
    setDeletedBaseMapIds(ids);
    try {
      appStorage.setItem('INTACTICS_DELETED_BASE_MAPS', JSON.stringify(ids));
    } catch (_) {}
    saveCatalogConfigToCloud({ deletedBaseMapIds: ids }).catch(reportCloudError);
  };

  // Function to load storage customs with full multi-key fallback & merge
  const syncCustomCollections = () => {
    try {
      const draftSaved = appStorage.getItem('INTACTICS_SUPERADMIN_DRAFT');
      const publicSaved = appStorage.getItem('INTACTICS_PUBLIC_PUBLISHED');
      const backupSaved = appStorage.getItem('INTACTICS_CUSTOM_COLLECTIONS_BACKUP');
      
      const parsedDraft = draftSaved ? JSON.parse(draftSaved) : {};
      const parsedPublic = publicSaved ? JSON.parse(publicSaved) : {};
      const parsedBackup = backupSaved ? JSON.parse(backupSaved) : {};

      let mergedRonMaps = mergeCollectionsByLatest([
        parsedDraft.ronMaps,
        parsedPublic.ronMaps,
        parsedBackup.ronMaps
      ]);

      let mergedPubgMaps = mergeCollectionsByLatest([
        parsedDraft.pubgMaps,
        parsedPublic.pubgMaps,
        parsedBackup.pubgMaps
      ]);

      // Scan individual map overrides as well with timestamp checks
      for (let i = 0; i < appStorage.length; i++) {
        const key = appStorage.key(i);
        if (key && (key.startsWith('MAP_OVERRIDE_') || key.startsWith('INTACTICS_MAP_DATA_'))) {
          try {
            const raw = appStorage.getItem(key);
            if (raw) {
              const singleMap = JSON.parse(raw);
              if (singleMap && singleMap.id) {
                if (singleMap.game === 'pubg' || singleMap.id.startsWith('pubg')) {
                  const pIdx = mergedPubgMaps.findIndex((m: any) => m.id === singleMap.id);
                  if (pIdx >= 0) {
                    const curTime = Number(mergedPubgMaps[pIdx].updatedAt) || 0;
                    const overrideTime = Number(singleMap.updatedAt) || 0;
                    if (overrideTime >= curTime) {
                      mergedPubgMaps[pIdx] = { ...mergedPubgMaps[pIdx], ...singleMap };
                    }
                  } else {
                    mergedPubgMaps.push(singleMap);
                  }
                } else {
                  const idx = mergedRonMaps.findIndex((m: any) => m.id === singleMap.id);
                  if (idx >= 0) {
                    const curTime = Number(mergedRonMaps[idx].updatedAt) || 0;
                    const overrideTime = Number(singleMap.updatedAt) || 0;
                    if (overrideTime >= curTime) {
                      mergedRonMaps[idx] = { ...mergedRonMaps[idx], ...singleMap };
                    }
                  } else {
                    mergedRonMaps.push(singleMap);
                  }
                }
              }
            }
          } catch (_) {}
        }
      }

      const mergedRonWeapons = mergeCollectionsByLatest([
        parsedDraft.ronWeapons,
        parsedPublic.ronWeapons,
        parsedBackup.ronWeapons
      ]);

      const mergedPubgWeapons = mergeCollectionsByLatest([
        parsedDraft.pubgWeapons,
        parsedPublic.pubgWeapons,
        parsedBackup.pubgWeapons
      ]);

      const mergedPubgVehicles = mergeCollectionsByLatest([
        parsedDraft.pubgVehicles,
        parsedPublic.pubgVehicles,
        parsedBackup.pubgVehicles
      ]);

      setCustomRonMaps(mergedRonMaps);
      setCustomRonWeapons(mergedRonWeapons);
      setCustomPubgMaps(mergedPubgMaps);
      setCustomPubgWeapons(mergedPubgWeapons);
      setCustomPubgVehicles(mergedPubgVehicles);
    } catch (_) {}
  };

  const lastSyncedCatalogFingerprintsRef = useRef<Record<string, string>>({});
  const prevCatalogIdsRef = useRef<{
    maps: Set<string>;
    weapons: Set<string>;
    vehicles: Set<string>;
  }>({
    maps: new Set(),
    weapons: new Set(),
    vehicles: new Set(),
  });
  const catalogRefsSeededRef = useRef<boolean>(false);

  const getCatalogItemFingerprint = (item: any) => {
    try {
      const copy = { ...item };
      delete copy.updatedAt;
      delete copy.clientUpdatedAt;
      return JSON.stringify(copy);
    } catch {
      return String(item?.updatedAt || Date.now());
    }
  };

  const seedCatalogRefsFromArrays = (
    rMaps: any[],
    pMaps: any[],
    rWeps: any[],
    pWeps: any[],
    pVehs: any[]
  ) => {
    const mapIds = new Set<string>();
    const wepIds = new Set<string>();
    const vehIds = new Set<string>();
    [...rMaps, ...pMaps].forEach((m) => {
      if (m?.id) {
        mapIds.add(m.id);
        lastSyncedCatalogFingerprintsRef.current[`map_${m.id}`] = getCatalogItemFingerprint(m);
      }
    });
    [...rWeps, ...pWeps].forEach((w) => {
      if (w?.id) {
        wepIds.add(w.id);
        lastSyncedCatalogFingerprintsRef.current[`wep_${w.id}`] = getCatalogItemFingerprint(w);
      }
    });
    pVehs.forEach((v) => {
      if (v?.id) {
        vehIds.add(v.id);
        lastSyncedCatalogFingerprintsRef.current[`veh_${v.id}`] = getCatalogItemFingerprint(v);
      }
    });
    prevCatalogIdsRef.current = { maps: mapIds, weapons: wepIds, vehicles: vehIds };
    catalogRefsSeededRef.current = true;
  };

  useEffect(() => {
    syncCustomCollections();
    window.addEventListener('storage', syncCustomCollections);
    return () => window.removeEventListener('storage', syncCustomCollections);
  }, [dbUser, isTacticalStopped]);

  const saveCustomData = (
    newMaps?: any[], 
    newWeapons?: any[], 
    newPubgMaps?: any[],
    newPubgWeapons?: any[],
    newPubgVehicles?: any[]
  ) => {
    if (!catalogRefsSeededRef.current) {
      seedCatalogRefsFromArrays(
        customRonMaps,
        customPubgMaps,
        customRonWeapons,
        customPubgWeapons,
        customPubgVehicles
      );
    }

    // Read fallback state from storage in case any parameter is omitted or state is cold
    let fallback = { ronMaps: [], ronWeapons: [], pubgMaps: [], pubgWeapons: [], pubgVehicles: [] };
    try {
      const draftSaved = appStorage.getItem('INTACTICS_SUPERADMIN_DRAFT');
      const publicSaved = appStorage.getItem('INTACTICS_PUBLIC_PUBLISHED');
      const backupSaved = appStorage.getItem('INTACTICS_CUSTOM_COLLECTIONS_BACKUP');
      const parsedDraft = draftSaved ? JSON.parse(draftSaved) : {};
      const parsedPublic = publicSaved ? JSON.parse(publicSaved) : {};
      const parsedBackup = backupSaved ? JSON.parse(backupSaved) : {};
      fallback = {
        ronMaps: mergeCollectionsByLatest([parsedDraft.ronMaps, parsedPublic.ronMaps, parsedBackup.ronMaps]),
        ronWeapons: mergeCollectionsByLatest([parsedDraft.ronWeapons, parsedPublic.ronWeapons, parsedBackup.ronWeapons]),
        pubgMaps: mergeCollectionsByLatest([parsedDraft.pubgMaps, parsedPublic.pubgMaps, parsedBackup.pubgMaps]),
        pubgWeapons: mergeCollectionsByLatest([parsedDraft.pubgWeapons, parsedPublic.pubgWeapons, parsedBackup.pubgWeapons]),
        pubgVehicles: mergeCollectionsByLatest([parsedDraft.pubgVehicles, parsedPublic.pubgVehicles, parsedBackup.pubgVehicles])
      };
    } catch (_) {}

    const now = Date.now();
    const resolvedRonMaps = newMaps !== undefined ? newMaps : (customRonMaps.length > 0 ? customRonMaps : fallback.ronMaps);
    const resolvedRonWeapons = newWeapons !== undefined ? newWeapons : (customRonWeapons.length > 0 ? customRonWeapons : fallback.ronWeapons);
    const resolvedPubgMaps = newPubgMaps !== undefined ? newPubgMaps : (customPubgMaps.length > 0 ? customPubgMaps : fallback.pubgMaps);
    const resolvedPubgWeapons = newPubgWeapons !== undefined ? newPubgWeapons : (customPubgWeapons.length > 0 ? customPubgWeapons : fallback.pubgWeapons);
    const resolvedPubgVehicles = newPubgVehicles !== undefined ? newPubgVehicles : (customPubgVehicles.length > 0 ? customPubgVehicles : fallback.pubgVehicles);

    const normalizeWithChangeBump = (arr: any[], prefix: string) =>
      deduplicateById(
        arr.map((item: any) => {
          if (!item?.id) return item;
          const fp = getCatalogItemFingerprint(item);
          const changed = lastSyncedCatalogFingerprintsRef.current[`${prefix}_${item.id}`] !== fp;
          return { ...item, updatedAt: changed ? now : (item.updatedAt || now) };
        })
      );

    const dedupedMaps = normalizeWithChangeBump(resolvedRonMaps, 'map');
    const dedupedWeapons = normalizeWithChangeBump(resolvedRonWeapons, 'wep');
    const dedupedPubgMaps = normalizeWithChangeBump(resolvedPubgMaps, 'map');
    const dedupedPubgWeapons = normalizeWithChangeBump(resolvedPubgWeapons, 'wep');
    const dedupedPubgVehicles = normalizeWithChangeBump(resolvedPubgVehicles, 'veh');

    setCustomRonMaps(dedupedMaps);
    setCustomRonWeapons(dedupedWeapons);
    setCustomPubgMaps(dedupedPubgMaps);
    setCustomPubgWeapons(dedupedPubgWeapons);
    setCustomPubgVehicles(dedupedPubgVehicles);

    const nextMapIds = new Set<string>([...dedupedMaps, ...dedupedPubgMaps].map((m: any) => m?.id).filter(Boolean));
    const nextWeaponIds = new Set<string>([...dedupedWeapons, ...dedupedPubgWeapons].map((w: any) => w?.id).filter(Boolean));
    const nextVehicleIds = new Set<string>(dedupedPubgVehicles.map((v: any) => v?.id).filter(Boolean));

    // Delete removed documents from Cloud & local overrides
    if (newMaps !== undefined || newPubgMaps !== undefined) {
      prevCatalogIdsRef.current.maps.forEach((oldId) => {
        if (!nextMapIds.has(oldId)) {
          try {
            appStorage.removeItem(`MAP_OVERRIDE_${oldId}`);
            appStorage.removeItem(`INTACTICS_MAP_DATA_${oldId}`);
          } catch (_) {}
          delete lastSyncedCatalogFingerprintsRef.current[`map_${oldId}`];
          deleteMapFromCloud(oldId).catch(reportCloudError);
        }
      });
    }
    if (newWeapons !== undefined || newPubgWeapons !== undefined) {
      prevCatalogIdsRef.current.weapons.forEach((oldId) => {
        if (!nextWeaponIds.has(oldId)) {
          delete lastSyncedCatalogFingerprintsRef.current[`wep_${oldId}`];
          deleteWeaponFromCloud(oldId).catch(reportCloudError);
        }
      });
    }
    if (newPubgVehicles !== undefined) {
      prevCatalogIdsRef.current.vehicles.forEach((oldId) => {
        if (!nextVehicleIds.has(oldId)) {
          delete lastSyncedCatalogFingerprintsRef.current[`veh_${oldId}`];
          deleteVehicleFromCloud(oldId).catch(reportCloudError);
        }
      });
    }

    // Sync each individual map override to MAP_OVERRIDE_ & INTACTICS_MAP_DATA_
    try {
      dedupedMaps.forEach((m: any) => {
        if (m && m.id) {
          const s = JSON.stringify(m);
          appStorage.setItem(`MAP_OVERRIDE_${m.id}`, s);
          appStorage.setItem(`INTACTICS_MAP_DATA_${m.id}`, s);
        }
      });
      dedupedPubgMaps.forEach((m: any) => {
        if (m && m.id) {
          const s = JSON.stringify(m);
          appStorage.setItem(`MAP_OVERRIDE_${m.id}`, s);
          appStorage.setItem(`INTACTICS_MAP_DATA_${m.id}`, s);
        }
      });
    } catch (_) {}

    const payload = {
      ronMaps: dedupedMaps,
      ronWeapons: dedupedWeapons,
      pubgMaps: dedupedPubgMaps,
      pubgWeapons: dedupedPubgWeapons,
      pubgVehicles: dedupedPubgVehicles,
      updatedAt: now
    };
    const jsonStr = JSON.stringify(payload);

    try {
      appStorage.setItem('INTACTICS_SUPERADMIN_DRAFT', jsonStr);
      appStorage.setItem('INTACTICS_PUBLIC_PUBLISHED', jsonStr);
      appStorage.setItem('INTACTICS_CUSTOM_COLLECTIONS_BACKUP', jsonStr);
      appStorage.setItem('INTACTICS_CUSTOM_COLLECTIONS_TIME', String(now));
      window.dispatchEvent(new Event('storage'));
    } catch (_) {}

    // Upsert changed maps/weapons/vehicles to global Firestore collections
    [...dedupedMaps, ...dedupedPubgMaps].forEach((m: any) => {
      if (!m?.id) return;
      const fp = getCatalogItemFingerprint(m);
      if (lastSyncedCatalogFingerprintsRef.current[`map_${m.id}`] !== fp) {
        lastSyncedCatalogFingerprintsRef.current[`map_${m.id}`] = fp;
        saveMapToCloud(m).catch(reportCloudError);
      }
    });
    [...dedupedWeapons, ...dedupedPubgWeapons].forEach((w: any) => {
      if (!w?.id) return;
      const fp = getCatalogItemFingerprint(w);
      if (lastSyncedCatalogFingerprintsRef.current[`wep_${w.id}`] !== fp) {
        lastSyncedCatalogFingerprintsRef.current[`wep_${w.id}`] = fp;
        saveWeaponToCloud(w).catch(reportCloudError);
      }
    });
    dedupedPubgVehicles.forEach((v: any) => {
      if (!v?.id) return;
      const fp = getCatalogItemFingerprint(v);
      if (lastSyncedCatalogFingerprintsRef.current[`veh_${v.id}`] !== fp) {
        lastSyncedCatalogFingerprintsRef.current[`veh_${v.id}`] = fp;
        saveVehicleToCloud(v).catch(reportCloudError);
      }
    });

    prevCatalogIdsRef.current = {
      maps: nextMapIds,
      weapons: nextWeaponIds,
      vehicles: nextVehicleIds,
    };
  };

  const DEFAULT_PUBG_CELLARS_AND_PLACES: Record<string, any[]> = {
    pubg_erangel: [
      { id: 'erangel_c_1', type: 'large_place', name: 'Pochinki', desc: 'Centrally located. Highly contested urban battleground with dense loot.', floor: 0, x: 44, y: 49, icon: 'pin', color: 'bg-green-600' },
      { id: 'erangel_c_2', type: 'large_place', name: 'School & Apartments', desc: 'Extremely high-risk. Constant hot drop firefights immediately after touchdown.', floor: 0, x: 52, y: 40, icon: 'pin', color: 'bg-green-600' },
      { id: 'erangel_c_3', type: 'large_place', name: 'Military Base', desc: 'Southern island with premier military loot, but perilous bridge chokeholds.', floor: 0, x: 55, y: 79, icon: 'pin', color: 'bg-green-600' },
      { id: 'erangel_k_1', type: 'secret_cellar', name: 'Secret Cellar Stalber', desc: 'Locked cellar beneath a wooden cabin north of Stalber. Requires Erangel secret cellar key.', floor: 0, x: 70, y: 13, icon: 'search', color: 'bg-orange-500' },
      { id: 'erangel_k_2', type: 'secret_cellar', name: 'Secret Cellar Kameshki', desc: 'Secret flush underground bunker hatch holding high-value military gear.', floor: 0, x: 81, y: 13, icon: 'search', color: 'bg-orange-500' },
      { id: 'erangel_k_3', type: 'secret_cellar', name: 'Secret Cellar Mylta', desc: 'Subterranean vault rooms beneath the blue residence in Mylta.', floor: 0, x: 75, y: 56, icon: 'search', color: 'bg-orange-500' }
    ],
    pubg_miramar: [
      { id: 'miramar_c_1', type: 'large_place', name: 'Pecado', desc: 'Central boxing arena and apartments attracting combat squads.', floor: 0, x: 45, y: 52, icon: 'pin', color: 'bg-green-600' },
      { id: 'miramar_c_2', type: 'large_place', name: 'El Pozo', desc: 'Expansive industrial compounds and cement processing factories in the west.', floor: 0, x: 21, y: 34, icon: 'pin', color: 'bg-green-600' },
      { id: 'miramar_c_3', type: 'large_place', name: 'Los Leones', desc: 'The largest metropolis across Miramar. Filled with tall tower cranes and unfinished ruins.', floor: 0, x: 58, y: 65, icon: 'pin', color: 'bg-green-600' },
      { id: 'miramar_k_1', type: 'secret_cellar', name: 'Mine Alcantara', desc: 'Secret vault room deep inside the abandoned mining tunnels.', floor: 0, x: 10, y: 25, icon: 'search', color: 'bg-orange-500' },
      { id: 'miramar_k_2', type: 'secret_cellar', name: 'Oasis Vault', desc: 'Submerged cave system by the northern oasis pond.', floor: 0, x: 46, y: 10, icon: 'search', color: 'bg-orange-500' }
    ],
    pubg_sanhok: [
      { id: 'sanhok_c_1', type: 'large_place', name: 'Bootcamp', desc: 'The hottest combat drop zone. Survival rate below 10%.', floor: 0, x: 48, y: 48, icon: 'pin', color: 'bg-green-600' },
      { id: 'sanhok_c_2', type: 'large_place', name: 'Paradise Resort', desc: 'Extensive pavilions and luxury corridors packed with high-tier primary weapons.', floor: 0, x: 61, y: 33, icon: 'pin', color: 'bg-green-600' },
      { id: 'sanhok_k_1', type: 'secret_cellar', name: 'Temple Cavern', desc: 'Sunken temple structure hidden in dense jungle concealing buried cache crates.', floor: 0, x: 65, y: 76, icon: 'search', color: 'bg-orange-500' }
    ]
  };

  const allRonMapsRaw = deduplicateById(mergeWithCustomOverrides(RON_MAPS, customRonMaps)).filter(m => !deletedBaseMapIds.includes(m.id)).map(arrangePlans);
  const allRonMaps = allRonMapsRaw.map(m => {
    if ((!m.mapObjectivesDetails || m.mapObjectivesDetails.length === 0) && !m.blueprints?.[0]?.url?.startsWith('data:image/svg')) {
      const defaultObjs = (m.objectives && m.objectives.length > 0 ? m.objectives : ['Bring Order to Chaos', 'Rescue Civilians', 'Neutralize Suspects']).map((objText: string, oIdx: number) => ({
        id: `ron_obj_${m.id}_${oIdx}`,
        type: oIdx === 0 ? 'main' : 'soft',
        name: objText,
        desc: `Mission Objective: ${objText}`,
        floor: 0,
        x: 35 + ((oIdx * 20) % 50),
        y: 30 + ((oIdx * 18) % 50),
        icon: oIdx === 0 ? 'target' : 'search',
        color: oIdx === 0 ? 'bg-red-650' : 'bg-purple-600'
      }));
      return {
        ...m,
        mapObjectivesDetails: defaultObjs
      };
    }
    return m;
  });
  const allRonWeapons = deduplicateById(mergeWithCustomOverrides(RON_WEAPONS, customRonWeapons)).filter(w => !deletedBaseWeaponIds.includes(w.id));
  const allPubgMapsRaw = deduplicateById(mergeWithCustomOverrides(PUBG_MAPS, customPubgMaps)).filter(m => !deletedBaseMapIds.includes(m.id));
  const allPubgMaps = allPubgMapsRaw.map(m => {
    if (!m.mapObjectivesDetails || m.mapObjectivesDetails.length === 0) {
      return {
        ...m,
        mapObjectivesDetails: DEFAULT_PUBG_CELLARS_AND_PLACES[m.id] || []
      };
    }
    return m;
  });
  const allPubgWeapons = deduplicateById(mergeWithCustomOverrides(PUBG_WEAPONS, customPubgWeapons)).filter(w => !deletedBaseWeaponIds.includes(w.id));
  const allPubgVehicles = deduplicateById(mergeWithCustomOverrides(PUBG_VEHICLES, customPubgVehicles)).filter(v => !deletedBaseWeaponIds.includes(v.id));

  const handleUpdateMap = (updatedMap: any) => {
    let storedUsername = '';
    let storedEmail = '';
    try {
      const savedUser = appStorage.getItem('INTACTICS_LOGGED_IN_USER');
      if (savedUser) {
        const parsed = JSON.parse(savedUser);
        storedUsername = parsed.username || '';
        storedEmail = parsed.email || '';
      }
    } catch (_) {}
    const isSuper = Boolean(
      isSuperadminUser ||
      (currentUser?.username?.toLowerCase() === 'superadminfortac') ||
      (currentUser?.username?.toLowerCase() === 'franzmichaelb') ||
      (currentUser?.username?.toLowerCase() === 'admin') ||
      (currentUser?.role === 'admin') ||
      (currentUser?.isAdmin) ||
      (dbUser?.email?.toLowerCase() === 'franzmichaelb@gmail.com') ||
      (dbUser?.email?.toLowerCase().startsWith('superadminfortac')) ||
      (dbUser?.role === 'admin') ||
      (dbUser?.isAdmin) ||
      (storedUsername.toLowerCase() === 'superadminfortac') ||
      (storedUsername.toLowerCase() === 'franzmichaelb') ||
      (storedUsername.toLowerCase() === 'admin') ||
      (storedEmail.toLowerCase() === 'franzmichaelb@gmail.com') ||
      (appStorage.getItem('INTACTICS_ADMIN_MODE') === 'true')
    );
    if (!isSuper) {
      console.warn("Only superadmin accounts can edit mission objectives, maps or blueprints.");
      return;
    }

    // Immediately persist individual map override directly to dedicated keys
    const now = Date.now();
    const mapWithTime = { ...updatedMap, updatedAt: now };

    try {
      const mapStr = JSON.stringify(mapWithTime);
      appStorage.setItem(`MAP_OVERRIDE_${mapWithTime.id}`, mapStr);
      appStorage.setItem(`INTACTICS_MAP_DATA_${mapWithTime.id}`, mapStr);
    } catch (_) {}

    if (mapWithTime.game === 'pubg') {
      const exists = customPubgMaps.some(m => m.id === mapWithTime.id);
      const nextCustomsPubg = exists
        ? customPubgMaps.map(m => m.id === mapWithTime.id ? mapWithTime : m)
        : [...customPubgMaps, mapWithTime];
      saveCustomData(customRonMaps, customRonWeapons, nextCustomsPubg, customPubgWeapons, customPubgVehicles);
      if (selectedMap && selectedMap.id === mapWithTime.id) {
        setSelectedMap(mapWithTime);
      }
      if (lastSelectedPubgMap && lastSelectedPubgMap.id === mapWithTime.id) {
        setLastSelectedPubgMap(mapWithTime);
      }
      return;
    }
    const existsRon = customRonMaps.some(m => m.id === mapWithTime.id);
    const nextCustoms = existsRon
      ? customRonMaps.map(m => m.id === mapWithTime.id ? mapWithTime : m)
      : [...customRonMaps, mapWithTime];
    saveCustomData(nextCustoms, customRonWeapons, customPubgMaps, customPubgWeapons, customPubgVehicles);
    if (selectedMap && selectedMap.id === mapWithTime.id) {
      setSelectedMap(mapWithTime);
    }
    if (lastSelectedRonMap && lastSelectedRonMap.id === mapWithTime.id) {
      setLastSelectedRonMap(mapWithTime);
    }
  };

  const createMap = () => {
    const base = { screenshots: [], image: '' };
    setMapEditor({
      isNew: true,
      tab: 'text',
      map: activeTab === 'pubg'
        ? { ...base, id: `pubg_custom_${Date.now()}`, game: 'pubg', name: '', size: '8x8 km', info: '', secrets: '', locations: '', blueprints: [] }
        : {
            ...base,
            id: `map_custom_${Date.now()}`,
            game: 'ron',
            name: '',
            codename: '',
            dlc: activeDlc,
            objectives: ['Secure the area', 'Evacuate civilians', 'Apprehend suspects'],
            poi: { civilians: [], suspects: [] },
            entryPoints: [],
            mapObjectivesDetails: [],
            audioLogs: []
          }
    });
  };

  const deleteMap = (map: any) => {
    // The id also goes on the hidden list, so neither the built-in version nor an old local copy comes back.
    if (map.game === 'pubg') {
      saveCustomData(customRonMaps, customRonWeapons, customPubgMaps.filter(m => m.id !== map.id), customPubgWeapons, customPubgVehicles);
    } else {
      saveCustomData(customRonMaps.filter(m => m.id !== map.id), customRonWeapons, customPubgMaps);
    }
    saveDeletedBaseMaps([...new Set([...deletedBaseMapIds, map.id])]);
    setMapDeleteTarget(null);
    if (selectedMap?.id === map.id) setSelectedMap(null);
    showTacticalToast(language === 'de' ? `„${map.name}“ gelöscht.` : `"${map.name}" deleted.`, 'success');
  };

  const saveEditedMap = (map: any) => {
    handleUpdateMap(map);
    setMapEditor(null);
    showSavedToast(map.name);
  };

  // Synchronize selectedMap with custom overrides when collections update
  useEffect(() => {
    if (selectedMap) {
      const currentList = selectedMap.game === 'pubg' ? allPubgMaps : allRonMaps;
      const found = currentList.find(m => m.id === selectedMap.id);
      if (found && JSON.stringify(found) !== JSON.stringify(selectedMap)) {
        setSelectedMap(found);
      }
    }
  }, [customRonMaps, customPubgMaps]);

  const moveDlc = (index: number, direction: 'left' | 'right') => {
    const nextIndex = direction === 'left' ? index - 1 : index + 1;
    if (nextIndex < 0 || nextIndex >= dlcs.length) return;
    const updated = [...dlcs];
    const temp = updated[index];
    updated[index] = updated[nextIndex];
    updated[nextIndex] = temp;
    setDlcs(updated);
    try {
      appStorage.setItem('INTACTICS_DLCS_V3', JSON.stringify(updated));
    } catch (_) {}
    saveCatalogConfigToCloud({ dlcs: updated }).catch(reportCloudError);
  };

  const deleteDlc = (dlcId: string) => {
    const updated = dlcs.filter(d => d.id !== dlcId);
    setDlcs(updated);
    try {
      appStorage.setItem('INTACTICS_DLCS_V3', JSON.stringify(updated));
    } catch (_) {}
    saveCatalogConfigToCloud({ dlcs: updated }).catch(reportCloudError);
    if (activeDlc === dlcId) {
      setActiveDlc(updated[0]?.id || 'base');
    }
  };

  const addDlc = (label: string) => {
    const trimmed = label.trim();
    if (!trimmed) return;
    const uppercaseLabel = trimmed.toUpperCase();
    const id = uppercaseLabel.toLowerCase().replace(/[^a-z0-9]/g, '_');
    if (dlcs.some(d => d.id === id)) {
      return;
    }
    const updated = [...dlcs, { id, label: uppercaseLabel }];
    setDlcs(updated);
    try {
      appStorage.setItem('INTACTICS_DLCS_V3', JSON.stringify(updated));
    } catch (_) {}
    saveCatalogConfigToCloud({ dlcs: updated }).catch(reportCloudError);
    setActiveDlc(id);
  };

  // Firebase Data States
  const [userAttachments, setUserAttachments] = useState<any>({});
  const [userMapLoadouts, setUserMapLoadouts] = useState<any>({});
  const [userObjectives, setUserObjectives] = useState<any>({});
  const [userBlueprints, setUserBlueprints] = useState<any>({});
  const [sharedTacConfig, setSharedTacConfig] = useState<{
    initialFloor?: number;
    initialPlan?: string;
    initialTeam?: string;
    initialEntryPointId?: string;
    mapId?: string;
    sharedPlan?: any;
  } | null>(null);
  /** A shared link belongs to one map; the other maps must not open with its plan. */
  const getSharedPlanProps = (mapId: string) => (sharedTacConfig?.mapId === mapId ? sharedTacConfig : {});

  // Customizable Plate/Armor States
  const [armorOptions, setArmorOptions] = useState<any[]>(() => {
    try {
      return withBuiltIns(JSON.parse(appStorage.getItem('INTACTICS_CUSTOM_ARMOR') || '[]'), RON_ARMOR_OPTIONS);
    } catch {
      return RON_ARMOR_OPTIONS;
    }
  });

  // Customizable Utilities States
  const [utilitiesOptions, setUtilitiesOptions] = useState<any[]>(() => {
    try {
      return withBuiltIns(JSON.parse(appStorage.getItem('INTACTICS_CUSTOM_UTILITIES') || '[]'), RON_UTILITIES);
    } catch {
      return RON_UTILITIES;
    }
  });

  const [globalStandardLoadout, setGlobalStandardLoadout] = useState<any>(DEFAULT_STANDARD_LOADOUT);

  const [headwearOptions, setHeadwearOptions] = useState<any[]>(() => {
    try {
      return withBuiltIns(JSON.parse(appStorage.getItem('INTACTICS_CUSTOM_HEADWEAR') || '[]'), RON_HEADWEAR_OPTIONS);
    } catch {
      return RON_HEADWEAR_OPTIONS;
    }
  });

  // Customizable Attachments States
  const [customAttachments, setCustomAttachments] = useState<any[]>(() => {
    const saved = appStorage.getItem('INTACTICS_CUSTOM_ATTACHMENTS');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return [];
  });

  const saveArmorOptions = (newOptions: any[]) => {
    setArmorOptions(newOptions);
    try {
      appStorage.setItem('INTACTICS_CUSTOM_ARMOR', JSON.stringify(newOptions));
    } catch (_) {}
    saveLoadoutOptionsToCloud({ armorOptions: newOptions }).catch(reportCloudError);
  };

  const saveUtilitiesOptions = (newOptions: any[]) => {
    setUtilitiesOptions(newOptions);
    try {
      appStorage.setItem('INTACTICS_CUSTOM_UTILITIES', JSON.stringify(newOptions));
    } catch (_) {}
    saveLoadoutOptionsToCloud({ utilitiesOptions: newOptions }).catch(reportCloudError);
  };

  const saveHeadwearOptions = (newOptions: any[]) => {
    setHeadwearOptions(newOptions);
    try {
      appStorage.setItem('INTACTICS_CUSTOM_HEADWEAR', JSON.stringify(newOptions));
    } catch (_) {}
    saveLoadoutOptionsToCloud({ headwearOptions: newOptions }).catch(reportCloudError);
  };

  const saveAttachments = (attachments: any[]) => {
    setCustomAttachments(attachments);
    appStorage.setItem('INTACTICS_CUSTOM_ATTACHMENTS', JSON.stringify(attachments));
  };

  /** Takes deleted gear out of the saved loadout, so that it does not point to something that is gone. */
  const removeFromStandardLoadout = (kind: ItemKind, id: string) => {
    const current = globalStandardLoadout || {};
    let next = current;
    if (kind === 'armor' && current.armor === id) next = { ...current, armor: 'light' };
    if (kind === 'headwear' && current.headwear?.includes(id)) next = { ...current, headwear: current.headwear.filter((entry: string) => entry !== id) };
    if (kind === 'utility') {
      const { [id]: device, ...devices } = current.devices || {};
      const { [id]: throwable, ...throwables } = current.throwables || {};
      const isLongTactical = current.longTactical === id;
      if (device !== undefined || throwable !== undefined || isLongTactical) {
        next = { ...current, devices, throwables, longTactical: isLongTactical ? 'util_mirror' : current.longTactical };
      }
    }
    if (next === current) return;
    setGlobalStandardLoadout(next);
    appStorage.setItem('INTACTICS_GUEST_LOADOUT', JSON.stringify(next));
    if (isVerifiedOwnerSession(dbUser?.uid)) {
      setDoc(doc(db, 'artifacts', appId, 'users', dbUser.uid, 'globalLoadouts', 'standard'), next).catch(console.error);
    }
  };

  const [isBackupOpen, setIsBackupOpen] = useState(false);
  const [itemEditor, setItemEditor] = useState<{ kind: ItemKind; item: any; tab?: ItemEditorTab; isNew?: boolean } | null>(null);
  const openItemEditor = (kind: ItemKind, item: any, tab?: ItemEditorTab) => setItemEditor({ kind, item, tab });

  const createItem = (kind: ItemKind, preset: any = {}) => {
    const now = Date.now();
    const blank: Record<ItemKind, any> = {
      'ron-weapon': { id: `wcustom_${now}`, game: 'ron', category: 'primary', type: 'Assault Rifle', caliber: '', capacity: '', tactical: '' },
      'pubg-weapon': { id: `pubg_wep_${now}`, game: 'pubg', category: 'primary', pubgCategory: 'AR', type: 'Assault Rifle', caliber: '', capacity: '', tactical: '', maps: ['Erangel'], skins: [] },
      vehicle: { id: `pubg_veh_${now}`, game: 'pubg', type: 'Land Vehicle', speed: '', capacity: '', tactical: '', maps: ['Erangel'], images: [] },
      armor: { id: `custom_arm_${now}`, slots: 11, images: [], skins: [] },
      headwear: { id: `custom_hw_${now}`, type: 'helmet', images: [], skins: [] },
      utility: { id: `custom_ut_${now}`, category: 'Throwable', slotType: 'throwable' },
      attachment: { id: `custom_att_${now}` },
      'ron-locker': { id: `custom_${now}`, category: 'Shirts', categoryKey: 'shirts', unlockType: 'default', unlockedBy: 'Default', description: '' },
      'pubg-locker': { id: `pubg_custom_${now}`, category: 'Helmets (Lvl 1-3)', categoryGroup: 'equip', categoryKey: 'helmet', rarity: 'Epic', unlockType: 'default', unlockedBy: 'Default Inventory', description: '', pubgItemsUrl: 'https://pubgitems.info/' },
    };
    setItemEditor({ kind, isNew: true, tab: kind === 'attachment' ? 'picture' : 'data', item: { name: '', image: '', ...blank[kind], ...preset } });
  };

  const reportCloudError = (error: any) => {
    console.error(error);
    showTacticalToast(language === 'de'
      ? 'Hier gespeichert, aber die Cloud hat die Änderung abgelehnt.'
      : 'Saved here, but the cloud rejected the change.', 'error');
  };

  const showSavedToast = (name: string) => {
    const saved = language === 'de' ? `„${name}“ gespeichert.` : `"${name}" saved.`;
    showTacticalToast(isQuickAdminWriteReady()
      ? saved
      : `${saved} ${language === 'de' ? 'Nur in diesem Browser. Mit Google-Anmeldung sehen es alle.' : 'Only in this browser. Sign in with Google to show it to everyone.'}`, 'success');
  };

  const upsert = (list: any[], item: any) => (list.some(entry => entry.id === item.id) ? list.map(entry => (entry.id === item.id ? item : entry)) : [...list, item]);

  const saveItem = (kind: ItemKind, edited: any) => {
    const item = { ...edited, updatedAt: Date.now() };
    switch (kind) {
      case 'ron-weapon':
        saveCustomData(customRonMaps, upsert(customRonWeapons, item));
        break;
      case 'pubg-weapon':
        saveCustomData(customRonMaps, customRonWeapons, customPubgMaps, upsert(customPubgWeapons, item), customPubgVehicles);
        break;
      case 'vehicle':
        saveCustomData(customRonMaps, customRonWeapons, customPubgMaps, customPubgWeapons, upsert(customPubgVehicles, item));
        break;
      case 'armor':
        saveArmorOptions(upsert(armorOptions, edited));
        break;
      case 'headwear':
        saveHeadwearOptions(upsert(headwearOptions, edited));
        break;
      case 'utility':
        saveUtilitiesOptions(upsert(utilitiesOptions, edited));
        break;
      case 'attachment':
        saveAttachments(upsert(customAttachments, edited));
        saveAttachmentToCloud(edited).catch(reportCloudError);
        break;
      case 'ron-locker':
        saveLockerItem(RON_LOCKER_KEY, edited);
        saveRonLockerItemToCloud(edited).catch(reportCloudError);
        break;
      case 'pubg-locker':
        saveLockerItem(PUBG_LOCKER_KEY, edited);
        savePubgLockerItemToCloud(edited).catch(reportCloudError);
        break;
    }
    // Lockers read the saved list again on this event.
    window.dispatchEvent(new Event('storage'));
    logSuperadminAction('Saved', edited.name, kind, 'database_edit');
  };

  const saveEditedItem = (edited: any) => {
    const kind = itemEditor!.kind;
    saveItem(kind, edited);
    if (selectedWeapon?.id === edited.id) setSelectedWeapon(edited);
    if (selectedVehicle?.id === edited.id) setSelectedVehicle(edited);
    if (activeSkinModal.item?.id === edited.id) {
      setActiveSkinModal((prev: any) => ({ ...prev, item: kind === 'armor' ? { ...edited, skins: getAllCombinedArmorSkins(edited) } : edited }));
    }
    setItemEditor(null);
    showSavedToast(edited.name);
  };

  const deleteItem = async (kind: ItemKind, item: any) => {
    const isBuiltIn = BUILT_IN_ITEMS[kind].some((entry: any) => entry.id === item.id);
    const isConfirmed = await requestTacticalConfirm({
      title: language === 'de' ? `„${item.name}“ löschen?` : `Delete "${item.name}"?`,
      message: isBuiltIn
        ? (language === 'de' ? 'Der Eintrag wird ausgeblendet. Du kannst ihn unter „Sicherung“ zurückholen.' : 'The entry gets hidden. You can bring it back under "Backup".')
        : (language === 'de' ? 'Selbst angelegte Einträge sind danach weg, außer du hast eine Sicherung.' : 'Entries you created are gone afterwards, unless you have a backup.'),
      variant: 'danger',
      confirmLabel: language === 'de' ? 'Löschen' : 'Delete',
      cancelLabel: language === 'de' ? 'Abbrechen' : 'Cancel',
    });
    if (!isConfirmed) return;

    const without = (list: any[]) => list.filter(entry => entry.id !== item.id);
    // Hidden first, so that the lists read below already leave the entry out.
    if (isBuiltIn) saveDeletedBaseWeapons([...new Set([...deletedBaseWeaponIds, item.id])]);
    switch (kind) {
      case 'ron-weapon':
        saveCustomData(customRonMaps, without(customRonWeapons));
        break;
      case 'pubg-weapon':
        saveCustomData(customRonMaps, customRonWeapons, customPubgMaps, without(customPubgWeapons), customPubgVehicles);
        break;
      case 'vehicle':
        saveCustomData(customRonMaps, customRonWeapons, customPubgMaps, customPubgWeapons, without(customPubgVehicles));
        break;
      case 'armor':
        saveArmorOptions(without(armorOptions));
        break;
      case 'headwear':
        saveHeadwearOptions(without(headwearOptions));
        break;
      case 'utility':
        saveUtilitiesOptions(without(utilitiesOptions));
        break;
      case 'attachment':
        saveAttachments(without(customAttachments));
        deleteAttachmentFromCloud(item.id).catch(reportCloudError);
        break;
      case 'ron-locker':
        removeLockerItem(RON_LOCKER_KEY, item.id);
        deleteRonLockerItemFromCloud(item.id).catch(reportCloudError);
        break;
      case 'pubg-locker':
        removeLockerItem(PUBG_LOCKER_KEY, item.id);
        deletePubgLockerItemFromCloud(item.id).catch(reportCloudError);
        break;
    }
    window.dispatchEvent(new Event('storage'));
    removeFromStandardLoadout(kind, item.id);
    if (selectedWeapon?.id === item.id) setSelectedWeapon(null);
    if (selectedVehicle?.id === item.id) setSelectedVehicle(null);
    if (activeSkinModal.item?.id === item.id) setActiveSkinModal({ isOpen: false, item: null, type: null });
    setItemEditor(null);
    logSuperadminAction('Deleted', item.name, kind, 'database_edit');
    showTacticalToast(language === 'de' ? `„${item.name}“ gelöscht.` : `"${item.name}" deleted.`, 'success');
  };

  // Tell the person right away when the browser cannot store something.
  useEffect(() => {
    const warn = (de: string, en: string) => showTacticalToast(language === 'de' ? de : en, 'error');
    onStorageError(() => warn('Der Browser konnte die letzte Änderung nicht speichern. Lade jetzt eine Sicherung herunter.', 'The browser could not store the last change. Download a backup now.'));
    if (getStorageInfo().lostDatabase) warn('Dein Speicher war nicht erreichbar, du siehst einen alten Stand. Lade die Seite neu, bevor du etwas änderst.', 'Your storage was not reachable, you see an old version. Reload before you change anything.');
  }, [language]);

  useEffect(() => {
    if (isEditMode) keepStorage();
  }, [isEditMode]);

  // Skins imported by earlier versions were stored where the arsenal never looked. Move them over once.
  useEffect(() => {
    let old: any = {};
    try {
      old = JSON.parse(appStorage.getItem('INTACTICS_CUSTOM_DATA_V1') || '{}');
    } catch {
      return;
    }
    if (!isSuperadminUser || !old.customPubgWeapons?.length) return;
    let weapons = customPubgWeapons;
    for (const weapon of old.customPubgWeapons) {
      const current = allPubgWeapons.find(entry => entry.id === weapon.id);
      const known = new Set((current?.skins || []).map((skin: any) => skin.id));
      const missing = (weapon.skins || []).filter((skin: any) => /^skin_(scan|imported)_/.test(skin.id) && !known.has(skin.id));
      if (current && missing.length) weapons = upsert(weapons, { ...current, skins: [...(current.skins || []), ...missing], updatedAt: Date.now() });
    }
    if (weapons !== customPubgWeapons) saveCustomData(customRonMaps, customRonWeapons, customPubgMaps, weapons, customPubgVehicles);
    appStorage.setItem('INTACTICS_CUSTOM_DATA_V1', JSON.stringify({ ...old, customPubgWeapons: [] }));
  }, [isSuperadminUser]);

  const restoreHiddenItem = (item: any) => {
    if (deletedBaseMapIds.includes(item.id)) saveDeletedBaseMaps(deletedBaseMapIds.filter(id => id !== item.id));
    if (deletedBaseWeaponIds.includes(item.id)) saveDeletedBaseWeapons(deletedBaseWeaponIds.filter(id => id !== item.id));
    if (RON_ARMOR_OPTIONS.includes(item)) saveArmorOptions(withBuiltIns(armorOptions, RON_ARMOR_OPTIONS));
    if (RON_HEADWEAR_OPTIONS.includes(item)) saveHeadwearOptions(withBuiltIns(headwearOptions, RON_HEADWEAR_OPTIONS));
    if (RON_UTILITIES.includes(item)) saveUtilitiesOptions(withBuiltIns(utilitiesOptions, RON_UTILITIES));
    window.dispatchEvent(new Event('storage'));
  };

  /** Puts an imported skin on its weapon and equips it. */
  const addPubgWeaponSkin = (weapon: any, skin: any) => {
    const current = allPubgWeapons.find(entry => entry.id === weapon.id) || weapon;
    const updated = { ...current, skins: [...(current.skins || []), skin] };
    saveItem('pubg-weapon', updated);
    handleEquipPubgWeaponSkin(weapon.id, skin.id);
    if (selectedWeapon?.id === weapon.id) {
      setSelectedWeapon(updated);
      setSelectedWeaponActiveSkinId(skin.id);
    }
    return updated;
  };

  /** All skins of all plates, with those of the opened plate first. */
  const getAllCombinedArmorSkins = (armor?: any) => {
    const skinMap = new Map<string, any>((armor?.skins || []).map((skin: any) => [skin.id, skin]));
    const baseList = [
      { id: 'lspd_black', name: 'LSPD Black', image: 'https://readyornot.wiki.gg/images/Light_Armor_Vest.png' },
      { id: 'swat99', name: 'SWAT 99 HRM', image: 'https://readyornot.wiki.gg/images/thumb/Vest_swat99_vest_01_1024.png/120px-Vest_swat99_vest_01_1024.png?22ea55' },
      { id: 'ranger_green', name: 'Ranger Green', image: 'https://readyornot.wiki.gg/images/Light_Armor_Vest.png' },
      { id: 'multicam', name: 'MultiCam Standard', image: 'https://readyornot.wiki.gg/images/Heavy_Armor_Vest.png' },
      { id: 'phantasm', name: 'Phantasm LS-911', image: 'https://readyornot.wiki.gg/images/thumb/Vest_ATLAS_LS911_BLK_1024.png/120px-Vest_ATLAS_LS911_BLK_1024.png?84daee' },
      { id: 'dynamic', name: 'Dynamic Carrier', image: 'https://readyornot.wiki.gg/images/thumb/Vest_rr_dpm_1024.png/120px-Vest_rr_dpm_1024.png?2ca47e' },
      { id: 'bdrtac', name: 'BDRTAC Carrier', image: 'https://readyornot.wiki.gg/images/thumb/Vest_bdrtac_1024.png/120px-Vest_bdrtac_1024.png?4a29a0' },
      { id: 'fib', name: 'FIB HRT', image: 'https://readyornot.wiki.gg/images/Heavy_Armor_Vest.png' },
      { id: 'artemis', name: 'Artemis Heavy', image: 'https://readyornot.wiki.gg/images/thumb/Dlc04_vest_Artemis_BLK_1024.png/120px-Dlc04_vest_Artemis_BLK_1024.png?22792c' },
      { id: 'detective', name: 'Detective Slick', image: 'https://readyornot.wiki.gg/images/No_Armor_Vest.png' },
      { id: 'jnto', name: 'JNTO Trickster', image: 'https://readyornot.wiki.gg/images/thumb/Vest_marshal_slick_1024.png/120px-Vest_marshal_slick_1024.png?3636e0' },
      { id: 'sly_lvv', name: 'SLY Low Visibility', image: 'https://readyornot.wiki.gg/images/thumb/Vest_dlc01_LVV_bk_1024.png/120px-Vest_dlc01_LVV_bk_1024.png?baeeae' },
      { id: 'cop', name: 'Beat Cop Classic', image: 'https://readyornot.wiki.gg/images/No_Armor_Vest.png' }
    ];
    baseList.forEach(s => { if (!skinMap.has(s.id)) skinMap.set(s.id, s); });

    armorOptions.forEach(a => {
      (a.skins || []).forEach((sk: any) => {
        if (!skinMap.has(sk.id)) skinMap.set(sk.id, sk);
      });
    });

    RON_ARMOR_SKIN_PRESETS.forEach(p => {
      if (!skinMap.has(p.id)) skinMap.set(p.id, p);
    });

    return Array.from(skinMap.values());
  };

  const [activeTab, setActiveTab] = useState<string>('home');
  const [ronSubTab, setRonSubTab] = useState<string>('maps');
  const [loadoutSubTab, setLoadoutSubTab] = useState<string>('overview');
  const [equippedCustomization, setEquippedCustomization] = useState<Record<string, string>>(() => {
    try {
      const saved = appStorage.getItem('INTACTICS_EQUIPPED_CUSTOMIZATION');
      if (saved) return JSON.parse(saved);
    } catch (_) {}
    return {
      shirts: 'shirts_button_up_shirt',
      pants: 'pants_511_tactec_pants',
      gloves: 'gloves_no_gloves',
      boots: 'boots_alto_maritime',
      watch: 'watch_oath_bearer',
      belts: 'belts_hailey_d3_belt',
      facewear: 'facewear_goggles_clear',
      nvgs: 'nvgs_standard_nvg'
    };
  });

  const handleEquipCustomizationItem = (item: CustomizationItem, variant?: string) => {
    setEquippedCustomization(prev => {
      const next = { ...prev, [item.categoryKey]: item.id };
      try {
        appStorage.setItem('INTACTICS_EQUIPPED_CUSTOMIZATION', JSON.stringify(next));
      } catch (_) {}
      return next;
    });
  };
  const [pubgSubTab, setPubgSubTab] = useState<string>('maps');
  const [pubgLoadoutSubTab, setPubgLoadoutSubTab] = useState<string>('overview');

  // PUBG loadout filters and inspection modal states
  const [pubgWeaponFilterCategory, setPubgWeaponFilterCategory] = useState<string>('ALL');
  const [pubgWeaponFilterMap, setPubgWeaponFilterMap] = useState<string>('ALL');
  const [pubgVehicleFilterCategory, setPubgVehicleFilterCategory] = useState<string>('ALL');
  const [pubgVehicleFilterMap, setPubgVehicleFilterMap] = useState<string>('ALL');
  const [pubgMapSizeFilter, setPubgMapSizeFilter] = useState<string>('ALL');
  const [pubgMapLocationFilter, setPubgMapLocationFilter] = useState<string>('');
  const [pubgLockerFilter, setPubgLockerFilter] = useState<PubgLockerFilter>(EMPTY_LOCKER_FILTER);
  const [plateFilter, setPlateFilter] = useState('all');
  const [utilityCat, setUtilityCat] = useState('all');
  const [lockerCat, setLockerCat] = useState('all');
  const [headwearSubCategory, setHeadwearSubCategory] = useState<'all' | 'helmet' | 'nvg' | 'mask' | 'goggles'>('all');
  const [selectedInspectWeapon, setSelectedInspectWeapon] = useState<any | null>(null);
  const [selectedInspectVehicle, setSelectedInspectVehicle] = useState<any | null>(null);
  const [selectedVehicle, setSelectedVehicle] = useState<any | null>(null);
  const [isLastMapFooterOpen, setIsLastMapFooterOpen] = useState<boolean>(false);
  const [isFooterInView, setIsFooterInView] = useState<boolean>(false);


  const [activeDlc, setActiveDlc] = useState<string>('base');
  const [dlcs, setDlcs] = useState<{ id: string; label: string }[]>(() => {
    const saved = appStorage.getItem('INTACTICS_DLCS_V3');
    if (saved) {
      try {
        return normalizeDlcsOrder(JSON.parse(saved));
      } catch (e) {}
    }
    return normalizeDlcsOrder(null);
  });
  const [activeWeaponCat, setActiveWeaponCat] = useState<string>('Assault Rifle');

  const [selectedMap, setSelectedMap] = useState<any>(null);
  const [lastSelectedRonMap, setLastSelectedRonMap] = useState<any>(null);
  const [lastSelectedPubgMap, setLastSelectedPubgMap] = useState<any>(null);

  useEffect(() => {
    if (selectedMap) {
      if (selectedMap.game === 'ron') {
        setLastSelectedRonMap(selectedMap);
      } else if (selectedMap.game === 'pubg') {
        setLastSelectedPubgMap(selectedMap);
      }
    }
  }, [selectedMap]);
  const [selectedWeapon, setSelectedWeapon] = useState<any>(null);
  const [selectedWeaponActiveSkinId, setSelectedWeaponActiveSkinId] = useState<string | null>(null);
  const [pubgEquippedSkins, setPubgEquippedSkins] = useState<Record<string, string>>(() => {
    try {
      const saved = appStorage.getItem('INTACTICS_PUBG_EQUIPPED_SKINS');
      if (saved) return JSON.parse(saved);
    } catch (_) {}
    return {};
  });
  const [isPubgWeaponSkinImportOpen, setIsPubgWeaponSkinImportOpen] = useState<boolean>(false);
  const [pubgWeaponSkinImportInput, setPubgWeaponSkinImportInput] = useState<string>('');
  const [pubgWeaponSkinImportStatus, setPubgWeaponSkinImportStatus] = useState<string | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [hoveredMapImage, setHoveredMapImage] = useState<string | null>(null);

  const [equippedAttachments, setEquippedAttachments] = useState<any>({ Optics: null, Muzzle: null, Underbarrel: null, Overbarrel: [] });
  const [activeAttachmentSlot, setActiveAttachmentSlot] = useState<string | null>(null);

  const [lightbox, setLightbox] = useState<LightboxState>({ isOpen: false, images: [], currentIndex: 0 });
  const [activeSkinModal, setActiveSkinModal] = useState<any>({ isOpen: false, item: null, type: null });
  const [activeSkinModalSelectedIdx, setActiveSkinModalSelectedIdx] = useState<number>(0);

  const [isRonSearchOpen, setIsRonSearchOpen] = useState<boolean>(false);
  const [isScrollingDown, setIsScrollingDown] = useState<boolean>(false);
  const [isScrolledBehindNav, setIsScrolledBehindNav] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return (window.scrollY || document.documentElement.scrollTop || 0) > 10;
    }
    return false;
  });
  const [isRestored, setIsRestored] = useState<boolean>(false);
  // Finished missions of this visit, shown on top of the Live Intel Feed.
  const [missionReports, setMissionReports] = useState<{ id: string; mapId: string; rank: string; difficulty: string; at: number }[]>([]);

  // Mobile immersive view states and persistent scroll details
  const [isMobileNavOpen, setIsMobileNavOpen] = useState<boolean>(false);
  const [isMobileControlsVisible, setIsMobileControlsVisible] = useState<boolean>(true);
  const [activeMapIndex, setActiveMapIndex] = useState<number>(0);
  // Photo position of each map card on the phone, so one card never shows the counter of another.
  const [shotIndexByMap, setShotIndexByMap] = useState<Record<string, number>>({});
  const [activeCardId, setActiveCardId] = useState<string | null>(null);
  const setShotIndex = (mapId: string, index: number) => {
    setActiveCardId(mapId);
    setShotIndexByMap(prev => (prev[mapId] || 0) === index ? prev : { ...prev, [mapId]: index });
  };
  const isFirstShotOpen = !activeCardId || !shotIndexByMap[activeCardId];
  const [isSearchFocused, setIsSearchFocused] = useState<boolean>(false);
  const [bluePosition, setBluePosition] = useState<'top_left' | 'mid_left' | 'bottom_left'>('top_left');
  const [redPosition, setRedPosition] = useState<'mid_right' | 'bottom_right'>('bottom_right');
  const [activeBeacon, setActiveBeacon] = useState<'blue' | 'red'>('blue');

  const [mapDetailsScrolls, setMapDetailsScrolls] = useState<Record<string, number>>(() => {
    try {
      const saved = appStorage.getItem('MAP_DETAILS_SCROLLS');
      return saved ? JSON.parse(saved) : {};
    } catch (_) {
      return {};
    }
  });
  const prevSelectedMapIdRef = useRef<string | null>(null);
  const [showAddDlcInline, setShowAddDlcInline] = useState(false);
  const [inlineDlcName, setInlineDlcName] = useState('');
  const [mapDeleteTarget, setMapDeleteTarget] = useState<any | null>(null);
  const [dlcDeleteTarget, setDlcDeleteTarget] = useState<any | null>(null);
  const lastMobileScrollY = useRef<number>(0);
  const isDlcSwitching = useRef<boolean>(false);
  const dlcMapIndexMemory = useRef<Record<string, number>>({});
  const lastMenuOpenedTime = useRef<number>(0);
  const lastScrollUpTime = useRef<number>(0);
  const mobileTouchStartY = useRef<number>(0);
  const mobileTouchStartX = useRef<number>(0);
  const [isPubgCompareOpen, setIsPubgCompareOpen] = useState<boolean>(false);
  const [pubgCompareWeaponA, setPubgCompareWeaponA] = useState<any>(null);
  const [pubgCompareWeaponB, setPubgCompareWeaponB] = useState<any>(null);
  const [isMobile, setIsMobile] = useState<boolean>(() => typeof window !== 'undefined' ? window.innerWidth < 768 : false);

  useEffect(() => {
    const targetMaps = allRonMaps.filter(m => m.dlc === activeDlc);
    const maxIdx = Math.max(0, targetMaps.length - 1);
    const targetMapIdx = Math.min(dlcMapIndexMemory.current[activeDlc] ?? 0, maxIdx);
    setActiveMapIndex(targetMapIdx);
    setShotIndexByMap({});
    const container = document.getElementById('ron-maps-mobile-container');
    if (container) {
      const itemHeight = container.clientHeight || window.innerHeight;
      const targetScroll = targetMapIdx * itemHeight;
      container.style.scrollSnapType = 'none';
      container.scrollTop = targetScroll;
      container.scrollTo({ top: targetScroll, behavior: 'instant' });
      setTimeout(() => {
        if (container) container.style.scrollSnapType = 'y mandatory';
      }, 150);
    }
  }, [activeDlc]);

  useEffect(() => {
    const handleRec = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleRec);
    return () => window.removeEventListener('resize', handleRec);
  }, []);

  // Dynamic alternating police strobe lights effect - Slow, single, randomized position pulses
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveBeacon(prev => {
        if (prev === 'blue') {
          // Transit from blue to red, choose red position
          setRedPosition(Math.random() > 0.5 ? 'mid_right' : 'bottom_right');
          return 'red';
        } else {
          // Transit from red to blue, choose blue position
          const rand = Math.random();
          if (rand < 0.33) {
            setBluePosition('top_left');
          } else if (rand < 0.66) {
            setBluePosition('mid_left');
          } else {
            setBluePosition('bottom_left');
          }
          return 'blue';
        }
      });
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  const scrollPosRef = useRef({ window: 0, ronContainer: 0 });
  const ronListRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);

  // Profile Auth Logic State
  const [authMode, setAuthMode] = useState<string>('login');
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [authError, setAuthError] = useState<string>('');
  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);
  const [showProfileModal, setShowProfileModal] = useState<boolean>(false);
  const [showPoiManagerFromApp, setShowPoiManagerFromApp] = useState<boolean>(false);
  const [showTacticalSketchpad, setShowTacticalSketchpad] = useState<boolean>(false);
  const [profileActiveSubTab, setProfileActiveSubTab] = useState<'stats' | 'squads' | 'search' | 'inbox' | 'admin'>('stats');
  // Keeps inbox and squads on the home page current.
  const { cloudState: squadCloudState } = useSquads();
  const [showCompletionsList, setShowCompletionsList] = useState<boolean>(false);

  useEffect(() => {
    if (showTacticalSketchpad) {
      const orig = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = orig; };
    }
  }, [showTacticalSketchpad]);

  // --- SUPERADMIN COMPREHENSIVE STATES ---
  const handleOperationalStatusClick = () => {
    if (!isSuperadminUser) return;

    const nextStopped = !isTacticalStopped;
    setIsTacticalStopped(nextStopped);
    appStorage.setItem('INTACTICS_SUPERADMIN_STOPPED', String(nextStopped));
    // trigger storage event so other lists sync instantly
    window.dispatchEvent(new Event('storage'));
  };

  const onlyHereNotice = language === 'de'
    ? 'Nur in diesem Browser gespeichert. Für alle: Dossier > Admin > Cloud-Schreibrecht aktivieren.'
    : 'Saved in this browser only. For everyone: Dossier > Admin > enable cloud write access.';

  const handleSecureNodeClick = () => {
    if (!isSuperadminUser) return;

    setIsDraftSecured(true);
    saveCustomData();
    if (isQuickAdminWriteReady()) {
      syncAllLocalToCloud({
        dlcs,
        deletedBaseMapIds,
        deletedBaseWeaponIds,
        customRonMaps,
        customPubgMaps,
        customRonWeapons,
        customPubgWeapons,
        customPubgVehicles,
        customAttachments,
        headwearOptions,
        armorOptions,
        utilitiesOptions,
      }).catch(console.error);
    }
    notify(isQuickAdminWriteReady() ? "INTELLIGENCE NODE: SECURED (All blueprints, objectives & map customizations saved!)" : onlyHereNotice);
  };

  const handleC1StatusClick = () => {
    if (!isSuperadminUser) return;

    // Persist and publish
    saveCustomData();
    setIsDraftSecured(false);
    setIsTacticalStopped(false);
    appStorage.setItem('INTACTICS_SUPERADMIN_STOPPED', 'false');
    syncCustomCollections();
    if (isQuickAdminWriteReady()) {
      syncAllLocalToCloud({
        dlcs,
        deletedBaseMapIds,
        deletedBaseWeaponIds,
        customRonMaps,
        customPubgMaps,
        customRonWeapons,
        customPubgWeapons,
        customPubgVehicles,
        customAttachments,
        headwearOptions,
        armorOptions,
        utilitiesOptions,
      }).catch(console.error);
    }
    window.dispatchEvent(new Event('storage'));
    notify(isQuickAdminWriteReady() ? "C1 STATUS: ACTIVE! All data published and synchronized." : onlyHereNotice);
  };

  // Progression States
  const [mapProgress, setMapProgress] = useState<any>({});
  const [tempDiff, setTempDiff] = useState<string>('Moderate');
  const [tempRank, setTempRank] = useState<string>('A');
  const [lastViewedMap, setLastViewedMap] = useState<any>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Initialize Firebase Auth & Session Restore
  useEffect(() => {
    // 1. Session check to immediately restore user without delays and initialize permanent accounts vault
    initPermanentAccountsVault().catch(console.warn);

    const saved = appStorage.getItem('INTACTICS_LOGGED_IN_USER');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.username) {
          setCurrentUser(parsed);
          setDbUser({ uid: `local_${parsed.username.toLowerCase()}`, email: `${parsed.username.toLowerCase()}@intactics.user`, isAnonymous: false });
          
          // Hydrate user progress and state from permanent accounts vault
          const accounts = getStoredAccountsSync();
          const userRecord = accounts[parsed.username.toLowerCase()];
          if (userRecord) {
            setMapProgress(userRecord.mapProgress || {});
            setGlobalStandardLoadout(userRecord.globalStandardLoadout || DEFAULT_STANDARD_LOADOUT);
            setUserMapLoadouts(userRecord.userMapLoadouts || {});
            setUserAttachments(userRecord.userAttachments || {});
            setUserObjectives(userRecord.userObjectives || {});
            setUserBlueprints(userRecord.userBlueprints || {});
          }
        }
      } catch (err) {}
    } else {
      // Load offline guest loadout if available
      const savedGuestLoadout = appStorage.getItem('INTACTICS_GUEST_LOADOUT');
      if (savedGuestLoadout) {
        try {
          setGlobalStandardLoadout(JSON.parse(savedGuestLoadout));
        } catch (e) {}
      }
    }

    if (!auth) {
      if (!saved) {
        setDbUser({ uid: 'guest_operator', isAnonymous: true });
      }
      return;
    }
    // The Google account alone is no operator: its callsign comes from the squad cloud.
    if (!saved) setDbUser({ uid: 'guest_operator', isAnonymous: true });
  }, []);

  // Global Public Catalog Live-Sync (Active for ALL visitors without login)
  useEffect(() => {
    const unsubCatalog = subscribePublicCatalog({
      onConfigUpdate: (cfg) => {
        if (cfg.dlcs && cfg.dlcs.length > 0) {
          setDlcs(normalizeDlcsOrder(cfg.dlcs));
        }
        if (cfg.deletedBaseMapIds) {
          setDeletedBaseMapIds(cfg.deletedBaseMapIds);
        }
        if (cfg.deletedBaseWeaponIds) {
          setDeletedBaseWeaponIds(cfg.deletedBaseWeaponIds);
        }
        window.dispatchEvent(new Event('intactics-cloud-catalog'));
      },
      onLoadoutOptionsUpdate: (opts) => {
        if (opts.headwearOptions) setHeadwearOptions(withBuiltIns(opts.headwearOptions, RON_HEADWEAR_OPTIONS));
        if (opts.armorOptions) setArmorOptions(withBuiltIns(opts.armorOptions, RON_ARMOR_OPTIONS));
        if (opts.utilitiesOptions) setUtilitiesOptions(withBuiltIns(opts.utilitiesOptions, RON_UTILITIES));
      },
      onMapsUpdate: (rMaps, pMaps) => {
        const dedupedR = deduplicateById(rMaps);
        const dedupedP = deduplicateById(pMaps);
        setCustomRonMaps(dedupedR);
        setCustomPubgMaps(dedupedP);
        try {
          [...dedupedR, ...dedupedP].forEach((m: any) => {
            if (m?.id) {
              lastSyncedCatalogFingerprintsRef.current[`map_${m.id}`] = getCatalogItemFingerprint(m);
              prevCatalogIdsRef.current.maps.add(m.id);
              const s = JSON.stringify(m);
              appStorage.setItem(`MAP_OVERRIDE_${m.id}`, s);
              appStorage.setItem(`INTACTICS_MAP_DATA_${m.id}`, s);
            }
          });
          catalogRefsSeededRef.current = true;
          const prevPub = JSON.parse(appStorage.getItem('INTACTICS_PUBLIC_PUBLISHED') || '{}');
          const nextPub = { ...prevPub, ronMaps: dedupedR, pubgMaps: dedupedP, updatedAt: Date.now() };
          const str = JSON.stringify(nextPub);
          appStorage.setItem('INTACTICS_PUBLIC_PUBLISHED', str);
          appStorage.setItem('INTACTICS_SUPERADMIN_DRAFT', str);
          appStorage.setItem('INTACTICS_CUSTOM_COLLECTIONS_BACKUP', str);
        } catch (_) {}
      },
      onWeaponsUpdate: (rWeps, pWeps) => {
        const dedupedR = deduplicateById(rWeps);
        const dedupedP = deduplicateById(pWeps);
        setCustomRonWeapons(dedupedR);
        setCustomPubgWeapons(dedupedP);
        try {
          [...dedupedR, ...dedupedP].forEach((w: any) => {
            if (w?.id) {
              lastSyncedCatalogFingerprintsRef.current[`wep_${w.id}`] = getCatalogItemFingerprint(w);
              prevCatalogIdsRef.current.weapons.add(w.id);
            }
          });
          const prevPub = JSON.parse(appStorage.getItem('INTACTICS_PUBLIC_PUBLISHED') || '{}');
          const nextPub = { ...prevPub, ronWeapons: dedupedR, pubgWeapons: dedupedP, updatedAt: Date.now() };
          const str = JSON.stringify(nextPub);
          appStorage.setItem('INTACTICS_PUBLIC_PUBLISHED', str);
          appStorage.setItem('INTACTICS_SUPERADMIN_DRAFT', str);
          appStorage.setItem('INTACTICS_CUSTOM_COLLECTIONS_BACKUP', str);
        } catch (_) {}
      },
      onVehiclesUpdate: (vehs) => {
        const dedupedV = deduplicateById(vehs);
        setCustomPubgVehicles(dedupedV);
        try {
          dedupedV.forEach((v: any) => {
            if (v?.id) {
              lastSyncedCatalogFingerprintsRef.current[`veh_${v.id}`] = getCatalogItemFingerprint(v);
              prevCatalogIdsRef.current.vehicles.add(v.id);
            }
          });
          const prevPub = JSON.parse(appStorage.getItem('INTACTICS_PUBLIC_PUBLISHED') || '{}');
          const nextPub = { ...prevPub, pubgVehicles: dedupedV, updatedAt: Date.now() };
          const str = JSON.stringify(nextPub);
          appStorage.setItem('INTACTICS_PUBLIC_PUBLISHED', str);
          appStorage.setItem('INTACTICS_SUPERADMIN_DRAFT', str);
          appStorage.setItem('INTACTICS_CUSTOM_COLLECTIONS_BACKUP', str);
        } catch (_) {}
      },
      onAttachmentsUpdate: (atts) => {
        setCustomAttachments(atts);
      },
      onPubgLockerUpdate: () => {
        window.dispatchEvent(new Event('intactics-cloud-catalog'));
      },
      onRonLockerUpdate: () => {
        window.dispatchEvent(new Event('intactics-cloud-catalog'));
      },
    });
    return () => unsubCatalog();
  }, []);

  // Private Verified User Firestore Data (Live-Sync)
  useEffect(() => {
    if (!db || !isVerifiedOwnerSession(dbUser?.uid)) return;

    const unsubs: any[] = [];
    const collectionsList = [
      { name: 'attachments', setter: setUserAttachments },
      { name: 'mapLoadouts', setter: setUserMapLoadouts },
      { name: 'mapObjectives', setter: setUserObjectives },
      { name: 'blueprintMarkers', setter: setUserBlueprints }
    ];

    collectionsList.forEach(colInfo => {
      const path = `artifacts/${appId}/users/${dbUser.uid}/${colInfo.name}`;
      const q = collection(db, 'artifacts', appId, 'users', dbUser.uid, colInfo.name);
      unsubs.push(
        onSnapshot(
          q,
          (snap) => {
            const data: Record<string, any> = {};
            snap.forEach(d => { data[d.id] = d.data(); });
            colInfo.setter(data);
          },
          (error) => handleFirestoreError(error, OperationType.LIST, path)
        )
      );
    });

    const standardPath = `artifacts/${appId}/users/${dbUser.uid}/globalLoadouts/standard`;
    const standardDocRef = doc(db, 'artifacts', appId, 'users', dbUser.uid, 'globalLoadouts', 'standard');
    unsubs.push(
      onSnapshot(
        standardDocRef,
        (docSnap) => {
          if (docSnap.exists()) {
            setGlobalStandardLoadout(docSnap.data());
          }
        },
        (error) => handleFirestoreError(error, OperationType.GET, standardPath)
      )
    );

    const progressPath = `artifacts/${appId}/users/${dbUser.uid}/progress/maps`;
    const progressDocRef = doc(db, 'artifacts', appId, 'users', dbUser.uid, 'progress', 'maps');
    unsubs.push(
      onSnapshot(
        progressDocRef,
        (docSnap) => {
          if (docSnap.exists()) {
            setMapProgress(docSnap.data().records || {});
          } else {
            setMapProgress({});
          }
        },
        (error) => handleFirestoreError(error, OperationType.GET, progressPath)
      )
    );

    return () => unsubs.forEach(u => u());
  }, [dbUser]);

  // Load Gunsmith attachment defaults
  useEffect(() => {
    if (selectedWeapon) {
      if (userAttachments[selectedWeapon.id]) {
        setEquippedAttachments(userAttachments[selectedWeapon.id]);
      } else {
        setEquippedAttachments({ Optics: null, Muzzle: null, Underbarrel: null, Overbarrel: [] });
      }
      setActiveAttachmentSlot(null);
    }
  }, [selectedWeapon, userAttachments]);

  // Relative Time Formatter helper
  const formatRelativeTime = (date: Date | string) => {
    const d = typeof date === 'string' ? new Date(date) : date;
    const diffMs = Date.now() - d.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    
    const de = language === 'de';
    if (diffMins < 1) return de ? 'Gerade eben' : 'Just now';
    if (diffMins < 60) return de ? `vor ${diffMins} Min.` : `${diffMins} min ago`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return de ? `vor ${diffHours} Std.` : `${diffHours} h ago`;
    const diffDays = Math.floor(diffHours / 24);
    return de ? `vor ${diffDays} Tg.` : `${diffDays} d ago`;
  };

  // Restore State from LocalStorage or Shareable Squad Link
  useEffect(() => {
    let hasLoadedShared = false;
    try {
      if (typeof window !== 'undefined' && window.location.search) {
        const searchParams = new URLSearchParams(window.location.search);
        const mapId = searchParams.get('map') || searchParams.get('mapId');
        if (mapId) {
          // If custom map data was provided in URL
          const tacMapRaw = searchParams.get('tacMap');
          let customParsedMap: any = null;
          if (tacMapRaw) {
            try {
              customParsedMap = JSON.parse(decodeURIComponent(escape(atob(tacMapRaw))));
            } catch (_) {}
          }

          const floorParam = searchParams.get('floor');
          const planParam = searchParams.get('plan');
          const teamParam = searchParams.get('team');
          const epParam = searchParams.get('ep');
          const checkedParam = searchParams.get('checkedObjs');
          const tacDataRaw = searchParams.get('tacData');

          // The plan travels behind "#", so it never reaches a server and cannot make the address too long for one.
          let sharedPlan = decodePlan(new URLSearchParams(window.location.hash.slice(1)).get('plan') || '');
          if (!sharedPlan && tacDataRaw) {
            try {
              sharedPlan = JSON.parse(decodeURIComponent(escape(atob(tacDataRaw))));
            } catch (_) {}
          }

          const initialFloor = floorParam !== null && !isNaN(Number(floorParam)) ? Number(floorParam) : undefined;
          const initialPlan = planParam || undefined;
          const initialTeam = teamParam || undefined;
          const initialEntryPointId = epParam || undefined;

          setSharedTacConfig({
            mapId,
            initialFloor,
            initialPlan,
            initialTeam,
            initialEntryPointId,
            sharedPlan
          });

          if (checkedParam) {
            const checkedIds = checkedParam.split(',').filter(Boolean);
            if (checkedIds.length > 0) {
              setUserObjectives((prev: any) => {
                const currentMapObjs = prev[mapId] || {};
                const next = {
                  ...prev,
                  [mapId]: {
                    ...currentMapObjs,
                    detailedChecked: checkedIds
                  }
                };
                try {
                  appStorage.setItem('INTACTICS_USER_OBJECTIVES', JSON.stringify(next));
                } catch (_) {}
                return next;
              });
            }
          }

          // Find the map
          const allMaps = [...allRonMaps, ...allPubgMaps, ...RON_MAPS, ...PUBG_MAPS];
          let found = allMaps.find(m => m.id === mapId);
          if (!found && customParsedMap) {
            found = customParsedMap;
          }
          if (found) {
            try {
              const ov = appStorage.getItem(`MAP_OVERRIDE_${found.id}`) || appStorage.getItem(`INTACTICS_MAP_DATA_${found.id}`);
              if (ov) {
                const parsedOv = JSON.parse(ov);
                found = { ...found, ...parsedOv };
              }
            } catch (_) {}
            // Shown for this visit only: a link must not change the maps saved in this browser.
            if (customParsedMap?.id === found.id) found = { ...found, ...customParsedMap };
            setSelectedMap(found);
            const game = found.game || (found.id?.startsWith('pubg') ? 'pubg' : 'ron');
            setActiveTab(game);
            if (game === 'ron') {
              setRonSubTab('maps');
              setActiveDlc(found.dlc || 'base');
            } else {
              setPubgSubTab('maps');
            }
            hasLoadedShared = true;
          }
        }
      }
    } catch (e) {
      console.warn("Failed to parse shared squad map link", e);
    }

    if (!hasLoadedShared) {
      const lastActive = appStorage.getItem(STORAGE_KEY_TIME);
      const now = Date.now();
      if (lastActive && (now - parseInt(lastActive)) < SESSION_TIMEOUT) {
        try {
          const rawState = appStorage.getItem(STORAGE_KEY_STATE);
          const savedState = rawState ? JSON.parse(rawState) : null;
          if (savedState) {
            setActiveTab(savedState.activeTab || 'home');
            setRonSubTab(savedState.ronSubTab || 'maps');
            setActiveDlc(savedState.activeDlc || 'base');
            setActiveWeaponCat(WEAPON_CATEGORIES.some(c => c.id === savedState.activeWeaponCat) ? savedState.activeWeaponCat : 'Assault Rifle');

            if (savedState.selectedMapId) {
              let target = [...allRonMaps, ...allPubgMaps, ...RON_MAPS, ...PUBG_MAPS].find(m => m.id === savedState.selectedMapId) || null;
              if (target) {
                try {
                  const ov = appStorage.getItem(`MAP_OVERRIDE_${target.id}`) || appStorage.getItem(`INTACTICS_MAP_DATA_${target.id}`);
                  if (ov) {
                    const parsedOv = JSON.parse(ov);
                    target = { ...target, ...parsedOv };
                  }
                } catch (_) {}
              }
              setSelectedMap(target);
            }
            if (savedState.lastViewedMapId) setLastViewedMap([...allRonMaps, ...allPubgMaps, ...RON_MAPS, ...PUBG_MAPS].find(m => m.id === savedState.lastViewedMapId) || null);
            if (savedState.selectedArticleId) setSelectedArticle({ id: savedState.selectedArticleId });
            if (savedState.scrollPosition) setTimeout(() => window.scrollTo(0, savedState.scrollPosition), 150);
          }
        } catch (e) { }
      } else {
        appStorage.removeItem(STORAGE_KEY_STATE);
        appStorage.removeItem(STORAGE_KEY_TIME);
      }
    }
    setIsRestored(true);
  }, []);

  // Sync State modifications to LocalStorage
  useEffect(() => {
    if (!isRestored) return;
    appStorage.setItem(STORAGE_KEY_STATE, JSON.stringify({
      activeTab, ronSubTab, activeDlc, activeWeaponCat,
      selectedMapId: selectedMap?.id || null,
      lastViewedMapId: lastViewedMap?.id || null,
      selectedArticleId: selectedArticle?.id || null,
      scrollPosition: window.scrollY
    }));
    appStorage.setItem(STORAGE_KEY_TIME, Date.now().toString());
  }, [activeTab, ronSubTab, activeDlc, activeWeaponCat, selectedMap, lastViewedMap, selectedArticle, isRestored]);

  // Track detail page leaving scroll and save it
  useEffect(() => {
    if (prevSelectedMapIdRef.current && prevSelectedMapIdRef.current !== selectedMap?.id) {
      const leavingId = prevSelectedMapIdRef.current;
      const currentScroll = window.scrollY;
      setMapDetailsScrolls(prev => {
        const next = { ...prev, [leavingId]: currentScroll };
        appStorage.setItem('MAP_DETAILS_SCROLLS', JSON.stringify(next));
        return next;
      });
    }
    prevSelectedMapIdRef.current = selectedMap?.id || null;
  }, [selectedMap]);

  // Scroll to top whenever RoN loadout sub-tab changes (Armory, Plate, Headwear, Utilities, Overview)
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    const raf = requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'instant' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    });
    const timer = setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'instant' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }, 40);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [loadoutSubTab]);

  const plateMenu = [
    { id: 'all', label: language === 'de' ? 'Alle' : 'All' },
    ...armorOptions.filter(isBasePlate).map((a: any) => ({ id: a.id, label: a.name })),
  ];
  // Falls back to all plates when the chosen one was deleted by an admin.
  const activePlate = plateMenu.some(p => p.id === plateFilter) ? plateFilter : 'all';

  const handleSelectWeaponMenu = (id: string) => {
    const [cat, sub] = id.split('/');
    setActiveWeaponCat(cat);
    if (cat === 'Pistol') setActivePistolSubCat(sub as any);
    if (cat === 'Less-Lethal') setActiveLessLethalSubCat(sub as any);
  };

  /** Categories of the open loadout area, shown in the floating bottom menu. */
  const getLoadoutMenu = (): { entries: MenuEntry[]; activeId: string; select: (id: string) => void } => {
    switch (loadoutSubTab) {
      case 'armory':
        return { entries: WEAPON_MENU, activeId: weaponMenuId(activeWeaponCat, activePistolSubCat, activeLessLethalSubCat), select: handleSelectWeaponMenu };
      case 'headwear':
        return { entries: headwearMenu(language), activeId: headwearSubCategory, select: id => setHeadwearSubCategory(id as any) };
      case 'armor':
        return { entries: plateMenu, activeId: activePlate, select: setPlateFilter };
      case 'utilities':
        return { entries: utilitiesMenu(language), activeId: utilityCat, select: setUtilityCat };
      case 'customization':
        return { entries: lockerMenu(language), activeId: lockerCat, select: setLockerCat };
      default:
        return { entries: loadoutSections(language), activeId: '', select: handleSelectLoadoutCategory };
    }
  };

  /** Filter rows of the open PUBG area, shown in the floating bottom menu. */
  const getPubgMenuRows = (): (React.ComponentProps<typeof MenuChips> & { key: string })[] => {
    const choose = (apply: (id: string) => void) => (id: string) => {
      apply(id);
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    const patchLocker = (patch: Partial<PubgLockerFilter>) => setPubgLockerFilter(prev => ({ ...prev, ...patch }));

    switch (pubgSubTab) {
      case 'maps':
        return [
          { key: 'size', tone: 'yellow', entries: pubgSizeMenu(language), activeId: pubgMapSizeFilter, onSelect: choose(setPubgMapSizeFilter) },
          { key: 'location', tone: 'light', entries: pubgLocationMenu(language), activeId: pubgMapLocationFilter, onSelect: choose(setPubgMapLocationFilter) },
        ];
      case 'customization': {
        const { group, category, level } = pubgLockerFilter;
        if (group === 'all') {
          return [{ key: 'group', tone: 'yellow', entries: pubgLockerGroupMenu(language), activeId: group, onSelect: choose(id => setPubgLockerFilter({ ...EMPTY_LOCKER_FILTER, group: id })) }];
        }
        return [
          {
            key: 'category', tone: 'yellow', entries: pubgLockerCategoryMenu(group, language), activeId: category,
            onSelect: choose(id => patchLocker({ category: id, level: 'all' })),
            onBack: () => setPubgLockerFilter(EMPTY_LOCKER_FILTER),
            backLabel: language === 'de' ? 'Übersicht' : 'Overview',
          },
          ...(lockerHasLevels(pubgLockerFilter)
            ? [{ key: 'level', tone: 'light' as const, entries: pubgLevelMenu(language), activeId: String(level), onSelect: choose(id => patchLocker({ level: id === 'all' ? 'all' : Number(id) })) }]
            : []),
        ];
      }
      case 'vehicles':
        return [
          { key: 'vehicle', tone: 'yellow', entries: pubgVehicleMenu(language), activeId: pubgVehicleFilterCategory, onSelect: choose(setPubgVehicleFilterCategory) },
          { key: 'vehicle-map', tone: 'light', entries: pubgMapMenu(language), activeId: pubgVehicleFilterMap, onSelect: choose(setPubgVehicleFilterMap) },
        ];
      default:
        return [
          { key: 'weapon', tone: 'yellow', entries: pubgWeaponMenu(language), activeId: pubgWeaponFilterCategory, onSelect: choose(setPubgWeaponFilterCategory) },
          { key: 'weapon-map', tone: 'light', entries: pubgMapMenu(language), activeId: pubgWeaponFilterMap, onSelect: choose(setPubgWeaponFilterMap) },
        ];
    }
  };

  const handleSelectLoadoutCategory = (cat: string) => {
    setLoadoutSubTab(cat);
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  };

  // Track window scroll coordinates
  useEffect(() => {
    if (!isRestored) return;
    let timeoutId: any = null;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const isPastTop = currentScrollY > 6;
      setIsScrolledBehindNav(prev => prev !== isPastTop ? isPastTop : prev);

      const scrollBottom = window.innerHeight + currentScrollY;
      const documentHeight = document.documentElement.scrollHeight;
      const isNearBottomFooter = scrollBottom >= documentHeight - 650;

      if (!selectedMap && !selectedArticle && !selectedWeapon && !selectedVehicle) {
        if (isNearBottomFooter) {
          setIsFooterInView(true);
          setIsScrollingDown(false);
          setIsMobileControlsVisible(true);
        } else {
          setIsFooterInView(false);
          const delta = currentScrollY - lastScrollY.current;
          if (currentScrollY <= 20) {
            setIsScrollingDown(false);
            setIsMobileControlsVisible(true);
          } else if (delta < -2) {
            // Slight scroll up: show menu and keep it up!
            setIsScrollingDown(false);
            setIsMobileControlsVisible(true);
            lastScrollUpTime.current = Date.now();
          } else if (delta > 14) {
            // Only hide on deliberate downward scroll, not right after scrolling up
            if (Date.now() - lastScrollUpTime.current > 400) {
              setIsScrollingDown(true);
              setIsMobileControlsVisible(false);
            }
          }
        }
      }
      lastScrollY.current = currentScrollY;
      if (!timeoutId) {
        timeoutId = setTimeout(() => {
          try {
            const currentState = JSON.parse(appStorage.getItem(STORAGE_KEY_STATE) || '{}');
            currentState.scrollPosition = currentScrollY;
            appStorage.setItem(STORAGE_KEY_STATE, JSON.stringify(currentState));
            appStorage.setItem(STORAGE_KEY_TIME, Date.now().toString());
          } catch (e) { }
          timeoutId = null;
        }, 300);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => { window.removeEventListener('scroll', handleScroll); if (timeoutId) clearTimeout(timeoutId); };
  }, [isRestored, selectedMap, selectedArticle, selectedWeapon, selectedVehicle]);

  /** Opens a page at its very top. Repeated, because the new page is taller only after it has been drawn. */
  const scrollToPageTop = () => {
    const toTop = () => window.scrollTo({ top: 0, behavior: 'instant' });
    toTop();
    requestAnimationFrame(toTop);
    [60, 180].forEach(delay => setTimeout(toTop, delay));
  };

  const handleMapClick = (map) => {
    const fromHome = activeTab === 'home';
    scrollPosRef.current = { window: window.scrollY || document.documentElement.scrollTop, ronContainer: ronListRef.current ? ronListRef.current.scrollTop : 0 };
    setSelectedMap(map); setSearchQuery(''); setIsRonSearchOpen(false); setIsScrollingDown(false); 
    if (map.game === 'ron') {
      setActiveTab('ron');
      if (map.dlc) setActiveDlc(map.dlc);
    } else if (map.game === 'pubg') {
      setActiveTab('pubg');
    }
    
    if (fromHome) {
      scrollToPageTop();
      return;
    }

    // Check if there is a saved scroll coordinate for this detail page
    const savedDetailsScroll = mapDetailsScrolls[map.id] || 0;
    setTimeout(() => {
      window.scrollTo({ top: savedDetailsScroll, behavior: 'instant' });
    }, 100);
  };
  const handleWeaponClick = (weapon) => {
    scrollPosRef.current = { window: window.scrollY || document.documentElement.scrollTop, ronContainer: ronListRef.current ? ronListRef.current.scrollTop : 0 };
    setSelectedWeapon(weapon);
    const equippedSkinId = pubgEquippedSkins[`weapon_${weapon?.id}`];
    setSelectedWeaponActiveSkinId(equippedSkinId || weapon?.skins?.[0]?.id || null);
    setSearchQuery(''); setIsRonSearchOpen(false); setIsScrollingDown(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleEquipPubgWeaponSkin = (weaponId: string, skinId: string) => {
    const next = { ...pubgEquippedSkins, [`weapon_${weaponId}`]: skinId };
    setPubgEquippedSkins(next);
    try {
      appStorage.setItem('INTACTICS_PUBG_EQUIPPED_SKINS', JSON.stringify(next));
    } catch (_) {}
  };

  const handleAutoImportPubgWeaponSkin = (weapon: any, skinNameOrUrl: string) => {
    if (!skinNameOrUrl.trim() || !weapon) return;
    const cleanName = skinNameOrUrl.trim().replace(/^https?:\/\/[^/]+\/?/i, '').replace(/[-_]/g, ' ') || 'New Imported Skin';
    const newSkinId = `skin_imported_${Date.now()}`;
    const newSkin = {
      id: newSkinId,
      name: cleanName.charAt(0).toUpperCase() + cleanName.slice(1),
      rarity: 'Contraband' as const,
      crate: 'pubgitems.info Import',
      image: weapon.image,
      desc: `Authentic weapon skin imported directly from pubgitems.info for ${weapon.name}.`,
      unlockedBy: 'https://pubgitems.info/',
      releaseYear: '2024'
    };

    addPubgWeaponSkin(weapon, newSkin);
    setPubgWeaponSkinImportStatus(language === 'de'
      ? `✓ Skin "${newSkin.name}" erfolgreich zu ${weapon.name} hinzugefügt und ausgerüstet!`
      : `✓ Skin "${newSkin.name}" successfully added to ${weapon.name} and equipped!`
    );
  };
  const handleVehicleClick = (vehicle: any) => {
    scrollPosRef.current = { window: window.scrollY || document.documentElement.scrollTop, ronContainer: ronListRef.current ? ronListRef.current.scrollTop : 0 };
    setSelectedVehicle(vehicle); setSearchQuery(''); setIsScrollingDown(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };
  const handleBackClick = () => {
    const leavingMapId = selectedMap?.id;
    if (activeTab === 'ron') {
      setLastSelectedRonMap(null);
    } else if (activeTab === 'pubg') {
      setLastSelectedPubgMap(null);
    }
    setSelectedMap(null);
    setSelectedWeapon(null);
    setSelectedVehicle(null);
    setIsLastMapFooterOpen(false);
    setIsFooterInView(false);
    setIsScrollingDown(false);
    if (ronSubTab === 'loadout' && selectedWeapon) {
      handleSelectLoadoutCategory('armory');
    }

    // Scroll state restoration
    const isMobile = window.innerWidth < 768;
    if (isMobile && leavingMapId) {
      setTimeout(() => {
        const currentMaps = activeTab === 'ron' 
          ? allRonMaps.filter(map => map.dlc === activeDlc)
          : allPubgMaps;
        const mapIdx = currentMaps.findIndex(m => m.id === leavingMapId);
        if (mapIdx !== -1) {
          setActiveMapIndex(mapIdx);
          const containerId = activeTab === 'ron' ? 'ron-maps-mobile-container' : 'pubg-maps-mobile-container';
          const container = document.getElementById(containerId);
          if (container) {
            const itemHeight = container.clientHeight || window.innerHeight;
            
            // Temporarily bypass snapping conflicts
            container.style.scrollBehavior = 'auto';
            container.style.scrollSnapType = 'none';
            container.scrollTop = mapIdx * itemHeight;

            setTimeout(() => {
              if (container) {
                container.style.scrollBehavior = '';
                container.style.scrollSnapType = '';
              }
            }, 100);
          }
        }
      }, 50);
    } else {
      setTimeout(() => {
        window.scrollTo({ top: scrollPosRef.current.window, behavior: 'instant' });
      }, 50);
    }
  };
  const handleArticleClick = (article) => {
    scrollPosRef.current = { window: window.scrollY, ronContainer: ronListRef.current?.scrollTop || 0 };
    setSelectedArticle(article); setSearchQuery(''); setIsRonSearchOpen(false); setIsScrollingDown(false); window.scrollTo({ top: 0, behavior: 'instant' });
  };
  const handleBackFromArticle = () => { setSelectedArticle(null); setIsScrollingDown(false); };
  const handleOpenMissionFromArticle = (mapId) => {
    const map = [...allRonMaps, ...allPubgMaps].find(m => m.id === mapId);
    if (map) {
      scrollPosRef.current = { window: 0, ronContainer: 0 };
      setSelectedArticle(null); setSearchQuery(''); setIsRonSearchOpen(false); setIsScrollingDown(false);
      setActiveTab(map.game); setSelectedMap(map);
      if (map.game === 'ron') { setActiveDlc((map as any).dlc); setRonSubTab('maps'); }
      else setPubgSubTab('maps');
      scrollToPageTop();
    }
  };
  
  const handleOpenPubgCompare = (weaponA?: any, weaponB?: any) => {
    const chosenA = weaponA || allPubgWeapons[0];
    setPubgCompareWeaponA(chosenA);
    if (weaponB) {
      setPubgCompareWeaponB(weaponB);
    } else {
      const defaultB = allPubgWeapons.find(w => w.id !== chosenA?.id) || chosenA;
      setPubgCompareWeaponB(defaultB);
    }
    setIsPubgCompareOpen(true);
  };
  
  const handleMobileScroll = (e: React.UIEvent<HTMLDivElement>, dlcMaps: any[]) => {
    if (isDlcSwitching.current) return;
    const currentScrollTop = e.currentTarget.scrollTop;
    const containerHeight = e.currentTarget.clientHeight || 1;
    const scrollIndex = Math.round(currentScrollTop / containerHeight);

    if (scrollIndex >= 0 && scrollIndex < dlcMaps.length) {
      setActiveMapIndex(scrollIndex);
      setActiveCardId(dlcMaps[scrollIndex].id);
      dlcMapIndexMemory.current[activeDlc] = scrollIndex;
    }

    // Detect if footer is visible on the last map
    const isAtLastMapFooter = dlcMaps.length > 0 && currentScrollTop >= (dlcMaps.length - 1 + 0.05) * containerHeight;
    setIsFooterInView(isAtLastMapFooter);

    if (isAtLastMapFooter) {
      // Sobald der Footer auftaucht, bleibt und wird auch nicht mehr das Auswahlmenu ausgeblendet
      setIsMobileControlsVisible(true);
      setIsScrollingDown(false);
    } else {
      const delta = currentScrollTop - lastMobileScrollY.current;
      if (delta < -2) {
        // Slight scroll up: show menu and keep it up!
        setIsMobileControlsVisible(true);
        setIsScrollingDown(false);
        lastScrollUpTime.current = Date.now();
      } else if (delta > 14) {
        // Only hide on deliberate downward scroll, not right after scrolling up
        if (Date.now() - lastScrollUpTime.current > 400) {
          setIsMobileControlsVisible(false);
          setIsScrollingDown(true);
        }
      }
    }
    lastMobileScrollY.current = currentScrollTop;
  };

  const handleDlcChange = (dlcId: string) => {
    isDlcSwitching.current = true;
    setIsLastMapFooterOpen(false);
    setIsFooterInView(false);
    // Remember current DLC map index
    dlcMapIndexMemory.current[activeDlc] = activeMapIndex;

    const targetMaps = allRonMaps.filter(m => m.dlc === dlcId);
    const maxIdx = Math.max(0, targetMaps.length - 1);
    const targetMapIdx = Math.min(dlcMapIndexMemory.current[dlcId] ?? 0, maxIdx);

    setActiveDlc(dlcId);
    setActiveMapIndex(targetMapIdx);
    setShotIndexByMap({});
    
    // Attempt scroll restoration on container immediately and in timeout
    const restoreScroll = () => {
      const container = document.getElementById('ron-maps-mobile-container');
      if (container) {
        const itemHeight = container.clientHeight || window.innerHeight;
        const targetScroll = targetMapIdx * itemHeight;
        container.style.scrollSnapType = 'none';
        container.scrollTop = targetScroll;
        container.scrollTo({ top: targetScroll, behavior: 'instant' });
      }
    };

    restoreScroll();
    setTimeout(restoreScroll, 20);
    setTimeout(restoreScroll, 80);
    setTimeout(() => {
      restoreScroll();
      const container = document.getElementById('ron-maps-mobile-container');
      if (container) container.style.scrollSnapType = 'y mandatory';
      isDlcSwitching.current = false;
    }, 300);
  };

  const handleTabSwitch = (tab) => { 
    setSearchQuery(''); 
    setIsRonSearchOpen(false); 
    setIsScrollingDown(false); 
    setIsMobileControlsVisible(true);
    setShotIndexByMap({});
    setSelectedVehicle(null);
    setIsLastMapFooterOpen(false);
    setIsFooterInView(false);
    setActiveTab(tab); 
    if (tab === 'pubg') {
      setSelectedMap(lastSelectedPubgMap);
      setActiveMapIndex(0);
    } else if (tab === 'ron') {
      setSelectedMap(lastSelectedRonMap);
      const savedRonMapIdx = dlcMapIndexMemory.current[activeDlc] ?? 0;
      setActiveMapIndex(savedRonMapIdx);
    } else {
      setSelectedMap(null);
      setActiveMapIndex(0);
    }
    window.scrollTo({ top: 0, behavior: 'instant' }); 
    setIsScrolledBehindNav(false);
  };
  const handleRonSubTabSwitch = (tab) => {
    setSearchQuery('');
    setIsRonSearchOpen(false);
    setIsLastMapFooterOpen(false);
    setIsScrollingDown(false);
    setIsScrolledBehindNav(false);
    setIsMobileControlsVisible(true);
    setShotIndexByMap({});
    setRonSubTab(tab);
    if (tab === 'loadout') {
      handleSelectLoadoutCategory('overview');
      setSelectedWeapon(null);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  };

  const handleGlobalLoadoutChange = (field, value) => {
    let newLoadout = { ...globalStandardLoadout };
    newLoadout[field] = value;

    if (field === 'armor') {
      newLoadout = autoAdjustSlots(newLoadout, getArmorSlots(value));
    }
    setGlobalStandardLoadout(newLoadout);
    if (dbUser && !dbUser.isAnonymous) {
      syncUserDataToLocalDB({ globalStandardLoadout: newLoadout });
      if (isVerifiedOwnerSession(dbUser?.uid)) {
        setDoc(doc(db, 'artifacts', appId, 'users', dbUser.uid, 'globalLoadouts', 'standard'), newLoadout).catch(console.error);
      }
    } else {
      appStorage.setItem('INTACTICS_GUEST_LOADOUT', JSON.stringify(newLoadout));
    }
  };

  const handleMapLoadoutChange = (mapId, field, value, currentMapLoadout) => {
    let newLoadout = { ...currentMapLoadout };
    newLoadout[field] = value;

    if (field === 'armor') {
      newLoadout = autoAdjustSlots(newLoadout, getArmorSlots(value));
    }
    setUserMapLoadouts(prev => {
      const updated = { ...prev, [mapId]: newLoadout };
      syncUserDataToLocalDB({ userMapLoadouts: updated });
      return updated;
    });
    if (isVerifiedOwnerSession(dbUser?.uid)) {
      setDoc(doc(db, 'artifacts', appId, 'users', dbUser.uid, 'mapLoadouts', mapId), newLoadout).catch(console.error);
    }
  };

  const handleLoadMapRecommendation = (mapId, overrides) => {
    // 1. Fetch map context
    const map = [...allRonMaps, ...allPubgMaps].find(m => m.id === mapId) || selectedMap;
    const currentLoadout = userMapLoadouts[mapId] || globalStandardLoadout;

    // 2. Decide parameters based on map circumstances
    let recommendedArmor = 'heavy';
    let recommendedHeadwear = ['helmet_ballistic'];
    let recommendedLongTactical = 'util_mirror';
    let isArmoredSuspects = true;

    const lowerId = (mapId || '').toLowerCase();

    if (lowerId.includes('gas') || lowerId.includes('station')) {
      recommendedArmor = 'light';
      recommendedHeadwear = ['helmet_ballistic'];
      recommendedLongTactical = 'util_mirror';
      isArmoredSuspects = false; // civilians & low armor thugs
    } else if (lowerId.includes('valley') || lowerId.includes('tal')) {
      recommendedArmor = 'light';
      recommendedHeadwear = ['nvg']; // dark basement corridors
      recommendedLongTactical = 'util_mirror';
      isArmoredSuspects = true;
    } else if (lowerId.includes('elephant') || lowerId.includes('schule')) {
      recommendedArmor = 'heavy'; // active shooters, high tier weapons
      recommendedHeadwear = ['helmet_ballistic'];
      recommendedLongTactical = 'util_shield';
      isArmoredSuspects = true;
    } else if (lowerId.includes('neon') || lowerId.includes('club')) {
      recommendedArmor = 'heavy';
      recommendedHeadwear = ['gasmask']; // perfect for breaching club areas using CS gas
      recommendedLongTactical = 'util_shield';
      isArmoredSuspects = true;
    } else if (lowerId.includes('port') || lowerId.includes('hafen')) {
      recommendedArmor = 'heavy';
      recommendedHeadwear = ['nvg']; // large night containers
      recommendedLongTactical = 'util_launcher_flash';
      isArmoredSuspects = true;
    } else if (lowerId.includes('sanhok') || lowerId.includes('jungle')) {
      recommendedArmor = 'light';
      recommendedHeadwear = ['helmet_opcr_fast_le_high_cut_helmet'];
      recommendedLongTactical = 'util_shield';
      isArmoredSuspects = false;
    }

    // 3. Create recommended loadout template
    let newLoadout = {
      primary: currentLoadout.primary || 'f90',
      primaryAttachments: currentLoadout.primaryAttachments || { Optics: 'opt_holo', Muzzle: null, Underbarrel: 'ub_vert', Overbarrel: ['ob_flash'] },
      primaryMagsAP: isArmoredSuspects ? 3 : 1,
      primaryMagsJHP: isArmoredSuspects ? 1 : 3,
      secondary: currentLoadout.secondary || 'w_g19',
      secondaryMagsAP: isArmoredSuspects ? 2 : 0,
      secondaryMagsJHP: isArmoredSuspects ? 0 : 2,
      armor: recommendedArmor,
      headwear: recommendedHeadwear,
      longTactical: recommendedLongTactical,
      throwables: { util_flash: 0, util_cs: 0, util_stinger: 0, util_9bang: 0 },
      devices: { util_c2: 0, util_taser: 0, util_lockpick: 0, util_spray: 0 },
      preferredSkins: currentLoadout.preferredSkins || {
        'heavy': 'lspd_black',
        'light': 'lspd_black',
        'stab_vest': 'detective',
        'none': 'cop',
        'helmet_opcr_fast_le_high_cut_helmet': 'default',
        'nvg': 'gpnvg_black',
        'gasmask': 'm50',
        'flashgoggles': 'clear',
        'mask_ballistic': 'black'
      }
    };

    // Apply baseline throwables matching map strategy
    if (lowerId.includes('gas')) {
      newLoadout.throwables.util_flash = 2;
      newLoadout.throwables.util_stinger = 1;
      newLoadout.devices.util_taser = 1;
      newLoadout.devices.util_spray = 1;
    } else if (lowerId.includes('neon') || lowerId.includes('club')) {
      newLoadout.throwables.util_cs = 3;
      newLoadout.throwables.util_flash = 1;
      newLoadout.devices.util_c2 = 1;
      newLoadout.devices.util_taser = 1;
    } else if (lowerId.includes('elephant')) {
      newLoadout.throwables.util_9bang = 2;
      newLoadout.throwables.util_flash = 2;
      newLoadout.devices.util_c2 = 1;
      newLoadout.devices.util_taser = 1;
    } else if (lowerId.includes('valley')) {
      newLoadout.throwables.util_cs = 2;
      newLoadout.throwables.util_stinger = 1;
      newLoadout.devices.util_lockpick = 1;
      newLoadout.devices.util_c2 = 1;
    } else {
      newLoadout.throwables.util_flash = 2;
      newLoadout.throwables.util_stinger = 1;
      newLoadout.devices.util_c2 = 1;
      newLoadout.devices.util_taser = 1;
    }

    // 4. Fill up all remaining slots greedily! "Dabei sollen immer alle Slots belegt werden."
    const maxSlots = getArmorSlots(newLoadout.armor);
    let attempts = 0;
    while (getUsedSlots(newLoadout) < maxSlots && attempts < 100) {
      attempts++;
      const currentUsed = getUsedSlots(newLoadout);
      const needed = maxSlots - currentUsed;

      if (needed > 0) {
        const totalPrimaryMags = newLoadout.primaryMagsAP + newLoadout.primaryMagsJHP;
        const totalSecondaryMags = newLoadout.secondaryMagsAP + newLoadout.secondaryMagsJHP;

        // First priority: ensure at least 4 primary magazines
        if (totalPrimaryMags < 4) {
          if (isArmoredSuspects) newLoadout.primaryMagsAP++;
          else newLoadout.primaryMagsJHP++;
          continue;
        }

        // Second priority: ensure at least 2 secondary magazines
        if (totalSecondaryMags < 2) {
          if (isArmoredSuspects) newLoadout.secondaryMagsAP++;
          else newLoadout.secondaryMagsJHP++;
          continue;
        }

        // Third priority: fill remaining capacity with appropriate throwables / devices
        if (lowerId.includes('neon') && newLoadout.throwables.util_cs < 4) {
          newLoadout.throwables.util_cs++;
        } else if (lowerId.includes('elephant') && newLoadout.throwables.util_9bang < 3) {
          newLoadout.throwables.util_9bang++;
        } else if (newLoadout.throwables.util_flash < 4) {
          newLoadout.throwables.util_flash++;
        } else {
          // Absolute fallback: AP/JHP primary mags
          if (isArmoredSuspects) newLoadout.primaryMagsAP++;
          else newLoadout.primaryMagsJHP++;
        }
      }
    }

    // Final safety adjustment
    newLoadout = autoAdjustSlots(newLoadout, maxSlots);

    // Apply with overrides if provided
    if (overrides) {
      newLoadout = { ...newLoadout, ...overrides };
      newLoadout = autoAdjustSlots(newLoadout, maxSlots);
    }

    setUserMapLoadouts(prev => {
      const updated = { ...prev, [mapId]: newLoadout };
      syncUserDataToLocalDB({ userMapLoadouts: updated });
      return updated;
    });

    if (isVerifiedOwnerSession(dbUser?.uid)) {
      setDoc(doc(db, 'artifacts', appId, 'users', dbUser.uid, 'mapLoadouts', mapId), newLoadout).catch(console.error);
    }
  };

  const saveMapProgress = async () => {
    if (!selectedMap) return;
    const updatedProgress = {
      ...mapProgress,
      [selectedMap.id]: { difficulty: tempDiff, rank: tempRank }
    };
    setMapProgress(updatedProgress);
    syncUserDataToLocalDB({ mapProgress: updatedProgress });

    if (isVerifiedOwnerSession(dbUser?.uid)) {
      await setDoc(doc(db, 'artifacts', appId, 'users', dbUser.uid, 'progress', 'maps'), { records: updatedProgress }, { merge: true }).catch(console.error);
    }

    const reportMap = {
      'S': "LSPD SWAT reports complete tactical victory. Suspects neutralized or taken into custody with zero civilian casualties. A textbook display of tactical excellence.",
      'A': "Mission concluded successfully. Exemplary tactical execution with minor procedural deviations.",
      'B': "Mission concluded. Primary objectives secured; slight perimeter complications delayed extraction.",
      'C': "Operation concluded. Core threats neutralized, though collateral breaches occurred.",
      'D': "Controversy over tactical engagement. Although hostiles were eliminated, civilian injuries were severe.",
      'E': "Catastrophic breach. Significant friendly and civilian casualties. Press raising scrutiny.",
      'F': "Critical tactical failure. Internal disciplinary investigation initiated into the incident commander."
    };
    const newReport = {
      rank: tempRank,
      text: reportMap[tempRank],
      timestamp: new Date().toISOString()
    };

    setUserMapReports(prev => ({ ...prev, [selectedMap.id]: newReport }));

    setMissionReports(prev => [{ id: `report-${Date.now()}`, mapId: selectedMap.id, rank: tempRank, difficulty: tempDiff, at: Date.now() }, ...prev]);
  };

  // Local Storage & IndexedDB Account Database Helpers (Never automatically deleted)
  const getLocalAccounts = () => {
    return getStoredAccountsSync();
  };

  const saveLocalAccounts = (accounts: any) => {
    saveStoredAccountsSync(accounts);
  };

  const syncUserDataToLocalDB = (updates) => {
    if (!currentUser?.username) return;
    try {
      const accounts = getLocalAccounts();
      const userRecord = accounts[currentUser.username];
      if (userRecord) {
        accounts[currentUser.username] = { ...userRecord, ...updates };
        saveLocalAccounts(accounts);
      }
    } catch (err) {
      console.error('Error syncing user data:', err);
    }
  };

  // Other operators see ranks and standard loadout in the dossier.
  useEffect(() => {
    if (squadCloudState === 'ready') publishOperator(mapProgress, globalStandardLoadout);
  }, [squadCloudState, mapProgress, globalStandardLoadout]);

  /** Signs in with Google. The callsign linked to the Google account becomes the account in this browser. */
  const handleGoogleLogin = async () => {
    setAuthError('');
    const connection = await connectSquadCloud();
    let callsign = connection.callsign;
    if (connection.success && !callsign) {
      if (!username.trim()) {
        setAuthError(language === 'de' ? 'Fast fertig: Trag oben deinen Rufnamen ein und klick noch einmal auf Google.' : 'Almost done: enter your callsign above and click Google again.');
        return;
      }
      const claimed = await claimCallsign(username);
      if (!claimed.success) {
        setAuthError(claimed.message);
        return;
      }
      callsign = cloudCallsign();
    }
    if (!callsign) {
      setAuthError(connection.message);
      return;
    }

    const accounts = getLocalAccounts();
    if (!accounts[callsign]) {
      // Signing in with a password stays impossible for this account, because it has none.
      accounts[callsign] = {
        username: callsign,
        mapProgress: {},
        globalStandardLoadout: DEFAULT_STANDARD_LOADOUT,
        userMapLoadouts: {},
        userAttachments: {},
        userObjectives: {},
        userBlueprints: {},
        pbUrl: null
      };
      saveLocalAccounts(accounts);
    }
    openAccount(accounts[callsign]);
  };

  /** Shows a stored account as the signed-in one. */
  const openAccount = (record: any) => {
    const savedUserSnapshot = { username: record.username, pbUrl: record.pbUrl };
    setCurrentUser(savedUserSnapshot);
    setDbUser({ uid: `local_${record.username}`, email: `${record.username}@intactics.user`, isAnonymous: false });
    appStorage.setItem('INTACTICS_LOGGED_IN_USER', JSON.stringify(savedUserSnapshot));

    setMapProgress(record.mapProgress || {});
    setGlobalStandardLoadout(record.globalStandardLoadout || DEFAULT_STANDARD_LOADOUT);
    setUserMapLoadouts(record.userMapLoadouts || {});
    setUserAttachments(record.userAttachments || {});
    setUserObjectives(record.userObjectives || {});
    setUserBlueprints(record.userBlueprints || {});

    setShowAuthModal(false);
    setShowProfileModal(true);
    setUsername('');
    setPassword('');
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');

    const inputUsername = username.trim().toLowerCase();
    if (inputUsername === 'superadminfortac') {
      if (await isSuperadminSecret(password)) {
        const savedUserSnapshot = { username: 'superadminfortac', pbUrl: null };
        setCurrentUser(savedUserSnapshot);
        setDbUser({ uid: `local_superadminfortac`, email: `superadminfortac@intactics.user`, isAnonymous: false });
        appStorage.setItem('INTACTICS_LOGGED_IN_USER', JSON.stringify(savedUserSnapshot));

        const accounts = getLocalAccounts();
        if (!accounts['superadminfortac']) {
          accounts['superadminfortac'] = {
            username: 'superadminfortac',
            mapProgress: {},
            globalStandardLoadout: DEFAULT_STANDARD_LOADOUT,
            userMapLoadouts: {},
            userAttachments: {},
            userObjectives: {},
            userBlueprints: {},
            pbUrl: null
          };
          saveLocalAccounts(accounts);
        }

        const userRecord = accounts['superadminfortac'];
        setMapProgress(userRecord.mapProgress || {});
        setGlobalStandardLoadout(userRecord.globalStandardLoadout || DEFAULT_STANDARD_LOADOUT);
        setUserMapLoadouts(userRecord.userMapLoadouts || {});
        setUserAttachments(userRecord.userAttachments || {});
        setUserObjectives(userRecord.userObjectives || {});
        setUserBlueprints(userRecord.userBlueprints || {});

        attemptSuperadminEmailAuth(password).catch(() => {});

        setShowAuthModal(false);
        setShowProfileModal(true);
        setUsername('');
        setPassword('');
        return;
      } else {
        setAuthError("Incorrect password for superadminfortac.");
        return;
      }
    }

    if (password.length < 4) {
      setAuthError(language === 'de' ? 'Passwort muss mindestens 4 Zeichen lang sein.' : 'Password needs at least 4 characters.');
      return;
    }

    const cleanUsername = username.trim().toLowerCase().replace(/[^a-z0-9_]/g, '');
    if (cleanUsername.length < 3) {
      setAuthError("Username invalid (min. 3 alphanumeric characters).");
      return;
    }

    const accounts = getLocalAccounts();

    try {
      if (authMode === 'register') {
        if (accounts[cleanUsername] || ['admin', 'franzmichaelb'].includes(cleanUsername)) {
          setAuthError(language === 'de' ? 'Dieser Operator-Rufname ist bereits vergeben!' : 'This callsign is already taken.');
          return;
        }

        const newUser = {
          username: cleanUsername,
          passwordHash: await hashSecret(password),
          mapProgress: {},
          globalStandardLoadout: DEFAULT_STANDARD_LOADOUT,
          userMapLoadouts: {},
          userAttachments: {},
          userObjectives: {},
          userBlueprints: {},
          pbUrl: null
        };

        accounts[cleanUsername] = newUser;
        saveLocalAccounts(accounts);

        const savedUserSnapshot = { username: cleanUsername, pbUrl: null };
        setCurrentUser(savedUserSnapshot);
        setDbUser({ uid: `local_${cleanUsername}`, email: `${cleanUsername}@intactics.user`, isAnonymous: false });
        appStorage.setItem('INTACTICS_LOGGED_IN_USER', JSON.stringify(savedUserSnapshot));

        // Load fresh user data
        setMapProgress({});
        setGlobalStandardLoadout(DEFAULT_STANDARD_LOADOUT);
        setUserMapLoadouts({});
        setUserAttachments({});
        setUserObjectives({});
        setUserBlueprints({});

        setShowAuthModal(false);
        setShowProfileModal(true);
        setUsername('');
        setPassword('');
      } else {
        const userRecord = accounts[cleanUsername];
        const enteredHash = await hashSecret(password);
        const matches = userRecord && (userRecord.passwordHash ? userRecord.passwordHash === enteredHash : userRecord.password === password);
        if (!matches) {
          setAuthError(language === 'de' ? 'Rufname oder Passwort ist falsch.' : 'Invalid password or username.');
          return;
        }
        // Accounts from older versions stored the password as plain text: replace it with the hash.
        if (!userRecord.passwordHash) {
          userRecord.passwordHash = enteredHash;
          delete userRecord.password;
          saveLocalAccounts(accounts);
        }

        openAccount(userRecord);
      }
    } catch (err: any) {
      setAuthError("Authentication failed.");
    }
  };

  const handleLogout = () => {
    appStorage.removeItem('INTACTICS_LOGGED_IN_USER');
    signOutCloudAuth().catch(() => {});
    setCurrentUser(null);
    setDbUser({ uid: 'guest_operator', isAnonymous: true });
    setMapProgress({});
    setGlobalStandardLoadout(DEFAULT_STANDARD_LOADOUT);
    setUserMapLoadouts({});
    setUserAttachments({});
    setUserObjectives({});
    setUserBlueprints({});
    setShowProfileModal(false);
    setShowCompletionsList(false);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCurrentUser(prev => ({ ...prev, pbUrl: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const answerHomeInbox = async (itemId: string, answer: typeof acceptInboxItem) => {
    const name = squadIdentity(currentUser?.username && currentUser.username !== 'Anonymous Operator' ? currentUser.username : null);
    if (!name) return;
    const res = await answer(name, itemId);
    showTacticalToast(res.message, res.success ? 'success' : 'error');
  };
  const handleHomeAcceptInbox = (itemId: string) => answerHomeInbox(itemId, acceptInboxItem);
  const handleHomeDeclineInbox = (itemId: string) => answerHomeInbox(itemId, declineInboxItem);

  const getAverageRank = () => {
    const records: any[] = Object.values(mapProgress);
    if (records.length === 0) return 'N/A';
    const rankValues = { 'S': 6, 'A': 5, 'B': 4, 'C': 3, 'D': 2, 'E': 1, 'F': 0 };
    const reverseRanks = ['F', 'E', 'D', 'C', 'B', 'A', 'S'];
    const sum = records.reduce((acc, val) => acc + (rankValues[val.rank] || 0), 0);
    const avg = Math.round(sum / records.length);
    return reverseRanks[avg] || 'F';
  };

  const intelFeed: FeedEntry[] = useMemo(() => {
    const maps = [...allRonMaps, ...allPubgMaps];
    const reports = missionReports.flatMap(report => {
      const map = maps.find(m => m.id === report.mapId);
      if (!map) return [];
      const de = language === 'de';
      return [{
        id: report.id,
        mapId: map.id,
        type: 'UPDATE' as const,
        headline: de ? `Euer Team schließt ${map.name} mit Rang ${report.rank} ab` : `Your team clears ${map.name} with rank ${report.rank}`,
        text: de ? `Schwierigkeit: ${report.difficulty}. Das Ergebnis ist in deinem Dossier gespeichert.` : `Difficulty: ${report.difficulty}. The result is saved in your dossier.`,
        details: '',
        tip: '',
        image: map.image,
        when: formatRelativeTime(new Date(report.at)),
        place: map.name,
        map
      }];
    });
    return [...reports, ...buildFeed(maps, language)];
  }, [missionReports, language, customRonMaps, customPubgMaps, deletedBaseMapIds]);
  // The map card that fills the phone screen in the list.
  const visibleMobileMap = [...allRonMaps, ...allPubgMaps].find(m => m.id === activeCardId && m.game === activeTab)
    || (activeTab === 'pubg' ? allPubgMaps : allRonMaps.filter(m => m.dlc === activeDlc))[activeMapIndex];

  const openArticle = selectedArticle && intelFeed.find(entry => entry.id === selectedArticle.id);

  const renderSearchResults = () => {
    const query = searchQuery.toLowerCase();
    let resultsMaps = [], resultsWeapons = [], resultsNews = [], resultsUtilities = [];

    if (activeTab === 'home' || activeTab === 'ron') {
      resultsMaps = [...resultsMaps, ...allRonMaps.filter(m => {
        const dlcObj = dlcs.find(d => d.id === (m.dlc || 'base'));
        const dlcLabel = dlcObj ? dlcObj.label.toLowerCase() : (m.dlc || '').toLowerCase();
        return (
          m.name.toLowerCase().includes(query) ||
          (m.codename && m.codename.toLowerCase().includes(query)) ||
          (m.situation && m.situation.toLowerCase().includes(query)) ||
          (m.dlc && m.dlc.toLowerCase().includes(query)) ||
          dlcLabel.includes(query)
        );
      })];
      resultsWeapons = [...allRonWeapons.filter(w => w.name.toLowerCase().includes(query) || (w.type && w.type.toLowerCase().includes(query)))];
      resultsUtilities = [...RON_UTILITIES.filter(u => u.name.toLowerCase().includes(query) || (u.desc && u.desc.toLowerCase().includes(query)) || (u.category && u.category.toLowerCase().includes(query)))];
    }
    if (activeTab === 'home' || activeTab === 'pubg') {
      resultsMaps = [...resultsMaps, ...allPubgMaps.filter(m => m.name.toLowerCase().includes(query) || (m.info && m.info.toLowerCase().includes(query)))];
    }
    if (activeTab === 'home') {
      resultsNews = intelFeed.filter(n => `${n.headline} ${n.text} ${n.map.name}`.toLowerCase().includes(query));
    }

    const totalResults = resultsMaps.length + resultsWeapons.length + resultsNews.length + resultsUtilities.length;

    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 w-full max-w-7xl mx-auto pb-10 pt-4">
        {resultsNews.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white border-b border-white/10 pb-2">Intel / News</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {resultsNews.map((news: FeedEntry) => (
                <GlassCard
                  key={news.id}
                  onClick={() => handleArticleClick(news)}
                  onMouseEnter={() => setHoveredMapImage(news.image)}
                  onMouseLeave={() => setHoveredMapImage(null)}
                  className="p-4 cursor-pointer hover:bg-white/10 border border-transparent"
                >
                  <h4 className="font-bold text-white/90">{news.headline}</h4>
                  <p className="text-xs text-white/50 line-clamp-2 mt-1">{news.text}</p>
                </GlassCard>
              ))}
            </div>
          </div>
        )}
        {resultsMaps.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <span>Operations / Maps</span>
                <span className="text-xs font-mono font-normal text-white/40">({resultsMaps.length})</span>
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto w-full">
              {resultsMaps.map((m, idx) => {
                const isRon = m.game === 'ron';
                const dlcId = m.dlc || 'base';
                const dlcObj = dlcs.find(d => d.id === dlcId);
                const isDlc = isRon && Boolean(m.dlc && m.dlc !== 'base');
                const dlcLabel = dlcObj ? dlcObj.label : (m.dlc ? m.dlc.replace(/_/g, ' ').toUpperCase() : 'READY OR NOT');
                const dlcBadgeText = isRon 
                  ? (isDlc ? `DLC: ${dlcLabel}` : 'BASE GAME')
                  : 'PUBG BATTLEGROUNDS';
                const redTitle = m.codename 
                  ? m.codename 
                  : (m.game === 'pubg' ? (m.size ? `SIZE: ${m.size}` : 'BATTLEGROUND') : 'OPERATION');

                return (
                  <GlassCard
                    key={`${m.id}-${m.game || ''}-${idx}`}
                    onClick={() => handleMapClick(m)}
                    onMouseEnter={() => setHoveredMapImage(m.image)}
                    onMouseLeave={() => setHoveredMapImage(null)}
                    className="h-[260px] md:h-[300px] cursor-pointer group border border-white/10 overflow-hidden rounded-[1.75rem] md:rounded-[2rem] relative bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-[35px] shadow-[inset_0_1.5px_0_rgba(255,255,255,0.15),0_20px_50px_rgba(0,0,0,0.85)] hover:border-[#e31e24]/40"
                  >
                    {/* Deep ambient backplate */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#020205]/60 via-[#07070a]/20 to-[#0c0c10]/40 -z-10 pointer-events-none" />

                    <Img
                      src={m.image}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-45 mix-blend-lighten"
                      style={{ objectPosition: m.imagePosition || 'center' }}
                      alt={m.name}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none" />

                    {/* TOP BADGE: Origin DLC / Game */}
                    <div className="absolute top-4 right-4 z-20">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9.5px] font-black uppercase font-mono tracking-widest backdrop-blur-md shadow-xl border ${
                        isDlc
                          ? 'bg-red-950/80 border-red-500/50 text-red-200 shadow-[0_0_15px_rgba(239,68,68,0.25)]'
                          : 'bg-black/75 border-white/20 text-white/80'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${isDlc ? 'bg-red-500 shadow-[0_0_8px_#ef4444] animate-pulse' : 'bg-blue-400'}`} />
                        {dlcBadgeText}
                      </span>
                    </div>

                    {/* BOTTOM DETAILS */}
                    <div className="absolute bottom-6 left-6 right-6 z-20">
                      <div className="flex items-center gap-2 flex-wrap mb-1.5">
                        <p className="text-[10.5px] md:text-[11px] font-black uppercase text-red-500 tracking-[0.25em] font-mono drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                          {redTitle}
                        </p>
                        {isRon && (
                          <span className={`text-[8.5px] font-black uppercase tracking-wider font-mono px-2 py-0.5 rounded border ${
                            isDlc
                              ? 'bg-red-950/70 border-red-500/40 text-red-300'
                              : 'bg-white/10 border-white/15 text-white/60'
                          }`}>
                            {dlcBadgeText}
                          </span>
                        )}
                        {mapProgress[m.id] && (
                          <span className="text-[9px] font-black uppercase tracking-widest text-[#2563eb] font-mono bg-blue-600/15 border border-blue-500/30 px-2 py-0.5 rounded-md">
                            {t('ron_completed', 'Completed')} ({mapProgress[m.id].rank})
                          </span>
                        )}
                      </div>
                      <h4 className="text-2xl md:text-3xl font-black uppercase italic text-white tracking-tight leading-none drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)] truncate">
                        {m.name}
                      </h4>
                      {(m.situation || m.info) && (
                        <p className="text-white/50 text-xs font-medium font-sans mt-2 line-clamp-2 max-w-xl leading-relaxed">
                          {getLocalizedMapField(m, 'situation', language) || m.info}
                        </p>
                      )}
                    </div>
                  </GlassCard>
                );
              })}
            </div>
          </div>
        )}
        {resultsWeapons.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white border-b border-white/10 pb-2">Armory / Weapons</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {resultsWeapons.map((w, idx) => (
                <GlassCard key={`${w.id}-${idx}`} onClick={() => handleWeaponClick(w)} className="relative h-[200px] md:h-[250px] overflow-hidden border-white/5 bg-[#111] cursor-pointer group border border-transparent">
                  <div className="absolute inset-0 p-4 pt-8 md:p-8 flex items-center justify-center pointer-events-none">
                    <Img src={w.image} alt={w.name} className="w-[80%] h-auto object-contain transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent pointer-events-none"></div>
                  <div className="absolute bottom-4 left-6 pointer-events-none">
                    <p className="text-gray-400 font-bold text-[10px] uppercase tracking-widest mb-1">{w.type}</p>
                    <h3 className="text-3xl font-black text-white uppercase tracking-tighter leading-none">{w.name}</h3>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        )}
        {resultsUtilities.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white border-b border-white/10 pb-2">Equipment / Tools</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {resultsUtilities.map((u, idx) => (
                <GlassCard key={`${u.id}-${idx}`} className="p-6 border border-white/5 bg-[#0f0f0f]/80">
                  <span className="text-[9px] text-[#cc2e2e] font-black uppercase tracking-widest bg-[#cc2e2e]/10 border border-[#cc2e2e]/20 px-2.5 py-1 rounded inline-block">{u.category || 'Utility'}</span>
                  <h5 className="text-lg font-black text-white uppercase mt-3">{u.name}</h5>
                  <p className="text-xs text-white/50 mt-2 leading-relaxed">{u.desc}</p>
                </GlassCard>
              ))}
            </div>
          </div>
        )}

        {totalResults === 0 && (
          <div className="text-center py-12">
            <AlertTriangle size={48} className="mx-auto text-white/20 mb-4" />
            <p className="text-white/40 font-mono uppercase tracking-widest text-sm">No entries found for "{searchQuery}"</p>
          </div>
        )}
      </motion.div>
    );
  };

  const renderHome = () => {
    if (openArticle) {
      return (
        <IntelArticle
          entry={openArticle}
          language={language}
          onBack={handleBackFromArticle}
          onOpenMap={() => handleOpenMissionFromArticle(openArticle.mapId)}
          onPhoto={index => setLightbox({ isOpen: true, images: openArticle.map.screenshots, labels: openArticle.map.screenshotLabels, currentIndex: index })}
        />
      );
    }

    const pendingMissions = [...allRonMaps, ...allPubgMaps].filter(m => !mapProgress[m.id]);
    const completedMissions = [...allRonMaps, ...allPubgMaps].filter(m => !!mapProgress[m.id]);

    const handleBriefingOpen = (map: any) => {
      setSelectedMap(map);
      setActiveTab(map.game);
      if (map.game === 'ron') {
        setActiveDlc(map.dlc || 'base');
        setRonSubTab('maps');
      } else {
        setPubgSubTab('maps');
      }
      setIsScrollingDown(false);
      scrollToPageTop();
    };

    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pb-32 md:pb-20 space-y-8 md:space-y-12">
        <div className="flex flex-col items-center text-center space-y-4 mb-8 md:mb-16">
          <h1 className="text-6xl sm:text-7xl md:text-[10rem] font-black tracking-tighter text-white select-none italic leading-none">in<span className="text-blue-500">TACTICS</span></h1>
          <div className="flex items-center gap-3 bg-white/5 px-4 md:px-6 py-2 rounded-full border border-white/10 backdrop-blur-xl">
             <Activity size={12} className="text-green-500 animate-pulse" />
             <span className="text-[10px] font-black tracking-widest uppercase text-white/60">Ready or Not Layout & Tactical Intelligence</span>
          </div>
          {(() => {
            const currentUsername = (currentUser && currentUser.username && currentUser.username !== 'Anonymous Operator') 
              ? currentUser.username 
              : null;
            if (!currentUsername) return null;
            const opRec = getOperatorByUsername(squadIdentity(currentUsername) as string);
            const inboxCount = (opRec?.inbox || []).length;
            const pubgRank = opRec?.globalStandardLoadout?.pubgSurvivalRank || 'GOLD';
            const chickenDinners = opRec?.globalStandardLoadout?.pubgChickenDinners || '0';
            const squadCount = getUserSquads(currentUsername).length;
            return (
              <motion.div 
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="mt-6 p-5 max-w-2xl mx-auto rounded-3xl bg-blue-500/10 border border-blue-500/25 text-left flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl backdrop-blur-2xl"
              >
                <div className="space-y-1 text-left">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                    <span className="text-[10px] font-black tracking-widest uppercase text-white/55">OPERATOR-STATUS: ONLINE</span>
                  </div>
                  <h4 className="text-white font-black text-sm uppercase italic">Hangar Command Operations Center</h4>
                  <p className="text-white/60 text-xs leading-relaxed">
                    Welcome, <strong className="text-white font-bold">{currentUsername}</strong>. You have <span className="text-yellow-400 font-black">{inboxCount} pending messages/requests</span>, active in <span className="text-blue-400 font-bold">{squadCount} squad(s)</span>. Tactical rating average is <span className="text-green-400 font-bold">{getAverageRank()}</span> (RoN) and rank <span className="text-amber-400 font-bold uppercase">{pubgRank}</span> with <span className="text-white font-bold">{chickenDinners} extractions</span> (PUBG).
                  </p>
                </div>
                <div className="flex gap-2 w-full md:w-auto justify-end">
                  <button 
                    onClick={() => { setProfileActiveSubTab('inbox'); setShowProfileModal(true); }}
                    className="px-4 py-2 bg-yellow-500 hover:bg-yellow-400 text-black text-[10px] uppercase font-black tracking-wider rounded-xl transition-all shadow-[0_0_10px_rgba(234,179,8,0.2)] cursor-pointer"
                  >
                    Inbox ({inboxCount})
                  </button>
                  <button 
                    onClick={() => { setProfileActiveSubTab('squads'); setShowProfileModal(true); }}
                    className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-[10px] uppercase font-black tracking-wider rounded-xl transition-all cursor-pointer"
                  >
                    Squads ({squadCount})
                  </button>
                </div>
              </motion.div>
            );
          })()}
          {!dbUser || dbUser.isAnonymous ? (
             <div className="flex gap-3">
               <button onClick={() => { setAuthMode('login'); setAuthError(''); setShowAuthModal(true); }} className="px-6 py-2.5 border border-blue-500/30 bg-blue-500/10 rounded-full hover:bg-blue-500/20 text-xs text-white uppercase font-black tracking-widest flex items-center gap-2 shadow-[0_0_15px_rgba(59,130,246,0.15)] cursor-pointer">
                 <User size={14} className="text-blue-400" />
                 {t('hub_apply_duty')}
               </button>
             </div>
          ) : null}
        </div>

        <GlobalSearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} placeholder={t('hub_search_placeholder')} />

        {searchQuery ? renderSearchResults() : (
          <div className="space-y-8 md:space-y-12">
            
            {/* OPERATOR CONTROL HUB */}
            <OperatorHub
              currentUser={currentUser}
              mapProgress={mapProgress}
              allRonMaps={allRonMaps}
              allPubgMaps={allPubgMaps}
              setShowProfileModal={setShowProfileModal}
              setProfileActiveSubTab={setProfileActiveSubTab}
              setShowAuthModal={setShowAuthModal}
              setAuthMode={setAuthMode}
              setAuthError={setAuthError}
              getAverageRank={getAverageRank}
              handleBriefingOpen={handleBriefingOpen}
              handleHomeAcceptInbox={handleHomeAcceptInbox}
              handleHomeDeclineInbox={handleHomeDeclineInbox}
            />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
              <div className="lg:col-span-2 space-y-6 md:space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
                   <GlassCard 
                     onClick={() => handleTabSwitch('ron')} 
                     onMouseEnter={() => setHoveredMapImage("user:home-ready-or-not")}
                     onMouseLeave={() => setHoveredMapImage(null)}
                     className="p-6 md:p-10 border border-transparent hover:border-red-500/20 cursor-pointer"
                   >
                     <Shield size={32} className="text-red-500 mb-4 md:mb-6" />
                     <h2 className="text-2xl md:text-3xl font-black text-white italic uppercase tracking-tighter">Ready or Not</h2>
                     <p className="text-white/40 text-xs md:text-sm mt-2">{language === 'de' ? 'SWAT-Einsätze, Waffenkammer und interaktive Grundrisse.' : 'SWAT operations, armory and interactive blueprints.'}</p>
                   </GlassCard>
                   
                   <GlassCard 
                     onClick={() => handleTabSwitch('pubg')} 
                     onMouseEnter={() => setHoveredMapImage("user:home-pubg")}
                     onMouseLeave={() => setHoveredMapImage(null)}
                     className="p-6 md:p-10 border border-transparent hover:border-yellow-500/20 cursor-pointer"
                   >
                     <Crosshair size={32} className="text-yellow-500 mb-4 md:mb-6" />
                     <h2 className="text-2xl md:text-3xl font-black text-white italic uppercase tracking-tighter">PUBG</h2>
                     <p className="text-white/40 text-xs md:text-sm mt-2">{language === 'de' ? 'Karten, Waffen, Skins und Fahrzeuge.' : 'Maps, weapons, skins and vehicles.'}</p>
                   </GlassCard>
                </div>

                <GlassCard className="p-6 md:p-8 border border-transparent bg-black/35 backdrop-blur-3xl">
                   <IntelFeed entries={intelFeed} language={language} onOpen={handleArticleClick} onHover={setHoveredMapImage} />
                </GlassCard>
                 {/* PUBG Side Infos Card */}
                 <GlassCard className="p-6 md:p-8 border border-yellow-500/20 bg-gradient-to-b from-yellow-950/15 via-black/40 to-transparent flex flex-col gap-6 text-left relative overflow-hidden">
                   <div className="absolute -top-6 -inset-x-6 md:-top-8 md:-inset-x-8 h-[2px] bg-yellow-500/60" />
                   
                   <div className="border-b border-white/10 pb-5 flex gap-3 justify-between items-center">
                     <h3 className="text-xs font-black uppercase tracking-widest text-yellow-500 flex items-center gap-2">
                        <Crosshair size={14} className="animate-spin-slow shrink-0 text-yellow-500" /> PUBG SURVIVAL INTEL
                     </h3>
                     <span className="text-[8px] font-mono text-yellow-400 bg-yellow-500/10 border border-yellow-500/35 px-2 py-0.5 rounded uppercase font-black tracking-widest animate-pulse">{language === 'de' ? 'Radar aktiv' : 'Radar live'}</span>
                   </div>

                   <div className="space-y-5 text-xs pt-1">
                     {/* Section 1: Active Season Meta Weapon */}
                     <div className="space-y-2">
                       <span className="text-[10px] font-mono font-black text-white/60 uppercase tracking-wider block">{language === 'de' ? '🔥 Waffen-Meta (Season-Trend):' : '🔥 Weapon meta (season trend):'}</span>
                       <div className="bg-white/[0.03] border border-white/10 p-3.5 px-4 rounded-xl flex items-center justify-between gap-3 shadow-sm hover:border-yellow-500/30 transition-colors">
                         <div className="space-y-0.5">
                           <span className="font-bold text-white text-xs block">Beryl M762 & Dragunov</span>
                           <p className="text-[10px] text-white/50 font-mono leading-relaxed">{language === 'de' ? 'AR und DMR kombiniert für nahe und weite Distanz' : 'AR and DMR combined for close and long range'}</p>
                         </div>
                         <span className="text-[9px] bg-red-600/15 text-red-400 font-mono font-black border border-red-500/30 px-2 py-1 rounded-md shrink-0">META</span>
                       </div>
                     </div>

                     {/* Section 2: Hotdrops & Tactical Advice */}
                     <div className="space-y-2">
                       <span className="text-[10px] font-mono font-black text-white/60 uppercase tracking-wider block">{language === 'de' ? '⚠️ Riskante Hot Drops:' : '⚠️ High-risk hot drops:'}</span>
                       <div className="grid grid-cols-2 gap-3">
                         <div className="bg-white/[0.03] border border-white/10 p-3 px-3.5 rounded-xl space-y-1 hover:border-yellow-500/30 transition-colors shadow-sm">
                           <span className="font-bold text-yellow-500 text-[11px] block font-sans">ERANGEL:</span>
                           <span className="text-white/70 text-[10px] block font-mono">Pochinki / Mil-Base</span>
                         </div>
                         <div className="bg-white/[0.03] border border-white/10 p-3 px-3.5 rounded-xl space-y-1 hover:border-yellow-500/30 transition-colors shadow-sm">
                           <span className="font-bold text-yellow-500 text-[11px] block font-sans">MIRAMAR:</span>
                           <span className="text-white/70 text-[10px] block font-mono">Pecado / Hacienda</span>
                         </div>
                       </div>
                     </div>

                     {/* Section 3: Map Intel Alert */}
                     <div className="bg-yellow-500/5 border border-yellow-500/25 rounded-2xl p-4 text-xs space-y-2 shadow-sm">
                       <h5 className="font-black text-yellow-500 uppercase tracking-wider text-xs flex items-center gap-2">
                         📣 Blue Chip Transmitters
                       </h5>
                       <p className="text-white/80 leading-relaxed font-sans text-[11px]">
                         {language === 'de' ? 'Hol die Blue Chips gefallener Mitspieler und bring sie zu einem Funkturm, um dein Team zurück ins Match zu rufen.' : "Recover fallen teammates' Blue Chips and bring them to a Blue Chip tower to recall them into the match."}
                       </p>
                     </div>
                   </div>
                 </GlassCard>
              </div>

              {/* COLUMN 3: PROMOTED UNCOMPLETED MISSIONS */}
              <div className="space-y-6 md:space-y-8">
                 <GlassCard className="p-6 md:p-8 border border-red-500/20 bg-gradient-to-b from-red-950/20 via-black/40 to-transparent flex flex-col gap-5 text-left relative overflow-hidden">
                  
                  {/* Neon top marker */}
                  <div className="absolute -top-6 -inset-x-6 md:-top-8 md:-inset-x-8 h-[2px] bg-red-600/60" />

                  <div className="border-b border-white/10 pb-5 flex gap-3 justify-between items-center">
                    <h3 className="text-xs font-black uppercase tracking-widest text-red-500 flex items-center gap-2">
                       <AlertTriangle size={14} className="animate-bounce shrink-0 text-red-500" /> {t('hub_urgent_ops')}
                    </h3>
                    <span className="text-[10px] bg-red-600/20 text-red-400 border border-red-500/30 font-mono font-black px-2.5 py-1 rounded-md animate-pulse">{pendingMissions.length} {language === 'de' ? 'OFFEN' : 'OPEN'}</span>
                  </div>

                  {/* Completion status bar */}
                  {(() => {
                    const totalMissions = allRonMaps.length + allPubgMaps.length;
                    const completionRate = totalMissions > 0 ? Math.round((completedMissions.length / totalMissions) * 100) : 0;
                    return (
                      <div className="space-y-2 pt-2.5">
                        <div className="flex justify-between items-center text-[10px] font-mono font-black uppercase tracking-wider text-white/60">
                          <span>{t('hub_securing_rate')}</span>
                          <span className={`${completionRate > 50 ? 'text-green-400' : 'text-yellow-500'}`}>{completedMissions.length} / {totalMissions} ({completionRate}%)</span>
                        </div>
                        <div className="w-full h-2 bg-white/5 border border-white/10 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-red-600 to-yellow-500 rounded-full transition-all duration-1000" style={{ width: `${completionRate}%` }} />
                        </div>
                      </div>
                    );
                  })()}

                  <p className="text-[11px] text-white/50 leading-relaxed font-sans text-left pt-1">
                     {t('hub_urgent_ops_desc')}
                  </p>

                  <div className="space-y-3.5">
                    {pendingMissions.length > 0 ? (
                      pendingMissions.slice(0, 4).map((map, idx) => (
                        <div 
                          key={`${map.id}-${idx}`} 
                          onClick={() => handleBriefingOpen(map)}
                          onMouseEnter={() => setHoveredMapImage(map.image)}
                          onMouseLeave={() => setHoveredMapImage(null)}
                          className="group relative h-24 rounded-xl overflow-hidden border border-blue-500/20 hover:border-blue-500/50 cursor-pointer transition-all duration-300 shadow-lg flex flex-col justify-end p-3 bg-black"
                        >
                          <div 
                            className="absolute inset-0 bg-cover bg-center opacity-30 group-hover:opacity-50 transition-opacity bg-blend-multiply"
                            style={{ backgroundImage: `url("${localImage(map.image)}")` }}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                          
                          <div className="absolute top-2 right-2 bg-blue-600 text-white text-[8px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded shadow flex items-center gap-1 animate-pulse">
                            {t('hub_pending_badge')}
                          </div>

                          <div className="relative z-10 text-left">
                            <span className="text-[8px] font-mono font-black tracking-widest uppercase text-[#2563eb] bg-blue-950/40 px-1 border border-blue-500/10 rounded inline-block">
                              {map.game === 'ron' ? 'Ready Or Not' : 'PUBG'}
                            </span>
                            <h5 className="font-sans font-black uppercase text-xs text-white tracking-tight leading-tight mt-1 truncate group-hover:text-blue-400 transition-colors">
                              {map.name}
                            </h5>
                            <p className="text-[9px] font-mono text-white/40 truncate">
                              CODENAME: {map.codename || 'OPERATION'}
                            </p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-6 bg-green-500/5 border border-green-500/15 rounded-2xl p-4">
                        <ShieldCheck size={28} className="mx-auto text-green-500 mb-2" />
                        <p className="text-xs font-black text-white uppercase">ALL DEPLOYMENTS ANALYZED!</p>
                        <p className="text-[10px] text-green-400/70 mt-1 leading-relaxed">
                          Outstanding work, Operator! All tactical reconnaissance records are documented.
                        </p>
                      </div>
                    )}
                  </div>

                  {pendingMissions.length > 4 && (
                    <div className="space-y-2.5 pt-1">
                      <p className="text-[10px] font-bold uppercase text-white/40 tracking-widest text-left">{language === 'de' ? 'Weitere offene Einsätze' : 'More open operations'} ({pendingMissions.length - 4})</p>
                      <div className="grid grid-cols-2 gap-2.5">
                        {pendingMissions.slice(4, 12).map((map, idx) => (
                          <div 
                            key={`${map.id}-${idx + 4}`} 
                            onClick={() => handleBriefingOpen(map)}
                            onMouseEnter={() => setHoveredMapImage(map.image)}
                            onMouseLeave={() => setHoveredMapImage(null)}
                            className="py-2.5 px-3 bg-white/5 hover:bg-white/10 rounded-xl text-[11px] text-white/70 hover:text-white cursor-pointer truncate text-left transition-all border border-white/5 hover:border-white/15 font-mono shadow-sm flex items-center gap-1.5"
                          >
                            <span className="shrink-0 text-xs">🎯</span>
                            <span className="truncate">{map.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="bg-white/5 border border-white/10 rounded-2xl p-4 my-1 flex justify-between items-center font-mono text-xs shadow-inner">
                     <span className="text-white/50 uppercase tracking-wide">{language === 'de' ? 'Einsatz-Abdeckung:' : 'Deployment coverage:'}</span>
                     <span className="font-black text-white">{allRonMaps.length + allPubgMaps.length > 0 ? Math.round((completedMissions.length / (allRonMaps.length + allPubgMaps.length)) * 100) : 0}%</span>
                  </div>
                 </GlassCard>

              </div>
            </div>
          </div>
        )}
      </motion.div>
    );
  };

  const renderMobileFooterCard = (onClose?: () => void) => {
    return (
      <div className="w-full rounded-3xl bg-black/20 backdrop-blur-[16px] border border-white/10 p-3.5 sm:p-4 shadow-[0_15px_35px_rgba(0,0,0,0.4),inset_0_1px_1px_rgba(255,255,255,0.12)] space-y-2 text-left overflow-hidden relative select-text">
        {/* Specular Liquid Sheen Overlay */}
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/[0.04] via-transparent to-transparent pointer-events-none" />

        {onClose && (
          <button 
            onClick={onClose}
            className="absolute top-3 right-3 z-20 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white/70 hover:text-white transition-colors cursor-pointer"
            title="Close"
          >
            <X size={13} />
          </button>
        )}

        <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-2 pr-8">
          <div>
            <p className="font-mono text-[8px] font-black uppercase tracking-[0.25em] text-[#e31e24] drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">INTELLIGENCE TERMINAL</p>
            <h4 className="text-base font-black uppercase italic tracking-tighter text-white font-sans mt-0.5 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">inTACTICS v5.2.0</h4>
          </div>
          <div className="px-2 py-0.5 rounded-full bg-white/10 border border-white/15 text-[8px] font-mono font-bold text-white shadow-sm backdrop-blur-md">
            SECURE
          </div>
        </div>

        <div className="relative z-10 flex flex-col gap-1.5 text-[8px] font-mono tracking-wider text-white uppercase font-bold drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]">
          <button 
            onClick={handleOperationalStatusClick}
            className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer text-left bg-white/[0.03] hover:bg-white/10 p-1.5 rounded-xl border border-white/5"
            title="Klicke zum Umschalten (nur Superadmin)"
          >
            <span className={`w-2 h-2 rounded-full animate-pulse ${isTacticalStopped ? 'bg-red-500 shadow-[0_0_10px_#f43f5e]' : 'bg-green-400 shadow-[0_0_10px_#22c55e]'}`} />
            <span className="text-white">OPERATIONAL STATUS: {isTacticalStopped ? 'Stopped' : 'READY'}</span>
          </button>
          <button 
            onClick={handleSecureNodeClick}
            className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer text-left bg-white/[0.03] hover:bg-white/10 p-1.5 rounded-xl border border-white/5"
            title="Secure newly added items (Superadmin only)"
          >
            <span className={`w-2 h-2 rounded-full animate-pulse ${isDraftSecured ? 'bg-blue-400 shadow-[0_0_10px_#3b82f6]' : 'bg-yellow-400 shadow-[0_0_10px_#eab308]'}`} />
            <span className="text-white">INTELLIGENCE NODE: {isDraftSecured ? 'SECURED' : 'SECURE'}</span>
          </button>
          <button 
            onClick={handleC1StatusClick}
            className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer text-left bg-white/[0.03] hover:bg-white/10 p-1.5 rounded-xl border border-white/5"
            title="Publish data to all operators (Superadmin only)"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_10px_#22d3ee]" />
            <span className="text-white">C1 STATUS: ACTIVE</span>
          </button>
        </div>

        <p className="relative z-10 text-white/70 text-[8.5px] leading-relaxed font-sans font-medium drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]">
          <TrademarkNotice language={language} />
        </p>
        <div className="relative z-10"><LegalLinks language={language} /></div>

        <div className="relative z-10 pt-1 border-t border-white/10 flex items-center justify-between text-[7px] font-mono text-white/50 tracking-wider uppercase font-bold">
          <span>© 2026 INTACTICS SERVICES</span>
          <span>Design by FRNZ</span>
        </div>
      </div>
    );
  };

  const renderMobileFooter = (_lastMap?: any) => null;

  const renderReadyOrNot = () => {
    if (selectedWeapon && activeTab === 'ron') {
      return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 md:space-y-8 pt-0 md:-mt-6 pb-32 md:pb-20 max-w-6xl mx-auto">
          <button onClick={handleBackClick} className="flex items-center gap-2 text-white/70 hover:text-white bg-white/5 px-4 md:px-6 py-3 rounded-full backdrop-blur-xl border border-white/10 transition-all text-xs md:text-sm"><ChevronLeft size={18} /> Back</button>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-10">
            <div className="lg:col-span-2 space-y-6 md:space-y-8">
              <GlassCard className="p-8 md:p-12 relative overflow-hidden bg-gradient-to-tr from-zinc-900 to-black border-red-500/20 border border-transparent">
                {isSuperadmin && (
                  <div className="relative z-30 flex justify-end mb-4">
                    <EditPill label={language === 'de' ? 'Bearbeiten' : 'Edit'} icon={<Edit size={13} />} onClick={() => openItemEditor('ron-weapon', selectedWeapon)} />
                  </div>
                )}
                <div className="absolute inset-0 flex items-center justify-center opacity-30 pointer-events-none">
                  <Img src={selectedWeapon.image} className="w-[120%] max-w-none h-auto blur-sm scale-110 object-contain" alt="" />
                </div>
                <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 mb-8">
                  <div className="w-full md:w-1/2 flex justify-center">
                    <Img src={selectedWeapon.image} className="w-full h-auto max-h-[250px] object-contain drop-shadow-2xl" id="weapon_display" alt={selectedWeapon.name} />
                  </div>
                  <div className="w-full md:w-1/2 text-left">
                    <span className="text-gray-400 text-[10px] md:text-xs font-black uppercase tracking-[0.3em]">{selectedWeapon.type}</span>
                    <h1 className="text-4xl md:text-6xl font-black text-white italic uppercase tracking-tighter mt-1">{selectedWeapon.name}</h1>
                  </div>
                </div>
                <p className="relative z-10 text-gray-300 pointer-events-none">{getLocalizedWeaponDesc(selectedWeapon, language) || selectedWeapon.desc}</p>
              </GlassCard>

              <WeaponGunsmith
                canEdit={isSuperadmin}
                customAttachments={customAttachments}
                currentUser={currentUser}
                onEditAttachment={attachment => openItemEditor('attachment', attachment)}
                onAddAttachment={slot => createItem('attachment', { weaponId: selectedWeapon.id, slot })}
                weaponId={selectedWeapon.id}
                equipped={equippedAttachments}
                setEquipped={setEquippedAttachments}
                activeSlot={activeAttachmentSlot}
                setActiveSlot={setActiveAttachmentSlot}
                dbUser={dbUser}
                db={db}
                setDoc={setDoc}
                doc={doc}
                appId={appId}
              />
            </div>
            <div className="space-y-6">
              <GlassCard className="p-6 md:p-8 border border-transparent">
                <h3 className="text-white/40 font-black uppercase text-[10px] tracking-widest mb-6">Weapon Specifications</h3>
                <div className="space-y-4">
                    <div className="border-b border-white/5 pb-3">
                       <p className="text-[10px] text-white/30 uppercase">Caliber</p>
                       <p className="text-lg font-black text-white">{selectedWeapon.caliber || 'N/A'}</p>
                    </div>
                    <div className="border-b border-white/5 pb-3">
                       <p className="text-[10px] text-white/30 uppercase">Capacity</p>
                       <p className="text-lg font-black text-white">{selectedWeapon.capacity || 'N/A'}</p>
                    </div>
                  </div>
              </GlassCard>
            </div>
          </div>
        </motion.div>
      );
    }

    if (selectedMap && selectedMap.game === 'ron') {
      const curMapLoadout = userMapLoadouts[selectedMap.id] || globalStandardLoadout;

      return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 md:space-y-8 pt-0 md:-mt-6 pb-32 md:pb-20">
          <button onClick={handleBackClick} className="flex items-center gap-2 text-white/70 hover:text-white bg-white/5 px-4 md:px-6 py-3 rounded-full backdrop-blur-xl border border-white/10 transition-all text-xs md:text-sm"><ChevronLeft size={18} /> {language === 'de' ? 'Zurück zur Auswahl' : 'Back to selection'}</button>
          
          {/* MOBILE OPTIMIZED LAYOUT: Responsive linear flow */}
          <div className="flex flex-col gap-6 lg:hidden">
            {/* MAP CARD BANNER FOR MOBILE & TABLET */}
            <div className="relative -mx-2 sm:-mx-4 px-2 sm:px-4 py-1.5">
              <div className="relative h-[320px] sm:h-[400px] md:h-[460px] rounded-2xl sm:rounded-3xl overflow-hidden border border-white/20 shadow-2xl bg-zinc-950">
                <Img src={selectedMap.image} className="w-full h-full object-cover filter contrast-[1.05]" style={{ objectPosition: selectedMap.imagePosition || 'center' }} alt={selectedMap.name} />
                {isSuperadmin && (
                  <div className="absolute top-4 right-4 z-40 flex flex-wrap justify-end gap-2">
                    <EditPill label={language === 'de' ? 'Titelbild ändern' : 'Change cover'} icon={<ImageIcon size={13} />} onClick={() => openMapEditor(selectedMap, 'cover')} />
                    <EditPill label={language === 'de' ? 'Texte bearbeiten' : 'Edit text'} icon={<Edit size={13} />} onClick={() => openMapEditor(selectedMap, 'text')} />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent pointer-events-none"></div>
                <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 pr-4 pointer-events-none z-30">
                  {selectedMap.codename && <span className="bg-red-600 text-white font-black px-2.5 sm:px-3 py-1 rounded-md text-[9px] sm:text-[11px] uppercase tracking-widest mb-1.5 sm:mb-2 inline-block shadow-lg">Operation: {selectedMap.codename}</span>}
                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white italic uppercase tracking-tighter leading-none drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]">{selectedMap.name}</h1>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <GlassCard className="p-5 border border-transparent bg-black/20 backdrop-blur-[45px] hover:bg-white/[0.05]"><h3 className="text-red-500 font-black uppercase text-[10px] tracking-widest mb-2">{language === 'de' ? 'Missionsprofil' : 'Mission Profile'}</h3><p className="text-gray-200 text-xs leading-relaxed">{getLocalizedMapField(selectedMap, 'situation', language)}</p></GlassCard>
              <GlassCard className="p-5 border border-transparent bg-black/20 backdrop-blur-[45px] hover:bg-white/[0.05]"><h3 className="text-red-500 font-black uppercase text-[10px] tracking-widest mb-2">{language === 'de' ? 'Feindlage' : 'Hostile Threat Assessment'}</h3><p className="text-gray-200 text-xs leading-relaxed">{getLocalizedMapField(selectedMap, 'suspects', language)}</p></GlassCard>
            </div>

            <MissionCaseFile caseFile={selectedMap.caseFile} language={language} compact />

            {/* Mobile Intel Footage (Screenshots) - Rendered Above Tactical Blueprint */}
            {(selectedMap.screenshots?.length > 0 || isSuperadmin) && (
              <div className="space-y-3">
                <h3 className="text-lg font-black uppercase italic tracking-tighter border-l-4 border-red-600 pl-3 text-white flex justify-between items-center">
                  <span>Intel Footage</span>
                  {isSuperadmin && <EditPill label={language === 'de' ? 'Fotos bearbeiten' : 'Edit photos'} icon={<Images size={13} />} onClick={() => openMapEditor(selectedMap, 'photos')} />}
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {selectedMap.screenshots?.map((img, i) => (
                    <GlassCard key={i} onClick={() => setLightbox({ isOpen: true, images: selectedMap.screenshots, labels: selectedMap.screenshotLabels, currentIndex: i })} className="aspect-video relative overflow-hidden cursor-pointer border border-transparent bg-black/20 backdrop-blur-[45px] hover:bg-white/[0.05]">
                      <Img src={img} className="w-full h-full object-cover" alt="Intel" loading="lazy" referrerPolicy="no-referrer" />
                      {selectedMap.screenshotLabels?.[img] && (
                        <span className="absolute bottom-0 inset-x-0 px-3 pt-6 pb-2 bg-gradient-to-t from-black/90 to-transparent text-[10px] font-bold text-white pointer-events-none">{selectedMap.screenshotLabels[img][language === 'de' ? 'de' : 'en']}</span>
                      )}
                      <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                        <ZoomIn className="text-white opacity-80" size={16} />
                      </div>
                    </GlassCard>
                  ))}
                </div>
              </div>
            )}

            {/* Mobile Log Mission Outcome - Rendered Above Tactical Blueprint */}
            <GlassCard className="p-5 border-blue-500/20 bg-blue-600/5 border border-transparent">
              <div className="flex items-center gap-2 mb-4">
                <Activity className="text-blue-400" size={18} />
                <h3 className="text-lg font-black italic uppercase text-white">{language === 'de' ? 'Einsatz auswerten' : 'Log Mission Outcome'}</h3>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-[9px] font-black uppercase text-white/40 mb-2 tracking-widest">{language === 'de' ? 'Schwierigkeit' : 'Difficulty'}</label>
                  <div className="flex gap-1.5">
                    {DIFFICULTIES.map(diff => (
                      <button key={diff} onClick={() => setTempDiff(diff)} className={`flex-1 py-1.5 rounded-lg text-[10px] font-black uppercase border transition-colors ${tempDiff === diff ? 'bg-white text-black border-white' : 'bg-black/40 border-white/10 text-white/60'}`}>{diff}</button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-[9px] font-black uppercase text-white/40 mb-2 tracking-widest">{language === 'de' ? 'Erreichter Rang' : 'Achieved Rank'}</label>
                  <div className="flex gap-1 flex-wrap">
                    {RANKS.map(rank => (
                      <button key={rank} onClick={() => setTempRank(rank)} className={`flex-1 min-w-[24px] py-1 rounded-lg text-[10px] font-black uppercase border transition-colors ${tempRank === rank ? 'bg-blue-600 text-white border-blue-400' : 'bg-black/40 border-white/10 text-white/60'}`}>{rank}</button>
                    ))}
                  </div>
                </div>
              </div>
              <button onClick={saveMapProgress} className="mt-4 w-full py-3 bg-white hover:bg-blue-600 hover:text-white text-black rounded-lg font-black uppercase text-[10px] transition-all flex justify-center items-center gap-1.5">
                <Save size={14} /> {language === 'de' ? 'Ergebnis speichern' : 'Save Outcome'}
              </button>
            </GlassCard>

            {/* Mobile Adaptive Blueprint Planner */}
            <div className="space-y-3">
              <TacticalBlueprint 
                map={selectedMap} 
                dbUser={dbUser} 
                userBlueprints={userBlueprints} 
                userObjectives={userObjectives} 
                onUpdateMap={handleUpdateMap}
                isSuperadmin={isSuperadmin}
                {...getSharedPlanProps(selectedMap.id)}
                toggleDetailedObj={(id) => {
                  let checkedList = userObjectives?.[selectedMap.id]?.detailedChecked || [];
                  let updatedList = checkedList.includes(id) 
                    ? checkedList.filter(item => item !== id) 
                    : [...checkedList, id];

                  setUserObjectives(prev => ({
                    ...prev,
                    [selectedMap.id]: { ...prev[selectedMap.id], detailedChecked: updatedList }
                  }));
                }} 
              />
            </div>

            <MissionObjectives 
              mapId={selectedMap.id} 
              objectives={selectedMap.objectives} 
              dbUser={dbUser} 
              userObjectives={userObjectives} 
              setUserObjectives={setUserObjectives}
              db={db}
              setDoc={setDoc}
              doc={doc}
              appId={appId}
              isSuperadmin={isSuperadmin}
              onUpdateObjectives={(newObjectives) => handleUpdateMap({ ...selectedMap, objectives: newObjectives })}
            />

            <AudioLogViewer 
              logs={selectedMap.audioLogs}
              transcriptSource={selectedMap.source} 
              isSuperadmin={isSuperadmin}
              onUpdateLogs={(newLogs) => handleUpdateMap({ ...selectedMap, audioLogs: newLogs })}
            />
            <POIViewer 
              poi={selectedMap.poi} 
              isSuperadmin={isSuperadmin}
              onUpdatePoi={(newPoi) => handleUpdateMap({ ...selectedMap, poi: newPoi })}
            />

            {/* Mobile Custom Loadout Editor */}
            <UnifiedLoadoutEditor
              loadout={curMapLoadout}
              onChange={(field, val) => handleMapLoadoutChange(selectedMap.id, field, val, curMapLoadout)}
              title={`${selectedMap.codename || selectedMap.name} Loadout`}
              armorOptions={armorOptions}
              utilitiesOptions={utilitiesOptions}
              showRecommendationBtn={true}
              onLoadRecommendation={() => handleLoadMapRecommendation(selectedMap.id, selectedMap.recommendedLoadout)}
              preferredSkins={globalStandardLoadout.preferredSkins}
              customization={equippedCustomization}
              onOpenCustomization={() => { setSelectedMap(null); setRonSubTab('loadout'); handleSelectLoadoutCategory('customization'); }}
              headwearOptions={headwearOptions}
            />
          </div>

          {/* DESKTOP SIDEBAR GRID LAYOUT */}
          <div className="hidden lg:grid grid-cols-3 gap-6 md:gap-10">
            <div className="lg:col-span-2 space-y-6 md:space-y-8">
              <div className="relative h-[420px] md:h-[540px] lg:h-[620px] rounded-[2rem] md:rounded-[3rem] overflow-hidden border border-white/20 shadow-2xl bg-zinc-950">
                <Img src={selectedMap.image} className="w-full h-full object-cover filter contrast-[1.05]" style={{ objectPosition: selectedMap.imagePosition || 'center' }} alt={selectedMap.name} />
                {isSuperadmin && (
                  <div className="absolute top-4 right-4 z-40 flex flex-wrap justify-end gap-2">
                    <EditPill label={language === 'de' ? 'Titelbild ändern' : 'Change cover'} icon={<ImageIcon size={13} />} onClick={() => openMapEditor(selectedMap, 'cover')} />
                    <EditPill label={language === 'de' ? 'Texte bearbeiten' : 'Edit text'} icon={<Edit size={13} />} onClick={() => openMapEditor(selectedMap, 'text')} />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent pointer-events-none"></div>
                <div className="absolute bottom-6 md:bottom-12 left-6 md:left-12 pr-6 pointer-events-none z-30">
                  {selectedMap.codename && <span className="bg-red-600 text-white font-black px-3 md:px-4 py-1 rounded-md text-[8px] md:text-xs uppercase tracking-widest mb-2 md:mb-4 inline-block shadow-lg">Operation: {selectedMap.codename}</span>}
                  <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white italic uppercase tracking-tighter leading-none drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)]">{selectedMap.name}</h1>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                <GlassCard className="p-6 md:p-10 border border-transparent"><h3 className="text-red-500 font-black uppercase text-[10px] tracking-widest mb-3">{language === 'de' ? 'Missionsprofil' : 'Mission Profile'}</h3><p className="text-gray-200 text-sm md:text-[15px] leading-relaxed">{getLocalizedMapField(selectedMap, 'situation', language)}</p></GlassCard>
                <GlassCard className="p-6 md:p-10 border border-transparent"><h3 className="text-red-500 font-black uppercase text-[10px] tracking-widest mb-3">{language === 'de' ? 'Feindlage' : 'Hostile Threat Assessment'}</h3><p className="text-gray-200 text-sm md:text-[15px] leading-relaxed">{getLocalizedMapField(selectedMap, 'suspects', language)}</p></GlassCard>
              </div>

              <MissionCaseFile caseFile={selectedMap.caseFile} language={language} />

              {/* Tactical Blueprint Layout (Integrated Component) */}
              <TacticalBlueprint 
                map={selectedMap} 
                dbUser={dbUser} 
                userBlueprints={userBlueprints} 
                userObjectives={userObjectives} 
                onUpdateMap={handleUpdateMap}
                isSuperadmin={isSuperadmin}
                {...getSharedPlanProps(selectedMap.id)}
                toggleDetailedObj={(id) => {
                  let checkedList = userObjectives?.[selectedMap.id]?.detailedChecked || [];
                  let updatedList = checkedList.includes(id) 
                    ? checkedList.filter(item => item !== id) 
                    : [...checkedList, id];

                  setUserObjectives(prev => ({
                    ...prev,
                    [selectedMap.id]: { ...prev[selectedMap.id], detailedChecked: updatedList }
                  }));
                }} 
              />

              <MissionObjectives 
                mapId={selectedMap.id} 
                objectives={selectedMap.objectives} 
                dbUser={dbUser} 
                userObjectives={userObjectives} 
                setUserObjectives={setUserObjectives}
                db={db}
                setDoc={setDoc}
                doc={doc}
                appId={appId}
                isSuperadmin={isSuperadmin}
                onUpdateObjectives={(newObjectives) => handleUpdateMap({ ...selectedMap, objectives: newObjectives })}
              />

              <AudioLogViewer 
                logs={selectedMap.audioLogs}
              transcriptSource={selectedMap.source} 
                isSuperadmin={isSuperadmin}
                onUpdateLogs={(newLogs) => handleUpdateMap({ ...selectedMap, audioLogs: newLogs })}
              />
              <POIViewer 
                poi={selectedMap.poi} 
                isSuperadmin={isSuperadmin}
                onUpdatePoi={(newPoi) => handleUpdateMap({ ...selectedMap, poi: newPoi })}
              />

            </div>

            <div>
              <div className="space-y-8 lg:sticky lg:top-24">
              <GlassCard className="p-6 md:p-8 border-blue-500/20 bg-blue-600/5 border border-transparent">
                <div className="flex items-center gap-3 mb-6">
                  <Activity className="text-blue-400" size={20} />
                  <h3 className="text-xl font-black italic uppercase text-white">{language === 'de' ? 'Einsatz auswerten' : 'Log Mission Outcome'}</h3>
                </div>

                <div className="grid grid-cols-1 gap-6">
                  <div>
                    <label className="block text-[10px] font-black uppercase text-white/40 mb-3 tracking-widest">{language === 'de' ? 'Schwierigkeit' : 'Difficulty'}</label>
                    <div className="flex gap-2">
                      {DIFFICULTIES.map(diff => (
                        <button key={diff} onClick={() => setTempDiff(diff)} className={`flex-1 py-3 rounded-lg text-xs font-black uppercase border transition-colors ${tempDiff === diff ? 'bg-white text-black border-white' : 'bg-black/40 border-white/10 hover:bg-white/10 text-white/60'}`}>{diff}</button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase text-white/40 mb-3 tracking-widest">{language === 'de' ? 'Erreichter Rang' : 'Achieved Rank'}</label>
                    <div className="flex gap-2 flex-wrap">
                      {RANKS.map(rank => (
                        <button key={rank} onClick={() => setTempRank(rank)} className={`flex-1 min-w-[30px] py-1 rounded-lg text-xs font-black uppercase border transition-colors ${tempRank === rank ? 'bg-blue-600 text-white border-blue-400' : 'bg-black/40 border-white/10 hover:bg-white/10 text-white/60'}`}>{rank}</button>
                      ))}
                    </div>
                  </div>
                </div>
                <button onClick={saveMapProgress} className="mt-6 w-full py-4 bg-white hover:bg-blue-600 hover:text-white text-black rounded-xl font-black uppercase text-xs transition-all flex justify-center items-center gap-2">
                  <Save size={16} /> {language === 'de' ? 'Ergebnis speichern' : 'Save Outcome'}
                </button>
              </GlassCard>
               {(selectedMap.screenshots?.length > 0 || isSuperadmin) && (
                 <div className="space-y-4">
                   <h3 className="text-xl font-black uppercase italic tracking-tighter border-l-4 border-red-600 pl-4 flex justify-between items-center">
                     <span>Intel Footage</span>
                     {isSuperadmin && <EditPill label={language === 'de' ? 'Fotos bearbeiten' : 'Edit photos'} icon={<Images size={13} />} onClick={() => openMapEditor(selectedMap, 'photos')} />}
                   </h3>
                   <div className="grid grid-cols-1 gap-4">
                     {selectedMap.screenshots?.map((img, i) => (
                       <GlassCard key={i} onClick={() => setLightbox({ isOpen: true, images: selectedMap.screenshots, labels: selectedMap.screenshotLabels, currentIndex: i })} className="aspect-video relative overflow-hidden group cursor-pointer border border-transparent">
                         <Img src={img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Intel" loading="lazy" referrerPolicy="no-referrer" />
                         {selectedMap.screenshotLabels?.[img] && (
                           <span className="absolute bottom-0 inset-x-0 px-3 pt-6 pb-2 bg-gradient-to-t from-black/90 to-transparent text-[10px] font-bold text-white pointer-events-none">{selectedMap.screenshotLabels[img][language === 'de' ? 'de' : 'en']}</span>
                         )}
                         <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 flex items-center justify-center pointer-events-none transition-colors">
                            <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transition-opacity" size={24} />
                         </div>
                       </GlassCard>
                     ))}
                   </div>
                 </div>
               )}
              </div>
            </div>

            {/* Custom Loadout settings for this specific map */}
            <div className="lg:col-span-3">
              <UnifiedLoadoutEditor
                loadout={curMapLoadout}
                onChange={(field, val) => handleMapLoadoutChange(selectedMap.id, field, val, curMapLoadout)}
                title={`TACTICAL LOADOUT // ${selectedMap.codename || selectedMap.name}`}
                armorOptions={armorOptions}
                utilitiesOptions={utilitiesOptions}
                showRecommendationBtn={true}
                onLoadRecommendation={() => handleLoadMapRecommendation(selectedMap.id, selectedMap.recommendedLoadout)}
                preferredSkins={globalStandardLoadout.preferredSkins}
                      customization={equippedCustomization}
                      onOpenCustomization={() => handleSelectLoadoutCategory('customization')}
                headwearOptions={headwearOptions}
              />
            </div>
          </div>
        </motion.div>
      );
    }

    const currentMaps = allRonMaps.filter(map => map.dlc === activeDlc);
    const rawWeapons = allRonWeapons.filter(w => {
      if (activeWeaponCat === 'Pistol') return activePistolSubCat === 'Pistol-Less-Lethal' ? w.type === 'Pistol-Less-Lethal' : w.type === 'Pistol';
      if (activeWeaponCat === 'Less-Lethal') return activeLessLethalSubCat === 'Launcher' ? w.type === 'Launcher' : w.type === 'Less-Lethal';
      return w.type === activeWeaponCat;
    });
    const currentWeapons = sortWeapons(rawWeapons, ronWeaponSort);

    return (
      <motion.div key="ron" className="pb-32 space-y-8">
        {/* Only show top desktop filters on md screens and up (mobile uses floating bottom selection menu) */}
        <div className="hidden md:flex flex-col items-center w-full">
          <GlobalSearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} placeholder={language === 'de' ? 'Ready or Not durchsuchen (Karten, Waffen, Ausrüstung)...' : 'Search Ready or Not (maps, weapons, tools)...'} className="mb-4" />
          <div className="flex p-1 bg-black/60 backdrop-blur-3xl border border-white/10 rounded-full shadow-2xl mb-8">
            {['maps', 'loadout'].map((tab) => (
              <button key={tab} onClick={() => handleRonSubTabSwitch(tab)} className={`relative px-8 md:px-14 py-2 md:py-3.5 rounded-full font-black uppercase italic tracking-tighter text-[11px] md:text-sm z-10 transition-colors duration-500 ${ronSubTab === tab ? 'text-white' : 'text-white/30 hover:text-white/60'}`}>
                {ronSubTab === tab && <motion.div layoutId="ron-active-sub" className="absolute inset-0 bg-[#e31e24] rounded-full -z-10" transition={{ type: "spring", stiffness: 450, damping: 35 }} />}
                {tab === 'maps' ? 'Operations' : 'Loadout'}
              </button>
            ))}
          </div>

          {ronSubTab === 'maps' && (
            <div className="w-full overflow-hidden flex items-center justify-center gap-4 overflow-x-auto no-scrollbar py-2">
              {/* PC/Desktop theme styled DLC selection */}
                <div className="hidden md:flex items-center gap-4 self-start bg-[#050505]/40 p-5 rounded-2xl border border-white/5 w-full mb-2">
                  <div className="flex items-center gap-3 mr-8 select-none">
                    <div className="w-[10px] h-[32px] bg-[#e31e24] shadow-[0_0_12px_rgba(227,30,36,0.5)]" />
                    <span className="font-sans text-xl font-black italic tracking-wider text-white">MISSION</span>
                  </div>
                  <div className="flex items-center gap-4 flex-wrap">
                    {dlcs.map((dlc, idx, arr) => {
                      if (isSuperadmin) {
                        return (
                          <div key={dlc.id} className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border transition-all ${activeDlc === dlc.id ? 'bg-[#e31e24]/10 border-[#e31e24]' : 'bg-white/[0.02] border-white/5 hover:border-white/10'}`}>
                            {idx > 0 && (
                              <button 
                                onClick={(e) => { e.stopPropagation(); moveDlc(idx, 'left'); }}
                                className="text-white/30 hover:text-white text-[10px] p-0.5 transition-colors font-sans"
                                title="Nach links verschieben"
                              >
                                ◀
                              </button>
                            )}
                            
                            <button
                              onClick={() => handleDlcChange(dlc.id)}
                              className={`font-sans text-xs font-black uppercase tracking-wider transition-colors duration-300 ${activeDlc === dlc.id ? 'text-[#e31e24]' : 'text-white/40 hover:text-white'}`}
                            >
                              {dlc.label}
                            </button>

                            {idx < arr.length - 1 && (
                              <button 
                                onClick={(e) => { e.stopPropagation(); moveDlc(idx, 'right'); }}
                                className="text-white/30 hover:text-white text-[10px] p-0.5 transition-colors font-sans"
                                title="Nach rechts verschieben"
                              >
                                ▶
                              </button>
                            )}

                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setDlcDeleteTarget(dlc);
                              }}
                              className="text-red-500 hover:text-red-400 font-extrabold text-sm px-1 transition-colors"
                              title="Remove this DLC and all linked operations"
                            >
                              -
                            </button>
                          </div>
                        );
                      }

                      return (
                        <div key={dlc.id} className="flex items-center gap-5">
                          <button
                            onClick={() => handleDlcChange(dlc.id)}
                            className={`relative px-1 py-1 font-sans text-xs font-black uppercase tracking-wider transition-colors duration-300 ${activeDlc === dlc.id ? 'text-[#e31e24]' : 'text-white/40 hover:text-white'}`}
                          >
                            {dlc.label}
                            {activeDlc === dlc.id && (
                              <motion.div
                                layoutId="dlc-red-underline"
                                className="absolute bottom-[-8px] left-0 right-0 h-[3px] bg-[#e31e24] shadow-[0_0_8px_rgba(227,30,36,0.6)]"
                                transition={{ type: "spring", stiffness: 350, damping: 25 }}
                              />
                            )}
                          </button>
                          {idx < arr.length - 1 && <span className="text-white/10 text-xs">/</span>}
                        </div>
                      );
                    })}

                    {isSuperadmin && (
                      <div className="flex items-center gap-2">
                        {showAddDlcInline ? (
                          <div className="flex items-center gap-2 bg-black/40 border border-[#e31e24]/50 rounded-xl px-2.5 py-1.5 animate-slideIn">
                            <input
                              type="text"
                              placeholder="NEUES DLC..."
                              value={inlineDlcName}
                              onChange={(e) => setInlineDlcName(e.target.value)}
                              className="bg-transparent text-xs text-white outline-none font-sans font-bold uppercase w-24 placeholder-white/20"
                              autoFocus
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                  addDlc(inlineDlcName);
                                  setInlineDlcName('');
                                  setShowAddDlcInline(false);
                                } else if (e.key === 'Escape') {
                                  setShowAddDlcInline(false);
                                }
                              }}
                            />
                            <button
                              onClick={() => {
                                addDlc(inlineDlcName);
                                setInlineDlcName('');
                                setShowAddDlcInline(false);
                              }}
                              className="text-green-500 hover:text-green-400 font-bold text-xs"
                            >
                              ✓
                            </button>
                            <button
                              onClick={() => setShowAddDlcInline(false)}
                              className="text-white/40 hover:text-white text-xs"
                            >
                              ✕
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => setShowAddDlcInline(true)}
                            className="flex items-center justify-center w-7 h-7 rounded-full bg-green-500/10 hover:bg-green-500/20 border border-green-500/20 hover:border-green-500/40 text-green-400 font-extrabold text-sm transition-all shadow-md ml-2"
                            title="Attach DLC"
                          >
                            +
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Mobile horizontal pills scroll */}
                <div className="md:hidden flex gap-3 overflow-x-auto no-scrollbar py-1 w-full justify-start px-2">
                  {dlcs.map(dlc => (
                    <button key={dlc.id} onClick={() => handleDlcChange(dlc.id)} className={`px-4 py-2 border rounded-full text-xs font-black uppercase whitespace-nowrap transition-colors ${activeDlc === dlc.id ? 'bg-[#cc2e2e] text-white border-transparent' : 'bg-white/5 text-white/50 border-white/10 hover:text-white'}`}>{dlc.label}</button>
                  ))}
                </div>
              </div>
          )}
        </div>

        <AnimatePresence mode="wait">
          {searchQuery ? (
             <motion.div key="ron-search-results" className="w-full">
               {renderSearchResults()}
             </motion.div>
          ) : ronSubTab === 'maps' ? (
             <motion.div key="maps-list" className="space-y-6 w-full">
                {/* Desktop Version: Exactly 2 maps per line, somewhat larger */}
                <div className="hidden md:grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto w-full px-4">
                   {currentMaps.map((m, mIdx) => (
                     <GlassCard
                       key={`${m.id}-${mIdx}`}
                       onClick={() => {
                         handleMapClick(m);
                       }}
                       onMouseEnter={() => setHoveredMapImage(m.image)}
                       onMouseLeave={() => setHoveredMapImage(null)}
                       className={`h-[360px] cursor-pointer group border border-white/10 overflow-hidden rounded-[2rem] relative bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-[35px] shadow-[inset_0_1.5px_0_rgba(255,255,255,0.15),0_20px_50px_rgba(0,0,0,0.85)] hover:border-[#e31e24]/40`}
                     >
                        {/* Deep ambient glass shimmer backplate */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-[#020205]/60 via-[#07070a]/20 to-[#0c0c10]/40 -z-10" />

                        <Img src={m.image} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-45 mix-blend-lighten" style={{ objectPosition: m.imagePosition || 'center' }} />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"></div>
                        
                        {/* ADMIN MAP EXCLUSIVE ACTIONS */}
                        {isSuperadmin && (
                          <div className="absolute top-4 right-4 z-30 flex items-center gap-2">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                openMapEditor(m);
                              }}
                              className="p-2 rounded-full border transition-all shadow-md bg-black/80 border-white/10 text-white/70 hover:bg-white/20 hover:text-white"
                              title={language === 'de' ? 'Karte bearbeiten' : 'Edit map'}
                            >
                              <Settings size={15} />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setMapDeleteTarget(m);
                              }}
                              className="p-2 rounded-full bg-red-950/80 border border-red-500/40 text-red-500 hover:bg-red-650 hover:text-white transition-all shadow-md"
                              title="Delete Operation"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        )}

                        <div className="absolute bottom-8 left-8 right-8">
                          <div className="flex items-center gap-2 flex-wrap mb-1">
                            <p className="text-[10.5px] font-black uppercase text-red-500 tracking-[0.25em] font-mono">{m.codename || 'OPERATION'}</p>
                            {mapProgress[m.id] && (
                              <span className="text-[9px] font-black uppercase tracking-widest text-[#2563eb] font-mono bg-blue-600/15 border border-blue-500/30 px-2 py-0.5 rounded-md">
                                {t('ron_completed', 'Completed')} ({mapProgress[m.id].rank})
                              </span>
                            )}
                          </div>
                          <h3 className="text-3xl font-black uppercase italic mt-1.5 text-white tracking-tight leading-none">{m.name}</h3>
                          <p className="text-white/50 text-xs font-medium font-sans mt-2 line-clamp-2 max-w-md leading-relaxed">{getLocalizedMapField(m, 'situation', language)}</p>
                        </div>
                     </GlassCard>
                   ))}
                </div>

                {/* Mobile Version: Immersive Full-Screen Snap Scroll */}
                <div className="md:hidden fixed inset-0 z-0 w-screen h-screen overflow-hidden bg-black">
                  <div
                    id="ron-maps-mobile-container"
                    onScroll={(e) => handleMobileScroll(e, currentMaps)}
                    onTouchStart={(e) => {
                      mobileTouchStartY.current = e.touches[0].clientY;
                      mobileTouchStartX.current = e.touches[0].clientX;
                    }}
                    onTouchMove={(e) => {
                      const currentY = e.touches[0].clientY;
                      const currentX = e.touches[0].clientX;
                      const deltaY = mobileTouchStartY.current - currentY; // positive = swipe UP
                      const deltaX = Math.abs(currentX - mobileTouchStartX.current);

                      // If mostly vertical and user lightly swipes up (deltaY > 15) or down (deltaY < -15)
                      if (Math.abs(deltaY) > 15 && deltaX < 45) {
                        if (!isMobileControlsVisible) {
                          setIsMobileControlsVisible(true);
                          lastMenuOpenedTime.current = Date.now();
                        }
                      }
                    }}
                    onClick={() => {
                      setIsMobileControlsVisible(prev => !prev);
                      lastMenuOpenedTime.current = Date.now();
                    }}
                    className="flex flex-col snap-y snap-mandatory overflow-y-auto no-scrollbar scroll-smooth w-full h-full overscroll-contain bg-black"
                  >
                    {currentMaps.map((m, idx) => {
                      const screenshots = getMapScreenshots(m);
                      const isLastMap = idx === currentMaps.length - 1;

                      if (!isLastMap) {
                        return (
                          <div
                            key={`${m.id}-${idx}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleMapClick(m);
                            }}
                            className="snap-start flex-shrink-0 w-full h-full relative overflow-hidden outline-none"
                          >
                            {/* Horizontal swipeable screenshot carousel */}
                            <div 
                              className="absolute inset-0 w-full h-full flex overflow-x-auto snap-x snap-mandatory no-scrollbar"
                              onScroll={(e) => {
                                const scrollLeft = e.currentTarget.scrollLeft;
                                const width = e.currentTarget.clientWidth || 1;
                                const imgIdx = Math.round(scrollLeft / width);
                                setShotIndex(m.id, imgIdx);
                                if (imgIdx > 0 && isMobileControlsVisible) {
                                  setIsMobileControlsVisible(false);
                                }
                              }}
                            >
                              {screenshots.map((sUrl, sIdx) => (
                                <div key={sIdx} className="w-full h-full flex-shrink-0 snap-start relative">
                                  <Img 
                                    src={sUrl} 
                                    className="absolute inset-0 w-full h-full object-cover" 
                                    style={{ objectPosition: m.imagePosition || 'center' }}
                                    loading="lazy"
                                    referrerPolicy="no-referrer"
                                  />
                                </div>
                              ))}
                            </div>
                            
                            {/* Gradient lighting guides */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/35 pointer-events-none" />
                            <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-black/50 to-transparent pointer-events-none" />

                            {/* Physical sliding titles attached inside the card so they are physically 'mitgezogen' as you scroll away */}
                            <motion.div
                              animate={{
                                bottom: (isMobileControlsVisible && !shotIndexByMap[m.id])
                                  ? (isSearchFocused ? "48vh" : "260px")
                                  : "84px",
                                opacity: 1
                              }}
                              className="absolute left-6 right-6 z-30 text-left pointer-events-none select-none drop-shadow-[0_2px_12px_rgba(0,0,0,1)] flex flex-col"
                            >
                              <span className="text-[9px] font-black uppercase tracking-widest text-[#e31e24] font-mono bg-black/40 px-2 py-0.5 rounded-sm w-fit">
                                Operation {m.codename || 'CODENAME'}
                              </span>
                              <h3 className="text-2xl font-black uppercase italic text-white tracking-tight mt-1">
                                {m.name}
                              </h3>
                              <p className="text-white/40 text-[9.5px] mt-1.5 font-sans font-medium flex items-center gap-1.5">
                                <span>Tap for Details & Intel</span>
                                <span>•</span>
                                <span className="bg-white/10 px-1.5 py-0.5 rounded-full font-mono text-[8.5px] text-white/60">
                                  {Math.min(shotIndexByMap[m.id] || 0, screenshots.length - 1) + 1}/{screenshots.length} SCREENSHOTS
                                </span>
                              </p>
                            </motion.div>
                          </div>
                        );
                      }

                      // Last Map of the DLC: 2-stage section with sticky background so the map stays fixed while footer scrolls up!
                      return (
                        <div key={`${m.id}-${idx}`} className="flex-shrink-0 w-full relative" style={{ height: '200%' }}>
                          {/* Pinned Map Background: stays in place while scrolling between Stage 1 and Stage 2 */}
                          <div className="sticky top-0 w-full h-screen overflow-hidden">
                            <div 
                              className="absolute inset-0 w-full h-full flex overflow-x-auto snap-x snap-mandatory no-scrollbar"
                              onScroll={(e) => {
                                const scrollLeft = e.currentTarget.scrollLeft;
                                const width = e.currentTarget.clientWidth || 1;
                                const imgIdx = Math.round(scrollLeft / width);
                                setShotIndex(m.id, imgIdx);
                                if (imgIdx > 0 && isMobileControlsVisible) {
                                  setIsMobileControlsVisible(false);
                                }
                              }}
                            >
                              {screenshots.map((sUrl, sIdx) => (
                                <div key={sIdx} className="w-full h-full flex-shrink-0 snap-start relative">
                                  <Img 
                                    src={sUrl} 
                                    className="absolute inset-0 w-full h-full object-cover" 
                                    style={{ objectPosition: m.imagePosition || 'center' }}
                                    loading="lazy"
                                    referrerPolicy="no-referrer"
                                  />
                                </div>
                              ))}
                            </div>
                            
                            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/35 pointer-events-none" />
                            <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-black/50 to-transparent pointer-events-none" />
                          </div>

                          {/* Stage 1: Last Map view (aligned with top of container via -mt-[100vh]) */}
                          <div
                            onClick={(e) => {
                              e.stopPropagation();
                              handleMapClick(m);
                            }}
                            className="snap-start w-full h-screen relative -mt-[100vh] cursor-pointer outline-none"
                          >
                            <motion.div
                              animate={{
                                bottom: (isMobileControlsVisible && !shotIndexByMap[m.id])
                                  ? (isSearchFocused ? "48vh" : "260px")
                                  : "84px",
                                opacity: 1
                              }}
                              className="absolute left-6 right-6 z-30 text-left pointer-events-none select-none drop-shadow-[0_2px_12px_rgba(0,0,0,1)] flex flex-col"
                            >
                              <span className="text-[9px] font-black uppercase tracking-widest text-[#e31e24] font-mono bg-black/40 px-2 py-0.5 rounded-sm w-fit">
                                Operation {m.codename || 'CODENAME'}
                              </span>
                              <h3 className="text-2xl font-black uppercase italic text-white tracking-tight mt-1">
                                {m.name}
                              </h3>
                              <p className="text-white/40 text-[9.5px] mt-1.5 font-sans font-medium flex items-center gap-1.5">
                                <span>Tap for Details & Intel</span>
                                <span>•</span>
                                <span className="bg-white/10 px-1.5 py-0.5 rounded-full font-mono text-[8.5px] text-white/60">
                                  {Math.min(shotIndexByMap[m.id] || 0, screenshots.length - 1) + 1}/{screenshots.length} SCREENSHOTS
                                </span>
                              </p>
                            </motion.div>
                          </div>

                          {/* Stage 2: Liquid Glass Footer View - scrolls UP onto the frozen map to top edge */}
                          <div 
                            className="snap-start w-full h-screen relative flex flex-col justify-start pt-16 px-4 pointer-events-auto"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <div className="max-w-sm mx-auto w-full">
                              {renderMobileFooterCard()}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Dark backing overlay curtain when search bar is active */}
                  {isSearchFocused && (
                     <div 
                       onMouseDown={(e) => {
                         e.preventDefault();
                         setIsSearchFocused(false);
                       }}
                       className="fixed inset-0 bg-black/75 backdrop-blur-sm z-40 animate-fadeIn cursor-pointer"
                     />
                  )}
                </div>
             </motion.div>
          ) : (
             <motion.div key="loadout-list" layout className="space-y-12 pb-52 md:pb-12">
               <AnimatePresence mode="wait">
                 {loadoutSubTab === 'overview' && (
                   <motion.div
                     key="loadout-overview"
                     layout
                     initial={{ opacity: 0, y: 16 }}
                     animate={{ opacity: 1, y: 0 }}
                     exit={{ opacity: 0, y: -12 }}
                     transition={{ duration: 0.28, ease: "easeOut" }}
                   >
                     <SwatOperatorUI onSelectCategory={handleSelectLoadoutCategory} />
                     <UnifiedLoadoutEditor
                       armorOptions={armorOptions}
                       utilitiesOptions={utilitiesOptions}
                       loadout={globalStandardLoadout}
                       onChange={handleGlobalLoadoutChange}
                       title="Global Standard Loadout"
                       showRecommendationBtn={false}
                       headwearOptions={headwearOptions}
                       preferredSkins={globalStandardLoadout.preferredSkins}
                       customization={equippedCustomization}
                       onOpenCustomization={() => handleSelectLoadoutCategory('customization')}
                     />
                   </motion.div>
                 )}

                 {loadoutSubTab === 'armory' && (
                   <motion.div
                     key="loadout-armory"
                     layout
                     initial={{ opacity: 0, y: 16 }}
                     animate={{ opacity: 1, y: 0 }}
                     exit={{ opacity: 0, y: -12 }}
                     transition={{ duration: 0.28, ease: "easeOut" }}
                   >
                   <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                      <button onClick={() => handleSelectLoadoutCategory('overview')} className="flex items-center gap-2 text-white/70 hover:text-white font-black text-xs uppercase px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 w-fit transition-all hover:bg-white/10">
                        <ChevronLeft size={16} /> Back to Overview
                      </button>
                      <WeaponSortDropdown currentSort={ronWeaponSort} onSortChange={setRonWeaponSort} theme="ron" />
                    </div>
                   <div className="hidden md:flex gap-2 overflow-x-auto no-scrollbar py-1 mb-6">
                      {WEAPON_CATEGORIES.map(cat => (
                        <button
                          key={cat.id}
                          onClick={() => setActiveWeaponCat(cat.id)}
                          className={`px-4 py-2 border rounded-full text-xs font-black uppercase whitespace-nowrap transition-colors ${
                            activeWeaponCat === cat.id
                              ? 'bg-[#cc2e2e] text-white border-transparent shadow-[0_0_12px_rgba(204,46,46,0.4)]'
                              : 'bg-white/5 text-white/50 border-white/10 hover:text-white'
                          }`}
                        >
                          {cat.label}
                        </button>
                      ))}
                   </div>
                   {activeWeaponCat === 'Pistol' && (
                     <div className="hidden md:flex justify-center gap-3 mb-6">
                        <button onClick={() => setActivePistolSubCat('Pistol')} className={`px-4 py-2 text-xs font-black uppercase rounded-full ${activePistolSubCat === 'Pistol' ? 'bg-red-600 text-white' : 'bg-white/5 text-white/40'}`}>Standard Pistols</button>
                        <button onClick={() => setActivePistolSubCat('Pistol-Less-Lethal')} className={`px-4 py-2 text-xs font-black uppercase rounded-full ${activePistolSubCat === 'Pistol-Less-Lethal' ? 'bg-orange-500 text-white' : 'bg-white/5 text-white/40'}`}>Less Lethal</button>
                     </div>
                   )}
                   {activeWeaponCat === 'Less-Lethal' && (
                     <div className="hidden md:flex justify-center gap-3 mb-6">
                        <button onClick={() => setActiveLessLethalSubCat('Less-Lethal')} className={`px-4 py-2 text-xs font-black uppercase rounded-full ${activeLessLethalSubCat !== 'Launcher' ? 'bg-red-600 text-white' : 'bg-white/5 text-white/40'}`}>Less Lethal</button>
                        <button onClick={() => setActiveLessLethalSubCat('Launcher')} className={`px-4 py-2 text-xs font-black uppercase rounded-full ${activeLessLethalSubCat === 'Launcher' ? 'bg-orange-500 text-white' : 'bg-white/5 text-white/40'}`}>Launcher</button>
                     </div>
                   )}
                   <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                     {currentWeapons.map((w, wIdx) => (
                       <GlassCard key={`${w.id}-${wIdx}`} onClick={() => handleWeaponClick(w)} className="h-[200px] cursor-pointer group flex flex-col justify-end p-6 relative border border-transparent">
                          <Img src={w.image} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-h-[120px] object-contain transition-transform group-hover:scale-105" />
                          <div className="absolute -inset-6 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none" />
                          
                           {isSuperadmin && (
                             <div className="absolute -top-2 -right-2 z-30">
                               <EditPill label={language === 'de' ? 'Bearbeiten' : 'Edit'} icon={<Edit size={13} />} onClick={() => openItemEditor('ron-weapon', w)} />
                             </div>
                           )}

                          <div className="relative z-10 text-left">
                            <div className="flex items-center justify-between mb-1">
                              <p className="text-[10px] text-white/40 uppercase font-mono">{w.type}</p>
                              <div className="flex items-center gap-1.5">
                                {!w.noStats && <span className="text-[8px] font-mono px-1.5 py-0.5 rounded bg-red-950/70 border border-red-500/30 text-red-400 font-bold">
                                  DMG {getWeaponStats(w).damage}
                                </span>}
                                {!w.noStats && <span className="text-[8px] font-mono px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-white/60">
                                  {getWeaponStats(w).fireRate} RPM
                                </span>}
                              </div>
                            </div>
                            <h4 className="text-xl font-black uppercase italic text-white">{w.name}</h4>
                          </div>
                       </GlassCard>
                     ))}
                   </div>

                    
                   </motion.div>
                 )}

                 {loadoutSubTab === 'armor' && (
                   <motion.div
                     key="loadout-armor"
                     layout
                     initial={{ opacity: 0, y: 16 }}
                     animate={{ opacity: 1, y: 0 }}
                     exit={{ opacity: 0, y: -12 }}
                     transition={{ duration: 0.28, ease: "easeOut" }}
                   >
                   <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                      <button onClick={() => handleSelectLoadoutCategory('overview')} className="flex items-center gap-2 text-white/70 hover:text-white font-black text-xs uppercase px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 w-fit transition-all hover:bg-white/10 cursor-pointer">
                        <ChevronLeft size={16} /> Back to Overview
                      </button>
                      <button
                        onClick={() => {
                          setSelectedMap(null);
                          setRonSubTab('loadout');
                          handleSelectLoadoutCategory('customization');
                        }}
                        className="flex items-center gap-2 text-purple-200 hover:text-white font-black text-xs uppercase px-4 py-2.5 rounded-xl bg-purple-600/20 hover:bg-purple-600 border border-purple-500/40 w-fit transition-all cursor-pointer shadow-lg"
                      >
                        <Shirt size={15} className="text-purple-400" />
                        <span>{language === 'de' ? 'Direkt zu Shirts & Uniformen wechseln →' : 'Jump directly to Shirts & Uniforms →'}</span>
                      </button>
                    </div>
                   <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mt-4">
                     
                     {armorOptions.filter(a => isBasePlate(a) && (activePlate === 'all' || a.id === activePlate)).map((a, aIdx) => (
                       <GlassCard key={`${a.id}-${aIdx}`} className="p-6 border border-white/5 flex flex-col justify-between hover:border-green-500/40 transition-all">
                         <div 
                           onClick={() => {
                             const allSkins = getAllCombinedArmorSkins(a);
                             setActiveSkinModal({
                               isOpen: true,
                               item: { ...a, skins: allSkins },
                               type: 'armor'
                             });
                             setActiveSkinModalSelectedIdx(0);
                           }}
                           className="cursor-pointer flex-1 flex flex-col justify-between"
                         >
                           <div>
                             <div className="h-44 flex items-center justify-center p-3 relative">
                                <Img src={a.image} className="max-h-full object-contain filter drop-shadow-md" alt={a.name} />
                             </div>
                             <h4 className="text-xl font-black text-center text-white uppercase">{a.name}</h4>
                             <p className="text-[11px] text-center text-white/40 mt-1 uppercase font-bold text-center">{a.slots} Storage Slots // Click to edit Skins</p>
                             {a.desc && <p className="text-[10px] text-center text-white/45 mt-1 font-bold text-center">{language === "de" ? (a.desc_de || a.desc) : (a.desc_en || a.desc)}</p>}
                           </div>
                           {a.unlockedBy && a.unlockedBy !== 'Default' && (
                             <div className="mt-3 text-center">
                               <span className="inline-block px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[9px] font-mono font-bold leading-tight">
                                 🎯 {a.unlockedBy}
                               </span>
                             </div>
                           )}
                         </div>
                       {isSuperadmin && (
                         <div className="flex justify-center mt-4 pt-4 border-t border-white/5">
                           <EditPill label={language === 'de' ? 'Bearbeiten' : 'Edit'} icon={<Edit size={13} />} onClick={() => openItemEditor('armor', a)} />
                         </div>
                       )}
                       </GlassCard>
                     ))}
                   </div>
                  </motion.div>
                )}

                {loadoutSubTab === 'headwear' && (
                  <motion.div
                    key="loadout-headwear"
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.28, ease: "easeOut" }}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                      <button onClick={() => handleSelectLoadoutCategory('overview')} className="flex items-center gap-2 text-white/70 hover:text-white font-black text-xs uppercase px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 w-fit transition-all hover:bg-white/10 cursor-pointer">
                        <ChevronLeft size={16} /> Back to Overview
                      </button>
                    </div>

                    {/* Headwear Sorting Category Bar */}
                    <div className="hidden md:flex items-center gap-2 overflow-x-auto no-scrollbar py-2 border-b border-white/10 mb-4">
                      <span className="text-[10px] font-mono font-black uppercase tracking-wider text-white/40 mr-1 shrink-0">
                        {language === 'de' ? 'Kopfbedeckung Sortierung:' : 'Headwear Sort:'}
                      </span>
                      {[
                        { id: 'all', label: language === 'de' ? 'Alle' : 'All' },
                        { id: 'helmet', label: language === 'de' ? 'Helme' : 'Helmets' },
                        { id: 'nvg', label: 'NVG & GPNVG' },
                        { id: 'mask', label: 'Mask' },
                        { id: 'goggles', label: 'Antiflash Goggles' },
                      ].map(tab => (
                        <button
                          key={tab.id}
                          onClick={() => setHeadwearSubCategory(tab.id as any)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold uppercase transition-all cursor-pointer border whitespace-nowrap ${
                            headwearSubCategory === tab.id
                              ? 'bg-blue-600 text-white border-blue-400 shadow-[0_0_12px_rgba(59,130,246,0.4)]'
                              : 'bg-white/5 text-white/60 border-white/10 hover:text-white hover:bg-white/10'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mt-4">
                      
                      {(() => {
                        const isHelmet = (item: any) => {
                          const id = (item.id || '').toLowerCase();
                          const type = (item.type || '').toLowerCase();
                          const name = (item.name || '').toLowerCase();
                          return type === 'helmet' || id.includes('helmet') || name.includes('helmet') || id.includes('caiman') || id.includes('sallet') || id.includes('aeroframe') || id.includes('fast') || id.includes('egress') || id.includes('mich') || id.includes('ert');
                        };
                        const isNvg = (item: any) => {
                          const id = (item.id || '').toLowerCase();
                          const type = (item.type || '').toLowerCase();
                          const name = (item.name || '').toLowerCase();
                          return type === 'nvg' || id.includes('nvg') || name.includes('nvg') || id.includes('pvs') || id.includes('gpnvg');
                        };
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
                                 id.includes('mask') || name.includes('mask') ||
                                 isMandibles(item);
                        };
                        const isGoggles = (item: any) => {
                          const id = (item.id || '').toLowerCase();
                          const type = (item.type || '').toLowerCase();
                          const name = (item.name || '').toLowerCase();
                          // Exclude any mask, gasmask or mandibles
                          if (isMask(item)) return false;
                          return type === 'flashgoggles' || type === 'eyewear' || type === 'goggles' || 
                                 id.includes('goggles') || id.includes('flash') || 
                                 name.includes('goggles') || name.includes('flash') || name.includes('anti-flash');
                        };

                        const list = headwearOptions.filter(a => {
                          if (headwearSubCategory === 'all') return true;
                          if (headwearSubCategory === 'helmet') return isHelmet(a);
                          if (headwearSubCategory === 'nvg') return isNvg(a);
                          if (headwearSubCategory === 'mask' || (headwearSubCategory as string) === 'gasmask') return isMask(a);
                          if (headwearSubCategory === 'goggles') return isGoggles(a);
                          return true;
                        });

                        // Sort: In 'mask' category, Ballistic Mandibles appears at the very top over Gas Masks!
                        list.sort((a, b) => {
                          const aMandibles = isMandibles(a);
                          const bMandibles = isMandibles(b);
                          if (aMandibles && !bMandibles) return -1;
                          if (!aMandibles && bMandibles) return 1;

                          if (headwearSubCategory === 'mask' || (headwearSubCategory as string) === 'gasmask') {
                            const aBallistic = (a.id || '').toLowerCase().includes('ballistic') || (a.type || '').toLowerCase().includes('ballistic');
                            const bBallistic = (b.id || '').toLowerCase().includes('ballistic') || (b.type || '').toLowerCase().includes('ballistic');
                            if (aBallistic && !bBallistic) return -1;
                            if (!aBallistic && bBallistic) return 1;
                          }
                          return 0;
                        });

                        return list.map((a, aIdx) => (
                        <GlassCard key={`${a.id}-${aIdx}`} className="p-6 border border-white/5 flex flex-col justify-between hover:border-blue-500/40 transition-all">
                          <div 
                            onClick={() => {
                              setActiveSkinModal({ isOpen: true, item: a, type: 'headwear' });
                              setActiveSkinModalSelectedIdx(0);
                            }}
                            className="cursor-pointer flex-1 flex flex-col justify-between"
                          >
                            <div>
                              <div className="h-32 flex items-center justify-center relative p-3">
                                 <Img src={a.image} className="max-h-full object-contain filter drop-shadow-md" alt={a.name} />
                              </div>
                              <h4 className="text-lg font-black text-center text-white uppercase mt-2">{a.name}</h4>
                              {a.desc && <p className="text-[10px] text-center text-white/45 mt-1 font-bold">{language === "de" ? (a.desc_de || a.desc) : (a.desc_en || a.desc)}</p>}
                            </div>
                            {a.unlockedBy && a.unlockedBy !== 'Default' && (
                              <div className="mt-3 text-center">
                                <span className="inline-block px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[9px] font-mono font-bold leading-tight">
                                  🎯 {a.unlockedBy}
                                </span>
                              </div>
                            )}
                          </div>
                          {isSuperadmin && (
                         <div className="flex justify-center mt-4 pt-4 border-t border-white/5">
                           <EditPill label={language === 'de' ? 'Bearbeiten' : 'Edit'} icon={<Edit size={13} />} onClick={() => openItemEditor('headwear', a)} />
                         </div>
                       )}
                        </GlassCard>
                      ));
                    })()}
                    </div>
                   </motion.div>
                 )}

                 {loadoutSubTab === 'utilities' && (
                   <motion.div
                     key="loadout-utilities"
                     layout
                     initial={{ opacity: 0, y: 16 }}
                     animate={{ opacity: 1, y: 0 }}
                     exit={{ opacity: 0, y: -12 }}
                     transition={{ duration: 0.28, ease: "easeOut" }}
                   >
                   <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                      <button onClick={() => handleSelectLoadoutCategory('overview')} className="flex items-center gap-2 text-white/70 hover:text-white font-black text-xs uppercase px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 w-fit transition-all hover:bg-white/10">
                        <ChevronLeft size={16} /> Back to Overview
                      </button>
                    </div>
                   {UTILITY_CATEGORIES.filter(cat => utilityCat === 'all' || utilityCat === cat).map(cat => (
                     <div key={cat} className="space-y-4">
                        <h4 className="text-lg font-black text-white/40 uppercase tracking-widest border-b border-white/10 pb-2">{cat}s</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                          
                          {utilitiesOptions.filter(u => u.category === cat).map((u, uIdx) => (
                            <GlassCard key={`util-${u.id || uIdx}-${uIdx}`} className="p-6 border border-white/5 flex flex-col justify-between">
                              <div className="flex-1 flex flex-col justify-between">
                                <div className="h-24 flex items-center justify-center p-2 bg-white/5 rounded-xl border border-white/5 mb-3">
                                  <Img src={u.image || 'https://static.wikia.nocookie.net/ready-or-not/images/5/5f/Flashbang.jpg/revision/latest/scale-to-width-down/240'} className="max-h-full object-contain pointer-events-none" alt={u.name} />
                                </div>
                               <h5 className="text-lg font-black text-white uppercase">{u.name}</h5>
                               <p className="text-xs text-white/50 mt-2">{language === "de" ? (u.desc_de || u.desc) : (u.desc_en || u.desc)}</p>
                               <span className="text-[9px] font-mono font-bold text-white/30 uppercase mt-2 block">ID: {u.id} // SLOT: {u.slotType}</span>
                             </div>
                             {isSuperadmin && (
                         <div className="flex justify-center mt-4 pt-4 border-t border-white/5">
                           <EditPill label={language === 'de' ? 'Bearbeiten' : 'Edit'} icon={<Edit size={13} />} onClick={() => openItemEditor('utility', u)} />
                         </div>
                       )}
                            </GlassCard>
                          ))}
                        </div>
                     </div>
                   ))}
                  </motion.div>
                )}

                {loadoutSubTab === 'customization' && (
                  <motion.div
                    key="loadout-customization"
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.28, ease: "easeOut" }}
                  >
                    <CustomizationLocker
                      onBack={() => handleSelectLoadoutCategory('overview')}
                      equippedCustomization={equippedCustomization}
                      onEquipItem={handleEquipCustomizationItem}
                      onSelectCategory={handleSelectLoadoutCategory}
                      selectedCategory={lockerCat}
                      onSelectedCategoryChange={setLockerCat}
                      isSuperadmin={isSuperadmin}
                      onEditItem={item => openItemEditor('ron-locker', item)}
                      onCreateItem={preset => createItem('ron-locker', preset)}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Unified Mobile Floating Bottom Selection Menu for Ready or Not (Operations and Loadout) */}
        {(() => {
          const isRonMobileMenuVisible = isFooterInView || (isMobileControlsVisible && !isScrollingDown && (ronSubTab !== 'maps' || isFirstShotOpen));
          return (
            <div className="md:hidden">
              {/* Dark backing overlay curtain when search bar is active */}
              <AnimatePresence>
                {isSearchFocused && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      setIsSearchFocused(false);
                    }} 
                    className="fixed inset-0 bg-black/75 backdrop-blur-sm z-45 cursor-pointer"
                  />
                )}
              </AnimatePresence>

              <AnimatePresence>
                {isRonMobileMenuVisible && (
                  <motion.div 
                    initial={{ y: 70, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 70, opacity: 0 }}
                    transition={{ type: "spring", damping: 26, stiffness: 280 }}
                    className="fixed bottom-20 left-3 right-3 sm:left-4 sm:right-4 z-50 bg-[#020202]/90 backdrop-blur-[35px] border border-white/15 rounded-2xl p-3 flex flex-col gap-2.5 shadow-[0_25px_50px_rgba(0,0,0,0.85),inset_0_1px_1px_rgba(255,255,255,0.08)] max-w-sm mx-auto"
                  >
                    {/* Search Input Row with Menu Button */}
                    <div className={`${
                      isSearchFocused 
                        ? 'fixed bottom-[42vh] left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-sm z-50 p-1 bg-[#0b0c0f]/95 border border-[#e31e24]/40 shadow-[0_20px_50px_rgba(0,0,0,0.9)] rounded-full' 
                        : 'relative w-full max-w-sm mx-auto'
                    } transition-all duration-300 flex items-center justify-center gap-1.5`}>
                      <div className="relative flex-1 flex items-center justify-center">
                        <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none" />
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          onFocus={() => setIsSearchFocused(true)}
                          onBlur={() => setIsSearchFocused(false)}
                          placeholder={ronSubTab === 'maps' ? "Search Operations..." : "Search Weapons & Tools..."}
                          className="w-full bg-white/5 border border-white/10 rounded-full pl-9 pr-8 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#e31e24] transition-colors h-10 text-center placeholder:text-center"
                        />
                        {searchQuery && (
                          <button 
                            onMouseDown={(e) => {
                              e.preventDefault();
                              setSearchQuery('');
                            }} 
                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/40 hover:text-white p-1"
                          >
                            <X size={14} />
                          </button>
                        )}
                      </div>

                      <button
                        onClick={() => setIsMobileNavOpen(true)}
                        className="h-10 w-10 shrink-0 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 flex items-center justify-center text-white/70 hover:text-white active:scale-95 transition-all shadow-sm"
                        title="Open Tactical Navigation Drawer"
                        aria-label="Open Tactical Navigation Drawer"
                      >
                        <Menu size={16} />
                      </button>
                    </div>

                    {/* Subtabs Switcher: Operations vs Loadout */}
                    <div className="grid grid-cols-2 bg-white/5 p-0.5 rounded-full border border-white/5 text-center">
                      {['maps', 'loadout'].map((tab) => (
                        <button
                          key={tab}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRonSubTabSwitch(tab);
                          }}
                          className={`py-1.5 rounded-full text-[9px] font-black uppercase tracking-wide transition-all ${ronSubTab === tab ? 'bg-[#e31e24] text-white shadow' : 'text-white/40 hover:text-white'}`}
                        >
                          {tab === 'maps' ? 'Operations' : 'Loadout'}
                        </button>
                      ))}
                    </div>

                    {/* Third Row: DLCs in Maps, or the categories of the open Loadout area */}
                    {ronSubTab === 'maps' ? (
                      <div className="flex gap-2 overflow-x-auto no-scrollbar py-0.5 max-w-full justify-start">
                        {
                        dlcs.map(dlc => (
                          <button
                            key={dlc.id}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDlcChange(dlc.id);
                            }}
                            className={`px-3 py-1.5 border rounded-full text-[8px] font-black uppercase whitespace-nowrap transition-all ${activeDlc === dlc.id ? 'bg-[#cc2e2e] text-white border-transparent' : 'bg-white/5 text-white/40 border-white/10'}`}
                          >
                            {dlc.label}
                          </button>
                        ))
                        }
                      </div>
                    ) : (() => {
                      const menu = getLoadoutMenu();
                      const inArea = loadoutSubTab !== 'overview';
                      return (
                        <MenuChips
                          entries={menu.entries}
                          activeId={menu.activeId}
                          onSelect={(id) => {
                            menu.select(id);
                            window.scrollTo({ top: 0, behavior: 'instant' });
                          }}
                          onBack={inArea ? () => handleSelectLoadoutCategory('overview') : undefined}
                          backLabel={language === 'de' ? 'Übersicht' : 'Overview'}
                        />
                      );
                    })()}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Affordance pill - hidden when scrolling down */}
              {!isRonMobileMenuVisible && !isScrollingDown && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsMobileControlsVisible(true);
                    setIsScrollingDown(false);
                    lastMenuOpenedTime.current = Date.now();
                  }}
                  className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/85 backdrop-blur-xl border border-red-500/30 text-red-400 hover:text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-[0_10px_25px_rgba(0,0,0,0.8)] active:scale-95 transition-all"
                >
                  <ChevronUp size={13} className="text-[#e31e24] animate-bounce" />
                  <span>{ronSubTab === 'loadout' ? 'Loadout & Categories' : 'Selection Menu'}</span>
                </button>
              )}
            </div>
          );
        })()}
      </motion.div>
    );
  };

  const renderPubg = () => {
    if (selectedVehicle && activeTab === 'pubg') {
      return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 md:space-y-8 pt-0 md:-mt-6 pb-32 md:pb-20 max-w-6xl mx-auto px-4">
          <button onClick={handleBackClick} className="flex items-center gap-2 text-white/70 hover:text-white bg-white/5 px-4 md:px-6 py-3 rounded-full backdrop-blur-xl border border-white/10 transition-all text-xs md:text-sm">
            <ChevronLeft size={18} /> {language === 'de' ? 'Zurück zur Auswahl' : 'Back to selection'}
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-10">
            <div className="lg:col-span-2 space-y-6 md:space-y-8">
              <GlassCard className="p-8 md:p-12 relative overflow-hidden bg-gradient-to-tr from-zinc-900 to-black border-yellow-500/20 border border-transparent text-left">
                {isSuperadmin && (
                  <div className="relative z-30 flex justify-end mb-4">
                    <EditPill label={language === 'de' ? 'Bearbeiten' : 'Edit'} icon={<Edit size={13} />} onClick={() => openItemEditor('vehicle', selectedVehicle)} />
                  </div>
                )}
                <div className="absolute top-0 inset-x-0 h-[3px] bg-yellow-500" />
                <div className="absolute inset-0 flex items-center justify-center opacity-25 pointer-events-none">
                  {selectedVehicle.image && (
                    <Img src={selectedVehicle.image} className="w-[120%] max-w-none h-auto blur-md scale-110 object-cover" alt="" />
                  )}
                </div>
                <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 mb-8">
                  <div className="w-full md:w-1/2 flex justify-center">
                    {selectedVehicle.image ? (
                      <Img src={selectedVehicle.image} className="w-full h-auto max-h-[260px] object-cover rounded-2xl drop-shadow-2xl border border-white/10" alt={selectedVehicle.name} referrerPolicy="no-referrer" />
                    ) : (
                      <div className="w-full h-48 flex items-center justify-center bg-black/40 rounded-2xl text-white/30 uppercase font-black text-xs">{language === "de" ? "Keine Bilddaten" : "No Image Data"}</div>
                    )}
                  </div>
                  <div className="w-full md:w-1/2 text-left">
                    <div className="flex items-center gap-2 flex-wrap mb-2">
                      <span className="text-[10px] uppercase font-mono tracking-widest text-yellow-500 border border-yellow-500/30 px-2.5 py-1 rounded-md bg-yellow-500/10 font-bold">
                        {selectedVehicle.type || 'LAND VEHICLE'}
                      </span>
                      <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-yellow-950/70 border border-yellow-500/30 text-yellow-400 font-bold">
                        MAX {selectedVehicle.speed || '115 km/h'}
                      </span>
                      <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-white/60">
                        {selectedVehicle.capacity || '4 Belegungen'}
                      </span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black text-white italic uppercase tracking-tighter mt-1">{selectedVehicle.name}</h1>
                  </div>
                </div>

                <div className="relative z-10 space-y-4">
                  <p className="text-gray-300 leading-relaxed">{getLocalizedVehicleDesc(selectedVehicle, language) || (language === 'de' ? 'Keine Beschreibung vorhanden.' : 'No description available.')}</p>
                  {selectedVehicle.tactical && (
                    <div className="mt-4 p-4 rounded-xl bg-yellow-500/5 border border-yellow-500/20 text-xs text-yellow-200/90 leading-relaxed font-sans">
                      <span className="font-bold text-yellow-400 uppercase tracking-wider block text-[10px] mb-1 font-mono">Tactical Operational Handling:</span>
                      {selectedVehicle.tactical}
                    </div>
                  )}

                  {/* Maps compatibility */}
                  <div className="pt-4 border-t border-white/10 space-y-2">
                    <span className="text-[10px] uppercase font-black tracking-widest text-white/50 block font-mono">Availability on Maps:</span>
                    <div className="flex flex-wrap gap-2">
                      {(selectedVehicle.maps && selectedVehicle.maps.length > 0 ? selectedVehicle.maps : selectedVehicle.maps ? ['–'] : ['Erangel']).map((m: string, mIdx: number) => (
                        <span key={`${m}-${mIdx}`} className="px-3 py-1.5 bg-white/5 border border-white/15 rounded-xl text-xs font-semibold text-white/90">
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </GlassCard>
            </div>

            <div className="space-y-6">
              <GlassCard className="p-6 md:p-8 border border-transparent text-left">
                <h3 className="text-white/40 font-black uppercase text-[10px] tracking-widest mb-6 font-mono">Vehicle Telemetry & Specifications</h3>
                <div className="space-y-4">
                    <div className="flex justify-between items-center py-2 border-b border-white/5">
                      <span className="text-white/40 text-xs font-mono uppercase">Typ</span>
                      <span className="text-white font-bold text-xs">{selectedVehicle.type}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-white/5">
                      <span className="text-white/40 text-xs font-mono uppercase">Spitzengeschwindigkeit</span>
                      <span className="text-white font-mono font-bold text-xs">{selectedVehicle.speed || '115 km/h'}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-white/5">
                      <span className="text-white/40 text-xs font-mono uppercase">Capacity</span>
                      <span className="text-white font-mono font-bold text-xs">{selectedVehicle.capacity || '4 Belegungen'}</span>
                    </div>
                  </div>
              </GlassCard>
            </div>
          </div>
        </motion.div>
      );
    }

    if (selectedWeapon && activeTab === 'pubg') {
      return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 md:space-y-8 pt-0 md:-mt-6 pb-32 md:pb-20 max-w-6xl mx-auto">
          <button onClick={handleBackClick} className="flex items-center gap-2 text-white/70 hover:text-white bg-white/5 px-4 md:px-6 py-3 rounded-full backdrop-blur-xl border border-white/10 transition-all text-xs md:text-sm">
            <ChevronLeft size={18} /> {language === 'de' ? 'Zurück zur Auswahl' : 'Back to selection'}
          </button>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-10">
            <div className="lg:col-span-2 space-y-6 md:space-y-8">
              {(() => {
                const wepSkins = selectedWeapon.skins || COMPLETE_PUBG_WEAPONS.find(w => w.id === selectedWeapon.id)?.skins || [];
                const currentSkin = wepSkins.find((s: any) => s.id === selectedWeaponActiveSkinId) || wepSkins[0];
                const activeWeaponDisplayImage = currentSkin?.image || selectedWeapon.image;

                return (
                  <GlassCard className="p-8 md:p-12 relative overflow-hidden bg-gradient-to-tr from-zinc-900 to-black border-yellow-500/20 border border-transparent text-left">
                    <div className="absolute top-0 inset-x-0 h-[3px] bg-yellow-500" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-25 pointer-events-none">
                      <Img src={activeWeaponDisplayImage} className="w-[120%] max-w-none h-auto blur-sm scale-110 object-contain" alt="" />
                    </div>
                    <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 mb-8">
                      <div className="w-full md:w-1/2 flex justify-center">
                        <Img src={activeWeaponDisplayImage} className="w-full h-auto max-h-[300px] object-contain drop-shadow-2xl transition-all duration-300" id="weapon_display" alt={selectedWeapon.name} referrerPolicy="no-referrer" />
                      </div>
                      <div className="w-full md:w-1/2 text-left">
                        <div className="flex items-center gap-2 flex-wrap mb-2">
                          <span className="text-[10px] uppercase font-mono tracking-widest text-yellow-500 border border-yellow-500/30 px-2.5 py-1 rounded-md bg-yellow-500/10 font-bold">
                            {selectedWeapon.pubgCategory || selectedWeapon.type || 'AR'}
                          </span>
                          {!selectedWeapon.noStats && <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-yellow-950/70 border border-yellow-500/30 text-yellow-400 font-bold">
                            DMG {getWeaponStats(selectedWeapon).damage}
                          </span>}
                          {!selectedWeapon.noStats && <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-white/60 font-bold">
                            {getWeaponStats(selectedWeapon).fireRate} RPM
                          </span>}
                        </div>
                        <h1 className="text-4xl md:text-6xl font-black text-white italic uppercase tracking-tighter mt-1">{selectedWeapon.name}</h1>
                        {!selectedWeapon.noStats && <button
                          onClick={() => handleOpenPubgCompare(selectedWeapon)}
                          className="mt-3 px-3.5 py-2 bg-yellow-500/10 hover:bg-yellow-500 hover:text-black border border-yellow-500/30 text-yellow-400 font-bold uppercase text-xs rounded-xl tracking-wider transition-all flex items-center gap-2 active:scale-95 cursor-pointer"
                        >
                          <ArrowRightLeft size={14} /> Compare Weapons
                        </button>}
                      </div>
                    </div>
                    <p className="relative z-10 text-gray-300 leading-relaxed pointer-events-none">{getLocalizedWeaponDesc(selectedWeapon, language) || (language === 'de' ? 'Keine Beschreibung vorhanden.' : 'No description available.')}</p>
                    {selectedWeapon.tactical && (
                      <div className="relative z-10 mt-4 p-4 rounded-xl bg-yellow-500/5 border border-yellow-500/20 text-xs text-yellow-200/90 leading-relaxed font-sans">
                        <span className="font-bold text-yellow-400 uppercase tracking-wider block text-[10px] mb-1 font-mono">Tactical Recommendation:</span>
                        {(language === 'de' && selectedWeapon.tactical_de) || selectedWeapon.tactical}
                      </div>
                    )}

                    {/* Mini-Vorschau der PUBG-Skins für diese Waffe */}
                    {wepSkins && wepSkins.length > 0 && (
                      <div className="relative z-10 mt-6 pt-6 border-t border-white/10 space-y-4">
                        {/* Header bar with count and actions */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[11px] font-mono font-black uppercase tracking-wider text-yellow-400 flex items-center gap-1.5">
                              <Sparkles size={13} />
                              {language === 'de' ? `Skins für ${selectedWeapon.name}:` : `Skins for ${selectedWeapon.name}:`}
                            </span>
                          </div>

                          {isSuperadmin && (
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => {
                                  setPubgWeaponSkinImportStatus(null);
                                  setPubgWeaponSkinImportInput('');
                                  setIsPubgWeaponSkinImportOpen(true);
                                }}
                                className="px-2.5 py-1 rounded-lg bg-yellow-500/10 hover:bg-yellow-500 hover:text-black border border-yellow-500/30 text-yellow-400 text-[10px] font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-sm active:scale-95"
                                title={language === 'de' ? 'Neuen Skin importieren' : 'Import new skin'}
                              >
                                <Plus size={12} />
                                <span>{language === 'de' ? '+ Skin hinzufügen' : '+ Add Skin'}</span>
                              </button>
                            </div>
                          )}
                        </div>

                        {/* Mini-Vorschau Thumbnails with NO Leftmost Glow Clipping */}
                        <div className="p-3 px-4 sm:px-6 bg-black/60 border border-white/10 rounded-2xl relative shadow-inner">
                          <div className="flex items-center gap-3.5 overflow-x-auto no-scrollbar py-3 px-1">
                            {wepSkins.map((s: any, sIdx: number) => {
                              const isVarSelected = (currentSkin?.id === s.id) || (!selectedWeaponActiveSkinId && sIdx === 0);
                              const isEquipped = pubgEquippedSkins[`weapon_${selectedWeapon.id}`] === s.id;
                              return (
                                <button
                                  key={s.id || sIdx}
                                  onClick={() => {
                                    setSelectedWeaponActiveSkinId(s.id);
                                    const el = document.getElementById('weapon_display');
                                    if (el) {
                                      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                                    }
                                  }}
                                  className={`h-20 w-24 p-2 rounded-xl bg-black/80 border shrink-0 transition-all cursor-pointer flex flex-col items-center justify-between relative ${
                                    isVarSelected
                                      ? 'border-yellow-400 shadow-[0_0_16px_rgba(234,179,8,0.6)] scale-105 bg-yellow-950/40 z-10'
                                      : 'border-white/10 hover:border-white/30 hover:bg-black/90'
                                  }`}
                                  title={`${s.name} (${s.rarity})`}
                                >
                                  <Img
                                    src={s.image || selectedWeapon.image}
                                    className="max-h-10 max-w-full object-contain filter drop-shadow-md"
                                    alt={s.name}
                                    referrerPolicy="no-referrer"
                                  />
                                  <span className="text-[8px] font-mono text-white/80 truncate w-full text-center">
                                    {s.name}
                                  </span>
                                  {isEquipped && (
                                    <div className="absolute top-1 left-1 bg-emerald-500 text-white rounded-full p-0.5 shadow-[0_0_8px_#10b981]" title="Equipped">
                                      <Check size={8} />
                                    </div>
                                  )}
                                  {isVarSelected && (
                                    <div className="absolute top-1 right-1 w-2 h-2 rounded-full bg-yellow-400 shadow-[0_0_8px_#eab308]" />
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Skin details & Equip action bar */}
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-black/50 p-4 rounded-2xl border border-white/10">
                          <div className="space-y-1 text-left">
                            <div className="flex items-center gap-2 flex-wrap text-[10px] font-mono">
                              <span className="text-white font-bold text-sm">{currentSkin?.name}</span>
                              <span className="text-yellow-400 font-bold bg-yellow-500/10 border border-yellow-500/30 px-2 py-0.5 rounded">
                                {currentSkin?.rarity || 'Classic'}
                              </span>
                              <span className="text-white/50">{currentSkin?.crate || 'Default Issue'}</span>
                              {currentSkin?.unlockedBy && (
                                <span className="text-yellow-400/80">• {currentSkin.unlockedBy}</span>
                              )}
                            </div>
                            {currentSkin?.desc && (
                              <p className="text-[11px] text-gray-300 font-sans line-clamp-1">{currentSkin.desc}</p>
                            )}
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            {isSuperadmin && <EditPill label={language === 'de' ? 'Skins bearbeiten' : 'Edit skins'} icon={<Edit size={13} />} onClick={() => openItemEditor('pubg-weapon', { ...selectedWeapon, skins: wepSkins }, 'skins')} />}
                            <button
                              onClick={() => handleEquipPubgWeaponSkin(selectedWeapon.id, currentSkin?.id)}
                              className={`px-4 py-2.5 rounded-xl text-xs font-mono font-bold uppercase transition-all flex items-center gap-1.5 cursor-pointer shadow-md ${
                                pubgEquippedSkins[`weapon_${selectedWeapon.id}`] === currentSkin?.id
                                  ? 'bg-emerald-600 text-white border border-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.4)]'
                                  : 'bg-yellow-500 hover:bg-yellow-400 text-black border border-yellow-300 shadow-[0_0_15px_rgba(234,179,8,0.3)]'
                              }`}
                            >
                              {pubgEquippedSkins[`weapon_${selectedWeapon.id}`] === currentSkin?.id ? (
                                <>
                                  <CheckCircle2 size={14} />
                                  <span>{language === 'de' ? 'Ausgerüstet' : 'Equipped'}</span>
                                </>
                              ) : (
                                <>
                                  <Sparkles size={14} />
                                   <span>{language === 'de' ? 'Skin Ausrüsten' : 'Equip Skin'}</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </GlassCard>
                );
              })()}

              {/* Weapon Gunsmith / Modding (Same as RoN) */}
              <WeaponGunsmith
                canEdit={isSuperadmin}
                customAttachments={customAttachments}
                currentUser={currentUser}
                onEditAttachment={attachment => openItemEditor('attachment', attachment)}
                onAddAttachment={slot => createItem('attachment', { weaponId: selectedWeapon.id, slot })}
                weaponId={selectedWeapon.id}
                equipped={equippedAttachments}
                setEquipped={setEquippedAttachments}
                activeSlot={activeAttachmentSlot}
                setActiveSlot={setActiveAttachmentSlot}
                dbUser={dbUser}
                db={db}
                setDoc={setDoc}
                doc={doc}
                appId={appId}
              />
            </div>

            <div className="space-y-6">
              <GlassCard className="p-6 md:p-8 border border-transparent text-left">
                <h3 className="text-white/40 font-black uppercase text-[10px] tracking-widest mb-6 font-mono">Weapon Specifications</h3>
                <div className="space-y-3.5">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-3.5 hover:border-yellow-500/30 transition-all">
                        <p className="text-[10px] text-white/40 uppercase font-mono font-bold tracking-wider">Caliber</p>
                        <p className="text-base font-black text-white font-mono mt-1">{selectedWeapon.caliber || 'N/A'}</p>
                      </div>
                      <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-3.5 hover:border-yellow-500/30 transition-all">
                        <p className="text-[10px] text-white/40 uppercase font-mono font-bold tracking-wider">Capacity</p>
                        <p className="text-base font-black text-white font-mono mt-1">{selectedWeapon.capacity || 'N/A'}</p>
                      </div>
                    </div>
                    <div className={`${selectedWeapon.noStats ? 'hidden' : ''} bg-white/[0.03] border border-white/10 rounded-2xl p-3.5 hover:border-yellow-500/30 transition-all`}>
                      <p className="text-[10px] text-white/40 uppercase font-mono font-bold tracking-wider mb-1.5">Schadensprofil & Feuerrate</p>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xl font-black text-yellow-400 font-mono">{getWeaponStats(selectedWeapon).damage}</span>
                        <span className="text-xs text-white/40 font-mono font-bold">DMG</span>
                        <span className="text-white/20">•</span>
                        <span className="text-xl font-black text-white font-mono">{getWeaponStats(selectedWeapon).fireRate}</span>
                        <span className="text-xs text-white/40 font-mono font-bold">RPM</span>
                      </div>
                    </div>
                    <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-3.5">
                      <p className="text-[10px] text-white/40 uppercase font-mono font-bold tracking-wider mb-2">Available on Maps</p>
                      <div className="flex flex-wrap gap-1.5">
                        {(selectedWeapon.maps && selectedWeapon.maps.length > 0 ? selectedWeapon.maps : selectedWeapon.maps ? ['–'] : ['Erangel']).map((m: string, mIdx: number) => (
                          <span key={`${m}-${mIdx}`} className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-lg text-xs font-semibold text-white/80">
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
              </GlassCard>
            </div>
          </div>

          {/* Auto-Import Weapon Skin Modal */}
          <AnimatePresence>
            {isPubgWeaponSkinImportOpen && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="w-full max-w-lg bg-[#0e0e0e] border border-yellow-500/40 rounded-3xl p-6 md:p-8 space-y-6 shadow-2xl relative text-left"
                >
                  <button
                    onClick={() => setIsPubgWeaponSkinImportOpen(false)}
                    className="absolute top-5 right-5 text-white/50 hover:text-white p-2 rounded-full hover:bg-white/5 transition-colors"
                  >
                    <X size={18} />
                  </button>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <ExternalLink size={20} className="text-yellow-400" />
                      <h3 className="text-xl font-black uppercase italic tracking-tight text-white">
                        {language === 'de' ? `Skin für ${selectedWeapon.name} importieren` : `Import Skin for ${selectedWeapon.name}`}
                      </h3>
                    </div>
                    <p className="text-xs text-gray-300 leading-relaxed font-sans">
                      {language === 'de'
                        ? `Gib den Namen oder die URL des Skins von pubgitems.info ein. Der Skin wird automatisch zu ${selectedWeapon.name} im Waffen-Arsenal hinzugefügt und ausgerüstet.`
                        : `Enter the skin name or URL from pubgitems.info. The skin will automatically be attached to ${selectedWeapon.name} in the Weapons Arsenal and equipped.`}
                    </p>
                  </div>

                  <div className="space-y-3 font-mono">
                    <label className="text-[10px] text-yellow-400 font-bold uppercase tracking-wider block">
                      {language === 'de' ? 'Link oder Name des Skins (pubgitems.info):' : 'URL or Skin Name from pubgitems.info:'}
                    </label>
                    <input
                      type="text"
                      value={pubgWeaponSkinImportInput}
                      onChange={(e) => setPubgWeaponSkinImportInput(e.target.value)}
                      placeholder={`z.B. Glacier ${selectedWeapon.name}, Gold Plate ${selectedWeapon.name}...`}
                      className="w-full bg-black/60 border border-white/20 focus:border-yellow-500 rounded-xl px-4 py-3 text-xs text-white placeholder-white/30 focus:outline-none"
                    />

                    {/* Quick suggestion presets */}
                    <div className="space-y-1.5 pt-2">
                      <span className="text-[9px] text-white/40 uppercase block">
                        {language === 'de' ? 'Schnellauswahl-Vorschläge:' : 'Quick Presets from pubgitems.info:'}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {[
                          `Glacier ${selectedWeapon.name}`,
                          `Gold Plate ${selectedWeapon.name}`,
                          `Shark Bite ${selectedWeapon.name}`,
                          `The Fool ${selectedWeapon.name}`,
                          `Redline ${selectedWeapon.name}`,
                          `Cyber Threat ${selectedWeapon.name}`
                        ].map(preset => (
                          <button
                            key={preset}
                            onClick={() => setPubgWeaponSkinImportInput(preset)}
                            className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-yellow-500/20 hover:text-yellow-400 border border-white/10 text-[9px] text-white/70 transition-all cursor-pointer"
                          >
                            {preset}
                          </button>
                        ))}
                      </div>
                    </div>

                    {pubgWeaponSkinImportStatus && (
                      <div className={`p-3 rounded-xl text-xs font-mono border ${
                        pubgWeaponSkinImportStatus.startsWith('✓') ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300' : 'bg-red-950/40 border-red-500/40 text-red-300'
                      }`}>
                        {pubgWeaponSkinImportStatus}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    <button
                      onClick={() => handleAutoImportPubgWeaponSkin(selectedWeapon, pubgWeaponSkinImportInput)}
                      className="flex-1 py-3 bg-yellow-500 hover:bg-yellow-400 text-black font-black uppercase text-xs rounded-xl tracking-wider transition-all shadow-[0_0_15px_rgba(234,179,8,0.3)] cursor-pointer"
                    >
                      {language === 'de' ? 'Skin Automatisch Importieren' : 'Auto-Import Skin'}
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
        </motion.div>
      );
    }

    if (selectedMap && selectedMap.game === 'pubg' && pubgSubTab === 'maps') {
      const screenshots = selectedMap.screenshots || getMapScreenshots(selectedMap);

      return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 md:space-y-8 pt-0 md:-mt-6 pb-32 md:pb-20">
          <button onClick={handleBackClick} className="flex items-center gap-2 text-white/70 hover:text-white bg-white/5 px-4 md:px-6 py-3 rounded-full backdrop-blur-xl border border-white/10 transition-all text-xs md:text-sm">
            <ChevronLeft size={18} /> {language === 'de' ? 'Zurück zur Auswahl' : 'Back to selection'}
          </button>
          
          {/* MOBILE OPTIMIZED LAYOUT: Sequential Flow */}
          <div className="flex flex-col gap-6 lg:hidden">
            {/* MAP CARD BANNER FOR MOBILE & TABLET */}
            <div className="relative -mx-2 sm:-mx-4 px-2 sm:px-4 py-1.5">
              <div className="relative h-[320px] sm:h-[400px] md:h-[460px] rounded-2xl sm:rounded-3xl overflow-hidden border border-white/20 shadow-2xl bg-zinc-950">
                <Img src={selectedMap.image} className="w-full h-full object-cover filter contrast-[1.05]" style={{ objectPosition: selectedMap.imagePosition || 'center' }} alt={selectedMap.name} referrerPolicy="no-referrer" />
                {isSuperadmin && (
                  <div className="absolute top-4 right-4 z-40 flex flex-wrap justify-end gap-2">
                    <EditPill label={language === 'de' ? 'Titelbild ändern' : 'Change cover'} icon={<ImageIcon size={13} />} onClick={() => openMapEditor(selectedMap, 'cover')} />
                    <EditPill label={language === 'de' ? 'Texte bearbeiten' : 'Edit text'} icon={<Edit size={13} />} onClick={() => openMapEditor(selectedMap, 'text')} />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent pointer-events-none"></div>
                <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 pr-4 pointer-events-none z-30">
                  <span className="bg-yellow-500 text-black font-black px-2.5 sm:px-3 py-1 rounded-md text-[9px] sm:text-[11px] uppercase tracking-widest mb-1.5 sm:mb-2 inline-block shadow-lg">Operational Map</span>
                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white italic uppercase tracking-tighter leading-none drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]">{selectedMap.name}</h1>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <GlassCard className="p-5 border border-transparent bg-black/20 backdrop-blur-[45px] hover:bg-white/[0.05]">
                <h3 className="text-yellow-500 font-black uppercase text-[10px] tracking-widest mb-2">Overview</h3>
                <p className="text-gray-200 text-xs leading-relaxed">{getLocalizedPubgMapField(selectedMap, 'info', language)}</p>
              </GlassCard>
              <GlassCard className="p-5 border border-transparent bg-black/20 backdrop-blur-[45px] hover:bg-white/[0.05]">
                <h3 className="text-yellow-500 font-black uppercase text-[10px] tracking-widest mb-2">Secrets & Key Locations</h3>
                <p className="text-gray-200 text-xs leading-relaxed">{getLocalizedPubgMapField(selectedMap, 'secrets', language)}</p>
              </GlassCard>
            </div>

            {/* Mobile Intel Footage (Screenshots) */}
            {(screenshots.length > 0 || isSuperadmin) && (
              <div className="space-y-3">
                <h3 className="text-lg font-black uppercase italic tracking-tighter border-l-4 border-yellow-500 pl-3 text-white flex justify-between items-center">
                  <span>Intel Footage</span>
                  {isSuperadmin && <EditPill label={language === 'de' ? 'Fotos bearbeiten' : 'Edit photos'} icon={<Images size={13} />} onClick={() => openMapEditor(selectedMap, 'photos')} />}
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {screenshots.map((img, i) => (
                    <GlassCard key={i} onClick={() => setLightbox({ isOpen: true, images: screenshots, labels: selectedMap.screenshotLabels, currentIndex: i })} className="aspect-video relative overflow-hidden cursor-pointer border border-transparent bg-black/20 backdrop-blur-[45px] hover:bg-white/[0.05]">
                      <Img src={img} className="w-full h-full object-cover" alt="Intel" referrerPolicy="no-referrer" />
                      {selectedMap.screenshotLabels?.[img] && (
                        <span className="absolute bottom-0 inset-x-0 px-3 pt-6 pb-2 bg-gradient-to-t from-black/90 to-transparent text-[10px] font-bold text-white pointer-events-none">{selectedMap.screenshotLabels[img][language === 'de' ? 'de' : 'en']}</span>
                      )}
                      <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                        <ZoomIn className="text-white opacity-80" size={16} />
                      </div>
                    </GlassCard>
                  ))}
                </div>
              </div>
            )}

            {/* Mobile Tactical Blueprint */}
            <div className="space-y-3">
              <TacticalBlueprint 
                map={selectedMap} 
                dbUser={dbUser} 
                userBlueprints={userBlueprints} 
                userObjectives={userObjectives} 
                onUpdateMap={handleUpdateMap}
                isSuperadmin={isSuperadmin}
                {...getSharedPlanProps(selectedMap.id)}
                toggleDetailedObj={(id) => {
                  let checkedList = userObjectives?.[selectedMap.id]?.detailedChecked || [];
                  let updatedList = checkedList.includes(id) 
                    ? checkedList.filter(item => item !== id) 
                    : [...checkedList, id];

                  setUserObjectives(prev => ({
                    ...prev,
                    [selectedMap.id]: { ...prev[selectedMap.id], detailedChecked: updatedList }
                  }));
                }} 
              />
              <MapLoadoutAndVehiclesPreview
                map={selectedMap}
                allWeapons={allPubgWeapons.filter(w => !w.noStats)}
                allVehicles={allPubgVehicles}
                onWeaponClick={(mapName) => { setPubgWeaponFilterMap(mapName); setPubgSubTab('loadout'); }}
                onVehicleClick={(mapName) => { setPubgVehicleFilterMap(mapName); setPubgSubTab('vehicles'); }}
              />
            </div>
          </div>

          {/* DESKTOP SIDEBAR GRID LAYOUT */}
          <div className="hidden lg:grid grid-cols-3 gap-6 md:gap-10">
            <div className="lg:col-span-2 space-y-6 md:space-y-8">
              <div className="relative h-[420px] md:h-[540px] lg:h-[620px] rounded-[2rem] md:rounded-[3rem] overflow-hidden border border-white/20 shadow-2xl bg-zinc-950">
                <Img src={selectedMap.image} className="w-full h-full object-cover filter contrast-[1.05]" style={{ objectPosition: selectedMap.imagePosition || 'center' }} alt={selectedMap.name} referrerPolicy="no-referrer" />
                {isSuperadmin && (
                  <div className="absolute top-4 right-4 z-40 flex flex-wrap justify-end gap-2">
                    <EditPill label={language === 'de' ? 'Titelbild ändern' : 'Change cover'} icon={<ImageIcon size={13} />} onClick={() => openMapEditor(selectedMap, 'cover')} />
                    <EditPill label={language === 'de' ? 'Texte bearbeiten' : 'Edit text'} icon={<Edit size={13} />} onClick={() => openMapEditor(selectedMap, 'text')} />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent pointer-events-none"></div>
                <div className="absolute bottom-6 md:bottom-12 left-6 md:left-12 pr-6 pointer-events-none z-30">
                  <span className="bg-yellow-500 text-black font-black px-3 md:px-4 py-1 rounded-md text-[8px] md:text-xs uppercase tracking-widest mb-2 md:mb-4 inline-block shadow-lg">Operational Map</span>
                  <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white italic uppercase tracking-tighter leading-none drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)]">{selectedMap.name}</h1>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                <GlassCard className="p-6 md:p-10 border border-transparent">
                  <h3 className="text-yellow-500 font-black uppercase text-[10px] tracking-widest mb-3 font-mono">Overview</h3>
                  <p className="text-gray-200 text-sm md:text-[15px] leading-relaxed">{getLocalizedPubgMapField(selectedMap, 'info', language)}</p>
                </GlassCard>
                <GlassCard className="p-6 md:p-10 border border-transparent">
                  <h3 className="text-yellow-500 font-black uppercase text-[10px] tracking-widest mb-3 font-mono">Secrets & Key Locations</h3>
                  <p className="text-gray-200 text-sm md:text-[15px] leading-relaxed">{getLocalizedPubgMapField(selectedMap, 'secrets', language)}</p>
                </GlassCard>
              </div>

              {/* Tactical Blueprint Layout (Integrated Component) */}
              <div className="space-y-4">
                <TacticalBlueprint 
                  map={selectedMap} 
                  dbUser={dbUser} 
                  userBlueprints={userBlueprints} 
                  userObjectives={userObjectives} 
                  onUpdateMap={handleUpdateMap}
                  isSuperadmin={isSuperadmin}
                  {...getSharedPlanProps(selectedMap.id)}
                  toggleDetailedObj={(id) => {
                    let checkedList = userObjectives?.[selectedMap.id]?.detailedChecked || [];
                    let updatedList = checkedList.includes(id) 
                      ? checkedList.filter(item => item !== id) 
                      : [...checkedList, id];

                    setUserObjectives(prev => ({
                      ...prev,
                      [selectedMap.id]: { ...prev[selectedMap.id], detailedChecked: updatedList }
                    }));
                  }} 
                />
                <MapLoadoutAndVehiclesPreview
                  map={selectedMap}
                  allWeapons={allPubgWeapons.filter(w => !w.noStats)}
                  allVehicles={allPubgVehicles}
                  onWeaponClick={(mapName) => { setPubgWeaponFilterMap(mapName); setPubgSubTab('loadout'); }}
                  onVehicleClick={(mapName) => { setPubgVehicleFilterMap(mapName); setPubgSubTab('vehicles'); }}
                />
              </div>
            </div>

            <div className="space-y-6">
              {/* Intel Footage Image Box on Sidebar */}
              {(screenshots.length > 0 || isSuperadmin) && (
                <div className="space-y-4">
                  <h3 className="text-xl font-black uppercase italic tracking-tighter border-l-4 border-yellow-500 pl-4 flex justify-between items-center">
                    <span>Intel Footage</span>
                    {isSuperadmin && <EditPill label={language === 'de' ? 'Fotos bearbeiten' : 'Edit photos'} icon={<Images size={13} />} onClick={() => openMapEditor(selectedMap, 'photos')} />}
                  </h3>
                  <div className={`grid gap-4 ${screenshots.length > 6 ? 'grid-cols-2' : 'grid-cols-1'}`}>
                    {screenshots.map((img, i) => (
                      <GlassCard key={i} onClick={() => setLightbox({ isOpen: true, images: screenshots, labels: selectedMap.screenshotLabels, currentIndex: i })} className="aspect-video relative overflow-hidden group cursor-pointer border border-transparent">
                        <Img src={img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Intel" referrerPolicy="no-referrer" />
                        {selectedMap.screenshotLabels?.[img] && (
                        <span className="absolute bottom-0 inset-x-0 px-3 pt-6 pb-2 bg-gradient-to-t from-black/90 to-transparent text-[10px] font-bold text-white pointer-events-none">{selectedMap.screenshotLabels[img][language === 'de' ? 'de' : 'en']}</span>
                      )}
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 flex items-center justify-center pointer-events-none transition-colors">
                          <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transition-opacity" size={24} />
                        </div>
                      </GlassCard>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      );
    }

    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 md:space-y-12 pb-32">
        {/* Dynamic Header */}
        <div className="hidden md:block text-left">
          <h2 className="text-5xl md:text-6xl font-black text-white italic uppercase tracking-tighter">Combat Zone Recon</h2>
          <p className="text-white/40 uppercase font-mono text-[10px] tracking-widest mt-1">Authentic tactical recon & gear for PUBG Battlegrounds</p>
        </div>

        {/* Subtabs Switcher (Desktop) */}
        <div className="hidden md:flex flex-col items-center w-full">
          <div className="flex p-1 bg-black/60 backdrop-blur-3xl border border-white/10 rounded-full shadow-2xl mb-8">
            {['maps', 'loadout', 'customization', 'vehicles'].map((tab) => (
              <button
                key={tab}
                onClick={() => setPubgSubTab(tab)}
                className={`relative px-5 md:px-10 py-2 md:py-3.5 rounded-full font-black uppercase italic tracking-tighter text-[11px] md:text-sm z-10 transition-colors duration-500 ${pubgSubTab === tab ? 'text-black' : 'text-white/30 hover:text-white/60'}`}
              >
                {pubgSubTab === tab && (
                  <motion.div
                    layoutId="pubg-active-sub"
                    className="absolute inset-0 bg-yellow-500 rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 450, damping: 35 }}
                  />
                )}
                {tab === 'maps'
                  ? (language === 'de' ? 'Karten' : 'Operations')
                  : tab === 'loadout'
                  ? (language === 'de' ? 'Waffen-Arsenal' : 'Weapons Arsenal')
                  : tab === 'customization'
                  ? (language === 'de' ? 'Skins / Spind' : 'Skins / Locker')
                  : (language === 'de' ? 'Fahrzeuge' : 'Vehicles')}
              </button>
            ))}
          </div>
        </div>

        {/* OPERATIONS (MAPS) SUBTAB */}
        {pubgSubTab === 'maps' && (
          <div className="space-y-8 text-left pb-52 md:pb-8">
            <div className="flex flex-col gap-4">
              <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="hidden md:block flex-1">
                  <GlobalSearchBar 
                    searchQuery={searchQuery} 
                    setSearchQuery={setSearchQuery} 
                    placeholder={language === 'de' ? 'Operations-Karten durchsuchen...' : 'Search operational maps...'} 
                    inputClassName="h-10"
                    className="!mb-0 !m-0 max-w-none"
                  />
                </div>
                
              </div>

              {/* Map Size & Location Filter Row (Desktop - aligned at the same place as Vehicles) */}
              <div className="hidden md:flex flex-wrap gap-2 pb-2 items-center justify-between">
                <div className="flex flex-wrap gap-2">
                  {['ALL', ...PUBG_MAP_SIZES].map(sizeOpt => (
                    <button
                      key={sizeOpt}
                      onClick={() => setPubgMapSizeFilter(sizeOpt)}
                      className={`px-4 py-2 rounded-xl text-xs font-black tracking-widest uppercase transition-all duration-300 border cursor-pointer ${
                        pubgMapSizeFilter === sizeOpt
                          ? 'bg-yellow-500 text-black border-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.25)]'
                          : 'bg-black/40 text-white/55 border-white/10 hover:border-white/20 hover:text-white'
                      }`}
                    >
                      {sizeOpt === 'ALL' ? (language === 'de' ? 'ALLE KARTEN' : 'ALL SIZES') : sizeOpt}
                    </button>
                  ))}
                </div>

                <div className="relative min-w-[260px]">
                  <MapPin size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-yellow-400 pointer-events-none" />
                  <input
                    type="text"
                    value={pubgMapLocationFilter}
                    onChange={(e) => setPubgMapLocationFilter(e.target.value)}
                    placeholder={language === 'de' ? 'POI / Ort filtern...' : 'Filter POIs / Locations...'}
                    className="w-full bg-black/40 border border-white/10 focus:border-yellow-500 pl-9 pr-8 py-2 rounded-xl text-xs text-white placeholder-white/40 focus:outline-none transition-all font-mono"
                  />
                  {pubgMapLocationFilter && (
                    <button
                      onClick={() => setPubgMapLocationFilter('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-white/40 hover:text-white p-1"
                    >
                      <X size={12} />
                    </button>
                  )}
                </div>
              </div>

              {/* Quick Location Keyword Chips */}
              <div className="hidden md:flex items-center gap-2 flex-wrap mt-2 pt-5 border-t border-white/5">
                <span className="text-[9px] font-mono uppercase font-black tracking-widest text-white/40 mr-1 flex items-center gap-1">
                  <Target size={11} className="text-yellow-400/80" />
                  <span>{language === 'de' ? 'Hot-Drop Orte:' : 'Key Locations:'}</span>
                </span>
                {PUBG_LOCATIONS.map(locChip => {
                  const isActive = pubgMapLocationFilter.toLowerCase() === locChip.toLowerCase();
                  return (
                    <button
                      key={locChip}
                      onClick={() => setPubgMapLocationFilter(isActive ? '' : locChip)}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-mono transition-all border cursor-pointer ${
                        isActive
                          ? 'bg-yellow-500 text-black border-yellow-400 font-bold shadow-[0_0_8px_rgba(234,179,8,0.4)]'
                          : 'bg-white/5 hover:bg-white/10 text-white/70 border-white/10 hover:border-white/20'
                      }`}
                    >
                      {locChip}
                    </button>
                  );
                })}
              </div>

              {/* Active Filter Summary & Reset */}
              {(pubgMapSizeFilter !== 'ALL' || pubgMapLocationFilter.trim() || searchQuery.trim()) && (
                <div className="hidden md:flex items-center justify-between gap-2 pt-2 border-t border-white/5 text-[11px] font-mono">
                  <div className="flex items-center gap-2 flex-wrap text-white/60">
                    <span className="text-yellow-400 font-bold">{language === 'de' ? 'Aktive Filter:' : 'Active Filters:'}</span>
                    {pubgMapSizeFilter !== 'ALL' && (
                      <span className="px-2 py-0.5 rounded-md bg-yellow-500/10 border border-yellow-500/30 text-yellow-300">
                        {pubgMapSizeFilter}
                      </span>
                    )}
                    {pubgMapLocationFilter.trim() && (
                      <span className="px-2 py-0.5 rounded-md bg-yellow-500/10 border border-yellow-500/30 text-yellow-300 flex items-center gap-1">
                        <MapPin size={10} /> {pubgMapLocationFilter}
                      </span>
                    )}
                    {searchQuery.trim() && (
                      <span className="px-2 py-0.5 rounded-md bg-white/10 border border-white/20 text-white flex items-center gap-1">
                        <Search size={10} /> {searchQuery}
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => {
                      setPubgMapSizeFilter('ALL');
                      setPubgMapLocationFilter('');
                      setSearchQuery('');
                    }}
                    className="text-red-400 hover:text-red-300 transition-colors uppercase font-bold text-[10px] flex items-center gap-1 cursor-pointer"
                  >
                    <X size={11} /> {language === 'de' ? 'Alle Filter zurücksetzen' : 'Reset all filters'}
                  </button>
                </div>
              )}
            </div>

            {/* Desktop maps list */}
            <div className="hidden md:grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
              {allPubgMaps.filter(m => {
                const query = searchQuery.toLowerCase().trim();
                const matchesSearch = !query || m.name.toLowerCase().includes(query) || (m.info && m.info.toLowerCase().includes(query)) || (m.locations && m.locations.toLowerCase().includes(query));
                const matchesSize = pubgMapSizeFilter === 'ALL' || m.size === pubgMapSizeFilter;
                const locTerm = pubgMapLocationFilter.toLowerCase().trim();
                const matchesLocation = !locTerm || (() => {
                  const pool = [m.locations, m.locations_en, m.locations_de, m.secrets, m.secrets_en, m.secrets_de, m.name, m.info, m.info_en, m.info_de].filter(Boolean).join(' ').toLowerCase();
                  return pool.includes(locTerm);
                })();
                return matchesSearch && matchesSize && matchesLocation;
              }).map((m, mIdx) => (
                <GlassCard
                  key={`pubg-card-${m.id || mIdx}-${mIdx}`}
                  onClick={() => handleMapClick(m)}
                  onMouseEnter={() => setHoveredMapImage(m.image)}
                  onMouseLeave={() => setHoveredMapImage(null)}
                  className="h-[300px] sm:h-[320px] cursor-pointer group border border-transparent overflow-hidden relative rounded-3xl"
                >
                  <Img src={m.image} className="absolute inset-0 w-full h-full object-cover transition-transform group-hover:scale-105 opacity-70" style={{ objectPosition: m.imagePosition || 'center' }} alt={m.name} referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"></div>
                  
                  {/* Admin Editor Buttons overlay */}
                  {isSuperadmin && (
                    <div className="absolute top-4 right-4 z-20 flex gap-2" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => openMapEditor(m)}
                        className="bg-black/80 hover:bg-yellow-500 hover:text-black border border-white/25 rounded-lg p-2 text-white/80 transition-all text-xs"
                        title="Edit Map"
                      >
                        <Edit size={14} />
                      </button>
                      <button
                        onClick={() => setMapDeleteTarget(m)}
                        className="bg-black/80 hover:bg-red-600 hover:text-white border border-white/25 rounded-lg p-2 text-white/80 transition-all text-xs"
                        title="Delete Map"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  )}

                  <div className="absolute bottom-6 left-6 right-6 z-10 text-left">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className="bg-yellow-500 text-black font-black text-[9px] px-3 py-1 rounded uppercase tracking-[0.2em]">{m.size}</span>
                      {mapProgress[m.id] && (
                        <span className="text-[9px] font-black uppercase tracking-widest text-[#2563eb] font-mono bg-blue-600/15 border border-blue-500/30 px-2 py-0.5 rounded-md">
                          {t('ron_completed', 'Completed')} ({mapProgress[m.id].rank})
                        </span>
                      )}
                    </div>
                    <h3 className="text-3xl font-black uppercase italic mt-1 text-white">{m.name}</h3>
                    {m.locations && (
                      <p className="text-[11px] font-mono text-yellow-400/90 mt-1.5 flex items-center gap-1.5 truncate">
                        <MapPin size={12} className="shrink-0 text-yellow-400" />
                        <span className="truncate">{m.locations}</span>
                      </p>
                    )}
                  </div>
                </GlassCard>
              ))}
            </div>

            {/* Mobile View remains intact */}
            <div className="md:hidden fixed inset-0 z-0 w-screen h-screen overflow-hidden bg-black">
              <div
                id="pubg-maps-mobile-container"
                onScroll={(e) => {
                  const currentPubgMaps = allPubgMaps.filter(map => {
                    const query = searchQuery.toLowerCase().trim();
                    const matchesSearch = !query || map.name.toLowerCase().includes(query) || (map.info && map.info.toLowerCase().includes(query)) || (map.locations && map.locations.toLowerCase().includes(query));
                    const matchesSize = pubgMapSizeFilter === 'ALL' || map.size === pubgMapSizeFilter;
                    const locTerm = pubgMapLocationFilter.toLowerCase().trim();
                    const matchesLocation = !locTerm || (() => {
                      const pool = [map.locations, map.locations_en, map.locations_de, map.secrets, map.secrets_en, map.secrets_de, map.name, map.info].filter(Boolean).join(' ').toLowerCase();
                      return pool.includes(locTerm);
                    })();
                    return matchesSearch && matchesSize && matchesLocation;
                  });
                  handleMobileScroll(e, currentPubgMaps);
                }}
                onTouchStart={(e) => {
                  mobileTouchStartY.current = e.touches[0].clientY;
                  mobileTouchStartX.current = e.touches[0].clientX;
                }}
                onTouchMove={(e) => {
                  const currentY = e.touches[0].clientY;
                  const currentX = e.touches[0].clientX;
                  const deltaY = mobileTouchStartY.current - currentY;
                  const deltaX = Math.abs(currentX - mobileTouchStartX.current);

                  if (Math.abs(deltaY) > 15 && deltaX < 45) {
                    if (!isMobileControlsVisible) {
                      setIsMobileControlsVisible(true);
                      lastMenuOpenedTime.current = Date.now();
                    }
                  }
                }}
                onClick={() => {
                  setIsMobileControlsVisible(prev => !prev);
                  lastMenuOpenedTime.current = Date.now();
                }}
                className="flex flex-col snap-y snap-mandatory overflow-y-auto no-scrollbar scroll-smooth w-full h-full overscroll-contain bg-black"
              >
                {(() => {
                  const currentPubgMaps = allPubgMaps.filter(map => {
                    const query = searchQuery.toLowerCase().trim();
                    const matchesSearch = !query || map.name.toLowerCase().includes(query) || (map.info && map.info.toLowerCase().includes(query)) || (map.locations && map.locations.toLowerCase().includes(query));
                    const matchesSize = pubgMapSizeFilter === 'ALL' || map.size === pubgMapSizeFilter;
                    const locTerm = pubgMapLocationFilter.toLowerCase().trim();
                    const matchesLocation = !locTerm || (() => {
                      const pool = [map.locations, map.locations_en, map.locations_de, map.secrets, map.secrets_en, map.secrets_de, map.name, map.info].filter(Boolean).join(' ').toLowerCase();
                      return pool.includes(locTerm);
                    })();
                    return matchesSearch && matchesSize && matchesLocation;
                  });

                  if (currentPubgMaps.length === 0) {
                    return (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                        <span className="text-white/40 block text-xs font-mono font-black uppercase tracking-widest mb-1">Keine Ergebnisse</span>
                        <p className="text-white/30 text-xs">No maps found matching the selected size or callsign.</p>
                      </div>
                    );
                  }

                  return (
                    <>
                      {currentPubgMaps.map((m, idx) => {
                        const screenshots = getMapScreenshots(m);
                        const isLastMap = idx === currentPubgMaps.length - 1;

                        if (!isLastMap) {
                          return (
                            <div
                              key={`${m.id}-${idx}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleMapClick(m);
                              }}
                              className="snap-start flex-shrink-0 w-full h-full relative overflow-hidden outline-none"
                            >
                              <div
                                className="absolute inset-0 w-full h-full flex overflow-x-auto snap-x snap-mandatory no-scrollbar"
                                onScroll={(e) => {
                                  const index = Math.round(e.currentTarget.scrollLeft / (e.currentTarget.clientWidth || 1));
                                  setShotIndex(m.id, index);
                                  if (index > 0 && isMobileControlsVisible) setIsMobileControlsVisible(false);
                                }}
                              >
                                {screenshots.map((sUrl, sIdx) => (
                                  <div key={sIdx} className="w-full h-full flex-shrink-0 snap-start relative">
                                    <Img src={sUrl} className="absolute inset-0 w-full h-full object-cover" loading="lazy" referrerPolicy="no-referrer" alt="" />
                                  </div>
                                ))}
                              </div>
                              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/35 pointer-events-none" />
                              <motion.div
                                animate={{
                                  bottom: (isMobileControlsVisible && !shotIndexByMap[m.id])
                                    ? (isSearchFocused ? "48vh" : "300px")
                                    : "84px",
                                  opacity: 1
                                }}
                                className="absolute left-6 right-6 z-30 text-left pointer-events-none select-none drop-shadow-[0_2px_12px_rgba(0,0,0,1)] flex flex-col"
                              >
                                <span className="bg-yellow-500 text-black font-black text-[9px] px-2 py-0.5 rounded uppercase tracking-wider w-fit inline-block shadow-md">
                                  {m.size}
                                </span>
                                <h3 className="text-2xl font-black uppercase italic text-white tracking-tight mt-1">
                                  {m.name}
                                </h3>
                                <p className="text-white/40 text-[9.5px] mt-1.5 font-sans font-medium flex items-center gap-1.5">
                                  <span>Tap for Details & Intel</span>
                                  <span>•</span>
                                  <span className="bg-white/10 px-1.5 py-0.5 rounded-full font-mono text-[8.5px] text-white/60">
                                    {Math.min(shotIndexByMap[m.id] || 0, screenshots.length - 1) + 1}/{screenshots.length} SCREENSHOTS
                                  </span>
                                </p>
                              </motion.div>
                            </div>
                          );
                        }

                        // Last PUBG Map: 2-stage section with sticky background so map stays fixed while footer scrolls up!
                        return (
                          <div key={`${m.id}-${idx}`} className="flex-shrink-0 w-full relative" style={{ height: '200%' }}>
                            {/* Pinned Map Background: stays in place while scrolling between Stage 1 and Stage 2 */}
                            <div className="sticky top-0 w-full h-screen overflow-hidden">
                              <div
                                className="absolute inset-0 w-full h-full flex overflow-x-auto snap-x snap-mandatory no-scrollbar"
                                onScroll={(e) => {
                                  const index = Math.round(e.currentTarget.scrollLeft / (e.currentTarget.clientWidth || 1));
                                  setShotIndex(m.id, index);
                                  if (index > 0 && isMobileControlsVisible) setIsMobileControlsVisible(false);
                                }}
                              >
                                {screenshots.map((sUrl, sIdx) => (
                                  <div key={sIdx} className="w-full h-full flex-shrink-0 snap-start relative">
                                    <Img src={sUrl} className="absolute inset-0 w-full h-full object-cover" loading="lazy" referrerPolicy="no-referrer" alt="" />
                                  </div>
                                ))}
                              </div>
                              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/35 pointer-events-none" />
                            </div>

                            {/* Stage 1: Last Map view (aligned with top of container via -mt-[100vh]) */}
                            <div
                              onClick={(e) => {
                                e.stopPropagation();
                                handleMapClick(m);
                              }}
                              className="snap-start w-full h-screen relative -mt-[100vh] cursor-pointer outline-none"
                            >
                              <motion.div
                                animate={{
                                  bottom: (isMobileControlsVisible && !shotIndexByMap[m.id])
                                    ? (isSearchFocused ? "48vh" : "300px")
                                    : "84px",
                                  opacity: 1
                                }}
                                className="absolute left-6 right-6 z-30 text-left pointer-events-none select-none drop-shadow-[0_2px_12px_rgba(0,0,0,1)] flex flex-col"
                              >
                                <span className="bg-yellow-500 text-black font-black text-[9px] px-2 py-0.5 rounded uppercase tracking-wider w-fit inline-block shadow-md">
                                  {m.size}
                                </span>
                                <h3 className="text-2xl font-black uppercase italic text-white tracking-tight mt-1">
                                  {m.name}
                                </h3>
                                <p className="text-white/40 text-[9.5px] mt-1.5 font-sans font-medium flex items-center gap-1.5">
                                  <span>Tap for Details & Intel</span>
                                  <span>•</span>
                                  <span className="bg-white/10 px-1.5 py-0.5 rounded-full font-mono text-[8.5px] text-white/60">
                                    {Math.min(shotIndexByMap[m.id] || 0, screenshots.length - 1) + 1}/{screenshots.length} SCREENSHOTS
                                  </span>
                                </p>
                              </motion.div>
                            </div>

                            {/* Stage 2: Liquid Glass Footer View - scrolls UP onto the frozen map to top edge */}
                            <div 
                              className="snap-start w-full h-screen relative flex flex-col justify-start pt-16 px-4 pointer-events-auto"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <div className="max-w-sm mx-auto w-full">
                                {renderMobileFooterCard()}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </>
                  );
                })()}
              </div>

              {/* Dark backing overlay curtain when search bar is active */}
              {isSearchFocused && (
                 <div 
                   onMouseDown={(e) => {
                     e.preventDefault();
                     setIsSearchFocused(false);
                   }}
                   className="fixed inset-0 bg-black/75 backdrop-blur-sm z-45 animate-fadeIn cursor-pointer"
                 />
              )}

              {/* Mobile View Container End */}
            </div>
          </div>
        )}

        {/* LOADOUT SUBTAB */}
        {pubgSubTab === 'loadout' && (
          <div className="space-y-8 text-left pb-52 md:pb-8">
            <div className="flex flex-col gap-4">
              <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="hidden md:flex flex-1 w-full items-center gap-3">
                  <GlobalSearchBar 
                    searchQuery={searchQuery} 
                    setSearchQuery={setSearchQuery} 
                    placeholder="Search weapons..." 
                    className="!mb-0 !m-0 max-w-none flex-1" 
                    inputClassName="h-10"
                  />
                  <button
                    onClick={() => handleOpenPubgCompare()}
                    className="h-10 px-4 bg-yellow-500/15 hover:bg-yellow-500 hover:text-black border border-yellow-500/40 text-yellow-400 font-black uppercase text-xs rounded-xl tracking-wider transition-all flex items-center justify-center gap-2 shrink-0 shadow-[0_0_15px_rgba(234,179,8,0.15)] active:scale-95 cursor-pointer whitespace-nowrap self-center"
                    title="Tactical Weapon Comparison (Damage, RPM, Velocity)"
                  >
                    <ArrowRightLeft size={14} /> <span className="hidden sm:inline">Weapons</span> Compare
                  </button>
                </div>
                
              </div>

              {/* Category Filter Chips Row (Desktop - mobile uses bottom menu) */}
              <div className="hidden md:flex flex-wrap gap-2 pb-2">
                {['ALL', ...PUBG_WEAPON_CATEGORIES].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setPubgWeaponFilterCategory(cat)}
                    className={`px-4 py-2 rounded-xl text-xs font-black tracking-widest uppercase transition-all duration-300 border ${
                      pubgWeaponFilterCategory === cat
                        ? 'bg-yellow-500 text-black border-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.25)]'
                        : 'bg-black/40 text-white/55 border-white/10 hover:border-white/20 hover:text-white'
                    }`}
                  >
                    {cat === 'ALL' ? (language === 'de' ? 'ALLE KATEGORIEN' : 'ALL CATEGORIES') : cat}
                  </button>
                ))}
              </div>

              {/* Map Filter Chips Row */}
              <div className="hidden md:flex flex-wrap gap-2 pb-2 items-center">
                <span className="text-[10px] uppercase font-black tracking-widest text-white/40 mr-2">Found on Map:</span>
                {['ALL', ...PUBG_MAP_NAMES].map(mapName => (
                  <button
                    key={mapName}
                    onClick={() => setPubgWeaponFilterMap(mapName)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 border ${
                      pubgWeaponFilterMap === mapName
                        ? 'bg-white/90 text-black border-white'
                        : 'bg-white/5 text-white/60 border-white/5 hover:border-white/15'
                    }`}
                  >
                    {mapName === 'ALL' ? 'All Maps' : mapName}
                  </button>
                ))}
              </div>
            </div>

            

            {/* Sorting & Filter Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div className="text-left">
                <span className="text-[10px] uppercase font-mono tracking-widest text-yellow-500 font-bold block">Weapon Arsenal</span>
                <p className="text-xs text-white/50">Tactical Specifications, Ballistics & Operations Maps</p>
              </div>
              <WeaponSortDropdown currentSort={pubgWeaponSort} onSortChange={setPubgWeaponSort} theme="pubg" />
            </div>

            {/* Weapon Items Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {(() => {
                const rawFiltered = allPubgWeapons.filter(w => {
                  const matchesSearch = w.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                        (w.desc && w.desc.toLowerCase().includes(searchQuery.toLowerCase()));
                  const matchesCategory = pubgWeaponFilterCategory === 'ALL' || 
                                          w.pubgCategory === pubgWeaponFilterCategory;
                  const matchesMap = pubgWeaponFilterMap === 'ALL' || 
                                     (w.maps && w.maps.includes(pubgWeaponFilterMap)) ||
                                     (pubgWeaponFilterMap === 'Erangel' && !w.maps);
                  return matchesSearch && matchesCategory && matchesMap;
                });
                // Weapons first, then gear, healing and attachments, which have no damage values to sort by.
                const sortedWeps = sortWeapons(rawFiltered, pubgWeaponSort);
                const filteredWeps = [...sortedWeps.filter(w => !w.noStats || w.pubgCategory === 'SMG'), ...sortedWeps.filter(w => w.noStats && w.pubgCategory !== 'SMG')];

                if (filteredWeps.length === 0) {
                  return (
                    <div className="col-span-full py-12 text-center text-white/30 italic text-sm">
                      No weapons match the selected criteria.
                    </div>
                  );
                }

                return filteredWeps.map((w, wIdx) => {
                  const wepSkins = w.skins || COMPLETE_PUBG_WEAPONS.find(cw => cw.id === w.id)?.skins || [];
                  const equippedSkinId = pubgEquippedSkins[`weapon_${w.id}`];
                  const equippedSkin = wepSkins.find((s: any) => s.id === equippedSkinId);
                  const displayCardImage = equippedSkin?.image || w.image;

                  return (
                    <GlassCard 
                      key={`${w.id}-${wIdx}`} 
                      onClick={() => handleWeaponClick(w)}
                      className="[content-visibility:auto] [contain-intrinsic-size:auto_520px] p-6 md:p-8 flex flex-col justify-between border border-white/5 bg-black/40 hover:bg-black/50 transition-all duration-350 relative group overflow-hidden cursor-pointer"
                    >
                      {isSuperadmin && (
                             <div className="flex justify-end mb-4">
                               <EditPill label={language === 'de' ? 'Bearbeiten' : 'Edit'} icon={<Edit size={13} />} onClick={() => openItemEditor('pubg-weapon', { ...w, skins: wepSkins })} />
                             </div>
                           )}

                      <div className="space-y-4">
                        <div className="flex justify-between items-start">
                          <div className="w-full">
                            <div className="flex items-center gap-2 flex-wrap pt-1">
                              <span className="text-[9px] uppercase font-mono tracking-widest text-yellow-500 border border-yellow-500/30 px-2.5 py-1 rounded-md bg-yellow-500/10 font-bold">
                                {w.pubgCategory || 'AR'}
                              </span>
                              {!w.noStats && <span className="text-[9px] font-mono px-2.5 py-1 rounded-md bg-yellow-950/70 border border-yellow-500/30 text-yellow-400 font-bold">
                                DMG {getWeaponStats(w).damage}
                              </span>}
                              {!w.noStats && <span className="text-[9px] font-mono px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-white/60 font-bold">
                                {getWeaponStats(w).fireRate} RPM
                              </span>}
                              {!w.noStats && <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleOpenPubgCompare(w);
                                }}
                                className="px-2.5 py-1 bg-yellow-500/10 hover:bg-yellow-500 hover:text-black border border-yellow-500/30 text-yellow-400 rounded-md text-[9px] font-mono font-bold uppercase transition-all flex items-center gap-1 active:scale-95 ml-auto cursor-pointer"
                                title={`${w.name} vergleichen`}
                              >
                                <ArrowRightLeft size={10} /> VS
                              </button>}
                            </div>
                            <h4 className="text-2xl font-black italic tracking-wide text-white uppercase mt-2.5">{w.name}</h4>

                            {/* Equipped status if custom skin equipped */}
                            {equippedSkin && (
                              <div className="flex items-center gap-2 flex-wrap mt-1.5">
                                <span className="text-[8.5px] font-mono font-bold text-emerald-400 bg-emerald-950/70 border border-emerald-500/40 px-2 py-0.5 rounded flex items-center gap-1">
                                  <Check size={9} /> {equippedSkin.name}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="h-[120px] flex items-center justify-center p-3 relative bg-black/20 rounded-2xl border border-white/5 overflow-hidden">
                          {displayCardImage ? (
                            <Img src={displayCardImage} className="max-h-full max-w-full object-contain transition-transform group-hover:scale-105 duration-500" alt={w.name} referrerPolicy="no-referrer" />
                          ) : (
                            <div className="text-white/20 uppercase font-black text-xs tracking-wider">{language === "de" ? "Keine Bilddaten" : "No Image Data"}</div>
                          )}
                        </div>

                      {/* Maps found list */}
                      <div className="space-y-1">
                        <span className="text-[9px] text-white/40 uppercase font-bold tracking-wider">{language === 'de' ? 'Fundorte:' : 'Found on:'}</span>
                        <div className="flex flex-wrap gap-1">
                          {(w.maps && w.maps.length > 0 ? w.maps : w.maps ? ['–'] : ['Erangel']).map((m: string, mIdx: number) => (
                            <span key={`${m}-${mIdx}`} className="text-[9px] font-semibold text-white/70 bg-white/5 border border-white/10 px-1.5 py-0.5 rounded">
                              {m}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5 text-xs py-1">
                        <div className="bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 rounded-xl p-2.5 transition-colors">
                          <span className="text-white/40 block text-[9px] uppercase font-bold font-mono tracking-wider">{language === 'de' ? 'Kaliber' : 'Caliber'}</span>
                          <span className="text-white font-mono font-bold text-xs mt-0.5 block">{w.caliber || 'N/A'}</span>
                        </div>
                        <div className="bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 rounded-xl p-2.5 transition-colors">
                          <span className="text-white/40 block text-[9px] uppercase font-bold font-mono tracking-wider">{language === 'de' ? 'Magazin' : 'Magazine'}</span>
                          <span className="text-white font-mono font-bold text-xs mt-0.5 block">{w.capacity || 'N/A'}</span>
                        </div>
                      </div>

                      <p className="text-white/75 text-xs leading-relaxed line-clamp-2 min-h-[35px]">{w.desc}</p>
                    </div>

                    {w.tactical && (
                      <div className="mt-4 p-3 bg-yellow-500/5 rounded-xl border border-yellow-500/10">
                        <span className="text-yellow-500 block text-[9px] uppercase font-black tracking-widest mb-1">Tactical Recommendation</span>
                        <p className="text-gray-300 text-xs italic leading-relaxed line-clamp-2">{w.tactical}</p>
                      </div>
                    )}
                  </GlassCard>
                );
              });
            })()}
          </div>
          </div>
        )}

        {/* CUSTOMIZATION (SPIND & SKINS) SUBTAB */}
        {pubgSubTab === 'customization' && (
          <motion.div
            key="pubg-subtab-customization"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            <PubgCustomizationLocker
              onSelectWeapon={(w) => handleWeaponClick(w)}
              isSuperadmin={isSuperadmin}
              onEditItem={item => openItemEditor('pubg-locker', item)}
              onCreateItem={preset => createItem('pubg-locker', preset)}
              onImportItem={item => saveItem('pubg-locker', item)}
              onImportWeaponSkin={addPubgWeaponSkin}
              onHoverBackground={setHoveredMapImage}
              filter={pubgLockerFilter}
              onFilterChange={setPubgLockerFilter}
              searchQuery={searchQuery}
              onSearchQueryChange={setSearchQuery}
            />
          </motion.div>
        )}

        {/* VEHICLES SUBTAB */}
        {pubgSubTab === 'vehicles' && (
          <div className="space-y-8 text-left pb-52 md:pb-8">
            <div className="flex flex-col gap-4">
              <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="hidden md:block flex-1">
                  <GlobalSearchBar 
                    searchQuery={searchQuery} 
                    setSearchQuery={setSearchQuery} 
                    placeholder="Search vehicles..." 
                    inputClassName="h-10"
                    className="!mb-0 !m-0 max-w-none"
                  />
                </div>
                
              </div>

              {/* Vehicle Sub-categories (Desktop - mobile uses bottom menu) */}
              <div className="hidden md:flex flex-wrap gap-2 pb-2">
                {['ALL', 'Land', 'Wasser', 'Luft'].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setPubgVehicleFilterCategory(cat)}
                    className={`px-4 py-2 rounded-xl text-xs font-black tracking-widest uppercase transition-all duration-300 border ${
                      pubgVehicleFilterCategory === cat
                        ? 'bg-yellow-500 text-black border-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.25)]'
                        : 'bg-black/40 text-white/55 border-white/10 hover:border-white/20 hover:text-white'
                    }`}
                  >
                    {cat === 'ALL' ? 'ALL VEHICLES' : cat === 'Land' ? 'LAND VEHICLES' : cat === 'Wasser' ? 'WATER VEHICLES' : 'AIRCRAFT'}
                  </button>
                ))}
              </div>

              {/* Map Filter Row */}
              <div className="hidden md:flex flex-wrap gap-2 pb-2 items-center">
                <span className="text-[10px] uppercase font-black tracking-widest text-white/40 mr-2">Operations Maps:</span>
                {['ALL', ...PUBG_MAP_NAMES].map(mapName => (
                  <button
                    key={mapName}
                    onClick={() => setPubgVehicleFilterMap(mapName)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 border ${
                      pubgVehicleFilterMap === mapName
                        ? 'bg-white/90 text-black border-white'
                        : 'bg-white/5 text-white/60 border-white/5 hover:border-white/15'
                    }`}
                  >
                    {mapName === 'ALL' ? 'All Maps' : mapName}
                  </button>
                ))}
              </div>
            </div>

            

            {/* Vehicle Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {(() => {
                const filteredVehs = allPubgVehicles.filter(v => {
                  const matchesSearch = v.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                        (v.desc && v.desc.toLowerCase().includes(searchQuery.toLowerCase()));
                  const matchesCategory = pubgVehicleFilterCategory === 'ALL' || 
                                          v.type === pubgVehicleFilterCategory ||
                                          (pubgVehicleFilterCategory === 'Land' && v.type?.toLowerCase().includes('land')) ||
                                          (pubgVehicleFilterCategory === 'Wasser' && (v.type?.toLowerCase().includes('water') || v.type?.toLowerCase().includes('wasser'))) ||
                                          (pubgVehicleFilterCategory === 'Luft' && (v.type?.toLowerCase().includes('air') || v.type?.toLowerCase().includes('luft')));
                  const matchesMap = pubgVehicleFilterMap === 'ALL' || 
                                     (v.maps && v.maps.includes(pubgVehicleFilterMap)) ||
                                     (pubgVehicleFilterMap === 'Erangel' && !v.maps);
                  return matchesSearch && matchesCategory && matchesMap;
                });

                if (filteredVehs.length === 0) {
                  return (
                    <div className="col-span-full py-12 text-center text-white/30 italic text-sm">
                      No vehicles match the selected criteria.
                    </div>
                  );
                }

                return filteredVehs.map((v, vIdx) => (
                  <GlassCard 
                    key={`${v.id}-${vIdx}`} 
                    onClick={() => handleVehicleClick(v)}
                    className="p-6 md:p-8 flex flex-col justify-between border border-white/5 bg-black/40 hover:bg-black/50 transition-all duration-350 relative group overflow-hidden cursor-pointer"
                  >
                    {isSuperadmin && (
                             <div className="flex justify-end mb-4">
                               <EditPill label={language === 'de' ? 'Bearbeiten' : 'Edit'} icon={<Edit size={13} />} onClick={() => openItemEditor('vehicle', v)} />
                             </div>
                           )}

                    <div className="space-y-4">
                      <div>
                        <span className="text-[9px] uppercase font-mono tracking-widest text-yellow-500 border border-yellow-500/30 px-2 py-0.5 rounded-md bg-yellow-500/5">{v.type}</span>
                        <h4 className="text-2xl font-black italic tracking-wide text-white uppercase mt-2">{v.name}</h4>
                      </div>

                      <div className="h-[150px] rounded-2xl overflow-hidden border border-white/5 relative bg-black">
                        {v.image ? (
                          <Img src={v.image} className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-500 opacity-80" alt={v.name} referrerPolicy="no-referrer" />
                        ) : (
                          <div className="absolute inset-0 flex items-center justify-center text-white/20 uppercase font-black text-xs tracking-wider">{language === "de" ? "Keine Bilddaten" : "No Image Data"}</div>
                        )}
                      </div>

                      {/* Map appear support */}
                      <div className="space-y-1">
                        <span className="text-[9px] text-white/40 uppercase font-bold tracking-wider">Availability on Maps:</span>
                        <div className="flex flex-wrap gap-1">
                          {(v.maps && v.maps.length > 0 ? v.maps : v.maps ? ['–'] : ['Erangel']).map((m: string, mIdx: number) => (
                            <span key={`${m}-${mIdx}`} className="text-[9px] font-semibold text-white/70 bg-white/5 border border-white/10 px-1.5 py-0.5 rounded">
                              {m}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-xs py-2 border-y border-white/5 text-left">
                        <div>
                          <span className="text-white/40 block text-[9px] uppercase font-bold">Max. Speed</span>
                          <span className="text-white font-mono font-bold">{v.speed}</span>
                        </div>
                        <div>
                          <span className="text-white/40 block text-[9px] uppercase font-bold">Seats</span>
                          <span className="text-white font-medium">{v.capacity}</span>
                        </div>
                      </div>

                      <p className="text-white/75 text-xs leading-relaxed line-clamp-3 min-h-[50px]">{getLocalizedVehicleDesc(v, language)}</p>
                    </div>

                    {v.tactical && (
                      <div className="mt-4 p-4 bg-yellow-500/5 rounded-xl border border-yellow-500/10">
                        <span className="text-yellow-500 block text-[9px] uppercase font-black tracking-widest mb-1">{language === "de" ? "Taktische Handhabung" : "Tactical Handling"}</span>
                        <p className="text-gray-300 text-xs italic leading-relaxed line-clamp-2">{(language === 'de' && v.tactical_de) || v.tactical}</p>
                      </div>
                    )}
                  </GlassCard>
                ));
              })()}
            </div>
          </div>
        )}

        {/* Unified Mobile Floating Bottom Selection Menu for PUBG (Operations, Loadout, and Vehicles) */}
        {(() => {
          const isPubgMobileMenuVisible = isFooterInView || (isMobileControlsVisible && !isScrollingDown && (pubgSubTab !== 'maps' || isFirstShotOpen));
          return (
            <div className="md:hidden">
              {/* Dark backing overlay curtain when search bar is active */}
              <AnimatePresence>
                {isSearchFocused && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      setIsSearchFocused(false);
                    }} 
                    className="fixed inset-0 bg-black/75 backdrop-blur-sm z-45 cursor-pointer"
                  />
                )}
              </AnimatePresence>

              <AnimatePresence>
                {isPubgMobileMenuVisible && (
                  <motion.div 
                    initial={{ y: 70, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 70, opacity: 0 }}
                    transition={{ type: "spring", damping: 26, stiffness: 280 }}
                    className="fixed bottom-20 left-3 right-3 sm:left-4 sm:right-4 z-50 bg-[#020202]/90 backdrop-blur-[35px] border border-white/15 rounded-2xl p-3 flex flex-col gap-2.5 shadow-[0_25px_50px_rgba(0,0,0,0.85),inset_0_1px_1px_rgba(255,255,255,0.08)] max-w-sm mx-auto"
                  >
                    {/* Controls Row: Search input with Focus Action, Compare button & Drawer Menu button */}
                    <div className={`${
                      isSearchFocused 
                        ? 'fixed bottom-[42vh] left-4 right-4 z-50 p-1 bg-[#0b0c0f]/95 border border-yellow-500/40 shadow-[0_20px_50px_rgba(0,0,0,0.9)] rounded-full' 
                        : 'relative'
                    } transition-all duration-300 max-w-sm mx-auto w-full flex items-center gap-1.5`}>
                      <div className="relative flex-1">
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          onFocus={() => setIsSearchFocused(true)}
                          onBlur={() => setIsSearchFocused(false)}
                          placeholder={pubgSubTab === 'maps' ? "Search operations maps..." : pubgSubTab === 'loadout' ? "Search weapons..." : pubgSubTab === 'customization' ? "Search skins & gear..." : "Search vehicles..."}
                          className="w-full bg-white/5 border border-white/10 rounded-full px-4 text-xs text-white placeholder-white/30 focus:outline-none focus:border-yellow-500 transition-colors h-10"
                        />
                        {searchQuery && (
                          <button 
                            onMouseDown={(e) => {
                              e.preventDefault();
                              setSearchQuery('');
                            }} 
                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/40 hover:text-white p-1"
                          >
                            <X size={14} />
                          </button>
                        )}
                      </div>
                      {pubgSubTab === 'loadout' && (
                        <button
                          onClick={() => handleOpenPubgCompare()}
                          className="h-10 px-3 bg-yellow-500/20 hover:bg-yellow-500 hover:text-black border border-yellow-500/40 text-yellow-400 font-bold uppercase text-[10px] rounded-full tracking-wider transition-all flex items-center justify-center gap-1.5 shrink-0 shadow-[0_0_12px_rgba(234,179,8,0.2)] active:scale-95 cursor-pointer whitespace-nowrap self-center"
                          title="Compare weapons"
                        >
                          <ArrowRightLeft size={13} />
                          <span>Compare</span>
                        </button>
                      )}
                      <button
                        onClick={() => setIsMobileNavOpen(true)}
                        className="h-10 w-10 shrink-0 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 flex items-center justify-center text-white/70 hover:text-white active:scale-95 transition-all shadow-sm"
                        title="Open Tactical Navigation Drawer"
                        aria-label="Open Tactical Navigation Drawer"
                      >
                        <Menu size={16} />
                      </button>
                    </div>

                    {/* Controls Row: PUBG subtabs switcher */}
                    <div className="grid grid-cols-4 bg-white/5 p-0.5 rounded-full border border-white/5 text-center">
                      {['maps', 'loadout', 'customization', 'vehicles'].map((tab) => (
                        <button
                          key={tab}
                          onClick={(e) => {
                            e.stopPropagation();
                            setPubgSubTab(tab);
                          }}
                          className={`py-1.5 rounded-full text-[9px] font-black uppercase tracking-wide transition-all ${pubgSubTab === tab ? 'bg-yellow-500 text-black shadow' : 'text-white/40 hover:text-white'}`}
                        >
                          {tab === 'maps' ? 'Maps' : tab === 'loadout' ? (language === 'de' ? 'Waffen' : 'Arsenal') : tab === 'customization' ? (language === 'de' ? 'Spind' : 'Skins') : 'Vehicles'}
                        </button>
                      ))}
                    </div>

                    {/* Controls Rows: categories and filters of the open area */}
                    {getPubgMenuRows().map(({ key, ...row }) => (
                      <MenuChips key={key} {...row} />
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Subtle swipe-up affordance indicator when controls menu is minimized */}
              {!isPubgMobileMenuVisible && !isScrollingDown && !isFooterInView && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsMobileControlsVisible(true);
                    setIsScrollingDown(false);
                    lastMenuOpenedTime.current = Date.now();
                  }}
                  className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/85 backdrop-blur-xl border border-yellow-500/30 text-yellow-400 hover:text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-[0_10px_25px_rgba(0,0,0,0.8)] active:scale-95 transition-all"
                >
                  <ChevronUp size={13} className="text-yellow-500 animate-bounce" />
                  <span>{pubgSubTab === 'loadout' ? 'Loadout & Filter' : pubgSubTab === 'vehicles' ? 'Vehicles & Filter' : 'Selection Menu'}</span>
                </button>
              )}
            </div>
          );
        })()}
      </motion.div>
    );
  };

  (window as any).oldRenderPubg = () => {
    if (selectedMap && selectedMap.game === 'pubg') {
      return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 md:space-y-8 pt-0 md:-mt-6 pb-32 md:pb-20">
          <button onClick={handleBackClick} className="flex items-center gap-2 text-white/70 hover:text-white bg-white/5 px-4 md:px-6 py-3 rounded-full backdrop-blur-xl border border-white/10 transition-all text-xs md:text-sm"><ChevronLeft size={18} /> {language === 'de' ? 'Zurück zur Auswahl' : 'Back to selection'}</button>
          
          <div className="flex flex-col gap-6 lg:hidden">
            {/* MAP CARD BANNER FOR MOBILE & TABLET */}
            <div className="relative -mx-2 sm:-mx-4 px-2 sm:px-4 py-1.5">
              <div className="relative h-[320px] sm:h-[400px] md:h-[460px] rounded-2xl sm:rounded-3xl overflow-hidden border border-white/20 shadow-2xl bg-zinc-950">
                <Img src={selectedMap.image} className="w-full h-full object-cover filter contrast-[1.05]" style={{ objectPosition: selectedMap.imagePosition || 'center' }} alt={selectedMap.name} />
                {isSuperadmin && (
                  <div className="absolute top-4 right-4 z-40 flex flex-wrap justify-end gap-2">
                    <EditPill label={language === 'de' ? 'Titelbild ändern' : 'Change cover'} icon={<ImageIcon size={13} />} onClick={() => openMapEditor(selectedMap, 'cover')} />
                    <EditPill label={language === 'de' ? 'Texte bearbeiten' : 'Edit text'} icon={<Edit size={13} />} onClick={() => openMapEditor(selectedMap, 'text')} />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent pointer-events-none"></div>
                <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 pr-4 pointer-events-none z-30">
                  <span className="bg-yellow-500 text-black font-black px-2.5 sm:px-3 py-1 rounded-md text-[8px] sm:text-[10px] uppercase tracking-widest mb-1.5 sm:mb-2 inline-block shadow-lg">Map Intel</span>
                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white italic uppercase tracking-tighter leading-none drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]">{selectedMap.name}</h1>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <GlassCard className="p-5 border border-transparent bg-black/20 backdrop-blur-[45px] hover:bg-white/[0.05]"><h3 className="text-yellow-500 font-black uppercase text-[10px] tracking-widest mb-2">Overview</h3><p className="text-gray-200 text-xs leading-relaxed">{getLocalizedPubgMapField(selectedMap, 'info', language)}</p></GlassCard>
              <GlassCard className="p-5 border border-transparent bg-black/25 backdrop-blur-[45px] hover:bg-white/[0.05]"><h3 className="text-yellow-500 font-black uppercase text-[10px] tracking-widest mb-2">Secrets & Key Locations</h3><p className="text-gray-200 text-xs leading-relaxed">{getLocalizedPubgMapField(selectedMap, 'secrets', language)}</p></GlassCard>
            </div>
          </div>

          <div className="hidden lg:grid grid-cols-2 gap-6 md:gap-10">
            <div className="relative h-[440px] md:h-[560px] rounded-[3rem] overflow-hidden border border-white/20 shadow-2xl bg-zinc-950">
              <Img src={selectedMap.image} className="w-full h-full object-cover filter contrast-[1.05]" style={{ objectPosition: selectedMap.imagePosition || 'center' }} alt={selectedMap.name} />
                {isSuperadmin && (
                  <div className="absolute top-4 right-4 z-40 flex flex-wrap justify-end gap-2">
                    <EditPill label={language === 'de' ? 'Titelbild ändern' : 'Change cover'} icon={<ImageIcon size={13} />} onClick={() => openMapEditor(selectedMap, 'cover')} />
                    <EditPill label={language === 'de' ? 'Texte bearbeiten' : 'Edit text'} icon={<Edit size={13} />} onClick={() => openMapEditor(selectedMap, 'text')} />
                  </div>
                )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent pointer-events-none"></div>
              <div className="absolute bottom-8 md:bottom-12 left-8 md:left-12 pointer-events-none z-30">
                <span className="bg-yellow-500 text-black font-black px-4 py-1 rounded-md text-xs uppercase tracking-widest mb-4 inline-block shadow-lg">Map Intel</span>
                <h1 className="text-5xl md:text-6xl font-black text-white italic uppercase tracking-tighter leading-none drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)]">{selectedMap.name}</h1>
              </div>
            </div>
            <div className="flex flex-col gap-8">
              <GlassCard className="p-10 border border-transparent bg-black/20 backdrop-blur-[45px]"><h3 className="text-yellow-500 font-black uppercase text-[10px] tracking-widest mb-3">Overview</h3><p className="text-gray-200 text-[15px] leading-relaxed">{getLocalizedPubgMapField(selectedMap, 'info', language)}</p></GlassCard>
              <GlassCard className="p-10 border border-transparent bg-black/20 backdrop-blur-[45px]"><h3 className="text-yellow-500 font-black uppercase text-[10px] tracking-widest mb-3">Secrets & Key Locations</h3><p className="text-gray-200 text-[15px] leading-relaxed">{getLocalizedPubgMapField(selectedMap, 'secrets', language)}</p></GlassCard>
            </div>
          </div>
        </motion.div>
      );
    }

    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 md:space-y-12 pb-32">
        <div className="hidden md:block">
          <h2 className="text-5xl md:text-6xl font-black text-white italic uppercase tracking-tighter">Combat Zone Recon</h2>
          <GlobalSearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} placeholder="PUBG durchsuchen..." />
        </div>
        {searchQuery ? renderSearchResults() : (
          <div className="space-y-6">
            {/* Desktop layout: standard elegant grid */}
            <div className="hidden md:grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
              {allPubgMaps.map((m, mIdx) => (
                <GlassCard
                  key={`${m.id}-${mIdx}`}
                  onClick={() => handleMapClick(m)}
                  onMouseEnter={() => setHoveredMapImage(m.image)}
                  onMouseLeave={() => setHoveredMapImage(null)}
                  className="h-[250px] cursor-pointer group border border-transparent"
                >
                   <Img src={m.image} className="absolute inset-0 w-full h-full object-cover transition-transform group-hover:scale-105 opacity-60" />
                   <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent"></div>
                   <div className="absolute bottom-6 left-6 right-6">
                     <div className="flex items-center gap-2 flex-wrap mb-1">
                       <span className="bg-yellow-500 text-black font-black text-[9px] px-3 py-1 rounded uppercase tracking-[0.2em]">{m.size}</span>
                       {mapProgress[m.id] && (
                         <span className="text-[9px] font-black uppercase tracking-widest text-[#2563eb] font-mono bg-blue-600/15 border border-blue-500/30 px-2 py-0.5 rounded-md">
                           {t('ron_completed', 'Completed')} ({mapProgress[m.id].rank})
                         </span>
                       )}
                     </div>
                     <h3 className="text-3xl font-black uppercase italic mt-1 text-white">{m.name}</h3>
                   </div>
                </GlassCard>
              ))}
            </div>

            {/* Mobile Version: Immersive Full-Screen Snap Scroll */}
            <div className="md:hidden fixed inset-0 z-0 w-screen h-screen overflow-hidden bg-black">
              <div
                id="pubg-maps-mobile-container"
                onScroll={(e) => {
                  const currentPubgMaps = allPubgMaps.filter(map => {
                    if (searchQuery) {
                      const query = searchQuery.toLowerCase();
                      return map.name.toLowerCase().includes(query) || (map.info && map.info.toLowerCase().includes(query));
                    }
                    return true;
                  });
                  handleMobileScroll(e, currentPubgMaps);
                }}
                onClick={() => setIsMobileControlsVisible(prev => !prev)}
                className="flex flex-col snap-y snap-mandatory overflow-y-auto no-scrollbar scroll-smooth w-full h-full overscroll-contain bg-black"
              >
                {(() => {
                  const currentPubgMaps = allPubgMaps.filter(map => {
                    if (searchQuery) {
                      const query = searchQuery.toLowerCase();
                      return map.name.toLowerCase().includes(query) || (map.info && map.info.toLowerCase().includes(query));
                    }
                    return true;
                  });
                  return currentPubgMaps.map((m, mIdx) => {
                    const screenshots = getMapScreenshots(m);
                    return (
                      <div
                        key={`${m.id}-${mIdx}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleMapClick(m);
                        }}
                        className="snap-start flex-shrink-0 w-full h-full relative overflow-hidden outline-none"
                      >
                        {/* Horizontal swipeable screenshot carousel */}
                        <div 
                          className="absolute inset-0 w-full h-full flex overflow-x-auto snap-x snap-mandatory no-scrollbar"
                          onScroll={(e) => {
                            const scrollLeft = e.currentTarget.scrollLeft;
                            const width = e.currentTarget.clientWidth || 1;
                            const imgIdx = Math.round(scrollLeft / width);
                            setShotIndex(m.id, imgIdx);
                            if (imgIdx > 0 && isMobileControlsVisible) {
                              setIsMobileControlsVisible(false);
                            }
                          }}
                        >
                          {screenshots.map((sUrl, sIdx) => (
                            <div key={sIdx} className="w-full h-full flex-shrink-0 snap-start relative">
                              <Img 
                                src={sUrl} 
                                className="absolute inset-0 w-full h-full object-cover" 
                                loading="lazy"
                                referrerPolicy="no-referrer"
                              />
                            </div>
                          ))}
                        </div>
                        
                        {/* Gradient lighting guides */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/35 pointer-events-none" />
                        <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-black/50 to-transparent pointer-events-none" />

                        {/* Physical sliding titles attached inside the card so they are physically 'mitgezogen' as you scroll away */}
                        <motion.div
                          animate={{
                            bottom: (isMobileControlsVisible && !shotIndexByMap[m.id] && activeMapIndex === currentPubgMaps.indexOf(m))
                              ? (isSearchFocused ? "48vh" : "210px")
                              : "82px",
                            opacity: 1
                          }}
                          className="absolute left-6 right-6 z-30 text-left pointer-events-none select-none drop-shadow-[0_2px_12px_rgba(0,0,0,1)] flex flex-col"
                        >
                          <span className="text-[9px] font-black uppercase tracking-widest text-[#e31e24] font-mono bg-black/40 px-2 py-0.5 rounded-sm w-fit">
                            Intel & Secrets // {m.size}
                          </span>
                          <h3 className="text-2xl font-black uppercase italic text-white tracking-tight mt-1">
                            {m.name}
                          </h3>
                          <p className="text-white/40 text-[9.5px] mt-1.5 font-sans font-medium flex items-center gap-1.5">
                            <span>Tap for Details & Intel</span>
                            <span>•</span>
                            <span className="bg-white/10 px-1.5 py-0.5 rounded-full font-mono text-[8.5px] text-white/60">
                              {Math.min(shotIndexByMap[m.id] || 0, screenshots.length - 1) + 1}/{screenshots.length} SCREENSHOTS
                            </span>
                          </p>
                        </motion.div>
                      </div>
                    );
                  });
                })()}
                {renderMobileFooter(allPubgMaps[allPubgMaps.length - 1])}
              </div>

              {/* Dark backing overlay curtain when search bar is active */}
              {isSearchFocused && (
                 <div 
                   onMouseDown={(e) => {
                     e.preventDefault();
                     setIsSearchFocused(false);
                   }}
                   className="fixed inset-0 bg-black/75 backdrop-blur-sm z-40 animate-fadeIn cursor-pointer"
                 />
              )}

              {/* Refined Modular Floating Controls Menu - Compact Liquid Glass Style */}
              <div className={`fixed transition-all duration-300 ease-in-out bottom-20 left-4 right-4 z-40 bg-[#020202]/30 backdrop-blur-[35px] border border-white/15 rounded-2xl p-3 flex flex-col gap-3 shadow-[0_25px_50px_rgba(0,0,0,0.85),inset_0_1px_1px_rgba(255,255,255,0.08)] max-w-sm mx-auto ${
                (isMobileControlsVisible && isFirstShotOpen && activeMapIndex < allPubgMaps.length) ? 'translate-y-0 opacity-100' : 'translate-y-[calc(100%+95px)] opacity-0 pointer-events-none'
              }`}>
                {/* Controls Row: Search input with Focus Action */}
                <div className={`${
                  isSearchFocused 
                    ? 'fixed bottom-[42vh] left-4 right-4 z-50 p-1 bg-[#0b0c0f]/95 border border-yellow-500/40 shadow-[0_20px_50px_rgba(0,0,0,0.9)] rounded-full' 
                    : 'relative'
                } transition-all duration-300 max-w-sm mx-auto w-full`}>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setIsSearchFocused(true)}
                    onBlur={() => setIsSearchFocused(false)}
                    placeholder="PUBG durchsuchen..."
                    className="w-full bg-white/5 border border-white/10 rounded-full px-4 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-yellow-500 transition-colors"
                  />
                  {searchQuery && (
                    <button 
                      onMouseDown={(e) => {
                        e.preventDefault();
                        setSearchQuery('');
                      }} 
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white p-1"
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </motion.div>
    );
  };

  const handleSkinChange = (itemId, skinId) => {
    let newLoadout = { ...globalStandardLoadout };
    if (!newLoadout.preferredSkins) newLoadout.preferredSkins = {};
    newLoadout.preferredSkins[itemId] = skinId;

    setGlobalStandardLoadout(newLoadout);
    if (dbUser && !dbUser.isAnonymous) {
      if (isVerifiedOwnerSession(dbUser?.uid)) {
        setDoc(doc(db, 'artifacts', appId, 'users', dbUser.uid, 'globalLoadouts', 'standard'), newLoadout).catch(console.error);
      }
    } else {
      appStorage.setItem('INTACTICS_GUEST_LOADOUT', JSON.stringify(newLoadout));
    }
  };

  const editText = (de: string, en: string) => (language === 'de' ? de : en);
  const createAction = (kind: ItemKind, de: string, en: string, preset?: any) => ({ label: editText(de, en), icon: <Plus size={14} />, onClick: () => createItem(kind, preset) });
  const getAreaActions = () => {
    if (selectedMap) return [{ label: editText('Karte bearbeiten', 'Edit map'), icon: <Edit size={14} />, onClick: () => openMapEditor(selectedMap) }];
    if (selectedWeapon || selectedVehicle) return [];
    switch (activeTab === 'ron' ? (ronSubTab === 'maps' ? 'maps' : loadoutSubTab) : `pubg-${pubgSubTab}`) {
      case 'maps':
      case 'pubg-maps':
        return [
          ...(isMobile && visibleMobileMap ? [{ label: visibleMobileMap.name, icon: <Edit size={14} />, onClick: () => openMapEditor(visibleMobileMap) }] : []),
          { label: editText('Neue Karte', 'New map'), icon: <Plus size={14} />, onClick: createMap },
        ];
      case 'armory':
        return [createAction('ron-weapon', 'Neue Waffe', 'New weapon', { type: activeWeaponCat === 'Pistol' ? activePistolSubCat : activeWeaponCat === 'Less-Lethal' ? activeLessLethalSubCat : activeWeaponCat, category: activeWeaponCat === 'Pistol' ? 'secondary' : 'primary' })];
      case 'armor':
        return [createAction('armor', 'Neue Weste', 'New armor')];
      case 'headwear':
        return [createAction('headwear', 'Neuer Kopfschutz', 'New headwear')];
      case 'utilities':
        return [createAction('utility', 'Neue Ausrüstung', 'New utility', utilityCat === 'all' ? undefined : { category: utilityCat, slotType: utilityCat === 'Throwable' ? 'throwable' : utilityCat === 'Long Tactical' ? 'long_tactical' : 'device' })];
      case 'pubg-loadout':
        return [createAction('pubg-weapon', 'Neue Waffe', 'New weapon', pubgWeaponFilterCategory === 'ALL' ? undefined : { pubgCategory: pubgWeaponFilterCategory })];
      case 'pubg-vehicles':
        return [createAction('vehicle', 'Neues Fahrzeug', 'New vehicle')];
      default:
        return [];
    }
  };
  const editActions = [...getAreaActions(), { label: editText('Sicherung', 'Backup'), icon: <HardDriveDownload size={14} />, isIconOnPhone: true, onClick: () => setIsBackupOpen(true) }];

  return (
    <div className="min-h-screen bg-[#010101] font-sans text-white overflow-y-scroll overflow-x-hidden selection:bg-blue-600/40">
      <TacticalGlobalToast />

      {isSuperadminUser && activeTab !== 'home' && (
        <EditModeToggle
          isOn={isEditMode}
          language={language}
          onToggle={() => setIsEditMode(on => !on)}
          actions={editActions}
        />
      )}
      {itemEditor && (
        <ItemEditorDrawer
          key={itemEditor.item.id}
          kind={itemEditor.kind}
          item={itemEditor.item}
          isNew={itemEditor.isNew}
          initialTab={itemEditor.tab}
          baseItem={BUILT_IN_ITEMS[itemEditor.kind].find((entry: any) => entry.id === itemEditor.item.id)}
          game={activeTab === 'pubg' ? 'pubg' : 'ron'}
          language={language}
          onSave={saveEditedItem}
          onDelete={() => deleteItem(itemEditor.kind, itemEditor.item)}
          onClose={() => setItemEditor(null)}
        />
      )}
      {isBackupOpen && (
        <BackupDialog
          language={language}
          hiddenItems={[...RON_MAPS, ...PUBG_MAPS, ...Object.values(BUILT_IN_ITEMS).flat()].filter((entry: any) => deletedBaseWeaponIds.includes(entry.id) || deletedBaseMapIds.includes(entry.id))}
          onRestoreItem={restoreHiddenItem}
          onClose={() => setIsBackupOpen(false)}
        />
      )}
      {mapEditor && (
        <MapEditorDrawer
          key={mapEditor.map.id}
          map={mapEditor.map}
          isNew={mapEditor.isNew}
          initialTab={mapEditor.tab}
          baseMap={[...RON_MAPS, ...PUBG_MAPS].find((m: any) => m.id === mapEditor.map.id)}
          language={language}
          dlcs={dlcs}
          plans={getMapPlans(mapEditor.map).filter(plan => !mapEditor.map.deletedPlans?.includes(plan))}
          onSave={saveEditedMap}
          onDelete={() => { setMapEditor(null); setMapDeleteTarget(mapEditor.map); }}
          onClose={() => setMapEditor(null)}
        />
      )}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Alternating Swat Beacons (Extremely Highly Visible Strobe Lights) */}
        {/* Smoothly fades out when switching to PUBG */}
        <motion.div
          animate={{ opacity: activeTab === 'pubg' ? 0 : 1 }}
          transition={{ duration: 1.0, ease: "easeInOut" }}
          className="absolute inset-0 pointer-events-none"
        >
          {/* Blue police beacon - alternate slow positions */}
          <AnimatePresence mode="wait">
            {activeBeacon === 'blue' && (
              <motion.div
                key={`blue-${bluePosition}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: [0, 0.7, 0.7, 0], scale: [0.95, 1.1, 1.1, 0.95] }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: 2.0,
                  times: [0, 0.3, 0.7, 1],
                  ease: "easeInOut",
                }}
                className={`absolute w-[85%] h-[85%] bg-blue-600/35 rounded-full blur-[160px] mix-blend-screen pointer-events-none transition-all duration-700 ${
                  bluePosition === 'top_left' ? 'top-[-25%] left-[-25%]' :
                  bluePosition === 'mid_left' ? 'top-[20%] left-[-30%]' :
                  'bottom-[-25%] left-[-25%]'
                }`}
              />
            )}
          </AnimatePresence>

          {/* Red police beacon - alternate slow positions */}
          <AnimatePresence mode="wait">
            {activeBeacon === 'red' && (
              <motion.div
                key={`red-${redPosition}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: [0, 0.65, 0.65, 0], scale: [0.95, 1.1, 1.1, 0.95] }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: 2.0,
                  times: [0, 0.3, 0.7, 1],
                  ease: "easeInOut",
                }}
                className={`absolute w-[80%] h-[80%] bg-red-600/30 rounded-full blur-[160px] mix-blend-screen pointer-events-none transition-all duration-700 ${
                  redPosition === 'mid_right' ? 'top-[20%] right-[-25%]' :
                  'bottom-[-25%] right-[-25%]'
                }`}
              />
            )}
          </AnimatePresence>
        </motion.div>

        {/* PUBG Atmospheric Background Glows & Radar Scan Sweep */}
        <AnimatePresence>
          {activeTab === 'pubg' && (
            <motion.div
              key="pubg-ambient-glow"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="absolute inset-0 pointer-events-none overflow-hidden"
            >
              {/* Pulsing hazard airdrop orange-yellow light */}
              <motion.div
                animate={{
                  scale: [1, 1.18, 1],
                  opacity: [0.15, 0.35, 0.15],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute top-[-10%] right-[-10%] w-[85%] h-[85%] bg-yellow-500/15 rounded-full blur-[170px] mix-blend-screen"
              />
              <motion.div
                animate={{
                  scale: [1.1, 0.9, 1.1],
                  opacity: [0.1, 0.28, 0.1],
                }}
                transition={{
                  duration: 7,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute bottom-[-15%] left-[-15%] w-[80%] h-[80%] bg-amber-600/10 rounded-full blur-[160px] mix-blend-screen"
              />
              
              {/* Tactical Golden Grid Scan Line representing Search Circle / Safe Zone Scan */}
              <motion.div
                animate={{
                  y: ["-20%", "120%"],
                  opacity: [0, 0.6, 0.6, 0]
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "easeInOut",
                  times: [0, 0.1, 0.9, 1]
                }}
                className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-yellow-500/25 to-transparent blur-[1px]"
              />

              {/* Slow-Rotating Compass Grid or Blue Zone Radar Circles */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-yellow-500/[0.03] border-dashed pointer-events-none"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full border border-amber-500/[0.02] pointer-events-none"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dynamic map hover background underlay with radial-gradient faded edges */}
        <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden">
          <AnimatePresence mode="wait">
            {(hoveredMapImage || selectedMap?.image) && (
              <motion.img
                key={hoveredMapImage || selectedMap?.image}
                src={localImage(hoveredMapImage || selectedMap?.image)}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 0.24, scale: 1 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.25, ease: "linear" }}
                className="absolute inset-0 w-full h-full object-cover filter blur-[2px]"
                style={{
                  maskImage: "radial-gradient(ellipse at center, rgba(0,0,0,1) 55%, rgba(0,0,0,0) 95%)",
                  WebkitMaskImage: "radial-gradient(ellipse at center, rgba(0,0,0,1) 55%, rgba(0,0,0,0) 95%)"
                }}
                alt="Tactical Map Screen Preview"
                referrerPolicy="no-referrer"
              />
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Transparent Liquid Glass Blur Fade on Tablet & PC (Window top edge fade) */}
        <motion.div 
          initial={false}
          animate={{
            opacity: isScrolledBehindNav ? 1 : 0,
            y: isScrolledBehindNav ? 0 : -8,
          }}
          transition={{
            duration: 0.45,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="fixed top-0 left-0 right-0 h-[80px] pointer-events-none z-[990] hidden md:block"
          style={{ transformOrigin: 'top center' }}
          aria-hidden="true"
        >
          {/* Deep frosted liquid glass blur layer starting right at navbar bottom edge (80px) and densest at top */}
          <div 
            className="absolute inset-0 backdrop-blur-[45px] md:backdrop-blur-[64px] backdrop-saturate-[180%]"
            style={{
              maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.9) 30%, rgba(0,0,0,0.4) 65%, rgba(0,0,0,0) 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.9) 30%, rgba(0,0,0,0.4) 65%, rgba(0,0,0,0) 100%)',
            }}
          />
          {/* Translucent liquid glass dark ambient tint fading to 0 at navbar bottom edge */}
          <div 
            className="absolute inset-0 bg-gradient-to-b from-[#05070c]/90 via-[#080c14]/50 to-transparent"
            style={{
              maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 30%, rgba(0,0,0,0.35) 65%, rgba(0,0,0,0) 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 30%, rgba(0,0,0,0.35) 65%, rgba(0,0,0,0) 100%)',
            }}
          />
          {/* Ultra-fine specular liquid glass reflection at screen top edge */}
          <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-70" />
        </motion.div>

        <header className="fixed md:top-8 max-md:bottom-4 max-md:left-1/2 max-md:-translate-x-1/2 max-md:w-[calc(100vw-1.5rem)] max-md:max-w-[460px] left-0 right-0 z-[1000] flex items-center justify-center gap-1.5 sm:gap-2 md:gap-3 px-2 sm:px-3 md:px-6 pointer-events-none h-[46px]">
          {/* Mobile Drawer Trigger Button in bottom bar */}
          <motion.button 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            onClick={() => setIsMobileNavOpen(true)} 
            className="pointer-events-auto shrink-0 h-full px-2.5 sm:px-3 rounded-full flex md:hidden items-center justify-center gap-1.5 border border-white/20 bg-[#0b0c10]/90 hover:border-red-500/40 active:scale-95 transition-all text-white shadow-[0_25px_50px_rgba(0,0,0,0.85),inset_0_1px_1px_rgba(255,255,255,0.08)] backdrop-blur-[30px] group"
            title="Open Tactical Navigation Drawer"
            aria-label="Open Tactical Navigation Drawer"
          >
            <Menu className="w-4 h-4 text-white group-hover:text-red-400 transition-colors" />
            <span className="font-mono font-black tracking-widest uppercase text-[9px] hidden min-[380px]:inline">Menu</span>
          </motion.button>

          <motion.nav 
            initial={{ y: 50, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }} 
            className="bg-[#0b0c10]/90 md:bg-black/40 backdrop-blur-[30px] border border-white/15 rounded-full p-1 flex items-center shadow-[0_25px_50px_rgba(0,0,0,0.85),inset_0_1px_1px_rgba(255,255,255,0.08)] pointer-events-auto h-full flex-1 md:flex-none w-auto md:w-[380px]"
          >
            <div className="grid grid-cols-3 relative w-full h-full gap-1 items-center">
              <DynamicNavItem id="home" icon={Home} label="Home" activeTab={activeTab} setActiveTab={handleTabSwitch} />
              <DynamicNavItem id="ron" icon={Shield} label="RoN" activeTab={activeTab} setActiveTab={handleTabSwitch} />
              <DynamicNavItem id="pubg" icon={Crosshair} label="PUBG" activeTab={activeTab} setActiveTab={handleTabSwitch} />
            </div>
          </motion.nav>

          <motion.button 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            onClick={() => setShowProfileModal(true)} 
            className="pointer-events-auto shrink-0 h-full px-3 sm:px-4 md:px-5 rounded-full flex items-center justify-center gap-1.5 sm:gap-2 border border-red-500/30 bg-[#0b0c10]/90 md:bg-black/40 hover:bg-red-950/40 hover:border-red-500/40 active:scale-95 transition-all text-white shadow-[0_25px_50px_rgba(0,0,0,0.85),inset_0_1px_1px_rgba(255,255,255,0.08)] backdrop-blur-[30px] group"
            title="Open Operator Dossier"
          >
            <User className="w-4 h-4 text-red-500 group-hover:text-red-400 transition-colors" />
            <span className="font-mono font-black tracking-widest uppercase text-[10px] md:text-xs">Dossier</span>
          </motion.button>
        </header>

        <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-6 pt-6 md:pt-32">
          <AnimatePresence mode="wait">
            {isRestored && (
              <motion.div key={activeTab + (selectedMap?.id || 'list') + (selectedArticle?.id || 'no-art')} className="w-full">
                {activeTab === 'home' && renderHome()}
                {activeTab === 'ron' && renderReadyOrNot()}
                {activeTab === 'pubg' && renderPubg()}
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <footer className={`w-full max-w-6xl mx-auto px-6 mb-80 md:mb-12 ${
          ((activeTab === 'ron' && ronSubTab === 'maps' && !selectedMap) || (activeTab === 'pubg' && pubgSubTab === 'maps' && !selectedMap)) 
            ? 'hidden md:block' 
            : 'block'
        }`}>
          <div className="relative overflow-hidden bg-white/[0.01] hover:bg-white/[0.02] backdrop-blur-[30px] border border-white/5 rounded-3xl p-8 md:p-12 transition-all duration-500 shadow-[0_25px_50px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(255,255,255,0.05)]">
            {/* Ambient subtle backglow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-40 bg-blue-500/5 rounded-full blur-[80px] pointer-events-none" />
            
            <div className="relative flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/5">
              <div className="flex flex-col items-center md:items-start text-center md:text-left">
                <p className="font-mono text-[9px] font-black uppercase tracking-[0.4em] text-red-500 mb-1">TACTICAL SYSTEM OVERVIEW</p>
                <h4 className="text-xl md:text-2xl font-black uppercase italic tracking-tighter text-white">inTACTICS v5.2.0</h4>
              </div>
              <div className="flex flex-wrap justify-center items-center gap-4 text-[9px] font-mono tracking-wider text-white/40 uppercase">
                <button 
                  onClick={handleOperationalStatusClick}
                  className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
                  title="Umschalten (nur Superadmin)"
                >
                  <span className={`w-1 h-1 rounded-full animate-pulse ${isTacticalStopped ? 'bg-red-500 shadow-[0_0_8px_#f43f5e]' : 'bg-green-500 shadow-[0_0_8px_#22c55e]'}`} />
                  <span>OPERATIONAL STATUS: {isTacticalStopped ? 'Stopped' : 'READY'}</span>
                </button>
                <span className="text-white/10">•</span>
                <button 
                  onClick={handleSecureNodeClick}
                  className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
                  title="Secure newly added items (Superadmin only)"
                >
                  <span className={`w-1 h-1 rounded-full animate-pulse ${isDraftSecured ? 'bg-blue-500 shadow-[0_0_8px_#3b82f6]' : 'bg-yellow-500 shadow-[0_0_8px_#eab308]'}`} />
                  <span>INTELLIGENCE NODE: {isDraftSecured ? 'SECURED' : 'SECURE'}</span>
                </button>
                <span className="text-white/10">•</span>
                <button 
                  onClick={handleC1StatusClick}
                  className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
                  title="Publish data to all operators (Superadmin only)"
                >
                  <span className="w-1 h-1 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_#22d3ee]" />
                  <span>C1 STATUS: ACTIVE</span>
                </button>
              </div>
            </div>
            
            <div className="relative flex flex-col items-center justify-center pt-8 text-center text-white/30 text-[9px] font-medium leading-relaxed font-sans max-w-3xl mx-auto space-y-3">
              <p><TrademarkNotice language={language} /></p>
              <LegalLinks language={language} />
              <div className="h-[1px] w-12 bg-white/15 my-2" />
              <p className="font-mono text-[8px] tracking-[0.2em] uppercase text-white/20">© 2026 INTACTICS SERVICES. Site developed, optimized, and designed by FRNZ.</p>
            </div>
          </div>
        </footer>

        <LegalDialog language={language} />

        {/* MODALS */}
        <AnimatePresence>
          {isMobileNavOpen && (
            <MobileNavDrawer
              isOpen={isMobileNavOpen}
              onClose={() => setIsMobileNavOpen(false)}
              activeTab={activeTab}
              onSelectTab={handleTabSwitch}
              ronSubTab={ronSubTab}
              onSelectRonSubTab={handleRonSubTabSwitch}
              pubgSubTab={pubgSubTab}
              onSelectPubgSubTab={setPubgSubTab}
              activeDlc={activeDlc}
              onSelectDlc={handleDlcChange}
              dlcs={dlcs}
              loadoutSubTab={loadoutSubTab}
              onSelectLoadoutCategory={handleSelectLoadoutCategory}
              activeWeaponCat={activeWeaponCat}
              onSelectWeaponCat={setActiveWeaponCat}
              activePistolSubCat={activePistolSubCat || 'Pistol'}
              onSelectPistolSubCat={setActivePistolSubCat}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              onOpenProfile={() => setShowProfileModal(true)}
              currentUser={currentUser}
              isSuperadmin={isSuperadminUser}
              onOpenPubgCompare={handleOpenPubgCompare}
              onOpenSketchpad={() => setShowTacticalSketchpad(true)}
              selectedMap={selectedMap}
              onOperationalStatusClick={handleOperationalStatusClick}
            />
          )}

          {showProfileModal && (
            <ProfileModal
              isOpen={showProfileModal}
              onClose={() => setShowProfileModal(false)}
              user={dbUser}
              authMode={authMode}
              setAuthMode={setAuthMode}
              handleAuth={handleAuthSubmit}
              handleGoogleLogin={handleGoogleLogin}
              username={username}
              setUsername={setUsername}
              password={password}
              setPassword={setPassword}
              authError={authError}
              handleLogout={handleLogout}
              mapProgress={mapProgress}
              setActiveTab={handleTabSwitch}
              initialSubTab={profileActiveSubTab}
              localCloudSnapshot={{
                dlcs,
                deletedBaseMapIds,
                deletedBaseWeaponIds,
                customRonMaps,
                customPubgMaps,
                customRonWeapons,
                customPubgWeapons,
                customPubgVehicles,
                customAttachments,
                headwearOptions,
                armorOptions,
                utilitiesOptions,
              }}
            />
          )}

          {isPubgCompareOpen && (
            <PubgWeaponComparisonModal
              isOpen={isPubgCompareOpen}
              onClose={() => setIsPubgCompareOpen(false)}
              allWeapons={allPubgWeapons.filter(w => !w.noStats)}
              initialWeaponA={pubgCompareWeaponA || allPubgWeapons[0]}
              initialWeaponB={pubgCompareWeaponB}
            />
          )}

          {isSuperadminUser && <PubgUrlScanner
            onNavigateToWeapon={(weapon) => {
              handleTabSwitch('pubg');
              setPubgSubTab('loadout');
              handleWeaponClick(weapon);
            }}
            onNavigateToLocker={(_categoryKey) => {
              handleTabSwitch('pubg');
              setPubgSubTab('customization');
            }}
            onImportItem={item => saveItem('pubg-locker', item)}
            onImportWeaponSkin={addPubgWeaponSkin}
          />}

          {activeSkinModal.isOpen && activeSkinModal.item && (() => {
            const skinsList = (activeSkinModal.item.skins && activeSkinModal.item.skins.length > 0)
              ? activeSkinModal.item.skins
              : (activeSkinModal.type === 'armor'
                  ? getAllCombinedArmorSkins()
                  : [{ id: 'default', name: activeSkinModal.item.name, image: activeSkinModal.item.image }]);

            const safeSkinIdx = (activeSkinModalSelectedIdx >= 0 && activeSkinModalSelectedIdx < skinsList.length)
              ? activeSkinModalSelectedIdx
              : 0;
            const currentSelectedSkin = skinsList[safeSkinIdx] || skinsList[0];
            const currentEquippedSkinId = globalStandardLoadout.preferredSkins?.[activeSkinModal.item.id];
            const isCurrentSkinEquipped = currentEquippedSkinId === currentSelectedSkin?.id || (!currentEquippedSkinId && safeSkinIdx === 0);

            // Screenshots specifically for this selected skin:
            const skinImg = currentSelectedSkin?.image || activeSkinModal.item.image || '';
            const skinName = currentSelectedSkin?.name || activeSkinModal.item.name || 'Standard';
            const skinScreenshots = [
              { url: skinImg, label: `${skinName} (Front / Hauptansicht)` },
              { url: skinImg, label: `${skinName} (Taktisches Einsatzprofil)` },
              { url: skinImg, label: `${skinName} (Rückansicht & Ausrüstung)` }
            ];
            if (Array.isArray(currentSelectedSkin?.screenshots)) {
              currentSelectedSkin.screenshots.forEach((s: string, idx: number) => {
                skinScreenshots.push({ url: s, label: `${skinName} Screenshot #${idx + 1}` });
              });
            }

            return (
              <div className="fixed inset-0 z-[9999] bg-black/90 backdrop-blur-2xl flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto animate-fadeIn font-sans">
                <div className="w-full max-w-6xl max-h-[94vh] flex flex-col bg-[#0b0b0e] border border-white/20 rounded-2xl sm:rounded-3xl shadow-[0_0_60px_rgba(0,0,0,0.9)] overflow-hidden text-left relative my-auto">
                  {/* Header */}
                  <div className="flex items-center justify-between px-5 sm:px-8 py-4 border-b border-white/10 bg-black/60 shrink-0">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-purple-500/10 border border-purple-500/30 rounded-xl text-purple-400">
                        <Palette size={20} />
                      </div>
                      <div>
                        <h2 className="text-lg sm:text-xl md:text-2xl font-black uppercase italic text-white tracking-tight flex items-center gap-2">
                          <span>{language === 'de' ? 'Skin-Auswahl & Variationen' : 'Skin Showcase & Variations'}</span>
                          <span className="text-purple-400">// {activeSkinModal.item.name}</span>
                        </h2>
                        <p className="text-[11px] text-white/50 font-sans">
                          {language === 'de' 
                            ? 'Wähle deinen bevorzugten Farb-Skin und rüste ihn für deinen Operator aus.' 
                            : 'Select your preferred skin variant and equip it for your tactical operator loadout.'}
                        </p>
                      </div>
                    </div>
                    <button 
                      onClick={() => setActiveSkinModal({ isOpen: false, item: null, type: null })} 
                      className="p-2.5 bg-white/5 hover:bg-red-500 hover:text-white text-white/60 rounded-xl transition-all cursor-pointer"
                    >
                      <X size={20} />
                    </button>
                  </div>

                  {isSuperadmin && (
                    <div className="px-5 sm:px-8 py-3 border-b border-white/10 flex shrink-0">
                      <EditPill label={language === 'de' ? 'Skins bearbeiten' : 'Edit skins'} icon={<Edit size={13} />} onClick={() => openItemEditor(activeSkinModal.type === 'headwear' ? 'headwear' : 'armor', [...headwearOptions, ...armorOptions].find(entry => entry.id === activeSkinModal.item.id) || activeSkinModal.item, 'skins')} />
                    </div>
                  )}

                  {/* Main Showcase Grid (Identical to Shirt Skins Menu) */}
                  <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 space-y-6 pb-12">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto">
                      {/* Left: Large Visual Showcase */}
                      <div className="lg:col-span-2 space-y-6 min-w-0">
                        <GlassCard className="p-5 sm:p-7 md:p-8 relative bg-gradient-to-tr from-purple-950/30 via-zinc-950 to-black border-purple-500/20 min-w-0 pb-10">
                          {/* Atmospheric Glow */}
                          <div className="absolute inset-0 flex items-center justify-center opacity-25 pointer-events-none">
                            <Img
                              src={skinImg}
                              className="w-[120%] max-w-none h-auto blur-2xl scale-110 object-contain"
                              alt=""
                              referrerPolicy="no-referrer"
                            />
                          </div>

                          {/* Main Visual Display */}
                          <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 md:gap-8 mb-6 min-w-0">
                            {/* Big Image with Horizontal Scroll for Screenshots / Views */}
                            <div className="w-full md:w-1/2 flex flex-col items-center min-w-0">
                              <div className="w-full relative min-h-[220px] max-h-[320px] p-4 bg-black/50 rounded-2xl border border-white/10 flex items-center overflow-x-auto snap-x snap-mandatory no-scrollbar space-x-4">
                                {skinScreenshots.map((scObj, sIdx) => (
                                  <div key={sIdx} className="w-full min-w-full flex-shrink-0 snap-center flex items-center justify-center h-[260px] relative">
                                    <Img
                                      src={scObj.url}
                                      alt={`${skinName} view ${sIdx + 1}`}
                                      className="max-h-[250px] max-w-full object-contain filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.9)] transition-transform duration-300 hover:scale-105"
                                      referrerPolicy="no-referrer"
                                    />
                                    <div className="absolute bottom-2 right-2 px-2.5 py-0.5 rounded-lg bg-black/80 backdrop-blur-md text-[9px] font-mono text-white/70 border border-white/10 flex items-center gap-1 shadow-md">
                                      <span className="text-purple-300 font-bold">{sIdx + 1}/{skinScreenshots.length}</span>
                                      <span className="text-purple-400">→</span>
                                    </div>
                                    <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md text-[8.5px] font-mono text-white/50 border border-white/5">
                                      {scObj.label}
                                    </div>
                                  </div>
                                ))}
                              </div>
                              <div className="w-full flex items-center justify-between text-[9px] font-mono text-white/40 mt-1.5 px-1">
                                <span>← {language === 'de' ? 'Nach rechts scrollen für Screenshots dieses Skins' : 'Scroll right for screenshots of this skin'} →</span>
                                <span className="text-purple-300 font-bold">{skinScreenshots.length} {language === 'de' ? 'Screenshots' : 'Views'}</span>
                              </div>
                            </div>

                            {/* Item Details */}
                            <div className="w-full md:w-1/2 text-left space-y-2 min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="px-2.5 py-1 rounded-lg bg-purple-500/10 border border-purple-500/25 text-purple-300 text-[10px] font-mono font-black uppercase tracking-widest">
                                  {activeSkinModal.type === 'armor' ? (language === 'de' ? 'Plate / Weste' : 'Armor / Plate') : (language === 'de' ? 'Kopfbedeckung' : 'Headwear')}
                                </span>
                                {isCurrentSkinEquipped && (
                                  <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[10px] font-mono font-black uppercase flex items-center gap-1">
                                    <Check size={11} /> {language === 'de' ? 'Ausgerüstet' : 'Equipped'}
                                  </span>
                                )}
                              </div>
                              <h1 className="text-2xl sm:text-3xl font-black text-white italic uppercase tracking-tighter break-words">
                                {activeSkinModal.item.name}
                              </h1>
                              <p className="text-xs font-mono text-white/60">
                                {language === 'de' ? 'Ausgewählter Skin:' : 'Current Skin Variant:'}{' '}
                                <span className="text-purple-300 font-bold">{skinName}</span>
                              </p>

                              {/* Plates-to-Shirts Link */}
                              {activeSkinModal.type === 'armor' && (
                                <div className="pt-2">
                                  <button
                                    onClick={() => {
                                      setActiveSkinModal({ isOpen: false, item: null, type: null });
                                      setSelectedMap(null);
                                      setRonSubTab('loadout');
                                      handleSelectLoadoutCategory('customization');
                                    }}
                                    className="px-3 py-1.5 rounded-xl bg-purple-600/20 hover:bg-purple-600 border border-purple-500/30 text-purple-200 hover:text-white text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-md"
                                  >
                                    <Shirt size={13} />
                                    <span>{language === 'de' ? '→ Zu den Shirts & Uniformen wechseln' : '→ Switch to Shirts & Uniforms'}</span>
                                  </button>
                                </div>
                              )}

                              {/* Headwear link */}
                              {activeSkinModal.type === 'headwear' && (
                                <div className="pt-2 flex gap-2 flex-wrap">
                                  <button
                                    onClick={() => {
                                      setActiveSkinModal({ isOpen: false, item: null, type: null });
                                      handleSelectLoadoutCategory('armor');
                                    }}
                                    className="px-3 py-1.5 rounded-xl bg-blue-600/20 hover:bg-blue-600 border border-blue-500/30 text-blue-200 hover:text-white text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-md"
                                  >
                                    <Shield size={13} />
                                    <span>{language === 'de' ? '→ Zu den Westen' : '→ To Armor'}</span>
                                  </button>
                                  <button
                                    onClick={() => {
                                      setActiveSkinModal({ isOpen: false, item: null, type: null });
                                      handleSelectLoadoutCategory('customization');
                                    }}
                                    className="px-3 py-1.5 rounded-xl bg-purple-600/20 hover:bg-purple-600 border border-purple-500/30 text-purple-200 hover:text-white text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-md"
                                  >
                                    <Shirt size={13} />
                                    <span>{language === 'de' ? '→ Zu Shirts' : '→ To Shirts'}</span>
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Lore / Description - Uncut */}
                          <div className="relative z-10 pt-4 border-t border-white/10">
                            <h4 className="text-[10px] font-mono font-black uppercase tracking-widest text-white/40 mb-1">
                              {language === 'de' ? 'Beschreibung & Taktische Daten:' : 'Description & Tactical Lore:'}
                            </h4>
                            <p className="text-sm text-gray-300 leading-relaxed font-sans">
                              {activeSkinModal.item.desc_de || activeSkinModal.item.desc || activeSkinModal.item.desc_en || (language === 'de' ? 'Offizielle ballistische Schutzausrüstung für taktische Spezialeinheiten.' : 'Official tactical protective gear standard issue.')}
                            </p>
                          </div>

                          {/* Mini-Vorschau der Skins & Farbauswahl DIREKT darunter */}
                          <div className="relative z-10 mt-6 pt-6 border-t border-white/10 space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] font-mono font-black uppercase tracking-wider text-white/50 block">
                                {language === 'de' ? 'Mini-Vorschau der Skins & Tarnmuster:' : 'Skin Mini-Preview & Camo Patterns:'}
                              </span>
                              <span className="text-[10px] font-mono text-purple-300 font-bold">
                                {skinName} ({safeSkinIdx + 1}/{skinsList.length})
                              </span>
                            </div>

                            {/* Mini-Vorschau Thumbnails */}
                            <div className="flex items-center gap-3 overflow-x-auto no-scrollbar py-3 px-3.5 -mx-2">
                              {skinsList.map((skin: any, sIdx: number) => {
                                const isSelected = safeSkinIdx === sIdx;
                                return (
                                  <button
                                    key={skin.id || sIdx}
                                    onClick={() => setActiveSkinModalSelectedIdx(sIdx)}
                                    className={`h-16 w-16 p-1.5 rounded-xl bg-black/60 border shrink-0 transition-all cursor-pointer flex flex-col items-center justify-center relative ${
                                      isSelected
                                        ? 'border-purple-500 shadow-[0_0_14px_rgba(168,85,247,0.55)] scale-105 bg-purple-950/30'
                                        : 'border-white/10 hover:border-white/30 hover:bg-black/80'
                                    }`}
                                    title={skin.name}
                                  >
                                    <Img src={skin.image} className="max-h-full max-w-full object-contain" alt={skin.name} />
                                    {isSelected && (
                                      <div className="absolute top-1 right-1 w-2 h-2 rounded-full bg-purple-400 shadow-[0_0_6px_#a855f7]" />
                                    )}
                                  </button>
                                );
                              })}
                            </div>

                            {/* Farbauswahl-Buttons direkt unter der Mini-Vorschau */}
                            <div className="flex items-center gap-2 flex-wrap pt-1">
                              {skinsList.map((skin: any, sIdx: number) => {
                                const isSelected = safeSkinIdx === sIdx;
                                return (
                                  <button
                                    key={skin.id || sIdx}
                                    onClick={() => setActiveSkinModalSelectedIdx(sIdx)}
                                    className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold uppercase transition-all cursor-pointer border ${
                                      isSelected
                                        ? 'bg-purple-600 text-white border-purple-400 shadow-[0_0_12px_rgba(168,85,247,0.5)]'
                                        : 'bg-white/5 text-white/60 border-white/10 hover:bg-white/10 hover:text-white'
                                    }`}
                                  >
                                    {skin.name}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </GlassCard>
                      </div>

                      {/* Right: Unlock Dossier & Action Card */}
                      <div className="space-y-6 min-w-0">
                        <GlassCard className="p-6 md:p-8 border-purple-500/20 space-y-5">
                          <h3 className="text-white/40 font-black uppercase text-[10px] tracking-widest">
                            {language === 'de' ? 'Freischalt-Dossier & Status' : 'Unlock Dossier & Status'}
                          </h3>

                          {/* Unlock Requirement details */}
                          <div className="p-4 rounded-2xl bg-black/60 border border-white/10 space-y-2">
                            <span className="text-[10px] font-mono font-black uppercase tracking-wider text-purple-400 block">
                              {language === 'de' ? 'Freischaltbedingung:' : 'Unlock Requirement:'}
                            </span>
                            <div className="text-xs font-bold text-white">
                              {activeSkinModal.item.unlockedBy && activeSkinModal.item.unlockedBy !== 'Default'
                                ? `🎯 ${activeSkinModal.item.unlockedBy}`
                                : (language === 'de' ? 'Standardmäßig freigeschaltet (Default Issue)' : 'Default Issue')}
                            </div>
                          </div>

                          {/* Tactical Loadout Link Info */}
                          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1.5">
                            <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-white/40">
                              {language === 'de' ? 'Taktik-Loadout Kopplung' : 'Tactical Loadout Link'}
                            </span>
                            <p className="text-xs text-white/80 font-sans">
                              {language === 'de'
                                ? `Rüstet „${skinName}“ für den Slot „${activeSkinModal.item.name}“ im aktiven Einsatzloadout aus.`
                                : `Equips „${skinName}“ to your active „${activeSkinModal.item.name}“ tactical loadout slot.`}
                            </p>
                          </div>

                          {/* Big Equip Action Button */}
                          <button
                            onClick={() => {
                              handleSkinChange(activeSkinModal.item.id, currentSelectedSkin.id);
                              // Sync with loadout
                              const newLd = { ...globalStandardLoadout };
                              if (!newLd.preferredSkins) newLd.preferredSkins = {};
                              newLd.preferredSkins[activeSkinModal.item.id] = currentSelectedSkin.id;
                              if (activeSkinModal.type === 'armor') {
                                newLd.armor = activeSkinModal.item.id;
                              } else if (activeSkinModal.type === 'headwear') {
                                if (!newLd.headwear) newLd.headwear = [];
                                if (!newLd.headwear.includes(activeSkinModal.item.id)) {
                                  newLd.headwear = [...newLd.headwear, activeSkinModal.item.id];
                                }
                              }
                              setGlobalStandardLoadout(newLd);
                            }}
                            className={`w-full py-3.5 px-4 rounded-2xl text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xl ${
                              isCurrentSkinEquipped
                                ? 'bg-emerald-600/30 border border-emerald-500 text-emerald-300 hover:bg-emerald-600 hover:text-white'
                                : 'bg-purple-600 hover:bg-purple-500 text-white border border-purple-400/50 shadow-[0_0_20px_rgba(168,85,247,0.3)] active:scale-98'
                            }`}
                          >
                            {isCurrentSkinEquipped ? (
                              <>
                                <Check size={16} />
                                <span>{language === 'de' ? 'Aktiver Skin ausgerüstet' : 'Skin Currently Equipped'}</span>
                              </>
                            ) : (
                              <>
                                <Sparkles size={16} />
                                <span>{language === 'de' ? `„${skinName}“ Ausrüsten` : `Equip „${skinName}“`}</span>
                              </>
                            )}
                          </button>

                          
                        </GlassCard>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}
          {showAuthModal && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/90 backdrop-blur-3xl p-4"
            >
              <motion.div 
                initial={{ scale: 0.95, y: 20 }} 
                animate={{ scale: 1, y: 0 }} 
                exit={{ scale: 0.95, y: 20 }} 
                className="w-full max-w-md bg-[#07070a] border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden"
              >
                {/* Tactical glowing accents */}
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent"></div>
                
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg md:text-xl font-black uppercase italic tracking-tighter text-white border-l-4 border-blue-500 pl-3">
                    {authMode === 'login' ? 'OPERATOR LOGIN' : 'OPERATOR REGISTRIERUNG'}
                  </h3>
                  <button onClick={() => setShowAuthModal(false)} className="p-2 text-white/40 hover:text-white bg-white/5 rounded-full transition-colors">
                    <X size={16} />
                  </button>
                </div>

                <form onSubmit={handleAuthSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[9px] font-black uppercase tracking-widest text-white/50 mb-1.5 font-mono">
                      Operator-Rufname (Username)
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="z.B. striker_01"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-blue-500 transition-colors font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-[9px] font-black uppercase tracking-widest text-white/50 mb-1.5 font-mono">
                      Passwort
                    </label>
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-blue-500 transition-colors font-mono"
                    />
                  </div>

                  {authError && (
                    <div className="bg-red-500/10 border border-red-500/30 text-red-500 p-3 rounded-xl text-xs flex items-center gap-2 font-mono">
                      <Shield size={14} className="shrink-0" />
                      <span>{authError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-black italic uppercase tracking-widest text-xs rounded-xl shadow-lg transition-transform hover:scale-[1.02]"
                  >
                    {authMode === 'login' ? 'EINSATZBEITRITT (LOGIN)' : 'DIENSTBEANTRAGUNG (REGISTRIEREN)'}
                  </button>
                </form>

                <GoogleLoginButton onClick={handleGoogleLogin} />

                <div className="mt-6 border-t border-white/5 pt-4 text-center">
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode(authMode === 'login' ? 'register' : 'login');
                      setAuthError('');
                    }}
                    className="text-white/40 hover:text-white text-[10px] font-mono uppercase tracking-widest transition-colors"
                  >
                    {authMode === 'login' 
                      ? (language === 'de' ? 'Noch kein Konto? Registrierung beantragen' : 'No account yet? Request registration') 
                      : 'Bereits aktiver Operator? Zur Anmeldung'}
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      <MediaLightbox state={lightbox} onChange={setLightbox} />

        {/* PUBG WEAPON DETAILED INSPECT MODAL */}
        {selectedInspectWeapon && (
          <div className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 z-[9999]" onClick={() => setSelectedInspectWeapon(null)}>
            <div className="w-full max-w-2xl bg-[#090a0f] border border-yellow-500/30 rounded-3xl overflow-hidden shadow-2xl relative text-left animate-fadeIn" onClick={(e) => e.stopPropagation()}>
              <div className="absolute top-0 inset-x-0 h-[3px] bg-yellow-500" />
              <button
                onClick={() => setSelectedInspectWeapon(null)}
                className="absolute top-4 right-4 z-50 p-2 bg-black/50 hover:bg-white/10 text-white/70 hover:text-white rounded-full transition-colors border border-white/5"
              >
                <X size={18} />
              </button>

              <div className="p-6 md:p-8 space-y-6">
                <div>
                  <span className="text-[10px] font-mono uppercase bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 px-2.5 py-1 rounded-md">
                    {selectedInspectWeapon.pubgCategory || selectedInspectWeapon.type || 'STURMGEWEHR'}
                  </span>
                  <h3 className="text-3xl font-black italic tracking-tight text-white mt-3 uppercase font-sans">
                    {selectedInspectWeapon.name}
                  </h3>
                </div>

                {/* Image View */}
                <div className="w-full h-64 md:h-80 bg-black/60 rounded-2xl overflow-hidden border border-white/5 flex items-center justify-center relative">
                  {selectedInspectWeapon.image ? (
                    <Img
                      src={selectedInspectWeapon.image}
                      className="max-h-full max-w-full object-contain p-4"
                      alt={selectedInspectWeapon.name}
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="text-white/20 uppercase font-bold text-xs tracking-wider">{language === "de" ? "Keine Bilddaten" : "No Image Data"}</div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm bg-white/[0.02] p-4 rounded-xl border border-white/5 font-mono">
                  <div>
                    <span className="text-white/40 text-[10px] block uppercase font-bold font-sans">Kaliber / Ammo</span>
                    <span className="text-white font-bold">{selectedInspectWeapon.caliber || (selectedInspectWeapon.specs && selectedInspectWeapon.specs.Caliber) || '7.62 mm'}</span>
                  </div>
                  <div>
                    <span className="text-white/40 text-[10px] block uppercase font-bold font-sans">Standard Capacity</span>
                    <span className="text-white font-bold">{selectedInspectWeapon.capacity || (selectedInspectWeapon.specs && selectedInspectWeapon.specs.Capacity) || '30 Schuss'}</span>
                  </div>
                </div>

                {/* Maps compatibility */}
                <div className="space-y-2">
                  <span className="text-[10px] uppercase font-black tracking-widest text-white/40 block">Available on Maps:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {(selectedInspectWeapon.maps && selectedInspectWeapon.maps.length > 0 ? selectedInspectWeapon.maps : selectedInspectWeapon.maps ? ['–'] : ['Erangel']).map((m: string, mIdx: number) => (
                      <span key={`${m}-${mIdx}`} className="px-3 py-1 bg-white/5 hover:bg-white/10 border border-white/15 rounded-xl text-xs font-semibold text-white/90 font-sans">
                        {m}
                      </span>
                    ))}
                  </div>
                </div>

                {selectedInspectWeapon.desc && (
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-black tracking-widest text-white/40 block">Specifications</span>
                    <p className="text-white/80 text-sm leading-relaxed">{selectedInspectWeapon.desc}</p>
                  </div>
                )}

                {selectedInspectWeapon.tactical && (
                  <div className="p-4 bg-yellow-500/[0.04] border border-yellow-500/20 rounded-2xl">
                    <span className="text-yellow-500 text-[10px] uppercase font-black tracking-widest block mb-1 font-sans">Tactical Recommendation / Handling</span>
                    <p className="text-gray-300 text-xs italic leading-relaxed">{selectedInspectWeapon.tactical}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* PUBG VEHICLE DETAILED INSPECT MODAL */}
        {selectedInspectVehicle && (
          <div className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 z-[9999]" onClick={() => setSelectedInspectVehicle(null)}>
            <div className="w-full max-w-2xl bg-[#090a0f] border border-yellow-500/30 rounded-3xl overflow-hidden shadow-2xl relative text-left animate-fadeIn" onClick={(e) => e.stopPropagation()}>
              <div className="absolute top-0 inset-x-0 h-[3px] bg-yellow-500" />
              <button
                onClick={() => setSelectedInspectVehicle(null)}
                className="absolute top-4 right-4 z-50 p-2 bg-black/50 hover:bg-white/10 text-white/70 hover:text-white rounded-full transition-colors border border-white/5"
              >
                <X size={18} />
              </button>

              <div className="p-6 md:p-8 space-y-6">
                <div>
                  <span className="text-[10px] font-mono uppercase bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 px-2.5 py-1 rounded-md">
                    {selectedInspectVehicle.type || 'LAND VEHICLE'}
                  </span>
                  <h3 className="text-3xl font-black italic tracking-tight text-white mt-3 uppercase font-sans">
                    {selectedInspectVehicle.name}
                  </h3>
                </div>

                {/* Image View */}
                <div className="w-full h-64 md:h-80 bg-black/60 rounded-2xl overflow-hidden border border-white/5 flex items-center justify-center relative">
                  {selectedInspectVehicle.image ? (
                    <Img
                      src={selectedInspectVehicle.image}
                      className="max-h-full max-w-full object-contain p-4 transition-transform hover:scale-105 duration-550"
                      alt={selectedInspectVehicle.name}
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="text-white/20 uppercase font-bold text-xs tracking-wider">No Image Available</div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm bg-white/[0.02] p-4 rounded-xl border border-white/5 font-mono">
                  <div>
                    <span className="text-white/40 text-[10px] block uppercase font-bold font-sans">Top Speed</span>
                    <span className="text-white font-bold">{selectedInspectVehicle.speed || '115 km/h'}</span>
                  </div>
                  <div>
                    <span className="text-white/40 text-[10px] block uppercase font-bold font-sans">Seating Capacity</span>
                    <span className="text-white font-bold">{selectedInspectVehicle.capacity || '4 Seats'}</span>
                  </div>
                </div>

                {/* Maps compatibility */}
                <div className="space-y-2">
                  <span className="text-[10px] uppercase font-black tracking-widest text-white/40 block">Available on Operations Maps:</span>
                  <div className="flex flex-wrap gap-1.5 font-sans">
                    {(selectedInspectVehicle.maps && selectedInspectVehicle.maps.length > 0 ? selectedInspectVehicle.maps : selectedInspectVehicle.maps ? ['–'] : ['Erangel']).map((m: string, mIdx: number) => (
                      <span key={`${m}-${mIdx}`} className="px-3 py-1 bg-white/5 hover:bg-white/10 border border-white/15 rounded-xl text-xs font-semibold text-white/90">
                        {m}
                      </span>
                    ))}
                  </div>
                </div>

                {selectedInspectVehicle.desc && (
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-black tracking-widest text-white/40 block">Vehicle Specifications</span>
                    <p className="text-white/80 text-sm leading-relaxed">{getLocalizedVehicleDesc(selectedInspectVehicle, language)}</p>
                  </div>
                )}

                {selectedInspectVehicle.tactical && (
                  <div className="p-4 bg-yellow-500/[0.04] border border-yellow-500/20 rounded-2xl">
                    <span className="text-yellow-500 text-[10px] uppercase font-black tracking-widest block mb-1 font-sans">Tactical Handling & Doctrine</span>
                    <p className="text-gray-300 text-xs italic leading-relaxed">{selectedInspectVehicle.tactical}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* CUSTOM DELETION CONFIRMATION DIALOGS */}
        <AnimatePresence>
          {mapDeleteTarget && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-[9999]"
            >
              <motion.div 
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                className="w-full max-w-sm bg-[#0a0a0d] border border-red-500/20 rounded-3xl p-6 shadow-2xl relative overflow-hidden text-left"
              >
                <div className="absolute top-0 inset-x-0 h-[2px] bg-red-600"></div>
                <h4 className="text-sm font-black uppercase text-red-500 tracking-wider mb-2 font-sans">{language === 'de' ? 'Karte löschen?' : 'Delete map?'}</h4>
                <p className="text-xs text-white/75 mb-6 font-sans">
                  <strong className="text-white">{mapDeleteTarget.name}</strong> {language === 'de' ? 'wird mit allen Fotos und Texten entfernt. Das lässt sich nicht rückgängig machen.' : 'will be removed with all photos and texts. This cannot be undone.'}
                </p>
                <div className="flex gap-3 justify-end">
                  <button 
                    onClick={() => setMapDeleteTarget(null)}
                    className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-bold text-white transition-all font-mono"
                  >
                    {language === 'de' ? 'Abbrechen' : 'Cancel'}
                  </button>
                  <button 
                    onClick={() => deleteMap(mapDeleteTarget)}
                    className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-xs font-bold text-white transition-all font-mono"
                  >
                    {language === 'de' ? 'Löschen' : 'Delete'}
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
          {dlcDeleteTarget && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-[9999]"
            >
              <motion.div 
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                className="w-full max-w-sm bg-[#0a0a0d] border border-red-500/20 rounded-3xl p-6 shadow-2xl relative overflow-hidden text-left"
              >
                <div className="absolute top-0 inset-x-0 h-[2px] bg-red-600"></div>
                <h4 className="text-sm font-black uppercase text-red-500 tracking-wider mb-2 font-sans">Remove DLC</h4>
                <p className="text-xs text-white/75 mb-6 font-sans">
                  Do you really want to delete DLC <strong className="text-white">"{dlcDeleteTarget.label}"</strong>? Associated operations will not be deleted, but returned to Ready or Not (base).
                </p>
                <div className="flex gap-3 justify-end">
                  <button 
                    onClick={() => setDlcDeleteTarget(null)}
                    className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-bold text-white transition-all font-mono"
                  >
                    CANCEL
                  </button>
                  <button 
                    onClick={() => {
                      deleteDlc(dlcDeleteTarget.id);
                      setDlcDeleteTarget(null);
                    }}
                    className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-xs font-bold text-white transition-all font-mono"
                  >
                    DELETE DLC
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
                  {showTacticalSketchpad && selectedMap && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              className="fixed inset-0 bg-black/85 backdrop-blur-xl flex items-center justify-center p-2 sm:p-6 z-[99999]"
            >
              <div className="relative w-full max-w-6xl max-h-[92vh] overflow-y-auto bg-[#0a0a0d] border border-white/10 rounded-3xl p-4 sm:p-6 shadow-2xl">
                <button
                  onClick={() => setShowTacticalSketchpad(false)}
                  className="absolute top-4 right-4 text-white/60 hover:text-white p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors z-20"
                >
                  <X size={20} />
                </button>
                <TacticalSketchpad
                  mapId={selectedMap.id}
                  mapName={selectedMap.name}
                  blueprintImage={selectedMap.image}
                  squadId={dbUser?.squadId || null}
                  onClose={() => setShowTacticalSketchpad(false)}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        body { font-family: 'Inter', sans-serif; background: #010101; cursor: default; -webkit-font-smoothing: antialiased; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .custom-scrollbar::-webkit-scrollbar { width: 4px; height: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: rgba(255,255,255,0.02); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.15); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.3); }
        * { -webkit-tap-highlight-color: transparent; }
      `}} />
    </div>
  );
}
