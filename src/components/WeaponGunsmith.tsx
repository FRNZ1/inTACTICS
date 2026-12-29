import { appStorage } from '../lib/appStorage';
import { Img } from './Img';
import React from 'react';
import { splitCardLayout } from '../lib/cardLayout';
import { motion, AnimatePresence } from 'motion/react';
import { Crosshair, Zap, AlignJustify, Sun, Wand2, Sparkles, Settings, ChevronRight, CheckSquare, RotateCcw, Plus, Trash2, Edit } from 'lucide-react';
import { saveCatalogConfigToCloud } from '../lib/cloudCatalog';
import { EFFECTS, GUNSMITH_SLOTS, SLOT_NAMES, estimatedFrom, fittingName, fittingsFor, mountedFittings, toSetup, type Fitting, type GunsmithSlot, type WeaponSetup } from '../lib/gunsmith';
import { useLanguage } from '../lib/i18n';
import { showTacticalToast, requestTacticalConfirm } from './TacticalGlobalToast';

const GlassCard = ({ children, className = '' }) => (
  <div
    className={`relative group bg-[#0a0a0a]/60 backdrop-blur-md border-t border-l border-white/10 border-b-transparent border-r-transparent shadow-[0_8px_32px_rgba(0,0,0,0.7)] rounded-[1.5rem] md:rounded-[2rem] transition-all duration-300 overflow-hidden ${splitCardLayout(className).outer}`}
  >
    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-20 pointer-events-none group-hover:opacity-40 transition-opacity duration-500" />
    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none opacity-30 group-hover:opacity-70 transition-opacity duration-500" />
    <div className={`relative z-10 h-full ${splitCardLayout(className).inner}`}>{children}</div>
  </div>
);

const SLOT_ICONS = { Optic: Crosshair, Muzzle: Zap, Underbarrel: AlignJustify, Overbarrel: Sun, Miscellaneous: Wand2, Illuminator: Sparkles };

interface WeaponGunsmithProps {
  weaponId: string;
  /** What the player saved for this weapon. */
  setup: WeaponSetup | undefined;
  onChange: (setup: WeaponSetup) => void;
  /** Tells below the slots where the choice is kept. */
  savedNote: string;
  estimatedName?: string;
  activeSlot: string | null;
  setActiveSlot: (slot: string | null) => void;
  customAttachments?: any[];
  canEdit?: boolean;
  onEditAttachment: (attachment: any) => void;
  onAddAttachment: (slot: string) => void;
}

export const WeaponGunsmith: React.FC<WeaponGunsmithProps> = ({
  weaponId, setup, onChange, savedNote, estimatedName, activeSlot: chosenSlot, setActiveSlot,
  customAttachments = [], canEdit: isSuperadmin = false, onEditAttachment, onAddAttachment,
}) => {
  const { language } = useLanguage();
  const de = language === 'de';
  const [deletedBaseAttachmentIds, setDeletedBaseAttachmentIds] = React.useState<string[]>(() => {
    try {
      const saved = appStorage.getItem('INTACTICS_DELETED_BASE_ATTACHMENTS');
      return saved ? JSON.parse(saved) : [];
    } catch (_) {
      return [];
    }
  });

  React.useEffect(() => {
    const syncDeleted = () => {
      try {
        const saved = appStorage.getItem('INTACTICS_DELETED_BASE_ATTACHMENTS');
        if (saved) setDeletedBaseAttachmentIds(JSON.parse(saved));
      } catch (_) {}
    };
    window.addEventListener('intactics-cloud-catalog', syncDeleted);
    window.addEventListener('storage', syncDeleted);
    return () => {
      window.removeEventListener('intactics-cloud-catalog', syncDeleted);
      window.removeEventListener('storage', syncDeleted);
    };
  }, []);

  const handleDeleteBaseAttachment = async (attId: string, name: string) => {
    const confirmed = await requestTacticalConfirm({
      title: 'Remove Attachment',
      message: `Do you really want to remove default attachment "${name}" from the armory?`,
      confirmLabel: 'Remove',
      variant: 'danger',
    });
    if (!confirmed) return;
    const nextList = [...deletedBaseAttachmentIds, attId];
    setDeletedBaseAttachmentIds(nextList);
    try {
      appStorage.setItem('INTACTICS_DELETED_BASE_ATTACHMENTS', JSON.stringify(nextList));
    } catch (_) {}
    saveCatalogConfigToCloud({ deletedBaseAttachmentIds: nextList }).catch(console.error);
    showTacticalToast(`"${name}" removed from armory.`, 'success');
  };

  const mounted = mountedFittings(weaponId, setup, customAttachments);
  const optionsOf = (slot: GunsmithSlot): Fitting[] => [
    ...fittingsFor(weaponId, slot).filter(item => !deletedBaseAttachmentIds.includes(item.id)),
    ...customAttachments.filter(item => item.weaponId === weaponId && item.slot === slot),
  ];
  // Only slots that this weapon has. The superadmin sees all, to be able to add something.
  const slots = GUNSMITH_SLOTS.filter(slot => isSuperadmin || optionsOf(slot).length > 0);
  const activeSlot = slots.find(slot => slot === chosenSlot) || null;
  const isModified = Object.keys(mounted).length > 0;

  // On a phone the choice is below the slots, so the page moves there.
  const optionsRef = React.useRef<HTMLDivElement>(null);
  const openSlot = (slot: GunsmithSlot | null) => {
    setActiveSlot(slot);
    if (slot && window.innerWidth < 768) setTimeout(() => optionsRef.current?.scrollIntoView({ block: 'start', behavior: 'smooth' }), 200);
  };

  const mount = (slot: GunsmithSlot, item: Fitting | null) => {
    const next = { ...mounted };
    if (item) next[slot] = item; else delete next[slot];
    onChange(toSetup(next));
  };

  const effectChips = (item: Fitting) => (item.effects || []).map(key => {
    const effect = EFFECTS[key];
    if (!effect) return null;
    const tone = effect.isGood === undefined ? 'text-sky-200 bg-sky-500/15' : effect.isGood ? 'text-emerald-200 bg-emerald-500/15' : 'text-orange-200 bg-orange-500/15';
    return <span key={key} className={`px-2 py-0.5 rounded-md text-[11px] font-semibold ${tone}`}>{de ? effect.de : effect.en}</span>;
  });

  if (slots.length === 0) {
    return (
      <GlassCard className="p-6 md:p-8 bg-black/40 border-white/10">
        <p className="text-sm text-white/70">{de ? 'An dieser Waffe lassen sich keine Aufsätze anbringen.' : 'This weapon takes no attachments.'}</p>
      </GlassCard>
    );
  }

  return (
    <GlassCard className="p-6 md:p-8 bg-black/40 border-white/10">
      <div className="mb-6 border-b border-white/10 pb-4 flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-lg font-black text-white">Gunsmith</h3>
        <div className="flex items-center gap-2">
          {isSuperadmin && <span className="text-[11px] bg-red-500/10 border border-red-500/30 text-red-400 px-2 py-1 rounded-lg font-bold">Superadmin</span>}
          {isModified && (
            <button type="button" onClick={() => onChange(toSetup({}))} className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-white transition-colors cursor-pointer">
              <RotateCcw size={13} /> {de ? 'Alle abnehmen' : 'Remove all'}
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6 font-sans">
        <div className="w-full md:w-1/3 space-y-2">
          {slots.map(slot => {
            const isActive = activeSlot === slot;
            const item = mounted[slot];
            const SlotIcon = SLOT_ICONS[slot];
            return (
              <button
                key={slot}
                type="button"
                data-gunsmith-slot={slot}
                aria-expanded={isActive}
                onClick={() => openSlot(isActive ? null : slot)}
                className={`w-full flex items-center justify-between p-3 md:p-4 rounded-xl border transition-colors cursor-pointer ${isActive ? 'bg-red-600/10 border-red-500/30' : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/20'}`}
              >
                <div className="flex items-center gap-3 min-w-0 pr-2">
                  <SlotIcon size={16} className={`shrink-0 ${isActive ? 'text-red-500' : item ? 'text-white' : 'text-white/40'}`} />
                  <div className="text-left min-w-0">
                    <p className="text-xs text-white/60">{SLOT_NAMES[slot][de ? 'de' : 'en']}</p>
                    <p className={`text-sm font-bold truncate ${item ? 'text-white' : 'text-white/45'}`}>{item ? fittingName(item, language) : de ? 'Standard' : 'As issued'}</p>
                  </div>
                </div>
                <ChevronRight size={16} className={`shrink-0 transition-transform duration-300 ${isActive ? 'rotate-90 text-red-500' : 'text-white/30'}`} />
              </button>
            );
          })}
          <p className="pt-2 text-xs leading-relaxed text-white/60">{savedNote}</p>
        </div>

        <div ref={optionsRef} className="w-full md:w-2/3 scroll-mt-24">
          <AnimatePresence mode="wait">
            {activeSlot ? (
              <motion.div
                key={activeSlot}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.15 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-3"
              >
                <button
                  type="button"
                  aria-pressed={!mounted[activeSlot]}
                  onClick={() => mount(activeSlot, null)}
                  className={`p-4 rounded-xl border text-left flex flex-col gap-1 transition-colors cursor-pointer ${!mounted[activeSlot] ? 'bg-red-600/20 border-red-500/50' : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/20'}`}
                >
                  <span className="font-bold text-sm text-white">{de ? 'Standard' : 'As issued'}</span>
                  <span className="text-xs text-white/60">{de ? 'Ohne Aufsatz' : 'No attachment'}</span>
                </button>

                {optionsOf(activeSlot).map(item => {
                  const isMounted = mounted[activeSlot]?.id === item.id;
                  const isCustom = item.id.startsWith('custom_att_');
                  const name = fittingName(item, language);
                  return (
                    <div key={item.id} className={`rounded-xl border overflow-hidden transition-colors ${isMounted ? 'bg-red-600/20 border-red-500/50' : 'bg-[#060606]/90 border-white/5 hover:bg-white/5 hover:border-white/15'}`}>
                      <button type="button" data-fitting={item.id} aria-pressed={isMounted} onClick={() => mount(activeSlot, item)} className="w-full p-4 text-left flex flex-col gap-2 cursor-pointer">
                        {item.image && <Img src={item.image} alt="" className="w-full h-20 object-contain" />}
                        <span className="flex items-start justify-between gap-2">
                          <span className="font-bold text-sm text-white">{name}</span>
                          {isMounted && <CheckSquare size={16} className="text-red-400 shrink-0" />}
                        </span>
                        <span className="flex flex-wrap gap-1.5">{effectChips(item)}</span>
                      </button>
                      {isSuperadmin && (
                        <div className="px-4 pb-4">
                          {isCustom ? (
                            <button type="button" onClick={() => onEditAttachment(item)} className="flex items-center gap-1.5 px-2.5 py-1.5 bg-white/10 hover:bg-white/20 text-xs font-bold text-white rounded-lg transition-colors border border-white/10 cursor-pointer">
                              <Edit size={12} /> {de ? 'Bearbeiten' : 'Edit'}
                            </button>
                          ) : (
                            <button type="button" onClick={() => handleDeleteBaseAttachment(item.id, name)} className="flex items-center gap-1.5 px-2.5 py-1.5 bg-red-600/20 hover:bg-red-600/40 text-xs font-bold text-red-300 rounded-lg transition-colors border border-red-500/20 cursor-pointer">
                              <Trash2 size={12} /> {de ? 'Entfernen' : 'Remove'}
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}

                {isSuperadmin && (
                  <button
                    type="button"
                    onClick={() => onAddAttachment(activeSlot)}
                    className="p-4 rounded-xl border border-dashed border-red-500/30 bg-red-500/5 hover:bg-red-500/10 text-center flex flex-col items-center justify-center gap-2 transition-all group/add font-sans min-h-[100px] h-full"
                  >
                    <Plus size={20} className="text-red-500 group-hover/add:scale-110 transition-transform" />
                    <span className="font-black text-[11px] uppercase tracking-wider text-red-400">Add Attachment</span>
                  </button>
                )}

                {isSuperadmin && deletedBaseAttachmentIds.length > 0 && (
                  <button
                    type="button"
                    onClick={async () => {
                      const confirmed = await requestTacticalConfirm({
                        title: 'Restore Attachments',
                        message: 'Do you want to restore all removed default attachments?',
                        confirmLabel: 'Restore',
                        variant: 'info',
                      });
                      if (confirmed) {
                        setDeletedBaseAttachmentIds([]);
                        try {
                          appStorage.setItem('INTACTICS_DELETED_BASE_ATTACHMENTS', JSON.stringify([]));
                        } catch (_) {}
                        saveCatalogConfigToCloud({ deletedBaseAttachmentIds: [] }).catch(console.error);
                        showTacticalToast('Default attachments restored.', 'success');
                      }
                    }}
                    className="col-span-1 sm:col-span-2 text-center py-2.5 border border-dashed border-red-500/20 bg-red-500/5 hover:bg-red-500/10 rounded-xl text-[10px] uppercase font-bold text-red-400 hover:text-red-300 transition-all font-sans cursor-pointer mt-2 w-full flex items-center justify-center gap-2"
                  >
                    Restore Default Attachments ({deletedBaseAttachmentIds.length})
                  </button>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="h-full flex flex-col items-center justify-center text-center p-8 border border-white/5 rounded-xl bg-white/[0.02] min-h-[200px]"
              >
                <Settings size={32} className="text-white/10 mb-4 animate-[spin_10s_linear_infinite]" />
                <p className="text-sm text-white/60">{de ? 'Wähl links einen Platz an der Waffe.' : 'Choose a place on the weapon on the left.'}</p>
                {estimatedFrom(weaponId) && (
                  <p className="mt-3 max-w-sm text-xs leading-relaxed text-amber-200/90">
                    {de
                      ? `Für diese Waffe gibt es keine vollständige Liste. Die Auswahl ist nach der ähnlichen ${estimatedName || 'Waffe'} geschätzt.`
                      : `There is no complete list for this weapon. The choice is estimated from the similar ${estimatedName || 'weapon'}.`}
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </GlassCard>
  );
};
