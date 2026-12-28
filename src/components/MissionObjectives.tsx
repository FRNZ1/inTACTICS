import React, { useState, useEffect } from 'react';
import { splitCardLayout } from '../lib/cardLayout';
import { CheckSquare, Square, Plus, Edit2, Trash2, Check, X, Shield } from 'lucide-react';
import { auth } from '../lib/firebase';
import { useLanguage, getLocalizedText } from '../lib/i18n';

const GlassCard = ({ children, className = '' }) => (
  <div
    className={`relative group bg-[#0a0a0a]/60 backdrop-blur-md border-t border-l border-white/10 border-b-transparent border-r-transparent shadow-[0_8px_32px_rgba(0,0,0,0.7)] rounded-[1.5rem] md:rounded-[2rem] transition-all duration-300 overflow-hidden ${splitCardLayout(className).outer}`}
  >
    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-20 pointer-events-none" />
    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none opacity-30" />
    <div className={`relative z-10 h-full ${splitCardLayout(className).inner}`}>{children}</div>
  </div>
);

export const MissionObjectives = ({ 
  mapId, 
  objectives = [], 
  userObjectives, 
  setUserObjectives, 
  dbUser, 
  db, 
  setDoc, 
  doc, 
  appId, 
  isSuperadmin = false, 
  onUpdateObjectives 
}) => {
  const { language } = useLanguage();
  const [checkedItems, setCheckedItems] = useState<number[]>([]);
  const [editingIdx, setEditingIdx] = useState<number | null>(null);
  const [editingText, setEditingText] = useState<string>('');
  const [newObjectiveText, setNewObjectiveText] = useState<string>('');
  const [isAdding, setIsAdding] = useState<boolean>(false);
  const [deleteConfirmIdx, setDeleteConfirmIdx] = useState<number | null>(null);

  const effectiveIsSuperadmin = isSuperadmin;


  useEffect(() => {
    if (userObjectives && userObjectives[mapId]) {
      setCheckedItems(userObjectives[mapId].checked || []);
    }
  }, [userObjectives, mapId]);

  const toggleObj = (idx) => {
    if (effectiveIsSuperadmin && editingIdx !== null) return; // Prevent toggle during edit
    const newChecked = checkedItems.includes(idx) ? checkedItems.filter(i => i !== idx) : [...checkedItems, idx];
    setCheckedItems(newChecked);

    if (setUserObjectives) {
      setUserObjectives(prev => ({
        ...prev,
        [mapId]: { ...prev[mapId], checked: newChecked }
      }));
    }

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
      setDoc(doc(db, 'artifacts', appId, 'users', dbUser.uid, 'mapObjectives', mapId), { checked: newChecked }).catch(console.error);
    }
  };

  const handleStartEdit = (idx, text, e) => {
    e.stopPropagation();
    if (!effectiveIsSuperadmin) return;
    setEditingIdx(idx);
    setEditingText(text);
  };

  const handleSaveEdit = (idx, e) => {
    e.stopPropagation();
    if (!effectiveIsSuperadmin) return;
    if (!editingText.trim()) return;
    const updated = [...objectives];
    updated[idx] = editingText;
    if (onUpdateObjectives) {
      onUpdateObjectives(updated);
    }
    setEditingIdx(null);
  };

  const handleDelete = (idx, e) => {
    e.stopPropagation();
    if (!effectiveIsSuperadmin) return;
    if (deleteConfirmIdx === idx) {
      const updated = objectives.filter((_, i) => i !== idx);
      if (onUpdateObjectives) {
        onUpdateObjectives(updated);
      }
      setDeleteConfirmIdx(null);
    } else {
      setDeleteConfirmIdx(idx);
    }
  };

  const handleAddObjective = () => {
    if (!effectiveIsSuperadmin) return;
    if (!newObjectiveText.trim()) return;
    const updated = [...objectives, newObjectiveText.trim()];
    if (onUpdateObjectives) {
      onUpdateObjectives(updated);
    }
    setNewObjectiveText('');
    setIsAdding(false);
  };

  if ((!objectives || objectives.length === 0) && !effectiveIsSuperadmin) return null;

  return (
    <GlassCard className="p-6 md:p-10 bg-black/40 border-white/5">
      <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-4">
        <h3 className="text-white/40 font-black uppercase text-[10px] tracking-widest">
          {language === 'de' ? 'Einsatzziele (verbessern die Wertung)' : 'Mission Objectives (Increases Rating)'}
        </h3>
        {effectiveIsSuperadmin ? (
          <button
            onClick={() => setIsAdding(!isAdding)}
            className="flex items-center gap-1.5 px-3 py-1 bg-[#e31e24]/20 hover:bg-[#e31e24]/40 border border-[#e31e24]/40 rounded-full text-[9px] font-mono font-bold text-white uppercase transition-all"
          >
            <Plus size={12} />
            <span>Add Objective</span>
          </button>
        ) : (
          <span className="text-[10px] font-mono text-white/30 flex items-center gap-1">
            <Shield size={11} className="text-white/20" />
            Read-Only
          </span>
        )}
      </div>

      {effectiveIsSuperadmin && isAdding && (
        <div className="mb-4 p-3 bg-white/5 border border-white/10 rounded-xl flex gap-2">
          <input
            type="text"
            value={newObjectiveText}
            onChange={(e) => setNewObjectiveText(e.target.value)}
            placeholder="Enter new mission objective..."
            className="flex-1 bg-black/40 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#e31e24]"
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleAddObjective();
              if (e.key === 'Escape') setIsAdding(false);
            }}
          />
          <button
            onClick={handleAddObjective}
            className="p-1.5 bg-green-600/30 border border-green-500/40 text-green-400 rounded-lg hover:bg-green-600 hover:text-white transition-colors"
          >
            <Check size={14} />
          </button>
          <button
            onClick={() => setIsAdding(false)}
            className="p-1.5 bg-white/5 border border-white/10 text-white/60 rounded-lg hover:bg-white/15"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {(!objectives || objectives.length === 0) ? (
        <p className="text-white/20 text-xs italic">No mission objectives recorded. Click "Add Objective" to declare one.</p>
      ) : (
        <ul className="space-y-4">
          {objectives.map((obj, i) => {
            const isChecked = checkedItems.includes(i);
            const isEditing = editingIdx === i;

            return (
              <li
                key={i}
                onClick={() => toggleObj(i)}
                className={`flex items-start justify-between gap-3 p-2 rounded-lg hover:bg-white/5 transition-all duration-300 ${isChecked ? 'opacity-50' : 'opacity-100'}`}
              >
                <div className="flex items-start gap-3 flex-1">
                  <div className="mt-0.5 shrink-0 text-white/40 group-hover:text-blue-400 transition-colors">
                    {isChecked ? <CheckSquare size={18} className="text-green-500" /> : <Square size={18} />}
                  </div>

                  {isEditing ? (
                    <input
                      type="text"
                      value={editingText}
                      onChange={(e) => setEditingText(e.target.value)}
                      onClick={(e) => e.stopPropagation()}
                      className="flex-1 bg-black border border-white/20 rounded px-2 py-0.5 text-sm text-white focus:outline-none focus:border-red-500"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleSaveEdit(i, e);
                        if (e.key === 'Escape') setEditingIdx(null);
                      }}
                      autoFocus
                    />
                  ) : (
                    <span className={`font-medium text-sm md:text-base transition-all duration-300 ${isChecked ? 'text-gray-500 line-through' : 'text-white'}`}>
                      {getLocalizedText(obj, language)}
                    </span>
                  )}
                </div>

                {effectiveIsSuperadmin && (
                  <div className="flex items-center gap-1.5 shrink-0">
                    {isEditing ? (
                      <>
                        <button
                          onClick={(e) => handleSaveEdit(i, e)}
                          className="p-1 bg-green-500/20 border border-green-500/40 rounded text-green-400 hover:bg-green-500 hover:text-white transition-all"
                          title="Save"
                        >
                          <Check size={12} />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setEditingIdx(null);
                          }}
                          className="p-1 bg-white/5 border border-white/10 rounded text-white/60 hover:bg-white/20"
                          title="Cancel"
                        >
                          <X size={12} />
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={(e) => handleStartEdit(i, obj, e)}
                          className="p-1 bg-white/5 border border-white/10 rounded text-white/40 hover:text-white hover:border-white/30 transition-all"
                          title="Edit"
                        >
                          <Edit2 size={12} />
                        </button>
                        {deleteConfirmIdx === i ? (
                          <div className="flex items-center gap-1.5" onClick={e => e.stopPropagation()}>
                            <button
                              onClick={(e) => handleDelete(i, e)}
                              className="px-2 py-1 bg-red-600 hover:bg-red-500 text-white rounded text-[10px] font-black uppercase tracking-wider transition-all"
                              title="Confirm"
                            >
                              Sure?
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setDeleteConfirmIdx(null);
                              }}
                              className="p-1 bg-white/5 border border-white/10 rounded text-white/50 hover:text-white"
                              title="Cancel"
                            >
                              <X size={10} />
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={(e) => handleDelete(i, e)}
                            className="p-1 bg-red-950/40 border border-red-500/30 rounded text-red-400 hover:bg-red-650 hover:text-white transition-all"
                            title="Delete"
                          >
                            <Trash2 size={12} />
                          </button>
                        )}
                      </>
                    )}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </GlassCard>
  );
};
