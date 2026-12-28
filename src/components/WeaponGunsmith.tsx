import { appStorage } from '../lib/appStorage';
import { Img } from './Img';
import React from 'react';
import { splitCardLayout } from '../lib/cardLayout';
import { motion, AnimatePresence } from 'motion/react';
import { Crosshair, Zap, AlignJustify, Sun, Wand2, Sparkles, Settings, ChevronRight, CheckSquare, Plus, Trash2, Edit } from 'lucide-react';
import { RON_ATTACHMENTS } from '../data/Armory/ron_attachments.js';
import { saveCatalogConfigToCloud } from '../lib/cloudCatalog';
import { auth } from '../lib/firebase';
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

export const WeaponGunsmith = ({ 
  weaponId, 
  equipped, 
  setEquipped, 
  activeSlot, 
  setActiveSlot, 
  dbUser, 
  db, 
  setDoc, 
  doc, 
  appId,
  customAttachments = [],
  currentUser,
  canEdit = false,
  onEditAttachment,
  onAddAttachment
}) => {
  const slots = [
    { id: 'Optic', icon: Crosshair, label: 'Optics' },
    { id: 'Muzzle', icon: Zap, label: 'Muzzle' },
    { id: 'Underbarrel', icon: AlignJustify, label: 'Underbarrel' },
    { id: 'Overbarrel', icon: Sun, label: 'Overbarrel' },
    { id: 'Miscellaneous', icon: Wand2, label: 'Miscellaneous' },
    { id: 'Illuminator', icon: Sparkles, label: 'Illuminator' }
  ];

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

  // Map singular slot IDs to plural db keys if necessary
  const getDbKey = (slotId: string) => {
    if (slotId === 'Optic') return 'Optics';
    return slotId;
  };

  // Resolves an attachment ID to its full object representation
  const resolveAttachment = (slotId: string, idOrObj: any) => {
    if (!idOrObj) return null;
    if (typeof idOrObj === 'object') return idOrObj; // already resolved
    
    // Fall back to standard options
    const standard = (RON_ATTACHMENTS[slotId] || []).find(a => a.id === idOrObj);
    if (standard) return standard;

    // Check custom attachments
    const custom = (customAttachments || []).find(a => a.id === idOrObj);
    if (custom) return custom;

    return { id: idOrObj, name: idOrObj }; // fallback
  };

  const getEquippedItemForSlot = (slotId: string) => {
    const dbKey = getDbKey(slotId);
    
    // Check if the slot is plural or singular in equipped state
    const rawVal = equipped && (equipped[slotId] !== undefined ? equipped[slotId] : equipped[dbKey]);
    if (!rawVal) return null;

    if (slotId === 'Overbarrel') {
      const list = Array.isArray(rawVal) ? rawVal : [];
      return list.map(item => resolveAttachment(slotId, item)).filter(Boolean);
    } else {
      return resolveAttachment(slotId, rawVal);
    }
  };

  const handleEquip = (slotId, attachment) => {
    const dbKey = getDbKey(slotId);
    let newEquipped = { ...equipped };
    const isMulti = slotId === 'Overbarrel';

    if (isMulti) {
      if (attachment === null) {
        newEquipped[slotId] = [];
        newEquipped[dbKey] = [];
      } else {
        const currentList = getEquippedItemForSlot(slotId) || [];
        const exists = currentList.some(a => a.id === attachment.id);
        let updatedList;
        if (exists) {
          updatedList = currentList.filter(a => a.id !== attachment.id);
        } else {
          updatedList = [...currentList, attachment];
        }
        newEquipped[slotId] = updatedList;
        newEquipped[dbKey] = updatedList;
      }
    } else {
      newEquipped[slotId] = attachment;
      newEquipped[dbKey] = attachment;
      setActiveSlot(null);
    }

    setEquipped(newEquipped);

    if (
      db &&
      dbUser &&
      setDoc &&
      doc &&
      appId &&
      auth?.currentUser &&
      auth.currentUser.uid === dbUser.uid &&
      auth.currentUser.emailVerified
    ) {
      const dataToSave = {
        Optics: newEquipped.Optic?.id || newEquipped.Optics?.id || null,
        Muzzle: newEquipped.Muzzle?.id || null,
        Underbarrel: newEquipped.Underbarrel?.id || null,
        Overbarrel: (newEquipped.Overbarrel || []).map(a => a.id)
      };
      setDoc(doc(db, 'artifacts', appId, 'users', dbUser.uid, 'attachments', weaponId), dataToSave).catch(console.error);
    }
  };

  // Find custom attachments stored in Firestore for this specific weapon and slot
  const weaponCustoms = customAttachments.filter(
    (a) => a.weaponId === weaponId && a.slot === activeSlot
  );

  // Combine standard static attachments with custom database ones
  const activeAttachments = activeSlot 
    ? [
        ...(RON_ATTACHMENTS[activeSlot] || []).filter(a => !deletedBaseAttachmentIds.includes(a.id)),
        ...weaponCustoms
      ]
    : [];

  const isSuperadmin = canEdit;

  return (
    <GlassCard className="p-6 md:p-8 bg-black/40 border-white/10">
      <h3 className="text-white/40 font-black uppercase text-[10px] tracking-widest mb-6 border-b border-white/10 pb-4 font-sans justify-between flex items-center">
        <span>Gunsmith // Attachments</span>
        {isSuperadmin && (
          <span className="text-[9px] bg-red-500/10 border border-red-500/30 text-red-500 font-mono px-2 py-0.5 rounded tracking-normal uppercase font-bold">
            Superadmin Mode
          </span>
        )}
      </h3>

      <div className="flex flex-col md:flex-row gap-6 font-sans">
        <div className="w-full md:w-1/3 space-y-2">
          {slots.map(s => {
            const isActive = activeSlot === s.id;
            const isMulti = s.id === 'Overbarrel';
            const equippedItems = getEquippedItemForSlot(s.id);
            const hasAttachment = isMulti ? (equippedItems && equippedItems.length > 0) : !!equippedItems;

            let displayText = 'No Attachment';
            if (hasAttachment) {
              displayText = isMulti ? equippedItems.map(a => a.name).join(' + ') : equippedItems.name;
            }

            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveSlot(isActive ? null : s.id)}
                className={`w-full flex items-center justify-between p-3 md:p-4 rounded-xl border transition-all ${isActive ? 'bg-red-600/10 border-red-500/30' : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/20'}`}
              >
                <div className="flex items-center gap-3 overflow-hidden w-full pr-2">
                  <s.icon size={16} className={`shrink-0 ${isActive ? 'text-red-500' : (hasAttachment ? 'text-white' : 'text-white/40')}`} />
                  <div className="text-left overflow-hidden flex-1">
                    <p className="text-[10px] font-black uppercase tracking-widest text-white/40 font-sans">{s.label}</p>
                    <p className={`text-xs md:text-sm font-bold uppercase tracking-tight truncate font-sans ${hasAttachment ? 'text-white' : 'text-white/20'}`}>
                      {displayText}
                    </p>
                  </div>
                </div>
                <ChevronRight size={16} className={`shrink-0 transition-transform duration-300 ${isActive ? 'rotate-90 text-red-500' : 'text-white/20'}`} />
              </button>
            );
          })}
        </div>

        <div className="w-full md:w-2/3">
          <AnimatePresence mode="wait">
            {activeSlot ? (
              <motion.div
                key={activeSlot}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-3"
              >
                <button
                  type="button"
                  onClick={() => handleEquip(activeSlot, null)}
                  className={`p-4 rounded-xl border text-left flex flex-col gap-1 transition-all font-sans ${(activeSlot === 'Overbarrel' ? (!getEquippedItemForSlot(activeSlot) || getEquippedItemForSlot(activeSlot).length === 0) : !getEquippedItemForSlot(activeSlot))
                      ? 'bg-white/10 border-white/30'
                      : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/20'
                    }`}
                >
                  <span className="font-bold text-sm text-white uppercase">No Attachment</span>
                  <span className="text-xs text-white/40">Standardkonfiguration</span>
                </button>

                {activeAttachments.map(att => {
                  const isMulti = activeSlot === 'Overbarrel';
                  const equippedItemForThisSlot = getEquippedItemForSlot(activeSlot);
                  const isEquipped = isMulti
                    ? (equippedItemForThisSlot || []).some(a => a.id === att.id)
                    : equippedItemForThisSlot?.id === att.id;
                  
                  const isCustom = typeof att.id === 'string' && att.id.startsWith('custom_att_');

                  return (
                    <button
                      key={att.id}
                      type="button"
                      onClick={() => handleEquip(activeSlot, att)}
                      className={`p-4 rounded-xl border text-left flex flex-col gap-2 transition-all group relative ${isEquipped ? 'bg-red-600/20 border-red-500/50' : 'bg-[#060606]/90 border-white/5 hover:bg-white/5 hover:border-white/15'}`}
                    >
                      <div className="flex items-start gap-3 w-full">
                        {att.image && (
                          <div className="w-16 h-16 shrink-0 bg-white/5 rounded-lg border border-white/10 p-1 flex items-center justify-center overflow-hidden">
                            <Img src={att.image} alt={att.name} className="max-w-full max-h-full object-contain" style={{ filter: 'drop-shadow(0px 4px 6px rgba(0,0,0,0.5))' }} />
                          </div>
                        )}
                        <div className="flex flex-col gap-1 w-full overflow-hidden flex-1 h-full min-h-[4rem] justify-between">
                          <div className="flex justify-between items-start">
                            <span className="font-bold text-sm text-white uppercase truncate block flex-1 pr-1 font-sans">{att.name}</span>
                            {isEquipped && <CheckSquare size={14} className="text-red-500 shrink-0 ml-1" />}
                          </div>

                          {/* Superadmin controls inside cards */}
                          {isSuperadmin && (
                            <div className="flex gap-1.5 mt-2 font-sans" onClick={(e) => e.stopPropagation()}>
                              {isCustom ? (
                                <>
                                  <button
                                    type="button"
                                    onClick={() => onEditAttachment(att)}
                                    className="flex items-center gap-1 px-2 py-1 bg-white/10 hover:bg-white/20 text-[9px] uppercase font-bold text-white rounded-lg transition-colors border border-white/10 shrink-0 select-none"
                                  >
                                    <Edit size={10} />
                                    Edit
                                  </button>
                                </>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => handleDeleteBaseAttachment(att.id, att.name)}
                                  className="flex items-center gap-1 px-2 py-1 bg-red-600/20 hover:bg-red-600/40 text-[9px] uppercase font-bold text-red-400 rounded-lg transition-colors border border-red-500/20 shrink-0 select-none animate-none"
                                >
                                  <Trash2 size={10} />
                                  Remove
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </button>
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
                <p className="text-white/40 font-mono text-[10px] uppercase tracking-[0.2em]">Select a slot to modify</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </GlassCard>
  );
};
