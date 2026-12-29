import { getFloorLabel } from '../lib/floorNames';
import React, { useState, useMemo } from 'react';
import {
  Search, Filter, Trash2, Edit3, Plus, Shield, User,
  AlertTriangle, CheckSquare, Square, X, RefreshCw, Sparkles,
  FileText, ShieldAlert, CheckCircle, Skull, MapPin, Eye, Layers
} from 'lucide-react';
import { showTacticalToast } from './TacticalGlobalToast';
export interface PersonOfInterest {
  name: string;
  image?: string;
  sex?: string;
  height?: string;
  weight?: string;
  build?: string;
  dob?: string;
  desc?: string;
  isGroup?: boolean;
  groupSize?: string;
  groupClassification?: string;
  groupState?: string;
  threatLevel?: string;
  status?: string;
  affiliation?: string;
  notes?: string;
  floor?: number;
  floorId?: string | number;
  floorName?: string;
  x?: number;
  y?: number;
  [key: string]: any;
}
import { logSuperadminAction } from '../lib/activityLog';
import { useLanguage, getLocalizedPoiDesc } from '../lib/i18n';

export interface MapWithPoi {
  id: string;
  name: string;
  blueprints?: Array<{ name: string; url?: string; [key: string]: any }>;
  poi?: {
    civilians?: PersonOfInterest[];
    suspects?: PersonOfInterest[];
  };
}

interface POIManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  maps: MapWithPoi[];
  onUpdateMapPoi: (mapId: string, updatedPoi: { civilians: PersonOfInterest[]; suspects: PersonOfInterest[] }) => void;
  isSuperadmin?: boolean;
}

interface FlattenedPoiItem {
  id: string; // Unique temporary or real id
  originalIdx: number;
  mapId: string;
  mapName: string;
  type: 'suspect' | 'civilian';
  poi: PersonOfInterest;
}

export const POIManagerModal: React.FC<POIManagerModalProps> = ({
  isOpen,
  onClose,
  maps,
  onUpdateMapPoi,
  isSuperadmin = true,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMapFilter, setSelectedMapFilter] = useState<string>('all');
  const [selectedTypeFilter, setSelectedTypeFilter] = useState<'all' | 'suspect' | 'civilian' | 'group'>('all');
  const [selectedThreatFilter, setSelectedThreatFilter] = useState<string>('all');
  const [selectedFloorFilter, setSelectedFloorFilter] = useState<string>('all');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Editing state
  const [editingItem, setEditingItem] = useState<FlattenedPoiItem | null>(null);
  const [editName, setEditName] = useState('');
  const [editFloor, setEditFloor] = useState<number>(0);
  const [editSex, setEditSex] = useState('Male');
  const [editThreat, setEditThreat] = useState<'low' | 'medium' | 'high' | 'extreme'>('medium');
  const [editHeight, setEditHeight] = useState('');
  const [editWeight, setEditWeight] = useState('');
  const [editBuild, setEditBuild] = useState('');
  const { language, t } = useLanguage();
  const [editDob, setEditDob] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [editDescEn, setEditDescEn] = useState('');
  const [editDescDe, setEditDescDe] = useState('');
  const [editGroupClassification, setEditGroupClassification] = useState('');
  const [editGroupSize, setEditGroupSize] = useState('');

  // Confirmation dialog state
  const [confirmDeleteState, setConfirmDeleteState] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    action: () => void;
  } | null>(null);

  // Success/Notification Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Flatten all POIs across all maps for searching and bulk management
  const allFlattenedPois: FlattenedPoiItem[] = useMemo(() => {
    const list: FlattenedPoiItem[] = [];

    maps.forEach((m) => {
      const civilians = m.poi?.civilians || [];
      const suspects = m.poi?.suspects || [];

      civilians.forEach((c, idx) => {
        const uid = `${m.id}-civ-${idx}-${c.id || c.name || 'unnamed'}`;
        list.push({
          id: uid,
          originalIdx: idx,
          mapId: m.id,
          mapName: m.name,
          type: 'civilian',
          poi: c,
        });
      });

      suspects.forEach((s, idx) => {
        const uid = `${m.id}-sus-${idx}-${s.id || s.name || 'unnamed'}`;
        list.push({
          id: uid,
          originalIdx: idx,
          mapId: m.id,
          mapName: m.name,
          type: 'suspect',
          poi: s,
        });
      });
    });

    return list;
  }, [maps]);

  // Filtered POIs list
  const filteredPois = useMemo(() => {
    return allFlattenedPois.filter((item) => {
      // Map filter
      if (selectedMapFilter !== 'all' && item.mapId !== selectedMapFilter) {
        return false;
      }

      // Type filter
      if (selectedTypeFilter === 'suspect' && item.type !== 'suspect') return false;
      if (selectedTypeFilter === 'civilian' && item.type !== 'civilian') return false;
      if (selectedTypeFilter === 'group' && !item.poi.isGroup) return false;

      // Threat filter
      if (selectedThreatFilter !== 'all') {
        const itemThreat = item.poi.threatLevel || (item.type === 'civilian' ? 'low' : 'high');
        if (itemThreat !== selectedThreatFilter) return false;
      }

      // Floor filter
      if (selectedFloorFilter !== 'all') {
        const itemFloor = (item.poi.floor ?? (item.poi.floorId !== undefined ? Number(item.poi.floorId) : 0)).toString();
        if (itemFloor !== selectedFloorFilter) return false;
      }

      // Search query filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const nameMatch = item.poi.name?.toLowerCase().includes(q);
        const descMatch = item.poi.desc?.toLowerCase().includes(q);
        const mapMatch = item.mapName?.toLowerCase().includes(q);
        const groupMatch = item.poi.groupClassification?.toLowerCase().includes(q);
        const dobMatch = item.poi.dob?.toLowerCase().includes(q);
        const buildMatch = item.poi.build?.toLowerCase().includes(q);

        if (!nameMatch && !descMatch && !mapMatch && !groupMatch && !dobMatch && !buildMatch) {
          return false;
        }
      }

      return true;
    });
  }, [allFlattenedPois, selectedMapFilter, selectedTypeFilter, selectedThreatFilter, selectedFloorFilter, searchQuery]);

  if (!isOpen) return null;

  // Toggle selection
  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === filteredPois.length && filteredPois.length > 0) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredPois.map((p) => p.id));
    }
  };

  // Delete single POI
  const handleDeleteSingle = (item: FlattenedPoiItem) => {
    setConfirmDeleteState({
      isOpen: true,
      title: 'DELETE PERSON DOSSIER',
      message: `Are you sure you want to remove "${item.poi.name}" (${item.type === 'suspect' ? 'Suspect' : 'Civilian'}) from map "${item.mapName}"?`,
      action: () => {
        const targetMap = maps.find((m) => m.id === item.mapId);
        if (!targetMap) return;

        const currentCivs = targetMap.poi?.civilians || [];
        const currentSuspects = targetMap.poi?.suspects || [];

        const updatedCivs =
          item.type === 'civilian'
            ? currentCivs.filter((_, idx) => idx !== item.originalIdx)
            : currentCivs;
        const updatedSuspects =
          item.type === 'suspect'
            ? currentSuspects.filter((_, idx) => idx !== item.originalIdx)
            : currentSuspects;

        onUpdateMapPoi(item.mapId, { civilians: updatedCivs, suspects: updatedSuspects });

        logSuperadminAction(
          'POI_DELETED',
          item.poi.name,
          `POI '${item.poi.name}' (${item.type}) purged from map '${item.mapName}'.`,
          'poi_management'
        );

        triggerToast(`"${item.poi.name}" successfully purged from database.`);
        setSelectedIds((prev) => prev.filter((id) => id !== item.id));
      },
    });
  };

  // Delete batch selected POIs
  const handleDeleteBatch = () => {
    if (selectedIds.length === 0) return;

    const itemsToDelete = allFlattenedPois.filter((p) => selectedIds.includes(p.id));

    setConfirmDeleteState({
      isOpen: true,
      title: 'PURGE MULTIPLE POI DOSSIERS',
      message: `Are you sure you want to irrevocably delete ${selectedIds.length} selected dossiers from mission maps?`,
      action: () => {
        // Group items to delete by mapId
        const byMap: Record<string, FlattenedPoiItem[]> = {};
        itemsToDelete.forEach((item) => {
          if (!byMap[item.mapId]) byMap[item.mapId] = [];
          byMap[item.mapId].push(item);
        });

        Object.entries(byMap).forEach(([mapId, items]) => {
          const targetMap = maps.find((m) => m.id === mapId);
          if (!targetMap) return;

          let currentCivs = [...(targetMap.poi?.civilians || [])];
          let currentSuspects = [...(targetMap.poi?.suspects || [])];

          // Filter out deleted indices
          const civIndicesToRemove = new Set(
            items.filter((i) => i.type === 'civilian').map((i) => i.originalIdx)
          );
          const susIndicesToRemove = new Set(
            items.filter((i) => i.type === 'suspect').map((i) => i.originalIdx)
          );

          currentCivs = currentCivs.filter((_, idx) => !civIndicesToRemove.has(idx));
          currentSuspects = currentSuspects.filter((_, idx) => !susIndicesToRemove.has(idx));

          onUpdateMapPoi(mapId, { civilians: currentCivs, suspects: currentSuspects });
        });

        logSuperadminAction(
          'POI_BATCH_DELETED',
          `${selectedIds.length} entries`,
          `Superadmin purged ${selectedIds.length} POI dossiers in batch.`,
          'poi_management'
        );

        triggerToast(`${selectedIds.length} POI dossiers deleted successfully.`);
        setSelectedIds([]);
      },
    });
  };

  // Open Edit Modal
  const handleStartEdit = (item: FlattenedPoiItem) => {
    setEditingItem(item);
    setEditName(item.poi.name || '');
    setEditFloor(item.poi.floor ?? (item.poi.floorId !== undefined ? Number(item.poi.floorId) : 0));
    setEditSex(item.poi.sex || 'Male');
    setEditThreat(item.poi.threatLevel || (item.type === 'civilian' ? 'low' : 'high'));
    setEditHeight(item.poi.height || '180 cm');
    setEditWeight(item.poi.weight || '80 kg');
    setEditBuild(item.poi.build || 'Normal');
    setEditDob(item.poi.dob || '15/06/1990');
    setEditDesc(item.poi.desc || '');
    setEditDescEn(item.poi.desc_en || item.poi.desc || '');
    setEditDescDe(item.poi.desc_de || '');
    setEditGroupClassification(item.poi.groupClassification || '');
    setEditGroupSize(item.poi.groupSize || '');
  };

  // Save Edit
  const handleSaveEdit = () => {
    if (!editingItem) return;
    if (!editName.trim()) {
      showTacticalToast('Please provide a name.', 'warning');
      return;
    }

    const targetMap = maps.find((m) => m.id === editingItem.mapId);
    if (!targetMap) return;

    const currentCivs = [...(targetMap.poi?.civilians || [])];
    const currentSuspects = [...(targetMap.poi?.suspects || [])];

    const finalDesc = editDescEn.trim() || editDescDe.trim() || editDesc.trim();
    const chosenBp = targetMap.blueprints?.[editFloor];
    const finalFloorName = chosenBp?.name || `Floor ${editFloor + 1}`;
    const finalFloorId = chosenBp?.id ?? editFloor;

    const updatedPoiObj: PersonOfInterest = {
      ...editingItem.poi,
      name: editName.trim(),
      floor: editFloor,
      floorId: finalFloorId,
      floorName: finalFloorName,
      sex: editSex,
      threatLevel: editThreat,
      height: editHeight,
      weight: editWeight,
      build: editBuild,
      dob: editDob,
      desc: finalDesc,
      desc_en: editDescEn.trim() || editDesc.trim(),
      desc_de: editDescDe.trim(),
      groupClassification: editGroupClassification,
      groupSize: editGroupSize,
    };

    if (editingItem.type === 'civilian') {
      currentCivs[editingItem.originalIdx] = updatedPoiObj;
    } else {
      currentSuspects[editingItem.originalIdx] = updatedPoiObj;
    }

    onUpdateMapPoi(editingItem.mapId, { civilians: currentCivs, suspects: currentSuspects });

    logSuperadminAction(
      'POI_EDITED',
      editName.trim(),
      `POI '${editName.trim()}' updated on map '${editingItem.mapName}' (Floor ${editFloor}: ${finalFloorName}).`,
      'poi_management'
    );

    triggerToast(`POI "${editName.trim()}" updated and tagged to ${finalFloorName}.`);
    setEditingItem(null);
  };

  // Batch assign floor to selected POIs
  const handleBatchAssignFloor = (targetFloorNum: number) => {
    if (selectedIds.length === 0) return;
    const itemsToUpdate = allFlattenedPois.filter((p) => selectedIds.includes(p.id));

    const byMap: Record<string, FlattenedPoiItem[]> = {};
    itemsToUpdate.forEach((item) => {
      if (!byMap[item.mapId]) byMap[item.mapId] = [];
      byMap[item.mapId].push(item);
    });

    Object.entries(byMap).forEach(([mapId, items]) => {
      const targetMap = maps.find((m) => m.id === mapId);
      if (!targetMap) return;

      const currentCivs = [...(targetMap.poi?.civilians || [])];
      const currentSuspects = [...(targetMap.poi?.suspects || [])];
      const chosenBp = targetMap.blueprints?.[targetFloorNum];
      const fName = chosenBp?.name || `Floor ${targetFloorNum + 1}`;
      const fId = chosenBp?.id ?? targetFloorNum;

      items.forEach((item) => {
        const updatedPoi: PersonOfInterest = {
          ...item.poi,
          floor: targetFloorNum,
          floorId: fId,
          floorName: fName,
        };
        if (item.type === 'civilian') {
          if (currentCivs[item.originalIdx]) currentCivs[item.originalIdx] = updatedPoi;
        } else {
          if (currentSuspects[item.originalIdx]) currentSuspects[item.originalIdx] = updatedPoi;
        }
      });

      onUpdateMapPoi(mapId, { civilians: currentCivs, suspects: currentSuspects });
    });

    triggerToast(`Tagged ${selectedIds.length} POIs to Floor ${targetFloorNum + 1}.`);
  };

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-3 md:p-6 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#0b0f19] border border-blue-500/30 rounded-3xl w-full max-w-6xl max-h-[92vh] flex flex-col shadow-[0_0_60px_rgba(0,0,0,0.9)] overflow-hidden text-left relative">
        {/* HEADER BAR */}
        <div className="flex items-center justify-between p-5 border-b border-white/10 bg-white/[0.02]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600/10 border border-blue-500/30 rounded-2xl flex items-center justify-center text-blue-400 font-black">
              <ShieldAlert size={20} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg md:text-xl font-black uppercase italic tracking-wider text-white">
                  Personnel & POI Management
                </h2>
                <span className="text-[9px] bg-red-500/10 border border-red-500/30 text-red-400 font-mono font-bold px-2 py-0.5 rounded uppercase">
                  Superadmin
                </span>
              </div>
              <p className="text-[10px] text-white/50 font-mono uppercase mt-0.5">
                Inspect, Search, Filter & Purge Tactical Dossiers
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 text-white/60 hover:text-white rounded-xl transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* CONTROLS & FILTER BAR */}
        <div className="p-4 bg-black/40 border-b border-white/5 space-y-3">
          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            {/* Search Input */}
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="Search person, group, DOB, attribute or map..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/5 border border-white/15 hover:border-white/25 focus:border-blue-500 rounded-xl py-2.5 pl-9 pr-4 text-xs text-white outline-none font-mono transition-all"
              />
              <Search size={14} className="absolute left-3 top-3 text-white/40" />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-2.5 text-xs text-white/40 hover:text-white"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Batch Actions */}
            {selectedIds.length > 0 && (
              <div className="flex items-center gap-2 flex-wrap">
                <div className="flex items-center gap-1.5 bg-blue-950/40 border border-blue-500/30 px-2 py-1 rounded-xl">
                  <Layers size={13} className="text-blue-400" />
                  <span className="text-[10px] font-mono text-blue-300 font-bold uppercase">Assign Floor:</span>
                  <select
                    onChange={(e) => {
                      if (e.target.value !== '') {
                        handleBatchAssignFloor(Number(e.target.value));
                        e.target.value = '';
                      }
                    }}
                    defaultValue=""
                    className="bg-black border border-blue-500/40 rounded-lg px-2 py-1 text-[10px] text-white outline-none cursor-pointer font-mono"
                  >
                    <option value="" disabled>Select Level...</option>
                    <option value="0">Level 1 (Ground Floor)</option>
                    <option value="1">Level 2 (Floor 2 / Roof)</option>
                    <option value="2">Level 3 (Floor 3)</option>
                    <option value="3">Level 4 (Floor 4)</option>
                  </select>
                </div>
                <button
                  onClick={handleDeleteBatch}
                  className="px-3 py-1.5 bg-red-600 hover:bg-red-500 text-white rounded-xl text-xs font-mono font-black uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 shadow-[0_0_20px_rgba(239,68,68,0.3)]"
                >
                  <Trash2 size={13} />
                  <span>Delete Selected ({selectedIds.length})</span>
                </button>
              </div>
            )}
          </div>

          {/* Filter Dropdowns / Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
            {/* Filter by Type */}
            <div className="flex bg-white/5 border border-white/10 rounded-xl p-1 gap-1">
              {[
                { id: 'all', label: 'All Types' },
                { id: 'suspect', label: 'Suspects' },
                { id: 'civilian', label: 'Civilians' },
                { id: 'group', label: 'Groups' },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setSelectedTypeFilter(t.id as any)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold uppercase transition-all ${
                    selectedTypeFilter === t.id
                      ? 'bg-blue-600 text-white shadow-inner'
                      : 'text-white/50 hover:text-white'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Filter by Threat Level */}
            <select
              value={selectedThreatFilter}
              onChange={(e) => setSelectedThreatFilter(e.target.value)}
              className="bg-[#111] border border-white/15 rounded-xl px-3 py-1.5 text-[10px] font-mono uppercase text-white outline-none cursor-pointer focus:border-blue-500"
            >
              <option value="all">All Threat Levels</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="extreme">Extreme (Critical)</option>
            </select>

            {/* Filter by Floor Level */}
            <select
              value={selectedFloorFilter}
              onChange={(e) => setSelectedFloorFilter(e.target.value)}
              className="bg-[#111] border border-white/15 rounded-xl px-3 py-1.5 text-[10px] font-mono uppercase text-white outline-none cursor-pointer focus:border-blue-500 flex items-center gap-1"
            >
              <option value="all">All Floor Levels</option>
              <option value="0">Floor 1 / Ground Floor</option>
              <option value="1">Floor 2 / Roof / Level 2</option>
              <option value="2">Floor 3 / Level 3</option>
              <option value="3">Floor 4 / Level 4</option>
            </select>

            {/* Filter by Map */}
            <select
              value={selectedMapFilter}
              onChange={(e) => setSelectedMapFilter(e.target.value)}
              className="bg-[#111] border border-white/15 rounded-xl px-3 py-1.5 text-[10px] font-mono uppercase text-white outline-none cursor-pointer focus:border-blue-500 max-w-[200px] truncate"
            >
              <option value="all">All Tactical Maps ({maps.length})</option>
              {maps.map((m, mIdx) => (
                <option key={`map-opt-${m.id || 'map'}-${mIdx}`} value={m.id}>
                  {m.name}
                </option>
              ))}
            </select>

            {/* Result counter */}
            <div className="ml-auto text-[10px] font-mono text-white/50 uppercase">
              Found: <strong className="text-white">{filteredPois.length}</strong> / Total:{' '}
              {allFlattenedPois.length}
            </div>
          </div>
        </div>

        {/* POI LIST TABLE */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {filteredPois.length > 0 ? (
            <div className="border border-white/10 rounded-2xl overflow-hidden bg-black/40">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-white/5 border-b border-white/10 text-[9px] font-mono uppercase tracking-widest text-white/50">
                    <th className="p-3 w-10 text-center">
                      <button onClick={toggleSelectAll} className="hover:text-white">
                        {selectedIds.length === filteredPois.length && filteredPois.length > 0 ? (
                          <CheckSquare size={14} className="text-blue-400" />
                        ) : (
                          <Square size={14} />
                        )}
                      </button>
                    </th>
                    <th className="p-3">Person / Collective</th>
                    <th className="p-3">Classification</th>
                    <th className="p-3">Threat Level</th>
                    <th className="p-3">Floor / Level</th>
                    <th className="p-3">Tactical Map</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-xs">
                  {filteredPois.map((item, itemIdx) => {
                    const isSelected = selectedIds.includes(item.id);
                    const isSuspect = item.type === 'suspect';

                    return (
                      <tr
                        key={`poi-row-${item.id || item.type}-${itemIdx}`}
                        className={`hover:bg-white/[0.03] transition-colors ${
                          isSelected ? 'bg-blue-600/10' : ''
                        }`}
                      >
                        {/* Checkbox */}
                        <td className="p-3 text-center">
                          <button onClick={() => toggleSelect(item.id)} className="text-white/40 hover:text-white">
                            {isSelected ? <CheckSquare size={14} className="text-blue-400" /> : <Square size={14} />}
                          </button>
                        </td>

                        {/* Name & Desc */}
                        <td className="p-3">
                          <div className="font-bold text-white uppercase flex items-center gap-2">
                            <span>{item.poi.name}</span>
                            {item.poi.isGroup && (
                              <span className="text-[8px] bg-purple-500/20 text-purple-300 border border-purple-500/30 px-1.5 py-0.5 rounded font-mono uppercase">
                                Group ({item.poi.groupSize || 'Collective'})
                              </span>
                            )}
                          </div>
                          {(item.poi.desc || item.poi.desc_en || item.poi.desc_de) && (
                            <p className="text-[10px] text-white/40 font-mono truncate max-w-xs mt-0.5">
                              {getLocalizedPoiDesc(item.poi, language)}
                            </p>
                          )}
                        </td>

                        {/* Type & Details */}
                        <td className="p-3 font-mono text-[10px]">
                          {isSuspect ? (
                            <span className="text-red-400 font-bold uppercase flex items-center gap-1">
                              <Skull size={11} /> Suspect
                            </span>
                          ) : (
                            <span className="text-emerald-400 font-bold uppercase flex items-center gap-1">
                              <User size={11} /> Civilian
                            </span>
                          )}
                          <div className="text-white/40 text-[9px] mt-0.5">
                            {item.poi.sex} | {item.poi.build || 'Normal'} | DOB: {item.poi.dob || 'N/A'}
                          </div>
                        </td>

                        {/* Threat level */}
                        <td className="p-3 font-mono text-[10px]">
                          {item.poi.threatLevel === 'extreme' && (
                            <span className="bg-red-500/20 text-red-400 border border-red-500/40 px-2 py-0.5 rounded font-bold uppercase">
                              EXTREME
                            </span>
                          )}
                          {item.poi.threatLevel === 'high' && (
                            <span className="bg-orange-500/20 text-orange-400 border border-orange-500/40 px-2 py-0.5 rounded font-bold uppercase">
                              HIGH
                            </span>
                          )}
                          {item.poi.threatLevel === 'medium' && (
                            <span className="bg-yellow-500/20 text-yellow-400 border border-yellow-500/40 px-2 py-0.5 rounded font-bold uppercase">
                              MEDIUM
                            </span>
                          )}
                          {(!item.poi.threatLevel || item.poi.threatLevel === 'low') && (
                            <span className="bg-green-500/20 text-green-400 border border-green-500/40 px-2 py-0.5 rounded font-bold uppercase">
                              LOW
                            </span>
                          )}
                        </td>

                        {/* Floor Level */}
                        <td className="p-3 font-mono text-[10px]">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-blue-500/10 border border-blue-500/30 text-blue-300 font-bold whitespace-nowrap">
                            <Layers size={10} className="text-blue-400" />
                            {item.poi.floorName || (item.poi.floor !== undefined ? `Floor ${item.poi.floor + 1}` : 'Level 1 (Ground)')}
                          </span>
                        </td>

                        {/* Map Name */}
                        <td className="p-3 font-mono text-[10px] text-white/70">
                          <div className="flex items-center gap-1 text-blue-400 font-bold">
                            <MapPin size={10} /> {item.mapName}
                          </div>
                        </td>

                        {/* Actions */}
                        <td className="p-3 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => handleStartEdit(item)}
                              className="p-1.5 bg-white/5 hover:bg-blue-600 hover:text-white border border-white/10 text-white/70 rounded-lg transition-all"
                              title="Edit Record"
                            >
                              <Edit3 size={13} />
                            </button>

                            <button
                              onClick={() => handleDeleteSingle(item)}
                              className="p-1.5 bg-red-500/10 hover:bg-red-600 hover:text-white border border-red-500/30 text-red-400 rounded-lg transition-all"
                              title="Delete Record"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-12 text-center text-white/30 font-mono space-y-2 bg-black/20 border border-white/5 rounded-2xl">
              <Search size={28} className="mx-auto text-white/20" />
              <p className="text-xs uppercase font-bold">No matching dossiers found</p>
              <p className="text-[10px]">Adjust your search query or filter options above.</p>
            </div>
          )}
        </div>

        {/* FOOTER BAR */}
        <div className="p-4 bg-white/[0.02] border-t border-white/10 flex items-center justify-between">
          <div className="text-[10px] font-mono text-white/40">
            Actions are automatically logged in the <strong className="text-white">Superadmin Activity Log</strong>.
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-mono uppercase font-bold transition-all"
          >
            Close
          </button>
        </div>

        {/* TOAST NOTIFICATION */}
        {toastMessage && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-[2500] bg-blue-600 text-white text-xs font-mono font-bold px-4 py-2 rounded-xl border border-blue-400 shadow-[0_0_30px_rgba(37,99,235,0.5)] flex items-center gap-2 animate-bounce">
            <Sparkles size={14} /> {toastMessage}
          </div>
        )}

        {/* EDIT POI MODAL OVERLAY */}
        {editingItem && (
          <div className="fixed inset-0 z-[2200] bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
            <div className="bg-[#111625] border border-blue-500/40 rounded-2xl max-w-lg w-full p-6 text-left space-y-4 shadow-2xl">
              <div className="flex justify-between items-center border-b border-white/10 pb-3">
                <h3 className="text-base font-black text-white uppercase italic flex items-center gap-2">
                  <Edit3 size={16} className="text-blue-400" /> Edit POI Dossier
                </h3>
                <button onClick={() => setEditingItem(null)} className="text-white/40 hover:text-white">
                  <X size={16} />
                </button>
              </div>

              <div className="space-y-3 text-xs font-mono">
                <div>
                  <label className="block text-[9px] text-white/50 uppercase mb-1">Name / Identifier</label>
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white outline-none focus:border-blue-500"
                  />
                </div>

                {/* Assigned Floor */}
                <div>
                  <label className="block text-[9px] text-white/50 uppercase mb-1 flex items-center gap-1">
                    <Layers size={10} className="text-blue-400" /> Assigned Floor Level (Floor ID)
                  </label>
                  <select
                    value={editFloor}
                    onChange={(e) => setEditFloor(Number(e.target.value))}
                    className="w-full bg-black border border-white/10 rounded-xl px-2.5 py-2 text-white outline-none focus:border-blue-500 font-mono text-xs cursor-pointer"
                  >
                    {(() => {
                      const targetMap = maps.find((m) => m.id === editingItem.mapId);
                      const bps = targetMap?.blueprints && targetMap.blueprints.length > 0 
                        ? targetMap.blueprints 
                        : [{ name: 'Ground Floor' }, { name: 'Upper Floor / Roof' }];
                      return bps.map((bp, idx) => (
                        <option key={`opt-bp-${bp.name || 'floor'}-${idx}`} value={idx}>
                          {targetMap?.blueprints?.length ? getFloorLabel(targetMap, idx) : bp.name || `Floor ${idx + 1}`}
                        </option>
                      ));
                    })()}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[9px] text-white/50 uppercase mb-1">Sex</label>
                    <select
                      value={editSex}
                      onChange={(e) => setEditSex(e.target.value)}
                      className="w-full bg-black border border-white/10 rounded-xl px-2 py-2 text-white outline-none"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Unknown">Unknown</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[9px] text-white/50 uppercase mb-1">Threat Level</label>
                    <select
                      value={editThreat}
                      onChange={(e) => setEditThreat(e.target.value as any)}
                      className="w-full bg-black border border-white/10 rounded-xl px-2 py-2 text-white outline-none"
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                      <option value="extreme">Extreme (Critical)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-[9px] text-white/50 uppercase mb-1">Height</label>
                    <input
                      type="text"
                      value={editHeight}
                      onChange={(e) => setEditHeight(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-2.5 py-1.5 text-white outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] text-white/50 uppercase mb-1">Weight</label>
                    <input
                      type="text"
                      value={editWeight}
                      onChange={(e) => setEditWeight(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-2.5 py-1.5 text-white outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] text-white/50 uppercase mb-1">Build</label>
                    <input
                      type="text"
                      value={editBuild}
                      onChange={(e) => setEditBuild(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-2.5 py-1.5 text-white outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[9px] text-white/50 uppercase mb-1">Date of Birth (DOB)</label>
                  <input
                    type="text"
                    value={editDob}
                    onChange={(e) => setEditDob(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-1.5 text-white outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[9px] text-white/50 uppercase flex items-center justify-between">
                    <span>Description / Dossier Notes (English)</span>
                    <span className="text-[8px] text-blue-400 font-bold bg-blue-500/10 border border-blue-500/30 px-1.5 py-0.2 rounded font-mono">EN</span>
                  </label>
                  <textarea
                    rows={2}
                    value={editDescEn}
                    onChange={(e) => { setEditDescEn(e.target.value); setEditDesc(e.target.value); }}
                    placeholder="Dossier intelligence, background in English..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-2.5 text-white outline-none resize-none focus:border-blue-500"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[9px] text-white/50 uppercase flex items-center justify-between">
                    <span>Description / Dossier Notes (German / Deutsch)</span>
                    <span className="text-[8px] text-yellow-400 font-bold bg-yellow-500/10 border border-yellow-500/30 px-1.5 py-0.2 rounded font-mono">DE</span>
                  </label>
                  <textarea
                    rows={2}
                    value={editDescDe}
                    onChange={(e) => setEditDescDe(e.target.value)}
                    placeholder="Hintergrundinformationen, Notizen auf Deutsch..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-2.5 text-white outline-none resize-none focus:border-yellow-500"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-mono uppercase"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveEdit}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-mono uppercase font-bold shadow-lg"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        )}

        {/* CONFIRMATION MODAL OVERLAY */}
        {confirmDeleteState && confirmDeleteState.isOpen && (
          <div className="fixed inset-0 z-[2300] bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
            <div className="bg-[#12080a] border border-red-500/40 rounded-3xl max-w-md w-full p-6 text-left shadow-[0_0_50px_rgba(239,68,68,0.2)]">
              <h3 className="text-lg font-black text-red-500 uppercase italic flex items-center gap-2 mb-2">
                <Skull size={18} /> {confirmDeleteState.title}
              </h3>
              <p className="text-xs text-white/80 font-mono leading-relaxed mb-6">
                {confirmDeleteState.message}
              </p>
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setConfirmDeleteState(null)}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-mono uppercase font-bold"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    confirmDeleteState.action();
                    setConfirmDeleteState(null);
                  }}
                  className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white rounded-xl text-xs font-mono uppercase font-bold shadow-[0_0_20px_rgba(239,68,68,0.4)]"
                >
                  Confirm Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
