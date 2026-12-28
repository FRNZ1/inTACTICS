import { Img } from './Img';
import React, { useState } from 'react';
import { Plus, Trash2, Edit2, X, Check, Upload, User, Skull, Sparkles, RefreshCw, Eye, Filter, Languages, Layers } from 'lucide-react';
import { useLanguage, getLocalizedPoiDesc, getLocalizedPoiState } from '../lib/i18n';
import { logSuperadminAction } from '../lib/activityLog';

const POI_PRESETS = [
  {
    label: "Andre Williams (Suspect)",
    type: "suspect",
    name: "Andre Williams",
    image: "https://static.wikia.nocookie.net/ready-or-not/images/a/a4/Andre_Williams.png/revision/latest/scale-to-width-down/350?cb=20241012142502",
    sex: "Male",
    height: "190 cm",
    weight: "75 kg",
    build: "Slim",
    dob: "20/05/2005",
    desc: "High school senior. Primary suspect in armed robbery spree. Aggressive and flight risk."
  },
  {
    label: "Amos Voll (Suspect)",
    type: "suspect",
    name: "Amos Voll",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300",
    sex: "Male",
    height: "178 cm",
    weight: "85 kg",
    build: "Heavy",
    dob: "12/05/1973",
    desc: "Cult leader. Heavily armed, ideologically fanatical, barricaded. Extremely high threat level."
  },
  {
    label: "Sharla Leighton (Civilian)",
    type: "civilian",
    name: "Sharla Leighton",
    image: "https://static.wikia.nocookie.net/ready-or-not/images/2/2d/Sharla_Leighton.png/revision/latest/scale-to-width-down/350?cb=20241012142512",
    sex: "Female",
    height: "168 cm",
    weight: "59 kg",
    build: "Petite",
    dob: "11/04/1998",
    desc: "Civilian and initial contact inside premises. Barricaded and dialed emergency dispatch. Priority rescue."
  },
  {
    label: "Mudasir (Civilian)",
    type: "civilian",
    name: "Mudasir",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300",
    sex: "Male",
    height: "180 cm",
    weight: "80 kg",
    build: "Normal",
    dob: "15/08/1984",
    desc: "Gas station manager. Cooperative, in shock, presumed hostage."
  }
];

export const convertHeight = (heightStr: string, toImperial: boolean): string => {
  if (!heightStr) return 'N/A';
  if (!toImperial) {
    const cmMatch = heightStr.match(/(\d+)\s*cm/i);
    if (cmMatch) return heightStr;
    const feetMatch = heightStr.match(/(\d+)'\s*-?\s*(\d+)"?/);
    if (feetMatch) {
      const feet = parseInt(feetMatch[1], 10);
      const inches = parseInt(feetMatch[2], 10);
      const cm = Math.round((feet * 12 + inches) * 2.54);
      return `${cm} cm`;
    }
    const numOnly = heightStr.match(/^(\d+)$/);
    if (numOnly) return `${numOnly[1]} cm`;
    return heightStr;
  } else {
    if (heightStr.includes("'") || heightStr.includes('"')) return heightStr;
    const num = parseInt(heightStr.replace(/[^\d]/g, ''), 10);
    if (!isNaN(num) && num > 0) {
      const totalInches = num / 2.54;
      const feet = Math.floor(totalInches / 12);
      const inches = Math.round(totalInches % 12);
      return `${feet}'${inches}"`;
    }
    return heightStr;
  }
};

export const convertWeight = (weightStr: string, toImperial: boolean): string => {
  if (!weightStr) return 'N/A';
  if (!toImperial) {
    const kgMatch = weightStr.match(/(\d+)\s*kg/i);
    if (kgMatch) return weightStr;
    const lbsMatch = weightStr.match(/(\d+)\s*(lbs|lb)/i);
    if (lbsMatch) {
      const lbs = parseInt(lbsMatch[1], 10);
      const kg = Math.round(lbs / 2.20462);
      return `${kg} kg`;
    }
    const numOnly = weightStr.match(/^(\d+)$/);
    if (numOnly) return `${numOnly[1]} kg`;
    return weightStr;
  } else {
    if (weightStr.toLowerCase().includes('lbs') || weightStr.toLowerCase().includes('lb')) return weightStr;
    const num = parseInt(weightStr.replace(/[^\d]/g, ''), 10);
    if (!isNaN(num) && num > 0) {
      const lbs = Math.round(num * 2.20462);
      return `${lbs} lbs`;
    }
    return weightStr;
  }
};

export const POIViewer = ({ 
  poi = { civilians: [], suspects: [] }, 
  isSuperadmin = false, 
  onUpdatePoi, 
  onOpenPoiManager,
  blueprints = [],
  activeFloor = 0
}: { 
  poi?: any; 
  isSuperadmin?: boolean; 
  onUpdatePoi?: (newPoi: any) => void; 
  onOpenPoiManager?: () => void;
  blueprints?: any[];
  activeFloor?: number;
}) => {
  const { language, t } = useLanguage();
  // Conversion unit state
  const [useImperial, setUseImperial] = useState(false);

  // Available floors from blueprints
  const availableFloors = (blueprints && blueprints.length > 0)
    ? blueprints
    : [{ name: 'Ground Floor' }, { name: 'Upper Floor / Roof' }];

  // Floor states for tagging and filtering
  const [personFloor, setPersonFloor] = useState<number>(() => activeFloor ?? 0);
  const [editFloor, setEditFloor] = useState<number>(0);
  const [floorFilter, setFloorFilter] = useState<string>('all');

  // Batch import states
  const [batchType, setBatchType] = useState<'civilian' | 'suspect'>('suspect');
  const [batchText, setBatchText] = useState('');
  const [showBatchImport, setShowBatchImport] = useState(false);

  // Creation Mode Switch
  const [poiMode, setPoiMode] = useState<'individual' | 'group'>('individual');
  const [groupSize, setGroupSize] = useState('5');
  const [groupClassification, setGroupClassification] = useState('Bodyguards / Escort');
  const [groupState, setGroupState] = useState('Heavily armed (Assault Rifles)');

  // Creation States
  const [personType, setPersonType] = useState<'civilian' | 'suspect'>('suspect');
  const [name, setName] = useState('');
  const [image, setImage] = useState('');
  const [sex, setSex] = useState('Male');
  const [height, setHeight] = useState('180 cm');
  const [weight, setWeight] = useState('80 kg');
  const [build, setBuild] = useState('Normal');
  const [dob, setDob] = useState('15/06/1990');
  const [desc, setDesc] = useState('');
  const [descEn, setDescEn] = useState('');
  const [descDe, setDescDe] = useState('');

  // Editing States
  const [editingType, setEditingType] = useState<'civilian' | 'suspect' | null>(null);
  const [editingIdx, setEditingIdx] = useState<number | null>(null);
  const [editIsGroup, setEditIsGroup] = useState(false);
  const [editGroupSize, setEditGroupSize] = useState('');
  const [editGroupClassification, setEditGroupClassification] = useState('');
  const [editGroupState, setEditGroupState] = useState('');
  const [editName, setEditName] = useState('');
  const [editImage, setEditImage] = useState('');
  const [editSex, setEditSex] = useState('');
  const [editHeight, setEditHeight] = useState('');
  const [editWeight, setEditWeight] = useState('');
  const [editBuild, setEditBuild] = useState('');
  const [editDob, setEditDob] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [editDescEn, setEditDescEn] = useState('');
  const [editDescDe, setEditDescDe] = useState('');

  // Custom alert and confirm states
  const [confirmDialog, setConfirmDialog] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
  } | null>(null);

  const [alertDialog, setAlertDialog] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    type?: 'success' | 'info' | 'error';
  } | null>(null);

  // Custom dialog helper functions
  const triggerAlert = (message: string, title = "NOTIFICATION", type: 'success' | 'info' | 'error' = 'info') => {
    setAlertDialog({ isOpen: true, title, message, type });
  };

  const triggerConfirm = (message: string, onConfirm: () => void, title = "CONFIRMATION") => {
    setConfirmDialog({ isOpen: true, title, message, onConfirm });
  };

  if ((!poi || (!poi.suspects?.length && !poi.civilians?.length)) && !isSuperadmin) return null;

  const handleApplyPreset = (preset: typeof POI_PRESETS[0]) => {
    setPersonType(preset.type as any);
    setName(preset.name);
    setImage(preset.image);
    setSex(preset.sex);
    setHeight(preset.height);
    setWeight(preset.weight);
    setBuild(preset.build);
    setDob(preset.dob);
    setDesc(preset.desc);
    setDescEn(preset.desc);
    setDescDe('');
  };

  const handleRandomize = (type: 'civilian' | 'suspect') => {
    const maleNames = ["Jonas", "Max", "Lukas", "Leon", "Felix", "David", "Tim", "Alex", "Marcus", "Tyler", "Christian", "Julian", "Gerard", "Andre", "Amos"];
    const femaleNames = ["Laura", "Anna", "Julia", "Leonie", "Marie", "Sarah", "Emily", "Lisa", "Sophie", "Emma", "Sharla", "Chloe", "Ashley", "Vanessa"];
    const lastNames = ["Müller", "Schmidt", "Weber", "Becker", "Hoffmann", "Williams", "Voll", "Leighton", "Carter", "Davis", "Miller", "Smith", "Harris"];
    
    const selectedSex = Math.random() > 0.4 ? 'Male' : 'Female';
    const nameList = selectedSex === 'Male' ? maleNames : femaleNames;
    const randName = nameList[Math.floor(Math.random() * nameList.length)] + " " + lastNames[Math.floor(Math.random() * lastNames.length)];
    
    const randYear = 1970 + Math.floor(Math.random() * 35);
    const randMonth = 1 + Math.floor(Math.random() * 11);
    const randDay = 1 + Math.floor(Math.random() * 27);
    const randDob = `${randDay.toString().padStart(2, '0')}/${randMonth.toString().padStart(2, '0')}/${randYear}`;
    
    const randHeight = 160 + Math.floor(Math.random() * 35);
    const randWeight = 50 + Math.floor(Math.random() * 50);
    const builds = ["Normal", "Slim", "Heavy", "Petite", "Athletic"];
    const randBuild = builds[Math.floor(Math.random() * builds.length)];
    
    // High quality portrait pictures
    const portraitUrls = [
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300",
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300",
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=300",
      "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=300",
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300",
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=300"
    ];
    const randImage = portraitUrls[Math.floor(Math.random() * portraitUrls.length)];
    
    const civilianDescs = [
      "Terrified, presumed hiding under furniture or in a closet.",
      "Facility employee. Familiar with premises and can provide intel.",
      "Under severe shock. May not respond immediately to verbal commands.",
      "Minor extremity injuries. Requires field triage prior to evacuation."
    ];
    const suspectDescs = [
      "Armed with sidearm. Extremely volatile and hostile towards entry team.",
      "Former military contractor. Tactically trained, wearing light ballistic vest.",
      "Presumed under substance influence. High pain tolerance, erratic behavior.",
      "Barricaded near hostages. Attempting to force negotiation."
    ];
    
    const civIdx = Math.floor(Math.random() * civilianDescs.length);
    const suspIdx = Math.floor(Math.random() * suspectDescs.length);
    const civilianDescsDe = [
      "Verängstigt, vermutet sich unter Möbeln oder im Schrank versteckt zu halten.",
      "Mitarbeiter der Einrichtung. Ortskundig und kann wichtige Informationen liefern.",
      "Unter schwerem Schock. Reagiert möglicherweise nicht sofort auf verbale Befehle.",
      "Leichte Verletzungen an den Extremitäten. Benötigt Erstversorgung vor Evakuierung."
    ];
    const suspectDescsDe = [
      "Bewaffnet mit Handfeuerwaffe. Extrem unberechenbar und feindselig gegenüber Einsatzkräften.",
      "Ehemaliger Sicherheitsdienstleister. Taktisch geschult, trägt leichte ballistische Weste.",
      "Vermutlich unter Drogeneinfluss. Hohe Schmerztoleranz, erratisches Verhalten.",
      "In der Nähe von Geiseln verbarrikadiert. Versucht Verhandlungen zu erzwingen."
    ];
    const randDesc = type === 'civilian' ? civilianDescs[civIdx] : suspectDescs[suspIdx];
    const randDescDe = type === 'civilian' ? civilianDescsDe[civIdx] : suspectDescsDe[suspIdx];

    setPersonType(type);
    setName(randName);
    setImage(randImage);
    setSex(selectedSex);
    setHeight(`${randHeight} cm`);
    setWeight(`${randWeight} kg`);
    setBuild(randBuild);
    setDob(randDob);
    setDesc(randDesc);
    setDescEn(randDesc);
    setDescDe(randDescDe);
  };

  const handleAddPerson = () => {
    if (!name) {
      triggerAlert('Please enter a name.', 'ERROR', 'error');
      return;
    }
    
    let newPerson: any;
    
    const chosenFloor = personFloor;
    const floorName = availableFloors[chosenFloor]?.name || `Floor ${chosenFloor + 1}`;
    
    if (poiMode === 'group') {
      const defaultGroupImage = personType === 'suspect'
        ? 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&q=80&w=300'
        : 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=300';
        
      const finalDesc = descEn || desc || descDe || 'No description provided.';
      newPerson = {
        name,
        isGroup: true,
        groupSize: groupSize || '5',
        groupClassification,
        groupState,
        image: image || defaultGroupImage,
        floor: chosenFloor,
        floorId: chosenFloor,
        floorName,
        x: 50,
        y: 50,
        desc: finalDesc,
        desc_en: descEn || desc || '',
        desc_de: descDe || '',
        status: groupState,
        status_en: groupState,
        status_de: groupState
      };
    } else {
      const finalDesc = descEn || desc || descDe || 'No description provided.';
      newPerson = {
        name,
        image: image || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300',
        sex,
        height: height || 'N/A',
        weight: weight || 'N/A',
        build: build || 'N/A',
        dob: dob || 'N/A',
        floor: chosenFloor,
        floorId: chosenFloor,
        floorName,
        x: 50,
        y: 50,
        desc: finalDesc,
        desc_en: descEn || desc || '',
        desc_de: descDe || '',
        status: finalDesc,
        status_en: descEn || desc || '',
        status_de: descDe || ''
      };
    }

    const civilians = poi?.civilians || [];
    const suspects = poi?.suspects || [];

    const updated = {
      civilians: personType === 'civilian' ? [...civilians, newPerson] : civilians,
      suspects: personType === 'suspect' ? [...suspects, newPerson] : suspects
    };

    if (onUpdatePoi) {
      onUpdatePoi(updated);
    }

    // Resetting inputs
    setName('');
    setImage('');
    setSex('Male');
    setHeight('180 cm');
    setWeight('80 kg');
    setBuild('Normal');
    setDob('15/06/1990');
    setDesc('');
    setDescEn('');
    setDescDe('');
    triggerAlert(poiMode === 'group' ? 'Group added successfully!' : 'POI dossier added successfully!', 'SUCCESS', 'success');
  };

  const handleAddGroup = (groupType: 'custom' | 'gang' | 'sect' | 'hostages' | 'office') => {
    let newPersons: any[] = [];
    if (groupType === 'custom') {
      if (!batchText.trim()) {
        triggerAlert("Please enter names (one per line).", "ERROR", "error");
        return;
      }
      const lines = batchText.split('\n').map(l => l.trim()).filter(l => l.length > 0);
      const isSuspectGroup = batchType === 'suspect';
      
      newPersons.push({
        name: isSuspectGroup ? "Suspect Syndicate / Cell" : "Civilian Cluster",
        isGroup: true,
        groupSize: `${lines.length} Persons`,
        groupClassification: isSuspectGroup ? "Militant Group / Armed Militia" : "Civilian Cluster (Office/Staff)",
        groupState: isSuspectGroup ? "Unknown Armament" : "Unarmed / Terrified",
        image: isSuspectGroup 
          ? "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&q=80&w=300"
          : "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=300",
        desc: language === 'de'
          ? `Folgende Personen wurden in diesem Cluster erfasst:\n${lines.map(n => `- ${n}`).join('\n')}\n\nKeine individuellen Daten erfasst.`
          : `The following persons were recorded in this cluster:\n${lines.map(n => `- ${n}`).join('\n')}\n\nNo individual records provided.`,
        desc_de: `Folgende Personen wurden in diesem Cluster erfasst:\n${lines.map(n => `- ${n}`).join('\n')}\n\nKeine individuellen Daten erfasst.`,
        desc_en: `The following persons were recorded in this cluster:\n${lines.map(n => `- ${n}`).join('\n')}\n\nNo individual records provided.`
      });
    } else {
      if (groupType === 'gang') {
        newPersons.push({
          name: "Wartburg Syndicate",
          isGroup: true,
          groupSize: "5 Persons",
          groupClassification: "Militant Group / Armed Militia",
          groupState: "Heavily armed (Assault rifles / Shotguns)",
          image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&q=80&w=300",
          desc: "Wartburg Syndicate. Highly aggressive, erratic, presumed armed with assault rifles or shotguns."
        });
      } else if (groupType === 'sect') {
        newPersons.push({
          name: "Amos Voll Cult (Faith Fellowship)",
          isGroup: true,
          groupSize: "5 Persons",
          groupClassification: "Fanatics / Cult Members",
          groupState: "Gas masks equipped, light arms",
          image: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&q=80&w=300",
          desc: "Members of Amos Voll's faith fellowship. Fanatical, erratic, presumed equipped with gas masks and sidearms."
        });
      } else if (groupType === 'hostages') {
        newPersons.push({
          name: "Evacuation Cluster (Hostages)",
          isGroup: true,
          groupSize: "5 Persons",
          groupClassification: "Hostages (Group)",
          groupState: "Unarmed / Terrified",
          image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&q=80&w=300",
          desc: "Unarmed civilians, terrified and under shock. Extraction is highest priority."
        });
      } else if (groupType === 'office') {
        newPersons.push({
          name: "Office Staff (Open Space)",
          isGroup: true,
          groupSize: "6 Persons",
          groupClassification: "Civilian Cluster (Office/Staff)",
          groupState: "Cooperative, unarmed",
          image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=300",
          desc: "Corporate office employees. Cooperative, terrified, unarmed."
        });
      }
    }

    if (newPersons.length === 0) return;

    const isSuspectGroup = groupType === 'gang' || groupType === 'sect' || (groupType === 'custom' && batchType === 'suspect');
    const targetList = isSuspectGroup ? 'suspects' : 'civilians';

    const civilians = poi?.civilians || [];
    const suspects = poi?.suspects || [];

    const updated = {
      civilians: targetList === 'civilians' ? [...civilians, ...newPersons] : civilians,
      suspects: targetList === 'suspects' ? [...suspects, ...newPersons] : suspects
    };

    if (onUpdatePoi) {
      onUpdatePoi(updated);
    }

    if (groupType === 'custom') {
      setBatchText('');
    }
    triggerAlert(`Group "${newPersons[0].name}" successfully imported as collective record!`, "SUCCESS", "success");
  };

  const handleSaveEdit = (type: 'civilian' | 'suspect', idx: number) => {
    if (!editName) {
      triggerAlert('Please provide a name.', 'ERROR', 'error');
      return;
    }

    const civilians = [...(poi?.civilians || [])];
    const suspects = [...(poi?.suspects || [])];

    let editedPerson: any;
    const finalEditDesc = editDescEn || editDesc || editDescDe || 'No description provided.';
    if (editIsGroup) {
      editedPerson = {
        name: editName,
        isGroup: true,
        groupSize: editGroupSize || '5',
        groupClassification: editGroupClassification,
        groupState: editGroupState,
        image: editImage,
        desc: finalEditDesc,
        desc_en: editDescEn || editDesc || '',
        desc_de: editDescDe || '',
        status: editGroupState,
        status_en: editGroupState,
        status_de: editGroupState
      };
    } else {
      editedPerson = {
        name: editName,
        image: editImage,
        sex: editSex,
        height: editHeight,
        weight: editWeight,
        build: editBuild,
        dob: editDob,
        desc: finalEditDesc,
        desc_en: editDescEn || editDesc || '',
        desc_de: editDescDe || '',
        status: finalEditDesc,
        status_en: editDescEn || editDesc || '',
        status_de: editDescDe || ''
      };
    }

    let updated = { civilians, suspects };
    if (type === 'civilian') {
      civilians[idx] = editedPerson;
    } else {
      suspects[idx] = editedPerson;
    }

    if (onUpdatePoi) {
      onUpdatePoi(updated);
    }

    setEditingType(null);
    setEditingIdx(null);
    triggerAlert('Changes saved successfully!', 'SUCCESS', 'success');
  };

  const handleDeletePerson = (type: 'civilian' | 'suspect', idxToDelete: number) => {
    const civilians = poi?.civilians || [];
    const suspects = poi?.suspects || [];
    const targetName = type === 'civilian' ? civilians[idxToDelete]?.name : suspects[idxToDelete]?.name;

    triggerConfirm(
      `Are you sure you want to delete POI dossier "${targetName}"? This action cannot be undone.`,
      () => {
        const updated = {
          civilians: type === 'civilian' ? civilians.filter((_, idx) => idx !== idxToDelete) : civilians,
          suspects: type === 'suspect' ? suspects.filter((_, idx) => idx !== idxToDelete) : suspects
        };

        if (onUpdatePoi) {
          onUpdatePoi(updated);
        }
        logSuperadminAction(
          'POI_RECORD_DELETED',
          targetName || 'Unbekannt',
          `POI dossier '${targetName}' (${type === 'civilian' ? 'Civilian' : 'Suspect'}) manually deleted.`,
          'poi_management'
        );
        triggerAlert(`"${targetName}" deleted successfully.`, "DELETED", "success");
      },
      "DELETE PERSON DOSSIER"
    );
  };

  const renderTable = (person, type, idx) => {
    const isEditing = editingType === type && editingIdx === idx;

    const itemKey = `${type}-${person.id || person.name || 'poi'}-${idx}`;

    if (isEditing) {
      if (editIsGroup) {
        return (
          <div key={`edit-grp-${itemKey}`} className="flex flex-col bg-[#111] border-2 border-orange-500 rounded-2xl overflow-hidden mb-6 p-5 text-left space-y-4">
            <div className="flex justify-between items-center border-b border-white/5 pb-2">
              <span className="text-xs uppercase font-mono font-bold text-orange-400">Edit Group (Superadmin)</span>
              <button 
                onClick={() => { setEditingType(null); setEditingIdx(null); }}
                className="text-white/40 hover:text-white"
              >
                <X size={16} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] text-white/50 uppercase font-mono">Group Name</label>
                <input 
                  type="text" 
                  value={editName} 
                  onChange={e => setEditName(e.target.value)}
                  className="w-full bg-[#181818] border border-white/10 rounded-xl px-3 py-2 text-xs text-white" 
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] text-white/50 uppercase font-mono">Headcount (Strength)</label>
                <input 
                  type="text" 
                  value={editGroupSize} 
                  onChange={e => setEditGroupSize(e.target.value)}
                  placeholder="e.g. 4-6"
                  className="w-full bg-[#181818] border border-white/10 rounded-xl px-3 py-2 text-xs text-white" 
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[9px] text-white/50 uppercase font-mono">Classification / Category</label>
                <select 
                  value={editGroupClassification} 
                  onChange={e => setEditGroupClassification(e.target.value)}
                  className="w-full bg-[#181818] border border-white/10 rounded-xl px-3 py-2 text-xs text-white cursor-pointer" 
                >
                  {type === 'suspect' ? (
                    <>
                      <option value="Bodyguards / Protection Detail">Bodyguards / Protection Detail</option>
                      <option value="Security Guards / Armed Watch">Security Guards / Armed Watch</option>
                      <option value="Militant Group / Armed Militia">Militant Group / Armed Militia</option>
                      <option value="Fanatics / Cultists">Fanatics / Cultists</option>
                      <option value="Major Syndicate / Syndicate Core">Major Syndicate / Syndicate Core</option>
                      <option value="Other Threat Group">Other Threat Group</option>
                    </>
                  ) : (
                    <>
                      <option value="Civilian Cluster (Office/Staff)">Civilian Cluster (Office/Staff)</option>
                      <option value="Hostages (Group)">Hostages (Group)</option>
                      <option value="Bystanders / Crowd">Bystanders / Crowd</option>
                      <option value="Refugees / Evacuees">Refugees / Evacuees</option>
                      <option value="Other Civilian Group">Other Civilian Group</option>
                    </>
                  )}
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[9px] text-white/50 uppercase font-mono">Operational Status / Armament</label>
                <input 
                  type="text" 
                  value={editGroupState} 
                  onChange={e => setEditGroupState(e.target.value)}
                  placeholder="e.g. Sidearms / Pistols"
                  className="w-full bg-[#181818] border border-white/10 rounded-xl px-3 py-2 text-xs text-white" 
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-white/50 uppercase font-mono">Group Symbol Image (URL)</label>
              <input 
                type="text" value={editImage} onChange={e => setEditImage(e.target.value)}
                className="w-full bg-[#181818] border border-white/10 rounded-xl px-3 py-2 text-xs text-white" 
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[10px] text-white/50 uppercase font-mono flex items-center justify-between">
                  <span>Description / Tactical Intel (English)</span>
                  <span className="text-[9px] text-blue-400 font-bold bg-blue-500/10 border border-blue-500/30 px-1.5 py-0.2 rounded font-mono">EN</span>
                </label>
                <textarea 
                  value={editDescEn} onChange={e => setEditDescEn(e.target.value)}
                  placeholder="Tactical intel in English..."
                  className="w-full h-20 bg-[#181818] border border-white/10 rounded-xl px-3 py-2 text-xs text-white resize-none" 
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] text-white/50 uppercase font-mono flex items-center justify-between">
                  <span>Description / Tactical Intel (German / Deutsch)</span>
                  <span className="text-[9px] text-yellow-400 font-bold bg-yellow-500/10 border border-yellow-500/30 px-1.5 py-0.2 rounded font-mono">DE</span>
                </label>
                <textarea 
                  value={editDescDe} onChange={e => setEditDescDe(e.target.value)}
                  placeholder="Taktische Aufklärung auf Deutsch..."
                  className="w-full h-20 bg-[#181818] border border-white/10 rounded-xl px-3 py-2 text-xs text-white resize-none" 
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 border-t border-white/5 pt-3">
              <button 
                onClick={() => { setEditingType(null); setEditingIdx(null); }}
                className="px-4 py-2 bg-white/10 hover:bg-white/15 text-white rounded-xl text-xs font-mono uppercase"
              >
                Cancel
              </button>
              <button 
                onClick={() => handleSaveEdit(type, idx)}
                className="px-4 py-2 bg-orange-600 hover:bg-orange-500 text-white rounded-xl text-xs font-mono uppercase font-bold flex items-center gap-1"
              >
                <Check size={14} /> Save
              </button>
            </div>
          </div>
        );
      }

      return (
        <div key={`edit-poi-${itemKey}`} className="flex flex-col bg-[#111] border-2 border-indigo-500 rounded-2xl overflow-hidden mb-6 p-5 text-left space-y-4">
          <div className="flex justify-between items-center border-b border-white/5 pb-2">
            <span className="text-xs uppercase font-mono font-bold text-indigo-400">Edit POI Dossier (Superadmin)</span>
            <button 
              onClick={() => { setEditingType(null); setEditingIdx(null); }}
              className="text-white/40 hover:text-white"
            >
              <X size={16} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] text-white/50 uppercase font-mono">Full Name</label>
              <input 
                type="text" 
                value={editName} 
                onChange={e => setEditName(e.target.value)}
                className="w-full bg-[#181818] border border-white/10 rounded-xl px-3 py-2 text-xs text-white" 
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] text-white/50 uppercase font-mono">Sex</label>
              <select 
                value={editSex} 
                onChange={e => setEditSex(e.target.value)}
                className="w-full bg-[#181818] border border-white/10 rounded-xl px-3 py-2 text-xs text-white cursor-pointer" 
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <div className="space-y-1">
              <label className="text-[9px] text-white/50 uppercase font-mono">Height</label>
              <div className="flex gap-1.5">
                <input 
                  type="text" value={editHeight} onChange={e => setEditHeight(e.target.value)}
                  className="flex-1 bg-[#181818] border border-white/10 rounded-xl px-3 py-2 text-xs text-white" 
                />
                <select
                  onChange={e => { if (e.target.value) setEditHeight(e.target.value); }}
                  className="bg-[#222] border border-white/10 rounded-xl px-2 py-2 text-[10px] text-white cursor-pointer w-20"
                >
                  <option value="">Select...</option>
                  <option value="155 cm">155 cm</option>
                  <option value="160 cm">160 cm</option>
                  <option value="165 cm">165 cm</option>
                  <option value="170 cm">170 cm</option>
                  <option value="175 cm">175 cm</option>
                  <option value="180 cm">180 cm</option>
                  <option value="185 cm">185 cm</option>
                  <option value="190 cm">190 cm</option>
                  <option value="195 cm">195 cm</option>
                  <option value="200 cm">200 cm</option>
                </select>
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-[9px] text-white/50 uppercase font-mono">Weight</label>
              <div className="flex gap-1.5">
                <input 
                  type="text" value={editWeight} onChange={e => setEditWeight(e.target.value)}
                  className="flex-1 bg-[#181818] border border-white/10 rounded-xl px-3 py-2 text-xs text-white" 
                />
                <select
                  onChange={e => { if (e.target.value) setEditWeight(e.target.value); }}
                  className="bg-[#222] border border-white/10 rounded-xl px-2 py-2 text-[10px] text-white cursor-pointer w-20"
                >
                  <option value="">Select...</option>
                  <option value="50 kg">50 kg</option>
                  <option value="60 kg">60 kg</option>
                  <option value="70 kg">70 kg</option>
                  <option value="80 kg">80 kg</option>
                  <option value="90 kg">90 kg</option>
                  <option value="100 kg">100 kg</option>
                  <option value="110 kg">110 kg</option>
                  <option value="120 kg">120 kg</option>
                </select>
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-[9px] text-white/50 uppercase font-mono">Build</label>
              <select 
                value={editBuild} 
                onChange={e => setEditBuild(e.target.value)}
                className="w-full bg-[#181818] border border-white/10 rounded-xl px-3 py-2 text-xs text-white cursor-pointer" 
              >
                <option value="Normal">Normal</option>
                <option value="Slim">Slim</option>
                <option value="Athletic">Athletic</option>
                <option value="Muscular">Muscular</option>
                <option value="Heavy">Heavy</option>
                <option value="Petite">Petite</option>
                <option value="Stocky">Stocky</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[9px] text-white/50 uppercase font-mono">D.O.B. / Age</label>
              <div className="flex gap-1.5">
                <input 
                  type="text" value={editDob} onChange={e => setEditDob(e.target.value)}
                  className="flex-1 bg-[#181818] border border-white/10 rounded-xl px-3 py-2 text-xs text-white" 
                />
                <select
                  onChange={e => {
                    if (e.target.value) {
                      const age = parseInt(e.target.value, 10);
                      const currentYear = new Date().getFullYear();
                      const year = currentYear - age;
                      setEditDob(`15/06/${year}`);
                    }
                  }}
                  className="bg-[#222] border border-white/10 rounded-xl px-1 py-2 text-[10px] text-white cursor-pointer w-16"
                >
                  <option value="">Age...</option>
                  <option value="18">18 y/o</option>
                  <option value="21">21 y/o</option>
                  <option value="25">25 y/o</option>
                  <option value="30">30 y/o</option>
                  <option value="35">35 y/o</option>
                  <option value="40">40 y/o</option>
                  <option value="45">45 y/o</option>
                  <option value="50">50 y/o</option>
                  <option value="60">60 y/o</option>
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] text-white/50 uppercase font-mono">Profile Image (URL or Upload)</label>
            <div className="flex gap-2">
              <input 
                type="text" value={editImage} onChange={e => setEditImage(e.target.value)}
                className="flex-1 bg-[#181818] border border-white/10 rounded-xl px-3 py-2 text-xs text-white" 
                placeholder="Image URL..."
              />
              <label className="px-3 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs text-white font-mono uppercase cursor-pointer flex items-center justify-center shrink-0">
                <Upload size={14} className="mr-1" /> File
                <input 
                  type="file" accept="image/*" className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) {
                      const r = new FileReader();
                      r.onload = (ev) => {
                        if (ev.target?.result) setEditImage(ev.target.result as string);
                      };
                      r.readAsDataURL(f);
                    }
                  }}
                />
              </label>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[10px] text-white/50 uppercase font-mono flex items-center justify-between">
                <span>Dossier Intelligence (English)</span>
                <span className="text-[9px] text-blue-400 font-bold bg-blue-500/10 border border-blue-500/30 px-1.5 py-0.2 rounded font-mono">EN</span>
              </label>
              <textarea 
                value={editDescEn} onChange={e => setEditDescEn(e.target.value)}
                placeholder="Dossier notes, background intel in English..."
                className="w-full h-20 bg-[#181818] border border-white/10 rounded-xl px-3 py-2 text-xs text-white resize-none" 
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] text-white/50 uppercase font-mono flex items-center justify-between">
                <span>Dossier Intelligence (German / Deutsch)</span>
                <span className="text-[9px] text-yellow-400 font-bold bg-yellow-500/10 border border-yellow-500/30 px-1.5 py-0.2 rounded font-mono">DE</span>
              </label>
              <textarea 
                value={editDescDe} onChange={e => setEditDescDe(e.target.value)}
                placeholder="Hintergrundinformationen, Notizen auf Deutsch..."
                className="w-full h-20 bg-[#181818] border border-white/10 rounded-xl px-3 py-2 text-xs text-white resize-none" 
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 border-t border-white/5 pt-3">
            <button 
              onClick={() => { setEditingType(null); setEditingIdx(null); }}
              className="px-4 py-2 bg-white/10 hover:bg-white/15 text-white rounded-xl text-xs font-mono uppercase"
            >
              Cancel
            </button>
            <button 
              onClick={() => handleSaveEdit(type, idx)}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-mono uppercase font-bold flex items-center gap-1"
            >
              <Check size={14} /> Save
            </button>
          </div>
        </div>
      );
    }

    if (person.isGroup) {
      return (
        <div key={`view-grp-${itemKey}`} className="flex flex-col md:flex-row bg-[#08080c] border-2 border-dashed border-indigo-500/30 hover:border-indigo-500/50 rounded-2xl overflow-hidden mb-6 text-left relative group transition-all shadow-[0_4px_25px_rgba(79,70,229,0.05)]">
          {/* Top header rail for groups */}
          <div className="absolute top-3 right-3 z-10 flex gap-2">
            <span className="text-[9px] font-mono uppercase bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-0.5 rounded text-indigo-400 font-black tracking-widest">
              Tactical Group / Collective
            </span>
          </div>

          <div className="w-full md:w-1/3 lg:w-1/4 border-b md:border-b-0 md:border-r border-white/10 flex flex-col">
            <div className="h-10 border-b border-white/10 flex items-center justify-between px-3 font-black uppercase text-[10px] tracking-widest text-white/40 bg-black/40">
              <span>Group Visual</span>
              {isSuperadmin && (
                <div className="flex items-center gap-1">
                  <button 
                    onClick={() => {
                      setEditingType(type);
                      setEditingIdx(idx);
                      setEditName(person.name || '');
                      setEditImage(person.image || '');
                      setEditIsGroup(true);
                      setEditGroupSize(person.groupSize || '5');
                      setEditGroupClassification(person.groupClassification || 'Bodyguards / Escort');
                      setEditGroupState(person.groupState || 'Heavily armed');
                      setEditDesc(person.desc || '');
                      setEditDescEn(person.desc_en || person.desc || '');
                      setEditDescDe(person.desc_de || '');
                    }}
                    className="text-indigo-400 hover:text-indigo-300 p-1 rounded hover:bg-white/5 transition-colors"
                    title="Edit Group"
                  >
                    <Edit2 size={12} />
                  </button>
                  <button 
                    onClick={() => handleDeletePerson(type, idx)}
                    className="text-red-500 hover:text-red-400 p-1 rounded hover:bg-white/5 transition-colors"
                    title="Delete Group"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              )}
            </div>
            <div className="flex-1 p-2 flex items-center justify-center bg-black/20">
              {person.image ? (
              <Img src={person.image} alt={person.name} className="max-h-[250px] object-contain rounded" loading="lazy" referrerPolicy="no-referrer" />
            ) : (
              <span className="py-10 text-xs text-white/50">{language === 'de' ? 'Kein Foto vorhanden' : 'No photo on file'}</span>
            )}
            </div>
          </div>

          <div className="w-full md:w-2/3 lg:w-3/4 flex flex-col">
            <div className="h-10 border-b border-white/10 flex items-center justify-center font-black uppercase text-[10px] tracking-widest text-white/40 bg-black/40">Collective Record Identification</div>
            <div className={`p-4 border-b border-white/10 text-xl font-black ${type === 'suspect' ? 'text-red-500' : 'text-orange-500'} flex items-center gap-2`}>
              <span>{person.name}</span>
            </div>
            
            {/* Custom Group Stats Row */}
            <div className="grid grid-cols-3 border-b border-white/10 bg-black/40 text-[10px] text-center font-bold uppercase tracking-widest text-white/40">
              <div className="p-2 border-r border-white/10">Group Strength (Size)</div>
              <div className="p-2 border-r border-white/10">Classification</div>
              <div className="p-2">Operational Status / Threat</div>
            </div>
            <div className="grid grid-cols-3 border-b border-white/10 text-xs text-center font-medium bg-indigo-500/[0.01]">
              <div className="p-3 border-r border-white/10 text-white font-mono font-bold flex items-center justify-center gap-1.5 text-sm">
                <User size={14} className="text-indigo-400" /> {person.groupSize}
              </div>
              <div className="p-3 border-r border-white/10 text-indigo-300 uppercase font-mono tracking-wider">{person.groupClassification}</div>
              <div className={`p-3 font-mono font-bold uppercase tracking-wider ${type === 'suspect' ? 'text-red-400' : 'text-green-400'}`}>{getLocalizedPoiState(person, language)}</div>
            </div>

            <div className="p-4 md:p-6 text-sm text-gray-300 leading-relaxed whitespace-pre-wrap flex-1 bg-white/[0.02]">
              <div className="text-[10px] font-mono text-white/30 uppercase mb-2 tracking-widest flex items-center justify-between">
                <span>Tactical Briefing & Recon Intel:</span>
                {(person.desc_en || person.desc) && person.desc_de && (
                  <span className="text-[8px] font-mono text-white/40 uppercase bg-white/5 px-2 py-0.5 rounded border border-white/10">
                    Bilingual (EN / DE)
                  </span>
                )}
              </div>
              {getLocalizedPoiDesc(person, language)}
            </div>
          </div>
        </div>
      );
    }

    return (
      <div key={`view-poi-${itemKey}`} className="flex flex-col md:flex-row bg-[#0f0f0f] border border-white/10 rounded-xl overflow-hidden mb-6 text-left relative group">
        <div className="w-full md:w-1/3 lg:w-1/4 border-b md:border-b-0 md:border-r border-white/10 flex flex-col">
          <div className="h-10 border-b border-white/10 flex items-center justify-between px-3 font-black uppercase text-[10px] tracking-widest text-white/40 bg-black/40">
            <span>Photo</span>
            {isSuperadmin && (
              <div className="flex items-center gap-1">
                <button 
                  onClick={() => {
                    setEditingType(type);
                    setEditingIdx(idx);
                    setEditName(person.name || '');
                    setEditImage(person.image || '');
                    setEditIsGroup(false);
                    setEditSex(person.sex || 'Male');
                    setEditHeight(person.height || '180 cm');
                    setEditWeight(person.weight || '80 kg');
                    setEditBuild(person.build || 'Normal');
                    setEditDob(person.dob || '15/06/1990');
                    setEditDesc(person.desc || '');
                    setEditDescEn(person.desc_en || person.desc || '');
                    setEditDescDe(person.desc_de || '');
                  }}
                  className="text-indigo-400 hover:text-indigo-300 p-1 rounded hover:bg-white/5 transition-colors"
                  title="Edit POI Dossier"
                >
                  <Edit2 size={12} />
                </button>
                <button 
                  onClick={() => handleDeletePerson(type, idx)}
                  className="text-red-500 hover:text-red-400 p-1 rounded hover:bg-white/5 transition-colors"
                  title="Delete POI Dossier"
                >
                  <Trash2 size={12} />
                </button>
              </div>
            )}
          </div>
          <div className="flex-1 p-2 flex items-center justify-center bg-black/20">
            {person.image ? (
              <Img src={person.image} alt={person.name} className="max-h-[250px] object-contain rounded" loading="lazy" referrerPolicy="no-referrer" />
            ) : (
              <span className="py-10 text-xs text-white/50">{language === 'de' ? 'Kein Foto vorhanden' : 'No photo on file'}</span>
            )}
          </div>
        </div>
        <div className="w-full md:w-2/3 lg:w-3/4 flex flex-col">
          <div className="h-10 border-b border-white/10 flex items-center justify-center font-black uppercase text-[10px] tracking-widest text-white/40 bg-black/40">Name</div>
          <div className={`p-3 border-b border-white/10 text-lg font-black ${type === 'suspect' ? 'text-red-500' : 'text-orange-500'}`}>{person.name}</div>
          <div className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.3fr)_minmax(0,1.4fr)] border-b border-white/10 bg-black/40 text-[10px] text-center font-bold uppercase tracking-wide md:tracking-widest text-white/40">
            <div className="py-2 px-1 border-r border-white/10">Sex</div><div className="py-2 px-1 border-r border-white/10">Height</div><div className="py-2 px-1 border-r border-white/10">Weight</div><div className="py-2 px-1 border-r border-white/10">Build</div><div className="py-2 px-1">D.O.B.</div>
          </div>
          <div className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.3fr)_minmax(0,1.4fr)] border-b border-white/10 text-[11px] md:text-xs text-center font-medium">
            <div className="py-3 px-1 [overflow-wrap:anywhere] border-r border-white/10">{person.sex}</div>
            <div className="py-3 px-1 [overflow-wrap:anywhere] border-r border-white/10">{convertHeight(person.height, useImperial)}</div>
            <div className="py-3 px-1 [overflow-wrap:anywhere] border-r border-white/10">{convertWeight(person.weight, useImperial)}</div>
            <div className="py-3 px-1 [overflow-wrap:anywhere] border-r border-white/10">{(person.build || '').replace(/\s*\/\s*/g, ' / ')}</div>
            <div className="py-3 px-1 [overflow-wrap:anywhere]">{person.dob}</div>
          </div>
          <div className="p-4 md:p-6 text-sm text-gray-300 leading-relaxed whitespace-pre-wrap flex-1 bg-white/[0.02]">
            <div className="text-[10px] font-mono text-white/30 uppercase mb-1.5 tracking-widest flex items-center justify-between">
              <span>Dossier Intelligence:</span>
              {(person.desc_en || person.desc) && person.desc_de && (
                <span className="text-[8px] font-mono text-white/40 uppercase bg-white/5 px-2 py-0.5 rounded border border-white/10">
                  Bilingual (EN / DE)
                </span>
              )}
            </div>
            {getLocalizedPoiDesc(person, language)}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div id="poi-intel-section" className="space-y-10 text-left">
      {/* Top Controls Bar with Unit Conversion and Batch Import Toggles */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/[0.02] border border-white/5 rounded-2xl p-4">
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-white font-mono flex items-center gap-2">
            <User size={16} className="text-indigo-400" /> Personnel Dossiers & Intel
          </h4>
          <p className="text-[10px] text-white/40 uppercase font-mono mt-0.5">Mission-Relevant Personnel & Suspects</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          {/* Metric / Imperial Conversion Switch */}
          <div className="flex items-center gap-2 bg-[#111] border border-white/10 rounded-xl p-1.5 shrink-0">
            <span className="text-[9px] font-mono uppercase text-white/50 px-1">Units:</span>
            <button
              type="button"
              onClick={() => setUseImperial(false)}
              className={`px-2 py-1 rounded-lg text-[9px] font-mono uppercase font-bold transition-all ${!useImperial ? 'bg-indigo-600 text-white shadow-md' : 'text-white/40 hover:text-white/60'}`}
            >
              Metric (cm/kg)
            </button>
            <button
              type="button"
              onClick={() => setUseImperial(true)}
              className={`px-2 py-1 rounded-lg text-[9px] font-mono uppercase font-bold transition-all ${useImperial ? 'bg-indigo-600 text-white shadow-md' : 'text-white/40 hover:text-white/60'}`}
            >
              US-Imperial (ft/lbs)
            </button>
          </div>

          {isSuperadmin && (
            <div className="flex items-center gap-2">
              {onOpenPoiManager && (
                <button
                  type="button"
                  onClick={onOpenPoiManager}
                  className="px-3 py-2 rounded-xl text-[10px] font-mono font-bold uppercase tracking-wider border border-blue-500/40 bg-blue-600/10 hover:bg-blue-600 text-blue-400 hover:text-white transition-all flex items-center gap-1.5 shrink-0 shadow-sm"
                >
                  <Filter size={12} /> Purge POI Database
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowBatchImport(!showBatchImport)}
                className={`px-3 py-2 rounded-xl text-[10px] font-mono font-bold uppercase tracking-wider border transition-all flex items-center gap-1 shrink-0 ${showBatchImport ? 'bg-indigo-600 border-indigo-500 text-white' : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10'}`}
              >
                <RefreshCw size={12} className={showBatchImport ? 'animate-spin' : ''} /> Batch Import
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Batch Import Panel */}
      {isSuperadmin && showBatchImport && (
        <div className="p-5 border border-white/10 rounded-2xl bg-[#0b0b0b] space-y-4">
          <div className="border-b border-white/5 pb-2">
            <span className="text-[10px] font-mono font-black text-indigo-400 uppercase tracking-wider">Batch Import & Group Manager (Admin)</span>
            <p className="text-[9px] text-white/40 uppercase font-mono mt-0.5">Add multiple individuals simultaneously via rosters or predefined groups.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Custom List Paste */}
            <div className="bg-black/30 border border-white/5 rounded-xl p-3.5 space-y-3">
              <span className="text-[9px] text-white/60 font-mono uppercase block font-bold">1. Paste Custom Name Roster</span>
              <div className="flex gap-2 items-center">
                <span className="text-[9px] font-mono text-white/40 uppercase">Target Category:</span>
                <select
                  value={batchType}
                  onChange={(e) => setBatchType(e.target.value as any)}
                  className="bg-[#181818] border border-white/10 rounded-lg px-2 py-1 text-[10px] text-white"
                >
                  <option value="suspect">Suspects</option>
                  <option value="civilian">Civilians</option>
                </select>
              </div>
              <textarea
                value={batchText}
                onChange={(e) => setBatchText(e.target.value)}
                placeholder="Enter names line by line (e.g.):&#10;Gerard Miller&#10;John Davis&#10;Sarah Connor"
                className="w-full h-28 bg-[#111] border border-white/10 rounded-lg p-2 text-xs text-white outline-none font-mono resize-none"
              />
              <button
                type="button"
                onClick={() => handleAddGroup('custom')}
                className="w-full py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-mono text-[10px] font-bold rounded-lg uppercase tracking-wider"
              >
                + Import Roster
              </button>
            </div>

            {/* Quick Spawn Group Presets */}
            <div className="bg-black/30 border border-white/5 rounded-xl p-3.5 space-y-3">
              <span className="text-[9px] text-white/60 font-mono uppercase block font-bold">2. Spawn Predefined Fireteams / Groups</span>
              <p className="text-[9px] text-white/40">Generate a thematic group of personnel with matching attributes, portraits, and briefings with one click.</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => handleAddGroup('gang')}
                  className="p-2.5 bg-red-950/10 hover:bg-red-950/20 border border-red-900/20 rounded-xl text-left transition-all group"
                >
                  <span className="text-[10px] font-bold text-red-400 block group-hover:text-red-300">5x Wartburg Syndicate</span>
                  <span className="text-[8px] text-white/40 uppercase font-mono block mt-0.5">Suspects (Heavily Armed)</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleAddGroup('sect')}
                  className="p-2.5 bg-yellow-950/10 hover:bg-yellow-950/20 border border-yellow-900/20 rounded-xl text-left transition-all group"
                >
                  <span className="text-[10px] font-bold text-yellow-500 block group-hover:text-yellow-400">5x Amos Cult</span>
                  <span className="text-[8px] text-white/40 uppercase font-mono block mt-0.5">Suspects (Fanatics)</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleAddGroup('hostages')}
                  className="p-2.5 bg-orange-950/10 hover:bg-orange-950/20 border border-orange-900/20 rounded-xl text-left transition-all group"
                >
                  <span className="text-[10px] font-bold text-orange-400 block group-hover:text-orange-300">5x Hostages</span>
                  <span className="text-[8px] text-white/40 uppercase font-mono block mt-0.5">Civilians (Terrified)</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleAddGroup('office')}
                  className="p-2.5 bg-green-950/10 hover:bg-green-950/20 border border-green-900/20 rounded-xl text-left transition-all group"
                >
                  <span className="text-[10px] font-bold text-green-400 block group-hover:text-green-300">6x Office Staff</span>
                  <span className="text-[8px] text-white/40 uppercase font-mono block mt-0.5">Civilians (Cooperative)</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Civilian Section */}
      {(poi?.civilians?.length > 0 || isSuperadmin) && (
        <section>
          <h3 className="text-xl md:text-2xl font-black uppercase italic tracking-tighter border-l-4 border-orange-500 pl-4 mb-6 text-white text-left">Civilians</h3>
          {poi?.civilians?.length === 0 ? (
            <div className="p-6 text-center border border-dashed border-white/10 rounded-2xl bg-black/20 mb-6">
              <p className="text-xs text-white/40 uppercase font-mono">No civilian dossiers on record.</p>
            </div>
          ) : (
            poi?.civilians?.map((c, idx) => renderTable(c, 'civilian', idx))
          )}
        </section>
      )}

      {/* Suspect Section */}
      {(poi?.suspects?.length > 0 || isSuperadmin) && (
        <section>
          <h3 className="text-xl md:text-2xl font-black uppercase italic tracking-tighter border-l-4 border-red-600 pl-4 mb-6 text-white text-left">Suspects</h3>
          {poi?.suspects?.length === 0 ? (
            <div className="p-6 text-center border border-dashed border-white/10 rounded-2xl bg-black/20 mb-6">
              <p className="text-xs text-white/40 uppercase font-mono">No suspect dossiers on record.</p>
            </div>
          ) : (
            poi?.suspects?.map((s, idx) => renderTable(s, 'suspect', idx))
          )}
        </section>
      )}

      {/* Add POI Form */}
      {isSuperadmin && (
        <div className="p-6 border border-dashed border-indigo-500/30 rounded-2xl bg-indigo-950/10 space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-2 border-b border-white/5">
            <p className="bg-indigo-500/15 border border-indigo-500/30 text-indigo-400 font-mono text-[9px] px-3 py-1.5 rounded uppercase font-bold w-fit">
              CREATE NEW DOSSIER / INTEL (ADMIN)
            </p>
            
            {/* Quick Randomizers */}
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => handleRandomize('civilian')}
                className="px-2.5 py-1 bg-orange-600/20 hover:bg-orange-600/30 text-orange-400 border border-orange-500/20 rounded-lg text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 transition-all"
              >
                <Sparkles size={11} /> + Random Civilian
              </button>
              <button
                type="button"
                onClick={() => handleRandomize('suspect')}
                className="px-2.5 py-1 bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-500/20 rounded-lg text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 transition-all"
              >
                <Skull size={11} /> + Random Suspect
              </button>
            </div>
          </div>

          {/* Mode Switch: Individual vs Group */}
          <div className="space-y-1.5">
            <span className="text-[9px] text-white/40 font-mono uppercase block">Registration Mode:</span>
            <div className="flex gap-2 p-1 bg-black/40 border border-white/5 rounded-xl w-fit">
              <button
                type="button"
                onClick={() => setPoiMode('individual')}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider transition-all ${poiMode === 'individual' ? 'bg-indigo-600 text-white shadow-md' : 'text-white/40 hover:text-white/60'}`}
              >
                Single Person (Individual)
              </button>
              <button
                type="button"
                onClick={() => setPoiMode('group')}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider transition-all ${poiMode === 'group' ? 'bg-orange-600 text-white shadow-md' : 'text-white/40 hover:text-white/60'}`}
              >
                Tactical Group / Collective (Aggregated)
              </button>
            </div>
          </div>

          {poiMode === 'individual' && (
            <div className="space-y-1.5">
              <span className="text-[9px] text-white/40 font-mono uppercase block">Quick Presets (Single Person):</span>
              <div className="flex flex-wrap gap-1.5">
                {POI_PRESETS.map((p, i) => (
                  <button
                    key={`poi-preset-${p.label || i}-${i}`}
                    type="button"
                    onClick={() => handleApplyPreset(p)}
                    className="px-2.5 py-1 bg-white/5 hover:bg-white/10 text-white/80 border border-white/5 rounded-lg text-[9px] font-medium transition-all"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="text-[9px] text-white/50 uppercase font-mono">Faction / Category</label>
              <select 
                value={personType} 
                onChange={(e) => setPersonType(e.target.value as any)}
                className="w-full bg-[#111] border border-white/10 rounded-xl px-3 py-2 text-xs text-white cursor-pointer"
              >
                <option value="suspect">SUSPECT (Hostile)</option>
                <option value="civilian">CIVILIAN (Non-Combatant)</option>
              </select>
            </div>
            <div className="col-span-1 md:col-span-2 space-y-1">
              <label className="text-[9px] text-white/50 uppercase font-mono">
                {poiMode === 'group' ? 'Group Name / Callout' : 'Full Name'}
              </label>
              <input 
                type="text" 
                value={name} 
                onChange={e => setName(e.target.value)}
                placeholder={poiMode === 'group' ? 'e.g. Bodyguards / Protection Detail...' : 'e.g. Gerald Smith...'}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-white" 
              />
            </div>
          </div>

          {/* Conditional Input Rendering based on individual vs group */}
          {poiMode === 'group' ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-black/20 p-4 border border-white/5 rounded-xl">
              <div className="space-y-1">
                <label className="text-[9px] text-white/50 uppercase font-mono">Group Strength (Count)</label>
                <input 
                  type="text" 
                  value={groupSize} 
                  onChange={e => setGroupSize(e.target.value)}
                  placeholder="e.g. 5 Operatives / Civilians"
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-white" 
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] text-white/50 uppercase font-mono">Group Category</label>
                <select 
                  value={groupClassification} 
                  onChange={e => setGroupClassification(e.target.value)}
                  className="w-full bg-[#111] border border-white/10 rounded-xl px-3 py-2 text-xs text-white cursor-pointer"
                >
                  {personType === 'suspect' ? (
                    <>
                      <option value="Bodyguards / Protection Detail">Bodyguards / Protection Detail</option>
                      <option value="Security Guards / Armed Watch">Security Guards / Armed Watch</option>
                      <option value="Militant Group / Armed Militia">Militant Group / Armed Militia</option>
                      <option value="Fanatics / Cultists">Fanatics / Cultists</option>
                      <option value="Major Syndicate / Syndicate Core">Major Syndicate / Syndicate Core</option>
                      <option value="Other Threat Group">Other Threat Group</option>
                    </>
                  ) : (
                    <>
                      <option value="Civilian Cluster (Office/Staff)">Civilian Cluster (Office/Staff)</option>
                      <option value="Hostages (Group)">Hostages (Group)</option>
                      <option value="Bystanders / Crowd">Bystanders / Crowd</option>
                      <option value="Refugees / Evacuees">Refugees / Evacuees</option>
                      <option value="Other Civilian Group">Other Civilian Group</option>
                    </>
                  )}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[9px] text-white/50 uppercase font-mono">Operational Status / Armament</label>
                <input 
                  type="text" 
                  value={groupState} 
                  onChange={e => setGroupState(e.target.value)}
                  placeholder={personType === 'suspect' ? 'e.g. Heavily armed' : 'e.g. Cooperative / Terrified'}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-white" 
                />
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              <div className="space-y-1">
                <label className="text-[9px] text-white/50 uppercase font-mono">Sex / Gender</label>
                <select 
                  value={sex} 
                  onChange={e => setSex(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-white cursor-pointer" 
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[9px] text-white/50 uppercase font-mono">Height</label>
                <div className="flex gap-1.5">
                  <input 
                    type="text" 
                    value={height} 
                    onChange={e => setHeight(e.target.value)}
                    placeholder="e.g. 183 cm"
                    className="flex-1 bg-black/40 border border-white/10 rounded-xl px-2 py-2 text-xs text-white" 
                  />
                  <select
                    onChange={e => { if (e.target.value) setHeight(e.target.value); }}
                    className="bg-[#222] border border-white/10 rounded-xl px-2 py-2 text-[10px] text-white cursor-pointer w-20 shrink-0"
                  >
                    <option value="">Preset...</option>
                    <option value="155 cm">155 cm</option>
                    <option value="160 cm">160 cm</option>
                    <option value="165 cm">165 cm</option>
                    <option value="170 cm">170 cm</option>
                    <option value="175 cm">175 cm</option>
                    <option value="180 cm">180 cm</option>
                    <option value="185 cm">185 cm</option>
                    <option value="190 cm">190 cm</option>
                    <option value="195 cm">195 cm</option>
                    <option value="200 cm">200 cm</option>
                  </select>
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[9px] text-white/50 uppercase font-mono">Weight</label>
                <div className="flex gap-1.5">
                  <input 
                    type="text" 
                    value={weight} 
                    onChange={e => setWeight(e.target.value)}
                    placeholder="e.g. 82 kg"
                    className="flex-1 bg-black/40 border border-white/10 rounded-xl px-2 py-2 text-xs text-white" 
                  />
                  <select
                    onChange={e => { if (e.target.value) setWeight(e.target.value); }}
                    className="bg-[#222] border border-white/10 rounded-xl px-2 py-2 text-[10px] text-white cursor-pointer w-20 shrink-0"
                  >
                    <option value="">Preset...</option>
                    <option value="50 kg">50 kg</option>
                    <option value="60 kg">60 kg</option>
                    <option value="70 kg">70 kg</option>
                    <option value="80 kg">80 kg</option>
                    <option value="90 kg">90 kg</option>
                    <option value="100 kg">100 kg</option>
                    <option value="110 kg">110 kg</option>
                    <option value="120 kg">120 kg</option>
                  </select>
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[9px] text-white/50 uppercase font-mono">Build</label>
                <select 
                  value={build} 
                  onChange={e => setBuild(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-white cursor-pointer" 
                >
                  <option value="Normal">Normal</option>
                  <option value="Slim">Slim</option>
                  <option value="Athletic">Athletic</option>
                  <option value="Muscular">Muscular</option>
                  <option value="Heavy">Heavy</option>
                  <option value="Petite">Petite</option>
                  <option value="Stocky">Stocky</option>
                </select>
              </div>
              <div className="space-y-1 col-span-2 md:col-span-1">
                <label className="text-[9px] text-white/50 uppercase font-mono">Date of Birth (D.O.B)</label>
                <div className="flex gap-1.5">
                  <input 
                    type="text" 
                    value={dob} 
                    onChange={e => setDob(e.target.value)}
                    placeholder="DD/MM/YYYY"
                    className="flex-1 bg-black/40 border border-white/10 rounded-xl px-2 py-2 text-xs text-white" 
                  />
                  <select
                    onChange={e => {
                      if (e.target.value) {
                        const age = parseInt(e.target.value, 10);
                        const currentYear = new Date().getFullYear();
                        const year = currentYear - age;
                        setDob(`15/06/${year}`);
                      }
                    }}
                    className="bg-[#222] border border-white/10 rounded-xl px-1 py-2 text-[10px] text-white cursor-pointer w-16 shrink-0"
                  >
                    <option value="">Age...</option>
                    <option value="18">18 y/o</option>
                    <option value="21">21 y/o</option>
                    <option value="25">25 y/o</option>
                    <option value="30">30 y/o</option>
                    <option value="35">35 y/o</option>
                    <option value="40">40 y/o</option>
                    <option value="45">45 y/o</option>
                    <option value="50">50 y/o</option>
                    <option value="60">60 y/o</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-[9px] text-white/50 uppercase font-mono">Profile Image / Group Icon (URL or File)</label>
            <div className="flex flex-col gap-1.5">
              <input 
                type="text" 
                value={image} 
                onChange={e => setImage(e.target.value)}
                placeholder="Image URL..."
                className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white" 
              />
              <div 
                className="border border-dashed border-white/10 hover:border-red-500/50 rounded-xl p-4 flex flex-col items-center justify-center cursor-pointer transition-all bg-black/20 group"
                onDragOver={(e) => { e.preventDefault(); e.stopPropagation(); }}
                onDrop={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  const files = e.dataTransfer.files;
                  if (files && files[0]) {
                    const reader = new FileReader();
                    reader.onload = (event) => {
                      if (event.target?.result) {
                        setImage(event.target.result as string);
                      }
                    };
                    reader.readAsDataURL(files[0]);
                  }
                }}
                onClick={() => document.getElementById('poi-image-upload-file-new')?.click()}
              >
                <input 
                  type="file" 
                  id="poi-image-upload-file-new" 
                  accept="image/*" 
                  className="hidden" 
                  onChange={(e) => {
                    const files = e.target.files;
                    if (files && files[0]) {
                      const reader = new FileReader();
                      reader.onload = (event) => {
                        if (event.target?.result) {
                          setImage(event.target.result as string);
                        }
                      };
                      reader.readAsDataURL(files[0]);
                    }
                  }}
                />
                {image && image.startsWith('data:image/') ? (
                  <span className="text-[10px] text-green-500 font-bold uppercase font-mono flex items-center gap-1">
                    <Check size={12} /> IMAGE SUCCESSFULLY LOADED (DATA-URL)
                  </span>
                ) : (
                  <p className="text-[10px] text-white/40 uppercase font-mono text-center flex items-center gap-1.5 group-hover:text-white/60">
                    <Upload size={14} /> Drop photo here or click to upload
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[9px] text-white/50 uppercase font-mono flex items-center justify-between">
                <span>Background Intel / Notes (English)</span>
                <span className="text-[8px] text-blue-400 font-bold bg-blue-500/10 border border-blue-500/30 px-1.5 py-0.2 rounded font-mono">EN</span>
              </label>
              <textarea 
                value={descEn} 
                onChange={e => { setDescEn(e.target.value); setDesc(e.target.value); }}
                placeholder="Background intel, armament, threat assessment in English..."
                className="w-full h-24 bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-white resize-none" 
              />
            </div>
            <div className="space-y-1">
              <label className="text-[9px] text-white/50 uppercase font-mono flex items-center justify-between">
                <span>Hintergrundinformationen (German / Deutsch)</span>
                <span className="text-[8px] text-yellow-400 font-bold bg-yellow-500/10 border border-yellow-500/30 px-1.5 py-0.2 rounded font-mono">DE</span>
              </label>
              <textarea 
                value={descDe} 
                onChange={e => setDescDe(e.target.value)}
                placeholder="Hintergrundinformationen, Bedrohungslage, Bewaffnung auf Deutsch..."
                className="w-full h-24 bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-white resize-none" 
              />
            </div>
          </div>

          <button 
            onClick={handleAddPerson}
            className="w-full py-2.5 bg-red-600 hover:bg-red-500 text-white font-black rounded-xl text-[10px] uppercase tracking-widest transition-all text-center flex items-center justify-center gap-1.5 shadow-[0_0_15px_rgba(239,68,68,0.2)]"
          >
            <Plus size={14} /> {poiMode === 'group' ? 'Register New Tactical Group' : 'Register New Person Dossier'}
          </button>
        </div>
      )}

      {/* Custom overlays for alerts and confirms */}
      {confirmDialog && confirmDialog.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#111] border border-red-500/30 rounded-2xl max-w-md w-full p-6 shadow-[0_0_30px_rgba(239,68,68,0.15)] text-left">
            <h3 className="text-lg font-black text-red-500 uppercase tracking-wider mb-2 flex items-center gap-2">
              <Skull size={18} className="text-red-500" /> {confirmDialog.title}
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed mb-6 font-mono">
              {confirmDialog.message}
            </p>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmDialog(null)}
                className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-xl text-xs font-mono uppercase font-bold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  confirmDialog.onConfirm();
                  setConfirmDialog(null);
                }}
                className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white rounded-xl text-xs font-mono uppercase font-bold shadow-[0_0_15px_rgba(239,68,68,0.3)]"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {alertDialog && alertDialog.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#111] border border-indigo-500/30 rounded-2xl max-w-md w-full p-6 shadow-[0_0_30px_rgba(99,102,241,0.15)] text-left">
            <h3 className={`text-lg font-black uppercase tracking-wider mb-2 flex items-center gap-2 ${alertDialog.type === 'error' ? 'text-red-500' : 'text-indigo-400'}`}>
              <Sparkles size={18} className={alertDialog.type === 'error' ? 'text-red-500' : 'text-indigo-400'} /> {alertDialog.title}
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed mb-6 font-mono">
              {alertDialog.message}
            </p>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setAlertDialog(null)}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-mono uppercase font-bold shadow-[0_0_15px_rgba(99,102,241,0.3)]"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
