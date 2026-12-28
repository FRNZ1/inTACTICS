import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Home, Shield, Crosshair, X, Search, ChevronRight,
  User, ShieldCheck, ArrowRightLeft, PenTool, Sparkles,
  Layers, Check, Radio, Activity, Compass, Cpu
} from 'lucide-react';

export interface MobileNavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: string;
  onSelectTab: (tab: string) => void;
  ronSubTab: string;
  onSelectRonSubTab: (subTab: string) => void;
  pubgSubTab: string;
  onSelectPubgSubTab: (subTab: string) => void;
  activeDlc: string;
  onSelectDlc: (dlcId: string) => void;
  dlcs: { id: string; label: string }[];
  loadoutSubTab: string;
  onSelectLoadoutCategory: (category: string) => void;
  activeWeaponCat: string;
  onSelectWeaponCat: (category: string) => void;
  activePistolSubCat: string;
  onSelectPistolSubCat: (subCat: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onOpenProfile: () => void;
  currentUser?: any;
  isSuperadmin?: boolean;
  onOpenPubgCompare?: () => void;
  onOpenSketchpad?: () => void;
  selectedMap?: any;
  onOperationalStatusClick?: () => void;
}

export const MobileNavDrawer: React.FC<MobileNavDrawerProps> = ({
  isOpen,
  onClose,
  activeTab,
  onSelectTab,
  ronSubTab,
  onSelectRonSubTab,
  pubgSubTab,
  onSelectPubgSubTab,
  activeDlc,
  onSelectDlc,
  dlcs,
  loadoutSubTab,
  onSelectLoadoutCategory,
  activeWeaponCat,
  onSelectWeaponCat,
  activePistolSubCat,
  onSelectPistolSubCat,
  searchQuery,
  setSearchQuery,
  onOpenProfile,
  currentUser,
  isSuperadmin = false,
  onOpenPubgCompare,
  onOpenSketchpad,
  selectedMap,
  onOperationalStatusClick,
}) => {
  // Lock body scroll when drawer is open on mobile to prevent background scrolling
  useEffect(() => {
    if (isOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [isOpen]);

  // Close drawer on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleTabSwitch = (tab: string) => {
    onSelectTab(tab);
    onClose();
  };

  const handleRonSubSwitch = (sub: string) => {
    onSelectRonSubTab(sub);
    onClose();
  };

  const handlePubgSubSwitch = (sub: string) => {
    onSelectPubgSubTab(sub);
    onClose();
  };

  const handleDlcSwitch = (dlcId: string) => {
    onSelectDlc(dlcId);
    onClose();
  };

  const handleLoadoutCatSwitch = (catId: string) => {
    if (catId === 'overview') {
      onSelectLoadoutCategory('overview');
    } else if (catId === 'customization') {
      onSelectLoadoutCategory('customization');
    } else if (catId === 'LessLethal') {
      onSelectLoadoutCategory('armory');
      onSelectWeaponCat('Pistol');
      onSelectPistolSubCat('Pistol-Less-Lethal');
    } else {
      onSelectLoadoutCategory('armory');
      onSelectWeaponCat(catId);
      if (catId === 'Pistol') onSelectPistolSubCat('Pistol');
    }
    onClose();
  };

  const ronWeaponCategories = [
    { id: 'overview', label: 'Loadout Overview', desc: 'Active operator gear matrix' },
    { id: 'customization', label: 'Skins / Spind (Locker)', desc: 'Uniforms, plate carriers, headwear & watches' },
    { id: 'Assault Rifle', label: 'Assault Rifles', desc: 'AR platforms & primary carbines' },
    { id: 'Submachine Gun', label: 'Submachine Guns', desc: 'CQB compact high-rate firearms' },
    { id: 'Shotgun', label: 'Shotguns', desc: 'Breaching & point-blank spread tools' },
    { id: 'Pistol', label: 'Pistols (Standard)', desc: 'Sidearms & backup secondaries' },
    { id: 'LessLethal', label: 'Less Lethal Systems', desc: 'Beanbag & pepper ball launchers' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[1200] flex md:hidden pointer-events-auto">
          {/* Full Screen Overlay Backdrop covering the entire content area */}
          <motion.div
            key="mobile-nav-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
            aria-label="Close navigation overlay"
          />

          {/* Smooth Sliding Mobile Navigation Drawer */}
          <motion.aside
            key="mobile-nav-drawer"
            initial={{ x: '-100%', opacity: 0.85 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '-100%', opacity: 0.7 }}
            transition={{ type: "spring", damping: 28, stiffness: 280, mass: 0.8 }}
            className="relative w-[88vw] max-w-[380px] h-[100dvh] bg-[#07080d]/98 backdrop-blur-3xl border-r border-white/15 flex flex-col shadow-[0_0_80px_rgba(0,0,0,0.95)] overflow-hidden z-10"
            role="dialog"
            aria-modal="true"
            aria-label="Tactical Navigation Drawer"
          >
            {/* Top Tactical Header */}
            <div className="shrink-0 px-4 py-3.5 border-b border-white/10 bg-gradient-to-r from-red-950/20 via-black to-black flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-red-600/20 border border-red-500/40 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(227,30,36,0.3)]">
                  <Shield className="w-4 h-4 text-red-500 animate-pulse" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] font-black tracking-widest uppercase text-white font-mono truncate">
                      inTACTICS
                    </span>
                    <span className="px-1.5 py-0.2 text-[8px] font-mono font-bold bg-red-500/20 text-red-400 border border-red-500/30 rounded">
                      v5.2
                    </span>
                  </div>
                  <p className="text-[9px] font-mono text-white/40 tracking-wider uppercase flex items-center gap-1 truncate">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-ping" />
                    Tactical Command
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-white/5 border border-white/15 hover:bg-white/10 hover:border-red-500/40 active:scale-90 transition-all flex items-center justify-center text-white/70 hover:text-white shrink-0"
                title="Close Drawer"
                aria-label="Close Drawer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Quick Search Input inside drawer */}
            <div className="shrink-0 px-4 pt-3 pb-2 bg-black/40 border-b border-white/5">
              <div className="relative w-full">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    activeTab === 'ron'
                      ? (ronSubTab === 'maps' ? "Search operations maps..." : "Search weapons & gear...")
                      : activeTab === 'pubg'
                      ? "Search battlegrounds intel..."
                      : "Search tactical system..."
                  }
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-8 py-2 text-xs text-white placeholder-white/30 focus:outline-none focus:border-red-500 transition-colors"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-white/40 hover:text-white p-0.5"
                    title="Clear Search"
                  >
                    <X size={13} />
                  </button>
                )}
              </div>
            </div>

            {/* Scrollable Drawer Body - Never cut off on any screen size */}
            <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-3 space-y-5 custom-scrollbar">
              {/* Primary System Selection Tabs */}
              <div>
                <div className="flex items-center justify-between mb-2 px-1">
                  <span className="text-[9px] font-mono font-black uppercase tracking-[0.2em] text-white/40">
                    Tactical Theatre
                  </span>
                  <span className="text-[9px] font-mono text-red-500 uppercase tracking-widest font-bold">
                    [System Mode]
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-1.5 bg-black/60 p-1.5 rounded-2xl border border-white/10 shadow-inner">
                  {/* Home Tab */}
                  <button
                    onClick={() => handleTabSwitch('home')}
                    className={`relative flex flex-col items-center justify-center py-2.5 px-1 rounded-xl text-center transition-all ${
                      activeTab === 'home'
                        ? 'bg-gradient-to-b from-blue-600/30 to-blue-900/40 text-white border border-blue-400/40 shadow-[0_0_15px_rgba(59,130,246,0.3)]'
                        : 'text-white/50 hover:text-white hover:bg-white/5 border border-transparent'
                    }`}
                  >
                    <Home className={`w-4 h-4 mb-1 ${activeTab === 'home' ? 'text-blue-400' : 'text-white/40'}`} />
                    <span className="font-mono text-[10px] font-black uppercase tracking-wider">Home</span>
                    <span className="text-[7.5px] font-mono text-white/40">Overview</span>
                  </button>

                  {/* Ready or Not Tab */}
                  <button
                    onClick={() => handleTabSwitch('ron')}
                    className={`relative flex flex-col items-center justify-center py-2.5 px-1 rounded-xl text-center transition-all ${
                      activeTab === 'ron'
                        ? 'bg-gradient-to-b from-red-600/30 to-red-900/40 text-white border border-red-500/50 shadow-[0_0_15px_rgba(227,30,36,0.3)]'
                        : 'text-white/50 hover:text-white hover:bg-white/5 border border-transparent'
                    }`}
                  >
                    <Shield className={`w-4 h-4 mb-1 ${activeTab === 'ron' ? 'text-red-500' : 'text-white/40'}`} />
                    <span className="font-mono text-[10px] font-black uppercase tracking-wider">RoN</span>
                    <span className="text-[7.5px] font-mono text-white/40">SWAT Ops</span>
                  </button>

                  {/* PUBG Tab */}
                  <button
                    onClick={() => handleTabSwitch('pubg')}
                    className={`relative flex flex-col items-center justify-center py-2.5 px-1 rounded-xl text-center transition-all ${
                      activeTab === 'pubg'
                        ? 'bg-gradient-to-b from-yellow-500/30 to-amber-900/40 text-white border border-yellow-500/50 shadow-[0_0_15px_rgba(234,179,8,0.3)]'
                        : 'text-white/50 hover:text-white hover:bg-white/5 border border-transparent'
                    }`}
                  >
                    <Crosshair className={`w-4 h-4 mb-1 ${activeTab === 'pubg' ? 'text-yellow-400' : 'text-white/40'}`} />
                    <span className="font-mono text-[10px] font-black uppercase tracking-wider">PUBG</span>
                    <span className="text-[7.5px] font-mono text-white/40">Battle</span>
                  </button>
                </div>
              </div>

              {/* Ready or Not Sub-Navigation Section */}
              {activeTab === 'ron' && (
                <div className="space-y-3 pt-1 border-t border-white/10">
                  <div className="flex items-center justify-between px-1">
                    <span className="text-[9px] font-mono font-black uppercase tracking-[0.2em] text-red-500">
                      Ready or Not Navigation
                    </span>
                    <span className="text-[8px] font-mono text-white/40 uppercase">Sections</span>
                  </div>

                  {/* RoN Main Subtabs Switcher */}
                  <div className="grid grid-cols-2 gap-2 bg-black/40 p-1 rounded-xl border border-white/10">
                    <button
                      onClick={() => handleRonSubSwitch('maps')}
                      className={`py-2 px-3 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 ${
                        ronSubTab === 'maps'
                          ? 'bg-red-600 text-white shadow-[0_0_12px_rgba(227,30,36,0.4)]'
                          : 'text-white/50 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <Compass size={13} />
                      <span>Operations</span>
                    </button>
                    <button
                      onClick={() => handleRonSubSwitch('loadout')}
                      className={`py-2 px-3 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 ${
                        ronSubTab === 'loadout'
                          ? 'bg-red-600 text-white shadow-[0_0_12px_rgba(227,30,36,0.4)]'
                          : 'text-white/50 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <Layers size={13} />
                      <span>Loadout & Spind</span>
                    </button>
                  </div>

                  {/* Contextual: DLC Picker when in Operations */}
                  {ronSubTab === 'maps' && dlcs && dlcs.length > 0 && (
                    <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-3 space-y-2">
                      <div className="text-[8.5px] font-mono font-bold uppercase tracking-wider text-white/50">
                        Operational DLC Theatre
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {dlcs.map((dlc) => (
                          <button
                            key={dlc.id}
                            onClick={() => handleDlcSwitch(dlc.id)}
                            className={`px-2.5 py-1.5 rounded-lg text-[9px] font-mono font-bold uppercase transition-all ${
                              activeDlc === dlc.id
                                ? 'bg-red-600/30 text-red-200 border border-red-500/50 shadow-sm'
                                : 'bg-white/5 text-white/40 border border-white/5 hover:text-white hover:bg-white/10'
                            }`}
                          >
                            {dlc.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Contextual: Weapon & Gear Categories when in Loadout */}
                  {ronSubTab === 'loadout' && (
                    <div className="space-y-1.5">
                      <div className="text-[8.5px] font-mono font-bold uppercase tracking-wider text-white/50 px-1">
                        Armory & Locker Categories
                      </div>
                      <div className="space-y-1">
                        {ronWeaponCategories.map((cat) => {
                          const isCatActive =
                            (cat.id === 'overview' && loadoutSubTab === 'overview') ||
                            (cat.id === 'customization' && loadoutSubTab === 'customization') ||
                            (loadoutSubTab === 'armory' && cat.id === 'Assault Rifle' && activeWeaponCat === 'Assault Rifle') ||
                            (loadoutSubTab === 'armory' && cat.id === 'Submachine Gun' && activeWeaponCat === 'Submachine Gun') ||
                            (loadoutSubTab === 'armory' && cat.id === 'Shotgun' && activeWeaponCat === 'Shotgun') ||
                            (loadoutSubTab === 'armory' && cat.id === 'Pistol' && activeWeaponCat === 'Pistol' && activePistolSubCat === 'Pistol') ||
                            (loadoutSubTab === 'armory' && cat.id === 'LessLethal' && activeWeaponCat === 'Pistol' && activePistolSubCat === 'Pistol-Less-Lethal');

                          return (
                            <button
                              key={cat.id}
                              onClick={() => handleLoadoutCatSwitch(cat.id)}
                              className={`w-full text-left p-2.5 rounded-xl border transition-all flex items-center justify-between group ${
                                isCatActive
                                  ? 'bg-red-950/40 border-red-500/40 text-white shadow-[0_0_12px_rgba(227,30,36,0.2)]'
                                  : 'bg-white/[0.02] border-white/5 text-white/60 hover:text-white hover:bg-white/5'
                              }`}
                            >
                              <div className="min-w-0 pr-2">
                                <div className="text-[10px] font-black uppercase font-mono tracking-wider truncate flex items-center gap-1.5">
                                  {isCatActive && <Check size={11} className="text-red-400 shrink-0" />}
                                  <span>{cat.label}</span>
                                </div>
                                <div className="text-[8px] font-mono text-white/30 truncate mt-0.5">
                                  {cat.desc}
                                </div>
                              </div>
                              <ChevronRight size={13} className="text-white/20 group-hover:text-white/60 shrink-0" />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Tactical Sketchpad Shortcut if map is active */}
                  {selectedMap && onOpenSketchpad && (
                    <button
                      onClick={() => {
                        onOpenSketchpad();
                        onClose();
                      }}
                      className="w-full p-2.5 rounded-xl bg-blue-950/30 border border-blue-500/30 text-blue-200 hover:text-white hover:bg-blue-900/40 transition-all flex items-center justify-between group"
                    >
                      <div className="flex items-center gap-2">
                        <PenTool size={14} className="text-blue-400" />
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider">
                          Tactical Sketchpad ({selectedMap.name || 'Map'})
                        </span>
                      </div>
                      <ChevronRight size={13} className="text-blue-400/50 group-hover:text-blue-300" />
                    </button>
                  )}
                </div>
              )}

              {/* PUBG Sub-Navigation Section */}
              {activeTab === 'pubg' && (
                <div className="space-y-3 pt-1 border-t border-white/10">
                  <div className="flex items-center justify-between px-1">
                    <span className="text-[9px] font-mono font-black uppercase tracking-[0.2em] text-yellow-500">
                      PUBG Navigation
                    </span>
                    <span className="text-[8px] font-mono text-white/40 uppercase">Theatres</span>
                  </div>

                  <div className="grid grid-cols-4 gap-1.5 bg-black/40 p-1 rounded-xl border border-white/10">
                    <button
                      onClick={() => handlePubgSubSwitch('maps')}
                      className={`py-2 px-1 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all text-center ${
                        pubgSubTab === 'maps'
                          ? 'bg-yellow-500 text-black font-bold shadow'
                          : 'text-white/50 hover:text-white'
                      }`}
                    >
                      Maps
                    </button>
                    <button
                      onClick={() => handlePubgSubSwitch('loadout')}
                      className={`py-2 px-1 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all text-center ${
                        pubgSubTab === 'loadout'
                          ? 'bg-yellow-500 text-black font-bold shadow'
                          : 'text-white/50 hover:text-white'
                      }`}
                    >
                      Arsenal
                    </button>
                    <button
                      onClick={() => handlePubgSubSwitch('customization')}
                      className={`py-2 px-1 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all text-center ${
                        pubgSubTab === 'customization'
                          ? 'bg-yellow-500 text-black font-bold shadow'
                          : 'text-white/50 hover:text-white'
                      }`}
                    >
                      Spind
                    </button>
                    <button
                      onClick={() => handlePubgSubSwitch('vehicles')}
                      className={`py-2 px-1 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all text-center ${
                        pubgSubTab === 'vehicles'
                          ? 'bg-yellow-500 text-black font-bold shadow'
                          : 'text-white/50 hover:text-white'
                      }`}
                    >
                      Vehicles
                    </button>
                  </div>

                  {pubgSubTab === 'loadout' && onOpenPubgCompare && (
                    <button
                      onClick={() => {
                        onOpenPubgCompare();
                        onClose();
                      }}
                      className="w-full p-2.5 rounded-xl bg-yellow-500/15 border border-yellow-500/30 text-yellow-300 hover:text-white hover:bg-yellow-500/25 transition-all flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2">
                        <ArrowRightLeft size={14} className="text-yellow-400" />
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider">
                          Weapon Comparison Matrix
                        </span>
                      </div>
                      <ChevronRight size={13} className="text-yellow-400/50" />
                    </button>
                  )}
                </div>
              )}

              {/* Home Quick Features */}
              {activeTab === 'home' && (
                <div className="space-y-2 pt-1 border-t border-white/10">
                  <div className="text-[9px] font-mono font-black uppercase tracking-[0.2em] text-blue-400 px-1">
                    System Control Modules
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => {
                        handleTabSwitch('ron');
                        onSelectRonSubTab('maps');
                      }}
                      className="p-3 rounded-xl bg-white/[0.02] border border-white/10 hover:border-red-500/40 text-left transition-all"
                    >
                      <Shield className="w-4 h-4 text-red-500 mb-1" />
                      <div className="text-[10px] font-mono font-bold text-white uppercase">Operations</div>
                      <div className="text-[8px] font-mono text-white/40">RoN Blueprints</div>
                    </button>

                    <button
                      onClick={() => {
                        handleTabSwitch('ron');
                        onSelectRonSubTab('loadout');
                        onSelectLoadoutCategory('customization');
                      }}
                      className="p-3 rounded-xl bg-white/[0.02] border border-white/10 hover:border-red-500/40 text-left transition-all"
                    >
                      <Sparkles className="w-4 h-4 text-blue-400 mb-1" />
                      <div className="text-[10px] font-mono font-bold text-white uppercase">Skins & Spind</div>
                      <div className="text-[8px] font-mono text-white/40">Custom Locker</div>
                    </button>
                  </div>
                </div>
              )}

              {/* Operator Profile Card */}
              <div className="pt-2 border-t border-white/10 space-y-2">
                <div className="flex items-center justify-between px-1">
                  <span className="text-[9px] font-mono font-black uppercase tracking-[0.2em] text-white/40">
                    Active Dossier
                  </span>
                  {isSuperadmin && (
                    <span className="px-1.5 py-0.5 rounded text-[8px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      SUPERADMIN
                    </span>
                  )}
                </div>

                <button
                  onClick={() => {
                    onOpenProfile();
                    onClose();
                  }}
                  className="w-full p-3 rounded-2xl bg-gradient-to-r from-white/[0.04] to-transparent border border-white/10 hover:border-red-500/40 transition-all flex items-center justify-between group text-left"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-red-600/20 border border-red-500/30 flex items-center justify-center shrink-0">
                      <User size={16} className="text-red-400 group-hover:text-red-300 transition-colors" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] font-mono font-black uppercase tracking-wider text-white truncate">
                        {currentUser?.username || 'Operator Guest'}
                      </div>
                      <div className="text-[8.5px] font-mono text-white/40 uppercase tracking-widest flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        <span>{currentUser?.role || (isSuperadmin ? 'Superadmin' : 'Tactical Unit')}</span>
                      </div>
                    </div>
                  </div>
                  <ChevronRight size={15} className="text-white/30 group-hover:text-white shrink-0" />
                </button>
              </div>

              {/* Superadmin Mode Info Banner */}
              {isSuperadmin && (
                <div className="p-3 rounded-xl bg-amber-950/20 border border-amber-500/30 space-y-1">
                  <div className="flex items-center gap-1.5 text-amber-400 text-[10px] font-mono font-bold uppercase tracking-wider">
                    <ShieldCheck size={13} />
                    <span>Superadmin Privileges Active</span>
                  </div>
                  <p className="text-[8px] font-mono text-amber-200/60 leading-relaxed">
                    Custom item editing, skin preset injections, image upload overrides, and system logs enabled.
                  </p>
                </div>
              )}
            </div>

            {/* Bottom Status & System Metadata */}
            <div className="shrink-0 px-4 py-3 bg-black/80 border-t border-white/10 flex items-center justify-between text-[8px] font-mono text-white/40">
              <button
                onClick={() => {
                  if (onOperationalStatusClick) onOperationalStatusClick();
                  onClose();
                }}
                className="flex items-center gap-1.5 text-white/50 hover:text-white transition-colors cursor-pointer"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="uppercase font-bold tracking-wider">Tactical Node Online</span>
              </button>
              <span className="uppercase tracking-widest text-white/30">
                inTACTICS v5.2.0
              </span>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
