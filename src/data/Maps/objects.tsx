import { appStorage } from '../../lib/appStorage';
import { Img } from '../../components/Img';
import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
    MapPin, Search, ChevronUp, ChevronDown, Circle, Edit2, Crosshair, Flag, X, Check,
    ZoomIn, ZoomOut, Maximize, Minimize, Hand, Target, Skull, Shield, CheckCircle, Undo, Redo, Users, Trash2, Plus, Settings,
    Flame, LogIn, Eye, HeartPulse, Wind, ShieldAlert,
    Bomb, Lock, Unlock, HelpCircle, AlertTriangle, Radio, Activity, Compass, Footprints,
    Sparkles, List, EyeOff, Maximize2, Minimize2, Layers, User,
    Share2, Save, Copy
} from 'lucide-react';
import { type Squad, getUserSquads, saveSquadRoute, getSquadRoutes, squadIdentity, proposeRevision, answerRevision, deleteSquadRoute } from '../../lib/squadDb';
import { notifySquadsChanged, say } from '../../lib/squadCloud';
import { useSquads } from '../../lib/useSquads';
import { encodePlan, isEmptyPlan, isSamePlan, Markers } from '../../lib/plan';
import { useLanguage, getLocalizedPoiDesc, getLocalizedEntryPointDesc } from '../../lib/i18n';
import { showTacticalToast, requestTacticalConfirm } from '../../components/TacticalGlobalToast';

export const CUSTOM_TAC_ICONS = [
    { value: 'flag', label: '🚩 Start / Flag' },
    { value: 'login', label: '🚪 Breach / Door' },
    { value: 'target', label: '🎯 Mission Objective' },
    { value: 'mappin', label: '📌 Marker / Pin' },
    { value: 'skull', label: '💀 Threat / Hostile' },
    { value: 'shield', label: '🛡️ Shield / Cover' },
    { value: 'bomb', label: '💣 Explosive / IED' },
    { value: 'lock', label: '🔒 Locked / Closed' },
    { value: 'unlock', label: '🔓 Open / Unlocked' },
    { value: 'eye', label: '👁️ Sniper / Vantage' },
    { value: 'flame', label: '🔥 Flash / Fire' },
    { value: 'shield_alert', label: '⚠️ Threat Alert' },
    { value: 'heart', label: '🏥 Medevac / Medic' },
    { value: 'activity', label: '⚡ Sensor Activity' },
    { value: 'alert', label: '🚨 Warning / Hazard' },
    { value: 'search', label: '🔍 Intel / Evidence' },
    { value: 'compass', label: '🧭 Compass / Route' },
    { value: 'footprints', label: '👣 Footsteps / Trail' }
];

export const DEFAULT_PLANS = ['Plan A', 'Plan B', 'Plan Blue1', 'Plan Blue2'];

export const getMapPlans = (map: any): string[] => {
    const defaultList = ['Plan A', 'Plan B', 'Plan Blue1', 'Plan Blue2'];
    if (!map) return defaultList;
    const base = map.plans && Array.isArray(map.plans) && map.plans.length > 0
        ? [...map.plans]
        : [...defaultList];
    if (!base.includes('Plan Blue1') && !map.deletedPlans?.includes('Plan Blue1')) {
        base.push('Plan Blue1');
    }
    if (!base.includes('Plan Blue2') && !map.deletedPlans?.includes('Plan Blue2')) {
        base.push('Plan Blue2');
    }
    return base;
};

export const renderCustomIcon = (iconName: string, size: number = 14, className: string = '', style?: React.CSSProperties) => {
    switch (iconName) {
        case 'target': return <Target size={size} className={className} style={style} />;
        case 'skull': return <Skull size={size} className={className} style={style} />;
        case 'shield': return <Shield size={size} className={className} style={style} />;
        case 'flame': return <Flame size={size} className={className} style={style} />;
        case 'login': return <LogIn size={size} className={className} style={style} />;
        case 'eye': return <Eye size={size} className={className} style={style} />;
        case 'heart': return <HeartPulse size={size} className={className} style={style} />;
        case 'wind': return <Wind size={size} className={className} style={style} />;
        case 'shield_alert': return <ShieldAlert size={size} className={className} style={style} />;
        case 'crosshair': return <Crosshair size={size} className={className} style={style} />;
        case 'search': return <Search size={size} className={className} style={style} />;
        case 'mappin': return <MapPin size={size} className={className} style={style} />;
        case 'bomb': return <Bomb size={size} className={className} style={style} />;
        case 'lock': return <Lock size={size} className={className} style={style} />;
        case 'unlock': return <Unlock size={size} className={className} style={style} />;
        case 'help': return <HelpCircle size={size} className={className} style={style} />;
        case 'alert': return <AlertTriangle size={size} className={className} style={style} />;
        case 'radio': return <Radio size={size} className={className} style={style} />;
        case 'activity': return <Activity size={size} className={className} style={style} />;
        case 'compass': return <Compass size={size} className={className} style={style} />;
        case 'footprints': return <Footprints size={size} className={className} style={style} />;
        case 'flag':
        default:
            return <Flag size={size} className={className} style={style} />;
    }
};

const NO_MARKERS: Markers = {};
/** Plans from a shared link that were taken over or hidden. They stay away when the map is opened again. */
const closedSharedPlans = new WeakSet<Markers>();

export const TacticalBlueprint = ({ 
    map, 
    dbUser, 
    userBlueprints, 
    userObjectives, 
    toggleDetailedObj, 
    onUpdateMap = undefined,
    isSuperadmin: isSuperadminProp = undefined,
    initialFloor = undefined,
    initialPlan = undefined,
    initialTeam = undefined,
    initialEntryPointId = undefined,
    sharedPlan = null
}: any) => {
    const { language, t } = useLanguage();
    const currentUsername = dbUser?.email ? dbUser.email.split('@')[0] : null;
    /** Name in squads. Differs from the account name if the callsign was chosen separately. */
    const squadName = squadIdentity(currentUsername);
    const { version: squadVersion } = useSquads();
    const effectiveMap = useMemo(() => {
        if (!map) return map;
        try {
            const raw = appStorage.getItem(`MAP_OVERRIDE_${map.id}`) || appStorage.getItem(`INTACTICS_MAP_DATA_${map.id}`);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && parsed.id === map.id) {
                    const rawTime = Number(parsed.updatedAt) || 0;
                    const mapTime = Number(map.updatedAt) || 0;
                    if (mapTime > rawTime) {
                        return map;
                    }
                    return {
                        ...map,
                        ...parsed,
                        blueprints: Array.isArray(parsed.blueprints) && parsed.blueprints.length > 0 ? parsed.blueprints : (map.blueprints || [{ name: 'Ground Floor', url: map.image || '' }]),
                        entryPoints: Array.isArray(parsed.entryPoints) ? parsed.entryPoints : (map.entryPoints || []),
                        mapObjectivesDetails: Array.isArray(parsed.mapObjectivesDetails) ? parsed.mapObjectivesDetails : (map.mapObjectivesDetails || []),
                        poi: parsed.poi || map.poi || { civilians: [], suspects: [] }
                    };
                }
            }
        } catch (_) {}
        return map;
    }, [map]);
    const entryPoints = effectiveMap?.entryPoints || [];

    // --- ADMIN EDITOR STATES ---
    const [selectedElementForPlacement, setSelectedElementForPlacement] = useState<{ id: string; type: 'entryPoint' | 'softObject' | 'poi'; name: string; poiType?: 'civilian' | 'suspect' } | null>(null);
    const [newEntryPointName, setNewEntryPointName] = useState('');
    const [newEntryPointDesc, setNewEntryPointDesc] = useState('');
    const [newEntryPointImage, setNewEntryPointImage] = useState('');
    const [newEpIcon, setNewEpIcon] = useState('flag');
    
    const [newObjName, setNewObjName] = useState('');
    const [newObjDesc, setNewObjDesc] = useState('');
    const [newObjType, setNewObjType] = useState<'main' | 'soft'>('soft');
    const [newObjIcon, setNewObjIcon] = useState<string>('flag');
    const [newObjColor, setNewObjColor] = useState('bg-orange-500');
    const [newPlanName, setNewPlanName] = useState('');

    // Custom POI states
    const [newCivName, setNewCivName] = useState('');
    const [newCivSex, setNewCivSex] = useState('civilian');
    const [newCivBuild, setNewCivBuild] = useState('Female');
    const [newCivDob, setNewCivDob] = useState('01.01.1990');
    const [newCivImage, setNewCivImage] = useState('');
    const [newCivDesc, setNewCivDesc] = useState('');
    const [newCivDescEn, setNewCivDescEn] = useState('');
    const [newCivDescDe, setNewCivDescDe] = useState('');

    const [editingEpId, setEditingEpId] = useState<string | null>(null);
    const [editingEpName, setEditingEpName] = useState('');
    const [editingEpDesc, setEditingEpDesc] = useState('');
    const [editingEpDescEn, setEditingEpDescEn] = useState('');
    const [editingEpDescDe, setEditingEpDescDe] = useState('');
    const [editingEpImage, setEditingEpImage] = useState('');

    const [editingObjId, setEditingObjId] = useState<string | null>(null);
    const [editingObjName, setEditingObjName] = useState('');
    const [editingObjDesc, setEditingObjDesc] = useState('');
    const [editingObjIcon, setEditingObjIcon] = useState('flag');
    const [editingObjColor, setEditingObjColor] = useState('bg-orange-500');
    const [editingObjImage, setEditingObjImage] = useState('');

    const [editingPoiType, setEditingPoiType] = useState<'civilian' | 'suspect' | null>(null);
    const [editingPoiId, setEditingPoiId] = useState<string | null>(null);
    const [editingPoiName, setEditingPoiName] = useState('');
    const [editingPoiStatus, setEditingPoiStatus] = useState('');
    const [editingPoiDescEn, setEditingPoiDescEn] = useState('');
    const [editingPoiDescDe, setEditingPoiDescDe] = useState('');
    const [editingPoiSex, setEditingPoiSex] = useState('Male');
    const [editingPoiDob, setEditingPoiDob] = useState('');
    const [editingPoiImage, setEditingPoiImage] = useState('');
    const [editingPoiHeight, setEditingPoiHeight] = useState('');
    const [editingPoiWeight, setEditingPoiWeight] = useState('');
    const [editingPoiBuild, setEditingPoiBuild] = useState('');

    const [isTacticalStopped, setIsTacticalStopped] = useState(() => appStorage.getItem('INTACTICS_SUPERADMIN_STOPPED') === 'true');

    const [spawnEpFloor, setSpawnEpFloor] = useState<number | null>(null);
    const [spawnObjFloor, setSpawnObjFloor] = useState<number | null>(null);
    const [newCivFloor, setNewCivFloor] = useState<number | null>(null);
    const [editingEpFloor, setEditingEpFloor] = useState<number | null>(null);
    const [editingObjFloor, setEditingObjFloor] = useState<number | null>(null);
    const [editingPoiFloor, setEditingPoiFloor] = useState<number | null>(null);

    // Sync stopped state
    useEffect(() => {
        const handleStorage = () => {
            setIsTacticalStopped(appStorage.getItem('INTACTICS_SUPERADMIN_STOPPED') === 'true');
        };
        window.addEventListener('storage', handleStorage);
        const interval = setInterval(handleStorage, 1000);
        return () => {
            window.removeEventListener('storage', handleStorage);
            clearInterval(interval);
        };
    }, []);

    // --- STATES ---
    const [activeFloor, setActiveFloor] = useState(0);
    const [scale, setScale] = useState(1);
    const [pan, setPan] = useState({ x: 0, y: 0 });
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [showAdminConsole, setShowAdminConsole] = useState(false);
    const [activePlan, setActivePlan] = useState('Plan A');
    const [blueprintInvert, setBlueprintInvert] = useState<boolean | null>(null);
    const [activeTeam, setActiveTeam] = useState('blue'); // 'blue' | 'red'
    const [activeTool, setActiveTool] = useState('pan'); // 'pan' | 'move' | 'breach' | 'hold' | 'suspect'
    const [showObjectives, setShowObjectives] = useState(true);
    const [activeObjHighlight, setActiveObjHighlight] = useState(null);

    const [selectedEntryPointId, setSelectedEntryPointId] = useState(entryPoints[0]?.id || null);
    const [isEntryPointModalOpen, setIsEntryPointModalOpen] = useState(false);
    const [previewPoint, setPreviewPoint] = useState(null);
    const [previewObjective, setPreviewObjective] = useState<any>(null);
    const [draggedElement, setDraggedElement] = useState<any>(null);

    // Share Squad Link states & Superadmin quick save state
    const [shareModalOpen, setShareModalOpen] = useState(false);
    const [generatedShareUrl, setGeneratedShareUrl] = useState('');
    const [copiedSuccess, setCopiedSuccess] = useState(false);
    const [justSavedBlueprint, setJustSavedBlueprint] = useState(false);

    // Sync incoming initialProps (e.g. from shared link)
    useEffect(() => {
        if (typeof initialFloor === 'number') {
            setActiveFloor(initialFloor);
        }
        if (initialPlan) {
            setActivePlan(initialPlan);
        }
        if (initialTeam === 'blue' || initialTeam === 'red') {
            setActiveTeam(initialTeam);
        }
        if (initialEntryPointId) {
            setSelectedEntryPointId(initialEntryPointId);
        }
    }, [initialFloor, initialPlan, initialTeam, initialEntryPointId]);

    // High performance local drag state for superadmin object drag-and-drop
    const [activeDragItem, setActiveDragItem] = useState<{
        id: string;
        itemType: 'entryPoint' | 'objective' | 'poi';
        poiType?: 'civilian' | 'suspect';
        name?: string;
        x: number;
        y: number;
        hasMoved?: boolean;
    } | null>(null);
    const activeDragItemRef = useRef<typeof activeDragItem>(null);
    activeDragItemRef.current = activeDragItem;
    const justFinishedDragRef = useRef(false);

    // The page decides whether editing is on. Without that information, the rights of the account count.
    const isSuperadmin = isSuperadminProp ?? Boolean(
        dbUser?.email?.toLowerCase().trim().startsWith('superadminfortac') ||
        dbUser?.email?.toLowerCase().trim() === 'franzmichaelb@gmail.com' ||
        dbUser?.role === 'admin' ||
        dbUser?.isAdmin ||
        currentUsername === 'superadminfortac' ||
        currentUsername === 'franzmichaelb' ||
        currentUsername === 'admin' ||
        appStorage.getItem('INTACTICS_ADMIN_MODE') === 'true' ||
        (() => {
            try {
                const savedUser = appStorage.getItem('INTACTICS_LOGGED_IN_USER');
                if (!savedUser) return false;
                const parsed = JSON.parse(savedUser);
                const u = parsed.username?.toLowerCase()?.trim();
                const em = parsed.email?.toLowerCase()?.trim();
                return u === 'superadminfortac' || u === 'franzmichaelb' || u === 'admin' || em === 'franzmichaelb@gmail.com' || parsed.role === 'admin' || parsed.isAdmin === true;
            } catch (_) {
                return false;
            }
        })()
    );

    // Bulletproof window-level drag tracking for tactical mission objects & POIs
    useEffect(() => {
        if (!activeDragItem) return;

        const handleWindowPointerMove = (e: PointerEvent) => {
            const current = activeDragItemRef.current;
            if (!current) return;
            const canvas = document.getElementById(isFullscreen ? "blueprint-map-canvas" : "blueprint-map-canvas-preview") 
                || document.getElementById("blueprint-map-canvas")
                || document.getElementById("blueprint-map-canvas-preview")
                || (document.querySelector('[data-blueprint-canvas="true"]') as HTMLElement);
            if (!canvas) return;
            const rect = canvas.getBoundingClientRect();
            if (!rect.width || !rect.height) return;
            let newX = Math.round(((e.clientX - rect.left) / rect.width) * 100);
            let newY = Math.round(((e.clientY - rect.top) / rect.height) * 100);
            newX = Math.max(0, Math.min(100, newX));
            newY = Math.max(0, Math.min(100, newY));
            const updated = { ...current, x: newX, y: newY, hasMoved: true };
            activeDragItemRef.current = updated;
            setActiveDragItem(updated);
        };

        const handleWindowPointerUp = () => {
            const current = activeDragItemRef.current;
            if (current) {
                if (current.hasMoved) {
                    justFinishedDragRef.current = true;
                    const finalX = current.x;
                    const finalY = current.y;
                    const updatedMap = { ...map };
                    if (current.itemType === 'entryPoint') {
                        updatedMap.entryPoints = (updatedMap.entryPoints || []).map((it: any, itIdx: number) =>
                            (it.id === current.id || it.name === current.name || (!it.id && current.id === `ep_${itIdx}`)) ? { ...it, id: it.id || current.id, x: finalX, y: finalY } : it
                        );
                    } else if (current.itemType === 'poi') {
                        const targetList = current.poiType === 'suspect' ? 'suspects' : 'civilians';
                        if (!updatedMap.poi) updatedMap.poi = { civilians: [], suspects: [] };
                        updatedMap.poi[targetList] = (updatedMap.poi[targetList] || []).map((it: any, itIdx: number) => {
                            const isMatch = it.id === current.id || it.name === current.name || (!it.id && current.id === `${current.poiType === 'suspect' ? 'sus' : 'civ'}_${itIdx}`);
                            return isMatch ? { ...it, id: it.id || current.id, x: finalX, y: finalY } : it;
                        });
                    } else {
                        updatedMap.mapObjectivesDetails = (updatedMap.mapObjectivesDetails || []).map((it: any, itIdx: number) => {
                            const isMatch = it.id === current.id || it.name === current.name || (!it.id && current.id === `obj_${itIdx}`);
                            return isMatch ? { ...it, id: it.id || current.id, x: finalX, y: finalY } : it;
                        });
                    }
                    updatedMap.updatedAt = Date.now();
                    try {
                        const str = JSON.stringify(updatedMap);
                        appStorage.setItem(`MAP_OVERRIDE_${map.id}`, str);
                        appStorage.setItem(`INTACTICS_MAP_DATA_${map.id}`, str);
                    } catch (_) {}
                    if (onUpdateMap) onUpdateMap(updatedMap);
                    setTimeout(() => { justFinishedDragRef.current = false; }, 150);
                }
                activeDragItemRef.current = null;
                setActiveDragItem(null);
                setDraggedElement(null);
            }
        };

        window.addEventListener('pointermove', handleWindowPointerMove);
        window.addEventListener('pointerup', handleWindowPointerUp);
        window.addEventListener('pointercancel', handleWindowPointerUp);
        return () => {
            window.removeEventListener('pointermove', handleWindowPointerMove);
            window.removeEventListener('pointerup', handleWindowPointerUp);
            window.removeEventListener('pointercancel', handleWindowPointerUp);
        };
    }, [activeDragItem ? activeDragItem.id : null, isFullscreen, map, onUpdateMap]);

    // Responsive window & container tracking for adaptive marker scale & decluttering
    const [windowWidth, setWindowWidth] = useState(() => typeof window !== 'undefined' ? window.innerWidth : 1200);
    const [containerWidth, setContainerWidth] = useState<number>(1000);
    const isSmallWindow = windowWidth < 768 || containerWidth < 680;

    useEffect(() => {
        const handleResize = () => {
            setWindowWidth(window.innerWidth);
            if (mapContainerRef.current) {
                setContainerWidth(mapContainerRef.current.clientWidth);
            }
        };
        window.addEventListener('resize', handleResize);
        handleResize();
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const [isMainOpen, setIsMainOpen] = useState(() => typeof window !== 'undefined' ? window.innerWidth >= 1024 : true);
    const [isSoftOpen, setIsSoftOpen] = useState(true);
    
    // Quick floor objects layer visibility state (default enabled for tactical awareness)
    const [showFloorObjects, setShowFloorObjects] = useState<boolean>(true);
    
    // Core Route state (synced with Squad context)
    const [markersData, setMarkersData] = useState<Markers>(NO_MARKERS);
    const [isSharedPlanOpen, setIsSharedPlanOpen] = useState(true);
    const visibleSharedPlan = isSharedPlanOpen && sharedPlan && !closedSharedPlans.has(sharedPlan) ? sharedPlan : null;
    
    // Squad Integration States
    const [selectedSquadId, setSelectedSquadId] = useState<string | null>(() => {
        const usernameKey = currentUsername || 'guest';
        return appStorage.getItem(`ACTIVESQUAD_ID_${usernameKey}`);
    });

    // Custom objective inputs and teammate plan collaboration states
    const [newObjectiveInputName, setNewObjectiveInputName] = useState('');
    const [newObjectiveInputDesc, setNewObjectiveInputDesc] = useState('');
    const [newObjectiveInputIcon, setNewObjectiveInputIcon] = useState('flag');
    const [newObjectiveInputColor, setNewObjectiveInputColor] = useState('bg-orange-500');
    const [newObjectiveInputImage, setNewObjectiveInputImage] = useState('');
    const [editingTeammatePlanName, setEditingTeammatePlanName] = useState<string | null>(null);
    const [squadRevisions, setSquadRevisions] = useState<any[]>([]);
    const [previewRevisionId, setPreviewRevisionId] = useState<string | null>(null);
    const [localEditingObjId, setLocalEditingObjId] = useState<string | null>(null);
    const [localEditingObjName, setLocalEditingObjName] = useState('');
    const [localEditingObjDesc, setLocalEditingObjDesc] = useState('');
    const [localEditingObjIcon, setLocalEditingObjIcon] = useState('flag');
    const [localEditingObjColor, setLocalEditingObjColor] = useState('bg-orange-500');
    const [localEditingObjImage, setLocalEditingObjImage] = useState('');
    const [activeSquad, setActiveSquad] = useState<Squad | null>(null);
    const [isSquadOpen, setIsSquadOpen] = useState(false);
    const [showLeaderPlan, setShowLeaderPlan] = useState(true);
    const [visibleProposals, setVisibleProposals] = useState<string[]>([]); // list of userNames whose routes are overlayed
    const [squadRoutes, setSquadRoutes] = useState<any>({ leaderMarkers: null, proposals: {} });

    useEffect(() => {
        if (currentUsername) {
            const saved = appStorage.getItem(`ACTIVESQUAD_ID_${currentUsername}`);
            if (saved) {
                setSelectedSquadId(saved);
            }
        }
    }, [currentUsername]);

    const [customModal, setCustomModal] = useState<{
        isOpen: boolean;
        type: 'add_floor' | 'delete_floor' | 'rename_floor' | 'alert';
        title: string;
        message: string;
        inputValue?: string;
        index?: number;
    }>({ isOpen: false, type: 'alert', title: '', message: '' });

    const mapContainerRef = useRef<HTMLDivElement | null>(null);
    const previewContainerRef = useRef<HTMLDivElement | null>(null);
    const lastPanRef = useRef({ x: 0, y: 0 });
    const [isPanning, setIsPanning] = useState(false);
    const hasMovedRef = useRef(false);

    const blueprints = (() => {
        let bps = effectiveMap?.blueprints && Array.isArray(effectiveMap.blueprints) && effectiveMap.blueprints.length > 0
            ? [...effectiveMap.blueprints]
            : [{ name: 'Ground Floor', url: effectiveMap?.image || map?.image || '' }];
        return bps;
    })();

    const updateBlueprints = (newBlueprints) => {
        const updatedMap = { ...map, blueprints: newBlueprints };
        if (onUpdateMap) onUpdateMap(updatedMap);
    };

    const moveFloor = (index, direction) => {
        const nextIndex = direction === 'left' ? index - 1 : index + 1;
        if (nextIndex < 0 || nextIndex >= blueprints.length) return;
        const updated = [...blueprints];
        const temp = updated[index];
        updated[index] = updated[nextIndex];
        updated[nextIndex] = temp;

        const swapFloor = (f: number) => (f === index ? nextIndex : f === nextIndex ? index : f);

        const updatedEntryPoints = (map?.entryPoints || []).map((ep: any) => ({
            ...ep,
            floor: swapFloor(ep.floor ?? 0)
        }));
        const updatedObjectives = (map?.mapObjectivesDetails || []).map((o: any) => ({
            ...o,
            floor: swapFloor(o.floor ?? 0)
        }));
        const updatedCivilians = (map?.poi?.civilians || []).map((c: any) => {
            const curF = c.floor ?? (c.floorId !== undefined ? Number(c.floorId) : 0);
            const nextF = swapFloor(curF);
            return {
                ...c,
                floor: nextF,
                floorId: nextF,
                floorName: updated[nextF]?.name || `Floor ${nextF + 1}`
            };
        });
        const updatedSuspects = (map?.poi?.suspects || []).map((s: any) => {
            const curF = s.floor ?? (s.floorId !== undefined ? Number(s.floorId) : 0);
            const nextF = swapFloor(curF);
            return {
                ...s,
                floor: nextF,
                floorId: nextF,
                floorName: updated[nextF]?.name || `Floor ${nextF + 1}`
            };
        });

        const updatedMap = {
            ...map,
            blueprints: updated,
            entryPoints: updatedEntryPoints,
            mapObjectivesDetails: updatedObjectives,
            poi: {
                ...(map?.poi || {}),
                civilians: updatedCivilians,
                suspects: updatedSuspects
            }
        };
        if (onUpdateMap) onUpdateMap(updatedMap);
        setActiveFloor(nextIndex);
    };

    const deleteFloor = (index) => {
        if (blueprints.length <= 1) {
            setCustomModal({
                isOpen: true,
                type: 'alert',
                title: 'Systemfehler',
                message: 'At least one floor must be present!'
            });
            return;
        }
        setCustomModal({
            isOpen: true,
            type: 'delete_floor',
            title: 'Delete Floor?',
            message: `Do you really want to delete floor "${blueprints[index]?.name || `Floor ${index + 1}`}" and remove all objects assigned to it?`,
            index
        });
    };

    const addFloor = () => {
        setCustomModal({
            isOpen: true,
            type: 'add_floor',
            title: 'Add New Floor',
            message: 'Please enter the name for the new floor:',
            inputValue: `Floor ${blueprints.length + 1}`
        });
    };

    const handleCustomModalConfirm = () => {
        if (customModal.type === 'add_floor') {
            const val = customModal.inputValue?.trim();
            if (val) {
                const newFloor = { name: val, url: '' };
                const updated = [...blueprints, newFloor];
                updateBlueprints(updated);
                setActiveFloor(updated.length - 1);
            }
        } else if (customModal.type === 'rename_floor') {
            const val = customModal.inputValue?.trim();
            const index = customModal.index;
            if (val && index !== undefined && index >= 0 && index < blueprints.length) {
                const updated = [...blueprints];
                updated[index] = { ...updated[index], name: val };
                updateBlueprints(updated);
            }
        } else if (customModal.type === 'delete_floor') {
            const index = customModal.index;
            if (index !== undefined && index >= 0 && index < blueprints.length) {
                const updatedBlueprints = blueprints.filter((_, i) => i !== index);

                // Re-index or filter entry points (remove items on deleted floor, shift higher floors down)
                const updatedEntryPoints = (map?.entryPoints || [])
                    .filter((ep: any) => (ep.floor ?? 0) !== index)
                    .map((ep: any) => ((ep.floor ?? 0) > index ? { ...ep, floor: (ep.floor ?? 0) - 1 } : ep));

                // Re-index or filter objectives
                const updatedObjectives = (map?.mapObjectivesDetails || [])
                    .filter((o: any) => (o.floor ?? 0) !== index)
                    .map((o: any) => ((o.floor ?? 0) > index ? { ...o, floor: (o.floor ?? 0) - 1 } : o));

                // Re-index or filter POI civilians
                const updatedCivilians = (map?.poi?.civilians || [])
                    .filter((c: any) => (c.floor ?? (c.floorId !== undefined ? Number(c.floorId) : 0)) !== index)
                    .map((c: any) => {
                        const curF = c.floor ?? (c.floorId !== undefined ? Number(c.floorId) : 0);
                        const nextF = curF > index ? curF - 1 : curF;
                        return {
                            ...c,
                            floor: nextF,
                            floorId: nextF,
                            floorName: updatedBlueprints[nextF]?.name || `Floor ${nextF + 1}`
                        };
                    });

                // Re-index or filter POI suspects
                const updatedSuspects = (map?.poi?.suspects || [])
                    .filter((s: any) => (s.floor ?? (s.floorId !== undefined ? Number(s.floorId) : 0)) !== index)
                    .map((s: any) => {
                        const curF = s.floor ?? (s.floorId !== undefined ? Number(s.floorId) : 0);
                        const nextF = curF > index ? curF - 1 : curF;
                        return {
                            ...s,
                            floor: nextF,
                            floorId: nextF,
                            floorName: updatedBlueprints[nextF]?.name || `Floor ${nextF + 1}`
                        };
                    });

                const nextActiveFloor = Math.min(Math.max(0, activeFloor >= index ? activeFloor - 1 : activeFloor), Math.max(0, updatedBlueprints.length - 1));
                setActiveFloor(nextActiveFloor);

                const updatedMap = {
                    ...map,
                    blueprints: updatedBlueprints,
                    entryPoints: updatedEntryPoints,
                    mapObjectivesDetails: updatedObjectives,
                    poi: {
                        ...(map?.poi || {}),
                        civilians: updatedCivilians,
                        suspects: updatedSuspects
                    }
                };
                if (onUpdateMap) onUpdateMap(updatedMap);
            }
        }
        setCustomModal({ isOpen: false, type: 'alert', title: '', message: '' });
    };
    const objectivesData = effectiveMap?.mapObjectivesDetails || map?.mapObjectivesDetails || [];
    const checkedObjectives = userObjectives?.[map?.id]?.detailedChecked || [];

    const selectedEntryPoint = entryPoints.find(ep => ep.id === selectedEntryPointId) || entryPoints[0];

    // --- ACC PERSISTENCE OF ENTRY POINTS & OPTIONS ---
    const getUserSavedStateKey = () => {
        if (!map) return '';
        const prefix = currentUsername ? `USER_${currentUsername}` : 'GUEST';
        return `MAP_PREFS_${prefix}_${map.id}`;
    };

    const saveUserPreferences = (updates: any) => {
        const key = getUserSavedStateKey();
        if (!key) return;
        try {
            const saved = appStorage.getItem(key);
            const current = saved ? JSON.parse(saved) : {};
            appStorage.setItem(key, JSON.stringify({ ...current, ...updates }));
        } catch (e) {
            console.error('Error saving user preferences:', e);
        }
    };

    const handleShareSquadLink = () => {
        try {
            const params = new URLSearchParams();
            params.set('map', map?.id || '');
            params.set('game', map?.game || (map?.id?.startsWith('pubg') ? 'pubg' : 'ron'));
            params.set('floor', String(activeFloor));
            params.set('plan', activePlan);
            params.set('team', activeTeam);
            if (selectedEntryPointId) {
                params.set('ep', selectedEntryPointId);
            }
            if (checkedObjectives && checkedObjectives.length > 0) {
                params.set('checkedObjs', checkedObjectives.join(','));
            }
            // Include custom map blueprint / objectives / entry points if modified
            if (appStorage.getItem(`MAP_OVERRIDE_${map.id}`)) try {
                const customPayload = {
                    id: map.id,
                    name: map.name,
                    game: map.game,
                    blueprints: blueprints,
                    entryPoints: entryPoints,
                    mapObjectivesDetails: objectivesData,
                    poi: effectiveMap?.poi || map?.poi || { civilians: [], suspects: [] }
                };
                const encodedMap = btoa(unescape(encodeURIComponent(JSON.stringify(customPayload))));
                if (encodedMap.length < 3500) {
                    params.set('tacMap', encodedMap);
                }
            } catch (_) {}

            // The drawn plan goes behind "#": short, and never sent to a server.
            const drawnPlan = isEmptyPlan(markersData) ? '' : `#plan=${encodePlan(markersData)}`;
            const fullUrl = `${window.location.href.split(/[?#]/)[0]}?${params.toString()}${drawnPlan}`;
            setGeneratedShareUrl(fullUrl);

            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(fullUrl).then(() => {
                    setCopiedSuccess(true);
                    setTimeout(() => setCopiedSuccess(false), 3000);
                }).catch(() => {});
            } else {
                try {
                    const ta = document.createElement('textarea');
                    ta.value = fullUrl;
                    document.body.appendChild(ta);
                    ta.select();
                    document.execCommand('copy');
                    document.body.removeChild(ta);
                    setCopiedSuccess(true);
                    setTimeout(() => setCopiedSuccess(false), 3000);
                } catch (_) {}
            }
            setShareModalOpen(true);
        } catch (e) {
            console.error("Error creating share link", e);
        }
    };

    const handleSuperadminSaveBlueprint = () => {
        if (!isSuperadmin) return;
        const now = Date.now();
        const updatedMap = {
            ...map,
            ...effectiveMap,
            blueprints: Array.isArray(blueprints) ? blueprints : (effectiveMap?.blueprints || map?.blueprints),
            entryPoints: Array.isArray(entryPoints) ? entryPoints : (effectiveMap?.entryPoints || map?.entryPoints),
            mapObjectivesDetails: Array.isArray(objectivesData) ? objectivesData : (effectiveMap?.mapObjectivesDetails || map?.mapObjectivesDetails),
            poi: effectiveMap?.poi || map?.poi || { civilians: [], suspects: [] },
            updatedAt: now
        };
        try {
            const str = JSON.stringify(updatedMap);
            appStorage.setItem(`MAP_OVERRIDE_${map.id}`, str);
            appStorage.setItem(`INTACTICS_MAP_DATA_${map.id}`, str);

            // Also persist active floor, plan, team, and selected entry point
            saveUserPreferences({ activeFloor, activePlan, activeTeam, selectedEntryPointId });
            const prefs = { activeFloor, activePlan, activeTeam, selectedEntryPointId };
            appStorage.setItem(`MAP_PREFS_GUEST_${map.id}`, JSON.stringify(prefs));
            if (currentUsername) {
                appStorage.setItem(`MAP_PREFS_USER_${currentUsername}_${map.id}`, JSON.stringify(prefs));
            }

            // Also persist tactical route markers if drawn
            if (markersData && Object.keys(markersData).length > 0) {
                appStorage.setItem(`MAP_TACTICAL_DRAWINGS_${map.id}`, JSON.stringify(markersData));
            }

            // Sync with all storage vaults (draft, published, backup)
            ['INTACTICS_SUPERADMIN_DRAFT', 'INTACTICS_PUBLIC_PUBLISHED', 'INTACTICS_CUSTOM_COLLECTIONS_BACKUP'].forEach(vaultKey => {
                const vaultRaw = appStorage.getItem(vaultKey);
                try {
                    const parsed = vaultRaw ? JSON.parse(vaultRaw) : {};
                    if (updatedMap.game === 'pubg') {
                        const mList = parsed.pubgMaps || [];
                        const idx = mList.findIndex((m: any) => m.id === updatedMap.id);
                        if (idx >= 0) mList[idx] = updatedMap; else mList.push(updatedMap);
                        parsed.pubgMaps = mList;
                    } else {
                        const mList = parsed.ronMaps || [];
                        const idx = mList.findIndex((m: any) => m.id === updatedMap.id);
                        if (idx >= 0) mList[idx] = updatedMap; else mList.push(updatedMap);
                        parsed.ronMaps = mList;
                    }
                    parsed.updatedAt = now;
                    appStorage.setItem(vaultKey, JSON.stringify(parsed));
                } catch (_) {}
            });
            appStorage.setItem('INTACTICS_CUSTOM_COLLECTIONS_TIME', String(now));

            if (onUpdateMap) {
                onUpdateMap(updatedMap);
            }

            window.dispatchEvent(new Event('storage'));
        } catch (_) {}
        setJustSavedBlueprint(true);
        setTimeout(() => setJustSavedBlueprint(false), 3000);
    };

    // Load saved preferences on mount or map change
    useEffect(() => {
        if (typeof initialFloor === 'number' || initialPlan || initialEntryPointId) {
            return;
        }
        const key = getUserSavedStateKey();
        if (!key) return;
        const saved = appStorage.getItem(key);
        if (saved) {
            try {
                const prefs = JSON.parse(saved);
                if (prefs.selectedEntryPointId !== undefined && entryPoints.some(ep => ep.id === prefs.selectedEntryPointId)) {
                    setSelectedEntryPointId(prefs.selectedEntryPointId);
                } else if (entryPoints.length > 0) {
                    const firstEpOnFloor = entryPoints.find(ep => (ep.floor ?? 0) === (prefs.activeFloor || 0));
                    setSelectedEntryPointId(firstEpOnFloor?.id || entryPoints[0].id);
                }
                if (prefs.activeFloor !== undefined) {
                    setActiveFloor(prefs.activeFloor);
                } else {
                    setActiveFloor(0);
                }
                if (prefs.activePlan !== undefined) {
                    setActivePlan(prefs.activePlan);
                } else {
                    setActivePlan('Plan A');
                }
                if (prefs.activeTeam !== undefined) {
                    setActiveTeam(prefs.activeTeam);
                } else {
                    setActiveTeam('blue');
                }
            } catch (e) {
                console.error(e);
            }
        } else {
            // Default reset
            const defaultEp = entryPoints.find(ep => (ep.floor ?? 0) === 0) || entryPoints[0];
            setSelectedEntryPointId(defaultEp?.id || null);
            setActiveFloor(0);
            setActivePlan('Plan A');
            setActiveTeam('blue');
        }
    }, [map?.id, currentUsername, entryPoints.length]);

    const handleFloorChange = (floorIndex) => {
        setActiveFloor(floorIndex);
        saveUserPreferences({ activeFloor: floorIndex });
        
        // Match entry points to active floor
        const floorEPs = entryPoints.filter(ep => (ep.floor ?? 0) === floorIndex);
        if (floorEPs.length > 0) {
            const exists = floorEPs.some(ep => ep.id === selectedEntryPointId);
            if (!exists) {
                setSelectedEntryPointId(floorEPs[0].id);
                saveUserPreferences({ selectedEntryPointId: floorEPs[0].id });
            }
        }
    };

    useEffect(() => {
        if (entryPoints.length > 0 && !selectedEntryPointId) {
            setSelectedEntryPointId(entryPoints[0].id);
        }
    }, [map, entryPoints]);

    // --- SQUAD INTEGRATION SYNC & LOADER ---
    /** The plan kept outside squads. Maps with a plan drawn by the superadmin start with that one. */
    const readDraft = (): Markers => {
        try {
            return JSON.parse(appStorage.getItem(`DRAFT_ROUTE_${map.id}`) || appStorage.getItem(`MAP_TACTICAL_DRAWINGS_${map.id}`) || '{}') || {};
        } catch (_) {
            return {};
        }
    };

    const readOwnPlan = (squad: any): Markers => {
        if (!squad) return readDraft();
        const routes = getSquadRoutes(squad.id, map.id);
        return (squad.leader === squadName ? routes.leaderMarkers : routes.proposals?.[squadName as string]) || {};
    };

    /** Which plan is on the canvas: squad, map and player. */
    const shownPlanKey = useRef('');
    /** Last state of the own plan in storage. Only a change from outside may replace what is on the canvas. */
    const storedPlan = useRef<Markers>({});

    // Follows every change of squads and plans, also from other devices, tabs and the second planner on this page.
    useEffect(() => {
        if (!map) return;
        const squads = squadName ? getUserSquads(squadName) : [];
        const squad = squads.find(s => s.id === selectedSquadId) || squads[0] || null;
        setActiveSquad(squad);
        const routes = squad ? getSquadRoutes(squad.id, map.id) : { leaderMarkers: null, proposals: {}, revisions: [] };
        setSquadRoutes(routes);
        setSquadRevisions(routes.revisions || []);

        const ownPlan = readOwnPlan(squad);
        const isChangedElsewhere = !isSamePlan(ownPlan, storedPlan.current);
        storedPlan.current = ownPlan;
        const planKey = `${squad?.id || 'draft'}/${map.id}/${squadName}`;
        if (planKey !== shownPlanKey.current) {
            shownPlanKey.current = planKey;
            setEditingTeammatePlanName(null);
            setPreviewRevisionId(null);
            setMarkersData(ownPlan);
        } else if (!editingTeammatePlanName && isChangedElsewhere && !isSamePlan(ownPlan, markersData)) {
            setMarkersData(ownPlan);
        }
    }, [squadName, map?.id, selectedSquadId, squadVersion]);

    const showAnswer = (answer: { success: boolean; message: string }) =>
        showTacticalToast(answer.message, answer.success ? 'success' : 'error');

    // --- WORK ON A COPY OF SOMEONE'S PLAN ---
    const startEditingCopy = async (operator: string, plan: Markers | null | undefined) => {
        const confirmed = await requestTacticalConfirm({
            title: say('Plan kopieren', 'Copy plan'),
            message: say(
                `Du bearbeitest eine Kopie des Plans von ${operator}. Dein eigener Plan bleibt gespeichert.`,
                `You edit a copy of the plan by ${operator}. Your own plan stays saved.`
            ),
            confirmLabel: say('Kopie bearbeiten', 'Edit copy'),
            cancelLabel: say('Abbrechen', 'Cancel'),
            variant: 'info'
        });
        if (!confirmed) return;
        setEditingTeammatePlanName(operator);
        setMarkersData(JSON.parse(JSON.stringify(plan || {})));
    };

    const stopEditingCopy = () => {
        setEditingTeammatePlanName(null);
        setMarkersData(readOwnPlan(activeSquad));
    };

    const sendCopyAsProposal = async () => {
        if (!activeSquad || !squadName || !editingTeammatePlanName) return;
        const answer = await proposeRevision(activeSquad.id, map.id, squadName, editingTeammatePlanName, markersData);
        showAnswer(answer);
        if (answer.success) stopEditingCopy();
    };

    const answerProposal = async (revisionId: string, isApproved: boolean) => {
        const answer = await answerRevision(activeSquad.id, map.id, revisionId, isApproved);
        showAnswer(answer);
        if (answer.success) setPreviewRevisionId(null);
    };

    const removeProposalRoute = async (operator: string) => {
        const answer = await deleteSquadRoute(activeSquad.id, map.id, operator);
        showAnswer(answer);
        if (answer.success) setVisibleProposals(prev => prev.filter(name => name !== operator));
    };

    // --- PLAN FROM A SHARED LINK ---
    const closeSharedPlan = () => {
        closedSharedPlans.add(sharedPlan);
        setIsSharedPlanOpen(false);
    };

    const adoptSharedPlan = async () => {
        const isReplacing = !isEmptyPlan(readOwnPlan(activeSquad));
        if (isReplacing && !await requestTacticalConfirm({
            title: say('Eigenen Plan ersetzen?', 'Replace your plan?'),
            message: say('Du hast für diese Map schon einen Plan. Der geteilte Plan ersetzt ihn.', 'You already have a plan for this map. The shared plan replaces it.'),
            confirmLabel: say('Ersetzen', 'Replace'),
            cancelLabel: say('Abbrechen', 'Cancel'),
            variant: 'warning'
        })) return;
        setEditingTeammatePlanName(null);
        setMarkersData(sharedPlan);
        closeSharedPlan();
    };

    const sharedPlanBar = visibleSharedPlan && (
        <div className="flex flex-wrap items-center gap-2 px-3 py-2 bg-black/90 backdrop-blur-md border border-fuchsia-500/40 rounded-xl text-[10px] text-white shadow-xl pointer-events-auto">
            <span className="w-2 h-2 rounded-full bg-fuchsia-500" />
            <span className="font-bold">{say('Geteilter Plan', 'Shared plan')}</span>
            <button type="button" onClick={adoptSharedPlan} className="px-2.5 py-1 rounded-lg bg-fuchsia-600 hover:bg-fuchsia-500 font-bold cursor-pointer">{say('Übernehmen', 'Use')}</button>
            <button type="button" onClick={closeSharedPlan} className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer">{say('Ausblenden', 'Hide')}</button>
        </div>
    );

    // --- AUTO-SAVE ON MARKERS MUTATION ---
    useEffect(() => {
        // A copy of someone else's plan is only sent as a proposal, never saved as the own plan.
        if (!map || markersData === NO_MARKERS || editingTeammatePlanName) return;
        if (isSamePlan(markersData, readOwnPlan(activeSquad))) return;
        if (activeSquad && squadName) {
            saveSquadRoute(activeSquad.id, map.id, squadName, markersData);
        } else {
            appStorage.setItem(`DRAFT_ROUTE_${map.id}`, JSON.stringify(markersData));
        }
        storedPlan.current = readOwnPlan(activeSquad);
        notifySquadsChanged();
    }, [markersData]);

    const currentFloorKey = `${activePlan}_${activeFloor}`;

    const getFloorData = (data) => {
        const fd = data[currentFloorKey];
        if (!fd) return { blue: { past: [], present: [], future: [] }, red: { past: [], present: [], future: [] } };
        // Legacy conversion helper
        if (fd.present) {
            return {
                blue: { past: fd.past || [], present: fd.present || [], future: fd.future || [] },
                red: { past: [], present: [], future: [] }
            };
        }
        return fd;
    };

    const floorData = getFloorData(markersData);
    const teamData = floorData[activeTeam] || { past: [], present: [], future: [] };

    const canUndo = teamData.past.length > 0;
    const canRedo = teamData.future.length > 0;

    // --- INTERACTION LOGIC (PAN, ZOOM, DRAW & SCROLL LOCK) ---
    // 1. Lock document body scrolling when in fullscreen tactical planner
    useEffect(() => {
        if (isFullscreen) {
            const originalOverflow = document.body.style.overflow;
            const originalTouchAction = document.body.style.touchAction;
            document.body.style.overflow = 'hidden';
            document.body.style.touchAction = 'none';
            return () => {
                document.body.style.overflow = originalOverflow;
                document.body.style.touchAction = originalTouchAction;
            };
        }
    }, [isFullscreen]);

    // 2. Wheel zoom & prevent background scrolling when hovering over map
    useEffect(() => {
        const fullEl = mapContainerRef.current as HTMLElement | null;
        const prevEl = previewContainerRef.current as HTMLElement | null;

        const onWheel = (e: WheelEvent) => {
            e.preventDefault();
            e.stopPropagation();
            const zoomSensitivity = 0.0018;
            setScale(s => Math.max(0.6, Math.min(s - e.deltaY * zoomSensitivity, 5)));
        };

        if (fullEl && isFullscreen) {
            fullEl.addEventListener('wheel', onWheel, { passive: false });
        }
        if (prevEl && !isFullscreen) {
            prevEl.addEventListener('wheel', onWheel, { passive: false });
        }

        return () => {
            if (fullEl) fullEl.removeEventListener('wheel', onWheel);
            if (prevEl) prevEl.removeEventListener('wheel', onWheel);
        };
    }, [isFullscreen]);

    const handlePointerDown = (e: any) => {
        if (draggedElement) return;
        hasMovedRef.current = false;

        if (e.button === 2 || e.button === 1 || activeTool === 'pan' || (e.touches && e.touches.length > 1) || (!isFullscreen && (scale > 1.05 || e.button === 0))) {
            setIsPanning(true);
            lastPanRef.current = {
                x: e.clientX || (e.touches && e.touches[0].clientX),
                y: e.clientY || (e.touches && e.touches[0].clientY)
            };
        }
    };

    const handlePointerMove = (e: any) => {
        if (!isPanning || draggedElement) return;
        hasMovedRef.current = true;

        const clientX = e.clientX || (e.touches && e.touches[0].clientX);
        const clientY = e.clientY || (e.touches && e.touches[0].clientY);
        const dx = clientX - lastPanRef.current.x;
        const dy = clientY - lastPanRef.current.y;

        setPan(prev => ({ x: prev.x + dx, y: prev.y + dy }));
        lastPanRef.current = { x: clientX, y: clientY };
    };

    const handlePointerUp = () => { setIsPanning(false); };

    const handleDoubleClick = (e: any) => {
        e.preventDefault();
        setScale(1);
        setPan({ x: 0, y: 0 });
    };

    const handleMapClick = (e) => {
        if (isPanning || hasMovedRef.current || e.button === 2) return;

        const rect = e.currentTarget.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const x = Math.max(0, Math.min(100, Math.round(((e.clientX - rect.left) / rect.width) * 100)));
        const y = Math.max(0, Math.min(100, Math.round(((e.clientY - rect.top) / rect.height) * 100)));

        // Intercept if placement mode is active
        const isAdminLogged = isSuperadmin;
        if (isAdminLogged && selectedElementForPlacement) {
            const updatedMap = { ...map };
            if (selectedElementForPlacement.type === 'entryPoint') {
                updatedMap.entryPoints = (updatedMap.entryPoints || []).map((ep: any, itIdx: number) => {
                    const isMatch = ep.id === selectedElementForPlacement.id || ep.name === selectedElementForPlacement.name || (!ep.id && selectedElementForPlacement.id === `ep_${itIdx}`);
                    return isMatch ? { ...ep, id: ep.id || selectedElementForPlacement.id, x, y, floor: activeFloor } : ep;
                });
            } else if (selectedElementForPlacement.type === 'poi') {
                const targetList = selectedElementForPlacement.poiType === 'suspect' ? 'suspects' : 'civilians';
                if (!updatedMap.poi) updatedMap.poi = { civilians: [], suspects: [] };
                updatedMap.poi[targetList] = (updatedMap.poi[targetList] || []).map((p: any, itIdx: number) => {
                    const isMatch = p.id === selectedElementForPlacement.id || p.name === selectedElementForPlacement.name || (!p.id && selectedElementForPlacement.id === `${selectedElementForPlacement.poiType === 'suspect' ? 'sus' : 'civ'}_${itIdx}`);
                    return isMatch ? { ...p, id: p.id || selectedElementForPlacement.id, x, y, floor: activeFloor } : p;
                });
            } else {
                updatedMap.mapObjectivesDetails = (updatedMap.mapObjectivesDetails || []).map((o: any, itIdx: number) => {
                    const isMatch = o.id === selectedElementForPlacement.id || o.name === selectedElementForPlacement.name || (!o.id && selectedElementForPlacement.id === `obj_${itIdx}`);
                    return isMatch ? { ...o, id: o.id || selectedElementForPlacement.id, x, y, floor: activeFloor } : o;
                });
            }
            if (onUpdateMap) onUpdateMap(updatedMap);
            setSelectedElementForPlacement(null);
            return;
        }

        if (!isFullscreen || activeTool === 'pan') return;

        const newMarker = { id: Date.now(), x, y, type: activeTool };

        setMarkersData(prev => {
            const fd = getFloorData(prev);
            const td = fd[activeTeam] || { past: [], present: [], future: [] };
            return {
                ...prev,
                [currentFloorKey]: {
                    ...fd,
                    [activeTeam]: {
                        past: [...td.past, td.present],
                        present: [...td.present, newMarker],
                        future: []
                    }
                }
            };
        });
    };

    const handleMarkerDoubleClick = (e, mId, team) => {
        e.stopPropagation();
        setMarkersData(prev => {
            const fd = getFloorData(prev);
            const td = fd[team] || { past: [], present: [], future: [] };
            return {
                ...prev,
                [currentFloorKey]: {
                    ...fd,
                    [team]: {
                        past: [...td.past, td.present],
                        present: td.present.filter(m => m.id !== mId),
                        future: []
                    }
                }
            };
        });
    };

    const undo = () => {
        setMarkersData(prev => {
            const fd = getFloorData(prev);
            const td = fd[activeTeam];
            if (!td || td.past.length === 0) return prev;

            const newPast = [...td.past];
            return {
                ...prev,
                [currentFloorKey]: {
                    ...fd,
                    [activeTeam]: {
                        past: newPast,
                        present: newPast.pop(),
                        future: [td.present, ...td.future]
                    }
                }
            };
        });
    };

    const redo = () => {
        setMarkersData(prev => {
            const fd = getFloorData(prev);
            const td = fd[activeTeam];
            if (!td || td.future.length === 0) return prev;

            const newFuture = [...td.future];
            return {
                ...prev,
                [currentFloorKey]: {
                    ...fd,
                    [activeTeam]: {
                        past: [...td.past, td.present],
                        present: newFuture.shift(),
                        future: newFuture
                    }
                }
            };
        });
    };

    const clearMarkers = () => {
        setMarkersData(prev => {
            const fd = getFloorData(prev);
            const td = fd[activeTeam];
            if (!td || td.present.length === 0) return prev;

            return {
                ...prev,
                [currentFloorKey]: {
                    ...fd,
                    [activeTeam]: {
                        past: [...td.past, td.present],
                        present: [],
                        future: []
                    }
                }
            };
        });
    };

    const handleShowObjective = (obj) => {
        if (activeFloor !== obj.floor) setActiveFloor(obj.floor);
        setActiveObjHighlight(obj.id);
        setTimeout(() => setActiveObjHighlight(null), 3000);
    };

    const getTeamColor = (team) => team === 'red' ? 'text-red-500' : 'text-blue-500';
    const getTeamHex = (team) => team === 'red' ? '#ef4444' : '#3b82f6';

    const renderMarkerIcon = (type, team, colorHex?: string) => {
        const colorClass = colorHex ? '' : (type === 'suspect' ? 'text-orange-500' : getTeamColor(team));
        const styleObj = colorHex ? { color: colorHex } : {};
        switch (type) {
            case 'breach': return <Target size={20} className={`${colorClass} drop-shadow-md`} style={styleObj} />;
            case 'suspect': return <Skull size={20} className={`${colorClass} drop-shadow-md`} style={styleObj} />;
            case 'hold': return <Shield size={20} className={`${colorClass} drop-shadow-md`} style={styleObj} />;
            case 'flashbang': return <Flame size={20} className={`${colorClass} drop-shadow-md`} style={styleObj} />;
            case 'door': return <LogIn size={20} className={`${colorClass} drop-shadow-md`} style={styleObj} />;
            case 'sniper': return <Eye size={20} className={`${colorClass} drop-shadow-md`} style={styleObj} />;
            case 'heal': return <HeartPulse size={20} className={`${colorClass} drop-shadow-md`} style={styleObj} />;
            case 'smoke': return <Wind size={20} className={`${colorClass} drop-shadow-md`} style={styleObj} />;
            case 'shield_riot': return <ShieldAlert size={20} className={`${colorClass} drop-shadow-md`} style={styleObj} />;
            case 'move': default: return <MapPin size={24} className={`${colorClass} drop-shadow-md`} style={styleObj} />;
        }
    };

    // --- VECTOR DRAWINGS (WITH STROKE PROTECTION & MULTI-USER MARKERS) ---
    const renderTeamLines = (team, markers, customColorHex?: string, opName?: string) => {
        let lastNode = null;
        return markers.map((m, i) => {
            if (m.type === 'suspect') { lastNode = null; return null; }

            const current = m;
            const prev = lastNode;
            lastNode = current;

            if (!prev) return null;
            return (
                <line
                    key={`line-${opName || 'self'}-${team}-${i}`}
                    x1={`${prev.x}%`} y1={`${prev.y}%`}
                    x2={`${current.x}%`} y2={`${current.y}%`}
                    stroke={customColorHex || getTeamHex(team)}
                    strokeWidth={3}
                    strokeDasharray={customColorHex ? "4,4" : "6,6"}
                    vectorEffect="non-scaling-stroke" // Prevents stroke lines from shrinking on resize/zoom out
                    style={{ filter: 'drop-shadow(0px 2px 4px rgba(0,0,0,0.8))' }}
                />
            );
        });
    };

    const renderMarkersForTeam = (team, markers, customColorHex?: string, isInteractive = true, opName?: string) => {
        return markers.map((m, mIdx) => {
            // SCALE COMPENSATION: Ensure icons do not shrink when zooming out or grow too massive when zoomed in
            // When interactive (fullscreen planner), dynamic scale compensation is active!
            const compScale = isInteractive && isFullscreen ? Math.max(0.6, 1 / scale) : 1;
            return (
                <div
                    key={`marker-${opName || 'self'}-${team}-${m.id ?? mIdx}-${mIdx}`}
                    onDoubleClick={isInteractive ? (e) => handleMarkerDoubleClick(e, m.id, team) : undefined}
                    onPointerDown={isInteractive ? (e) => {
                        e.stopPropagation();
                        try {
                            (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
                        } catch(_) {}
                        setDraggedElement({ id: m.id, type: 'waypoint', team } as any);
                    } : undefined}
                    onPointerMove={isInteractive ? (e) => {
                        if (!draggedElement || draggedElement.id !== m.id || draggedElement.type !== 'waypoint' || (draggedElement as any).team !== team) return;
                        e.stopPropagation();
                        const canvas = document.getElementById('blueprint-map-canvas');
                        if (!canvas) return;
                        const rect = canvas.getBoundingClientRect();
                        let newX = Math.round(((e.clientX - rect.left) / rect.width) * 100);
                        let newY = Math.round(((e.clientY - rect.top) / rect.height) * 100);
                        newX = Math.max(0, Math.min(100, newX));
                        newY = Math.max(0, Math.min(100, newY));

                        setMarkersData(prev => {
                            const fd = getFloorData(prev);
                            const td = fd[team] || { past: [], present: [], future: [] };
                            
                            return {
                                ...prev,
                                [currentFloorKey]: {
                                    ...fd,
                                    [team]: {
                                        ...td,
                                        present: td.present.map(item => {
                                            if (item.id === m.id) {
                                                return { ...item, x: newX, y: newY };
                                            }
                                            return item;
                                        })
                                    }
                                }
                            };
                        });
                    } : undefined}
                    onPointerUp={isInteractive ? (e) => {
                        e.stopPropagation();
                        try {
                            (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
                        } catch(_) {}
                        setDraggedElement(null);
                    } : undefined}
                    className={`absolute z-20 cursor-move select-none pointer-events-auto transition-transform`}
                    style={{
                        left: `${m.x}%`,
                        top: `${m.y}%`,
                        transform: m.type === 'move' 
                            ? `translate(-50%, -100%) scale(${compScale})` 
                            : `translate(-50%, -50%) scale(${compScale})`,
                        transformOrigin: m.type === 'move' ? 'bottom center' : 'center center'
                    }}
                    title={opName ? `Planer: ${opName}` : "Doppelklick zum Entfernen, Ziehen zum Bewegen"}
                >
                    {renderMarkerIcon(m.type, team, customColorHex)}
                </div>
            );
        });
    };

    const activeBlueprint = blueprints[activeFloor] || blueprints[0];
    let displayImage = '';
    if (activeBlueprint?.planUrls?.[activePlan]) {
        displayImage = activeBlueprint.planUrls[activePlan];
    } else if (activePlan === 'Plan A') {
        displayImage = activeBlueprint?.planAUrl || map?.planAImage || activeBlueprint?.url || map?.image || '';
    } else if (activePlan === 'Plan B') {
        displayImage = activeBlueprint?.planBUrl || map?.planBImage || activeBlueprint?.planAUrl || map?.planAImage || activeBlueprint?.url || map?.image || '';
    } else if (activePlan === 'Plan Blue1' || activePlan === 'Plan Blue 1' || activePlan === 'Blue1' || activePlan === 'Blue 1') {
        displayImage = activeBlueprint?.planUrls?.['Plan Blue1'] 
            || activeBlueprint?.planUrls?.['Blue1'] 
            || activeBlueprint?.blue1Url 
            || map?.blue1Image 
            || map?.planBlue1Image 
            || (map?.id === 'ron_gas' ? 'https://images.steamusercontent.com/ugc/2523778827659601613/1C290698DF614012E3FCB7B8DDCB485652BE9376/' : '');
    } else if (activePlan === 'Plan Blue2' || activePlan === 'Plan Blue 2' || activePlan === 'Blue2' || activePlan === 'Blue 2') {
        displayImage = activeBlueprint?.planUrls?.['Plan Blue2'] 
            || activeBlueprint?.planUrls?.['Blue2'] 
            || activeBlueprint?.blue2Url 
            || map?.blue2Image 
            || map?.planBlue2Image 
            || activeBlueprint?.planUrls?.['Plan Blue1'] 
            || map?.blue1Image 
            || (map?.id === 'ron_gas' ? 'https://images.steamusercontent.com/ugc/2523778827659601613/1C290698DF614012E3FCB7B8DDCB485652BE9376/' : '');
    } else {
        displayImage = activeBlueprint?.url || map?.image || '';
    }

    const isBlueprintCard = 
        activePlan === 'Plan Blue1' || 
        activePlan === 'Plan Blue2' || 
        activePlan?.toLowerCase().includes('blue') || 
        (Boolean(displayImage) && (displayImage.includes('steamusercontent') || displayImage.toLowerCase().includes('blueprint')));

    const mainObjectives = objectivesData.filter(o => o.type === 'main');
    const softObjectives = objectivesData.filter(o => o.type === 'soft');

    // MAPPED COLORS FOR SPECIAL MEMBER OVERLAYS
    const OVERLAY_COLORS = ['#38bdf8', '#f97316', '#ec4899', '#8b5cf6', '#eab308'];

    // --- FLOOR ITEMS FOR ACTIVE FLOOR ---
    const visibleFloorEPs = entryPoints.filter(ep => (ep.floor ?? 0) === activeFloor);
    const allFloorObjs = objectivesData.filter(o => (o.floor ?? 0) === activeFloor);
    const visibleFloorObjs = (showObjectives && showFloorObjects) ? allFloorObjs : [];

    // --- POI PERSONS & POINT-OF-INTEREST MARKERS ---
    // Tagged with floor ID and ONLY rendered when their corresponding floor level is active!
    const allMapPois = [
        ...(map?.poi?.civilians || []).map((c: any, idx: number) => ({
            ...c,
            unplaced: c.x === undefined && c.placed === false,
            id: c.id || `civ_${idx}`,
            poiType: 'civilian' as const,
            floor: c.floor ?? (c.floorId !== undefined ? Number(c.floorId) : 0),
            floorId: c.floorId ?? c.floor ?? 0,
            floorName: c.floorName || blueprints[c.floor ?? 0]?.name || `Floor ${(c.floor ?? 0) + 1}`,
            x: c.x ?? (idx === 0 ? 35 : 30 + (idx * 16) % 55),
            y: c.y ?? (idx === 0 ? 45 : 40 + (idx * 14) % 45)
        })),
        ...(map?.poi?.suspects || []).map((s: any, idx: number) => ({
            ...s,
            unplaced: s.x === undefined && s.placed === false,
            id: s.id || `sus_${idx}`,
            poiType: 'suspect' as const,
            floor: s.floor ?? (s.floorId !== undefined ? Number(s.floorId) : 0),
            floorId: s.floorId ?? s.floor ?? 0,
            floorName: s.floorName || blueprints[s.floor ?? 0]?.name || `Floor ${(s.floor ?? 0) + 1}`,
            x: s.x ?? (idx === 0 ? 72 : 55 + (idx * 16) % 35),
            y: s.y ?? (idx === 0 ? 38 : 30 + (idx * 15) % 45)
        }))
    ];

    // CRITICAL: Point-of-interest markers are only rendered when their corresponding floor level is active!
    const visibleFloorPois = showFloorObjects 
        ? allMapPois.filter(p => !p.unplaced && (p.floor ?? p.floorId ?? 0) === activeFloor)
        : [];

    const floorObjectCount = visibleFloorEPs.length + allFloorObjs.length + visibleFloorPois.length;

    interface FloorItem {
        id: string; // unique composite key: ep-${ep.id}, obj-${o.id}, or poi-${poiType}-${p.id}
        rawId: string; // original raw id for mutations
        itemType: 'entryPoint' | 'objective' | 'poi';
        name: string;
        desc?: string;
        x: number;
        y: number;
        floor: number;
        floorId?: string | number;
        floorName?: string;
        raw: any;
        color?: string;
        icon?: string;
        previewImage?: string;
        isCompleted?: boolean;
        poiType?: 'civilian' | 'suspect';
        threatLevel?: string;
    }

    const floorItems: FloorItem[] = [
        ...visibleFloorEPs.map((ep, idx) => ({
            id: `ep-${ep.id || idx}`,
            rawId: ep.id || `ep_${idx}`,
            itemType: 'entryPoint' as const,
            name: ep.name,
            desc: ep.desc,
            x: ep.x,
            y: ep.y,
            floor: ep.floor ?? 0,
            previewImage: ep.previewImage,
            raw: ep,
        })),
        ...visibleFloorObjs.map((o, idx) => ({
            id: `obj-${o.id || idx}`,
            rawId: o.id || `obj_${idx}`,
            itemType: 'objective' as const,
            name: o.name,
            desc: o.desc,
            x: o.x,
            y: o.y,
            floor: o.floor ?? 0,
            color: o.color,
            icon: o.icon,
            previewImage: o.previewImage,
            isCompleted: checkedObjectives.includes(o.id),
            raw: o,
        })),
        ...visibleFloorPois.map((p, idx) => ({
            id: `poi-${p.poiType}-${p.id || idx}`,
            rawId: p.id || `${p.poiType}_${idx}`,
            itemType: 'poi' as const,
            poiType: p.poiType,
            name: p.name,
            desc: p.desc || p.status,
            x: p.x,
            y: p.y,
            floor: p.floor,
            floorId: p.floorId,
            floorName: p.floorName,
            color: p.poiType === 'suspect' ? 'bg-red-600' : 'bg-emerald-600',
            icon: p.poiType === 'suspect' ? 'skull' : 'user',
            previewImage: p.image,
            threatLevel: p.threatLevel || (p.poiType === 'suspect' ? 'high' : 'low'),
            raw: p
        }))
    ];

    const renderMapArea = (interactive: boolean) => (
        <div
            className="absolute inset-0 overflow-hidden touch-none rounded-2xl md:rounded-[2rem] overscroll-contain select-none [container-type:size]"
            ref={interactive ? mapContainerRef : previewContainerRef}
            onContextMenu={(e) => e.preventDefault()}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            onDoubleClick={handleDoubleClick}
        >
            {/* Ambient Blurry Backdrop around the map image */}
            {displayImage && (
                <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
                    <Img
                        src={displayImage}
                        alt=""
                        aria-hidden="true"
                        className="w-full h-full object-cover blur-3xl opacity-40 scale-125 filter contrast-125 brightness-75 transition-all duration-500"
                        draggable={false}
                    />
                    <div className="absolute inset-0 bg-black/45 backdrop-blur-2xl" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#020205] via-transparent to-[#020205]/75" />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#020205]/80 via-transparent to-[#020205]/80" />
                </div>
            )}

            {/* Inner blurry edge vignette for soft feathered borders */}
            <div className="absolute inset-0 pointer-events-none z-10 shadow-[inset_0_0_60px_rgba(0,0,0,0.85)] rounded-2xl md:rounded-[2rem]" />

            <div
                className="absolute inset-0 w-full h-full flex items-center justify-center z-10"
                style={{
                    transform: `translate(${pan.x}px, ${pan.y}px)`,
                    transition: isPanning ? 'none' : 'transform 0.1s ease-out'
                }}
            >
                <div
                    id={interactive ? "blueprint-map-canvas" : "blueprint-map-canvas-preview"}
                    data-blueprint-canvas="true"
                    className={`relative flex items-center justify-center origin-center rounded-2xl overflow-hidden shadow-[0_15px_60px_rgba(0,0,0,0.95),0_0_25px_rgba(255,255,255,0.05)] border border-white/10 ${selectedElementForPlacement ? 'cursor-crosshair' : isPanning ? 'cursor-grabbing' : 'cursor-grab'}`}
                    onClick={handleMapClick}
                    onPointerMove={(e) => {
                        const current = activeDragItemRef.current;
                        if (!current || !isSuperadmin) return;
                        const canvas = (e.currentTarget as HTMLElement).closest('[data-blueprint-canvas]') || e.currentTarget;
                        const rect = canvas.getBoundingClientRect();
                        if (!rect.width || !rect.height) return;
                        let newX = Math.round(((e.clientX - rect.left) / rect.width) * 100);
                        let newY = Math.round(((e.clientY - rect.top) / rect.height) * 100);
                        newX = Math.max(0, Math.min(100, newX));
                        newY = Math.max(0, Math.min(100, newY));
                        const updated = { ...current, x: newX, y: newY, hasMoved: true };
                        activeDragItemRef.current = updated;
                        setActiveDragItem(updated);
                    }}
                    onPointerUp={(e) => {
                        const current = activeDragItemRef.current;
                        if (!current || !isSuperadmin) return;
                        if (current.hasMoved) {
                            justFinishedDragRef.current = true;
                            const finalX = current.x;
                            const finalY = current.y;
                            const updatedMap = { ...map };
                            if (current.itemType === 'entryPoint') {
                                updatedMap.entryPoints = (updatedMap.entryPoints || []).map((it: any) =>
                                    (it.id === current.id || it.name === current.name) ? { ...it, x: finalX, y: finalY } : it
                                );
                            } else if (current.itemType === 'poi') {
                                const targetList = current.poiType === 'suspect' ? 'suspects' : 'civilians';
                                if (!updatedMap.poi) updatedMap.poi = { civilians: [], suspects: [] };
                                updatedMap.poi[targetList] = (updatedMap.poi[targetList] || []).map((it: any, itIdx: number) => {
                                    const isMatch = it.id === current.id || it.name === current.name || (!it.id && current.id === `${current.poiType === 'suspect' ? 'sus' : 'civ'}_${itIdx}`);
                                    return isMatch ? { ...it, id: it.id || current.id, x: finalX, y: finalY } : it;
                                });
                            } else {
                                updatedMap.mapObjectivesDetails = (updatedMap.mapObjectivesDetails || []).map((it: any) =>
                                    (it.id === current.id || it.name === current.name) ? { ...it, x: finalX, y: finalY } : it
                                );
                            }
                            if (onUpdateMap) onUpdateMap(updatedMap);
                            setTimeout(() => { justFinishedDragRef.current = false; }, 100);
                        }
                        activeDragItemRef.current = null;
                        setActiveDragItem(null);
                        setDraggedElement(null);
                    }}
                    style={{
                        transform: `scale(${scale})`,
                        transition: isPanning ? 'none' : 'transform 0.12s cubic-bezier(0.2, 0.8, 0.2, 1)',
                        width: 'auto',
                        height: 'auto',
                        flexShrink: 0
                    }}
                >
                    {(!displayImage && isSuperadmin && interactive) ? (
                        <div className="flex flex-col items-center gap-3 z-40 pointer-events-auto">
                            <div 
                                onClick={(e) => {
                                    e.stopPropagation();
                                    if (activePlan === 'Plan A') {
                                        document.getElementById('canvas-plan-a-file-upload')?.click();
                                    } else if (activePlan === 'Plan B') {
                                        document.getElementById('canvas-plan-b-file-upload')?.click();
                                    } else if (activePlan === 'Plan Blue1') {
                                        document.getElementById('canvas-plan-blue1-file-upload')?.click();
                                    } else if (activePlan === 'Plan Blue2') {
                                        document.getElementById('canvas-plan-blue2-file-upload')?.click();
                                    } else {
                                        document.getElementById('canvas-dynamic-plan-file-upload')?.click();
                                    }
                                }}
                                className="w-[500px] h-[320px] max-w-full border-4 border-dashed border-cyan-500/30 hover:border-cyan-400 bg-[#07070a] rounded-3xl flex flex-col items-center justify-center p-6 cursor-pointer transition-all gap-4 text-center group"
                            >
                                <Plus size={48} className="text-white/30 group-hover:text-cyan-400 transition-colors animate-pulse" />
                                <div>
                                    <h4 className="font-sans font-black text-sm uppercase text-white tracking-wider">
                                        {language === 'de'
                                            ? `${activePlan} Grundriss hochladen`
                                            : `Upload ${activePlan} Blueprint`}
                                    </h4>
                                    <p className="text-[10px] text-white/40 mt-1 font-mono">
                                        {language === 'de' ? 'KLICKE ZUM HOCHLADEN (PNG, JPG, WEBP)' : 'CLICK TO UPLOAD (PNG, JPG, WEBP)'}
                                    </p>
                                </div>
                            </div>
                            {(activePlan === 'Plan Blue1' || activePlan === 'Plan Blue2') && (
                                <button
                                    type="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        const steamBp = 'https://images.steamusercontent.com/ugc/2523778827659601613/1C290698DF614012E3FCB7B8DDCB485652BE9376/';
                                        const nextBps = [...blueprints];
                                        const currentPlanUrls = { ...(nextBps[activeFloor]?.planUrls || {}) };
                                        currentPlanUrls[activePlan] = steamBp;
                                        nextBps[activeFloor] = { ...nextBps[activeFloor], planUrls: currentPlanUrls };
                                        updateBlueprints(nextBps);
                                        if (onUpdateMap) onUpdateMap({
                                            ...map,
                                            [activePlan === 'Plan Blue1' ? 'blue1Image' : 'blue2Image']: steamBp,
                                            blueprints: nextBps
                                        });
                                    }}
                                    className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-black text-xs uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)] flex items-center gap-2 cursor-pointer"
                                >
                                    <Sparkles size={14} />
                                    <span>4U Gas Station Steam Blueprint laden</span>
                                </button>
                            )}
                        </div>
                    ) : (
                        <Img
                            src={displayImage || "/fallback-blueprint.jpg"}
                            className={`pointer-events-none select-none ${interactive ? 'max-w-[95cqw] max-h-[82cqh]' : 'max-w-[92cqw] max-h-[90cqh]'} w-auto h-auto object-contain rounded-xl shadow-[0_10px_35px_rgba(0,0,0,0.8)]`}
                            style={{
                                filter: (displayImage && (blueprintInvert !== null ? blueprintInvert : !(map?.game === 'pubg' || displayImage.startsWith('data:') || activePlan.includes('Blue') || (displayImage.includes('steamusercontent') || displayImage.includes('blueprint')))))
                                    ? 'invert(1) hue-rotate(180deg) brightness(0.85)'
                                    : 'none'
                            }}
                            alt="Tactical Floorplan"
                            draggable={false}
                        />
                    )}

                    {isSuperadmin && interactive && displayImage && (
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-black/95 backdrop-blur-md border border-white/10 rounded-xl p-1.5 shadow-2xl z-40 pointer-events-auto flex-wrap justify-center">
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    if (activePlan === 'Plan A') {
                                        document.getElementById('canvas-plan-a-file-upload')?.click();
                                    } else if (activePlan === 'Plan B') {
                                        document.getElementById('canvas-plan-b-file-upload')?.click();
                                    } else if (activePlan === 'Plan Blue1') {
                                        document.getElementById('canvas-plan-blue1-file-upload')?.click();
                                    } else if (activePlan === 'Plan Blue2') {
                                        document.getElementById('canvas-plan-blue2-file-upload')?.click();
                                    } else {
                                        document.getElementById('canvas-dynamic-plan-file-upload')?.click();
                                    }
                                }}
                                className="flex items-center gap-1.5 px-3 py-1.5 bg-red-600 hover:bg-red-500 rounded-lg text-[10px] font-black uppercase text-white transition-colors"
                            >
                                <Plus size={12} />
                                <span>{activePlan === 'Plan A' ? 'Change Plan A Image' : activePlan === 'Plan B' ? 'Change Plan B Image' : `Change ${activePlan} Image`}</span>
                            </button>

                            {(activePlan === 'Plan Blue1' || activePlan === 'Plan Blue2') && (
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        const steamBp = 'https://images.steamusercontent.com/ugc/2523778827659601613/1C290698DF614012E3FCB7B8DDCB485652BE9376/';
                                        const nextBps = [...blueprints];
                                        const currentPlanUrls = { ...(nextBps[activeFloor]?.planUrls || {}) };
                                        currentPlanUrls[activePlan] = steamBp;
                                        nextBps[activeFloor] = { ...nextBps[activeFloor], planUrls: currentPlanUrls };
                                        updateBlueprints(nextBps);
                                        if (onUpdateMap) onUpdateMap({
                                            ...map,
                                            [activePlan === 'Plan Blue1' ? 'blue1Image' : 'blue2Image']: steamBp,
                                            blueprints: nextBps
                                        });
                                    }}
                                    className="px-2.5 py-1.5 bg-cyan-600/30 hover:bg-cyan-600 text-cyan-300 hover:text-white border border-cyan-500/30 rounded-lg text-[10px] font-bold uppercase transition-colors"
                                    title="4U Steam Blueprint einfügen"
                                >
                                    4U Steam Blueprint
                                </button>
                            )}

                            {(activePlan === 'Plan A' && map?.planAImage) && (
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        const updatedMap = { ...map, planAImage: '' };
                                        if (onUpdateMap) onUpdateMap(updatedMap);
                                    }}
                                    className="px-2 py-1.5 bg-white/5 hover:bg-white/10 text-white/60 hover:text-white rounded-lg text-[10px] font-bold uppercase transition-colors"
                                >
                                    Reset
                                </button>
                            )}
                            {(activePlan === 'Plan B' && map?.planBImage) && (
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        const updatedMap = { ...map, planBImage: '' };
                                        if (onUpdateMap) onUpdateMap(updatedMap);
                                    }}
                                    className="px-2 py-1.5 bg-white/5 hover:bg-white/10 text-white/60 hover:text-white rounded-lg text-[10px] font-bold uppercase transition-colors"
                                >
                                    Reset
                                </button>
                            )}
                            {(activePlan === 'Plan Blue1' && (map?.blue1Image || activeBlueprint?.planUrls?.['Plan Blue1'])) && (
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        const nextBps = [...blueprints];
                                        const currentPlanUrls = { ...(nextBps[activeFloor]?.planUrls || {}) };
                                        delete currentPlanUrls['Plan Blue1'];
                                        nextBps[activeFloor] = { ...nextBps[activeFloor], planUrls: currentPlanUrls };
                                        updateBlueprints(nextBps);
                                        if (onUpdateMap) onUpdateMap({ ...map, blue1Image: '', blueprints: nextBps });
                                    }}
                                    className="px-2 py-1.5 bg-white/5 hover:bg-white/10 text-white/60 hover:text-white rounded-lg text-[10px] font-bold uppercase transition-colors"
                                >
                                    Reset
                                </button>
                            )}
                            {(activePlan === 'Plan Blue2' && (map?.blue2Image || activeBlueprint?.planUrls?.['Plan Blue2'])) && (
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        const nextBps = [...blueprints];
                                        const currentPlanUrls = { ...(nextBps[activeFloor]?.planUrls || {}) };
                                        delete currentPlanUrls['Plan Blue2'];
                                        nextBps[activeFloor] = { ...nextBps[activeFloor], planUrls: currentPlanUrls };
                                        updateBlueprints(nextBps);
                                        if (onUpdateMap) onUpdateMap({ ...map, blue2Image: '', blueprints: nextBps });
                                    }}
                                    className="px-2 py-1.5 bg-white/5 hover:bg-white/10 text-white/60 hover:text-white rounded-lg text-[10px] font-bold uppercase transition-colors"
                                >
                                    Reset
                                </button>
                            )}
                            {(!['Plan A', 'Plan B', 'Plan Blue1', 'Plan Blue2'].includes(activePlan) && activeBlueprint?.planUrls?.[activePlan]) && (
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        const nextBps = [...blueprints];
                                        const currentPlanUrls = { ...(nextBps[activeFloor]?.planUrls || {}) };
                                        delete currentPlanUrls[activePlan];
                                        nextBps[activeFloor] = {
                                            ...nextBps[activeFloor],
                                            planUrls: currentPlanUrls
                                        };
                                        updateBlueprints(nextBps);
                                    }}
                                    className="px-2 py-1.5 bg-white/5 hover:bg-white/10 text-white/60 hover:text-white rounded-lg text-[10px] font-bold uppercase transition-colors"
                                >
                                    Reset
                                </button>
                            )}
                        </div>
                    )}

                    {/* SVG PATH RENDERING CONTAINER */}
                    <div className={`absolute inset-0 ${interactive ? 'z-40' : 'z-20'} w-full h-full pointer-events-none`}>
                        
                        {/* --- RENDER SQUAD CO-DRAFTS INTEGRATION --- */}
                        <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 15, overflow: 'visible' }}>
                            {/* 1. Official Leader Plan Overlay */}
                            {activeSquad && showLeaderPlan && activeSquad.leader !== squadName && squadRoutes.leaderMarkers && (
                                <g key="squad-leader-lines">
                                    {renderTeamLines('blue', getFloorData(squadRoutes.leaderMarkers).blue?.present || [], '#06b6d4', 'leader')}
                                    {renderTeamLines('red', getFloorData(squadRoutes.leaderMarkers).red?.present || [], '#06b6d4', 'leader')}
                                </g>
                            )}

                            {visibleSharedPlan && (
                                <g key="shared-plan-lines">
                                    {renderTeamLines('blue', getFloorData(visibleSharedPlan).blue?.present || [], '#d946ef', 'shared')}
                                    {renderTeamLines('red', getFloorData(visibleSharedPlan).red?.present || [], '#d946ef', 'shared')}
                                </g>
                            )}

                            {/* 2. Other Operator proposals overlay (with other custom colors) */}
                            {activeSquad && Object.entries(squadRoutes.proposals || {}).map(([opName, opMarkers]: any, index) => {
                                if (opName === squadName || !visibleProposals.includes(opName)) return null;
                                const color = OVERLAY_COLORS[index % OVERLAY_COLORS.length];
                                const floorFd = getFloorData(opMarkers);
                                return (
                                    <g key={`overlay-lines-${opName}-${index}`}>
                                        {renderTeamLines('blue', floorFd.blue?.present || [], color, `prop-${opName}-${index}`)}
                                        {renderTeamLines('red', floorFd.red?.present || [], color, `prop-${opName}-${index}`)}
                                    </g>
                                );
                            })}

                            {/* 3. Personal Live Route Plan (drawn by oneself) */}
                            <g key="personal-blue-lines">
                                {renderTeamLines('blue', floorData.blue?.present || [], undefined, 'personal')}
                            </g>
                            <g key="personal-red-lines">
                                {renderTeamLines('red', floorData.red?.present || [], undefined, 'personal')}
                            </g>
                        </svg>

                        {/* Unified Floor Objects (Entry Points & Objectives & POIs) */}
                        {(interactive || showFloorObjects || isSuperadmin) && floorItems.map((item, itemIdx) => {
                            const compScale = interactive ? Math.max(0.65, 1 / scale) : 1;
                            const isEp = item.itemType === 'entryPoint';
                            const isSelectedEp = isEp && selectedEntryPointId === item.rawId;
                            const isObjCompleted = !isEp && item.isCompleted;
                            const isPreviewActive = (isEp && previewPoint?.id === item.rawId) || (!isEp && previewObjective?.id === item.rawId);
                            const isThisItemDragged = activeDragItem && activeDragItem.id === item.rawId;
                            const posX = isThisItemDragged ? activeDragItem.x : item.x;
                            const posY = isThisItemDragged ? activeDragItem.y : item.y;

                            return (
                                <div
                                    key={`floor-item-${item.itemType}-${item.rawId || item.id}-${itemIdx}`}
                                    className={`absolute pointer-events-auto p-3 -m-3 transition-transform duration-75 touch-none select-none ${isSuperadmin ? (isThisItemDragged ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-pointer'} ${
                                        isPreviewActive || isThisItemDragged ? 'z-[95]' : 'z-50'
                                    }`}
                                    style={{
                                        left: `${posX}%`,
                                        top: `${posY}%`,
                                        transform: `translate(-50%, -50%) scale(${isThisItemDragged ? compScale * 1.15 : compScale})`
                                    }}
                                    onPointerDown={(e) => {
                                        if (!isSuperadmin) return;
                                        if (e.button !== 0) return;
                                        e.preventDefault();
                                        e.stopPropagation();
                                        try {
                                            (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
                                        } catch(_) {}
                                        justFinishedDragRef.current = false;
                                        const initialItem = {
                                            id: item.rawId,
                                            itemType: item.itemType,
                                            poiType: item.poiType,
                                            name: item.name,
                                            x: item.x,
                                            y: item.y,
                                            hasMoved: false
                                        };
                                        activeDragItemRef.current = initialItem;
                                        setActiveDragItem(initialItem);
                                        setDraggedElement({ id: item.rawId, type: isEp ? 'entryPoint' : (item.itemType === 'poi' ? 'poi' : 'mapObjective'), poiType: item.poiType });
                                    }}
                                    onPointerMove={(e) => {
                                        if (!isSuperadmin) return;
                                        const current = activeDragItemRef.current;
                                        if (!current || current.id !== item.rawId) return;
                                        e.stopPropagation();
                                        const canvas = (e.currentTarget as HTMLElement).closest('[data-blueprint-canvas]') 
                                            || document.getElementById(interactive ? 'blueprint-map-canvas' : 'blueprint-map-canvas-preview')
                                            || document.getElementById('blueprint-map-canvas') 
                                            || document.getElementById('blueprint-map-canvas-preview');
                                        if (!canvas) return;
                                        const rect = canvas.getBoundingClientRect();
                                        if (!rect.width || !rect.height) return;
                                        let newX = Math.round(((e.clientX - rect.left) / rect.width) * 100);
                                        let newY = Math.round(((e.clientY - rect.top) / rect.height) * 100);
                                        newX = Math.max(0, Math.min(100, newX));
                                        newY = Math.max(0, Math.min(100, newY));
                                        const updated = { ...current, x: newX, y: newY, hasMoved: true };
                                        activeDragItemRef.current = updated;
                                        setActiveDragItem(updated);
                                    }}
                                    onPointerUp={(e) => {
                                        if (!isSuperadmin) return;
                                        e.stopPropagation();
                                        try {
                                             (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
                                        } catch(_) {}
                                        const current = activeDragItemRef.current;
                                        if (current && current.id === item.rawId && current.hasMoved) {
                                            justFinishedDragRef.current = true;
                                            const finalX = current.x;
                                            const finalY = current.y;
                                            const updatedMap = { ...map };
                                            if (current.itemType === 'entryPoint') {
                                                updatedMap.entryPoints = (updatedMap.entryPoints || []).map((it: any) => 
                                                    (it.id === current.id || it.name === current.name) ? { ...it, x: finalX, y: finalY } : it
                                                );
                                            } else if (current.itemType === 'poi') {
                                                const targetList = current.poiType === 'suspect' ? 'suspects' : 'civilians';
                                                if (!updatedMap.poi) updatedMap.poi = { civilians: [], suspects: [] };
                                                updatedMap.poi[targetList] = (updatedMap.poi[targetList] || []).map((it: any, itIdx: number) => {
                                                    const isMatch = it.id === current.id || it.name === current.name || (!it.id && current.id === `${current.poiType === 'suspect' ? 'sus' : 'civ'}_${itIdx}`);
                                                    return isMatch ? { ...it, id: it.id || current.id, x: finalX, y: finalY } : it;
                                                });
                                            } else {
                                                updatedMap.mapObjectivesDetails = (updatedMap.mapObjectivesDetails || []).map((it: any) => 
                                                    (it.id === current.id || it.name === current.name) ? { ...it, x: finalX, y: finalY } : it
                                                );
                                            }
                                            if (onUpdateMap) onUpdateMap(updatedMap);
                                            setTimeout(() => { justFinishedDragRef.current = false; }, 150);
                                        }
                                        activeDragItemRef.current = null;
                                        setActiveDragItem(null);
                                        setDraggedElement(null);
                                    }}
                                >
                                    {/* The Marker Pin Button */}
                                    <button
                                        type="button"
                                        draggable={false}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            if (justFinishedDragRef.current || (activeDragItemRef.current?.hasMoved)) {
                                                justFinishedDragRef.current = false;
                                                return;
                                            }
                                            if (isEp) {
                                                setPreviewObjective(null);
                                                setPreviewPoint(previewPoint?.id === item.rawId ? null : item.raw);
                                            } else if (item.itemType === 'poi') {
                                                setPreviewPoint(null);
                                                if (isSuperadmin) {
                                                    setSelectedElementForPlacement({ id: item.rawId, type: 'poi', poiType: item.poiType, name: item.name });
                                                }
                                                setPreviewObjective(previewObjective?.id === item.rawId ? null : { ...item.raw, isPoi: true, poiType: item.poiType, floorName: item.floorName, floor: item.floor });
                                            } else {
                                                setPreviewPoint(null);
                                                if (isSuperadmin) {
                                                    setSelectedElementForPlacement({ id: item.rawId, type: 'softObject', name: item.name });
                                                }
                                                setPreviewObjective(previewObjective?.id === item.rawId ? null : item.raw);
                                            }
                                        }}
                                        className={`relative flex items-center justify-center rounded-full border-2 shadow-[0_4px_14px_rgba(0,0,0,0.9)] hover:scale-115 active:scale-95 transition-all duration-300 ring-2 ring-black/80 touch-none select-none ${
                                            isSmallWindow ? 'w-7 h-7' : 'w-8 h-8'
                                        } ${
                                            isEp
                                                ? (isSelectedEp ? 'bg-emerald-500 border-white ring-4 ring-emerald-500/50' : 'bg-emerald-800 border-emerald-400 hover:border-white text-white')
                                                : item.itemType === 'poi'
                                                    ? item.poiType === 'suspect'
                                                        ? 'bg-red-600 border-white text-white shadow-[0_0_15px_rgba(239,68,68,0.8)]'
                                                        : 'bg-emerald-600 border-white text-white shadow-[0_0_15px_rgba(16,185,129,0.8)]'
                                                    : isObjCompleted
                                                        ? 'bg-emerald-500 border-white text-black font-extrabold shadow-[0_0_15px_rgba(16,185,129,0.8)]'
                                                        : `${item.color || 'bg-orange-500'} border-white text-white`
                                        } ${activeObjHighlight === item.rawId ? 'animate-bounce ring-4 ring-yellow-400' : ''}`}
                                        title={`${item.name} (${isEp ? 'Entry Point' : item.itemType === 'poi' ? (item.poiType === 'suspect' ? 'Suspect POI' : 'Civilian POI') : 'Objective'} - Floor: ${item.floorName || item.floor + 1})`}
                                    >
                                        {isEp ? (
                                            <Flag size={isSmallWindow ? 12 : 14} className="text-white" />
                                        ) : item.itemType === 'poi' ? (
                                            item.poiType === 'suspect' ? (
                                                <Skull size={isSmallWindow ? 12 : 14} className="text-white" />
                                            ) : (
                                                <User size={isSmallWindow ? 12 : 14} className="text-white" />
                                            )
                                        ) : isObjCompleted ? (
                                            <Check size={isSmallWindow ? 12 : 14} className="stroke-[3]" />
                                        ) : (
                                            renderCustomIcon(item.icon || 'flag', isSmallWindow ? 12 : 14)
                                        )}
                                    </button>

                                    {/* Desktop Pin Preview Popup - Bounds aware */}
                                    {!isSmallWindow && isPreviewActive && (
                                        <div 
                                            className={`absolute w-72 bg-[#0c0d12]/98 backdrop-blur-xl border border-white/20 rounded-xl shadow-2xl overflow-hidden ${interactive ? 'z-[100]' : 'z-30'} animate-fadeIn pointer-events-auto ${
                                                item.y < 35 ? 'top-10' : 'bottom-10'
                                            } ${
                                                item.x < 25 ? 'left-0' : item.x > 75 ? 'right-0' : 'left-1/2 -translate-x-1/2'
                                            }`}
                                        >
                                            <div className="flex justify-between items-center px-3 py-2 bg-white/5 border-b border-white/10">
                                                <div className="flex items-center gap-1.5 truncate">
                                                    <span className={`p-1 rounded ${
                                                        isEp ? 'bg-emerald-500/20 text-emerald-400' 
                                                        : item.itemType === 'poi'
                                                            ? item.poiType === 'suspect' ? 'bg-red-500/20 text-red-400' : 'bg-emerald-500/20 text-emerald-400'
                                                            : 'bg-white/5'
                                                    }`}>
                                                        {isEp ? <Flag size={12} /> : item.itemType === 'poi' ? (item.poiType === 'suspect' ? <Skull size={12} /> : <User size={12} />) : renderCustomIcon(item.icon || 'flag', 12)}
                                                    </span>
                                                    <span className="text-xs font-black uppercase text-white truncate">{item.name}</span>
                                                    {item.itemType === 'poi' && (
                                                        <span className={`text-[8px] font-mono uppercase px-1.5 py-0.5 rounded font-bold border ${item.poiType === 'suspect' ? 'bg-red-500/10 border-red-500/30 text-red-400' : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'}`}>
                                                            {item.poiType === 'suspect' ? 'Suspect' : 'Civilian'}
                                                        </span>
                                                    )}
                                                    <span className="text-[8px] font-mono text-blue-300 bg-blue-500/10 border border-blue-500/25 px-1.5 py-0.5 rounded flex items-center gap-0.5">
                                                        <Layers size={9} /> {item.floorName || `Floor ${item.floor + 1}`}
                                                    </span>
                                                </div>
                                                <button
                                                    onClick={() => isEp ? setPreviewPoint(null) : setPreviewObjective(null)}
                                                    className="text-white/40 hover:text-white p-0.5"
                                                >
                                                    <X size={14} />
                                                </button>
                                            </div>

                                            {item.previewImage ? (
                                                <div className="aspect-video bg-black/40 border-b border-white/10 relative">
                                                    <Img src={item.previewImage} alt={item.name} className="w-full h-full object-cover" />
                                                </div>
                                            ) : (
                                                <div className="aspect-video bg-white/5 flex flex-col items-center justify-center border-b border-white/10 text-white/30 font-mono text-[10px]">
                                                    <Crosshair size={28} className="text-white/10 mb-1" />
                                                    No Preview Image
                                                </div>
                                            )}

                                             <div className="p-3 space-y-2.5 text-left">
                                                {item.itemType === 'poi' && (
                                                    <div className="grid grid-cols-2 gap-2 text-[9px] font-mono bg-white/5 p-2 rounded-lg border border-white/5">
                                                        <div><span className="text-white/40">Status:</span> <strong className={item.poiType === 'suspect' ? 'text-red-400' : 'text-emerald-400'}>{item.threatLevel?.toUpperCase() || (item.poiType === 'suspect' ? 'HOSTILE' : 'CIVILIAN')}</strong></div>
                                                        <div><span className="text-white/40">Floor:</span> <strong className="text-blue-300">{item.floorName || `Level ${item.floor + 1}`}</strong></div>
                                                        {item.raw?.sex && <div><span className="text-white/40">Sex:</span> <span className="text-white">{item.raw.sex}</span></div>}
                                                        {item.raw?.dob && <div><span className="text-white/40">DOB:</span> <span className="text-white">{item.raw.dob}</span></div>}
                                                    </div>
                                                )}
                                                <p className="text-[10px] text-white/60 leading-normal text-left">{item.desc || (language === 'de' ? 'Keine Beschreibung vorhanden.' : 'No description available.')}</p>
                                                
                                                {/* Superadmin Upload Section for Objectives & POIs */}
                                                {!isEp && isSuperadmin && (
                                                    <div className="pt-2 border-t border-white/5 space-y-1.5 text-left">
                                                        <span className="text-[8px] font-bold text-yellow-500 uppercase tracking-wider block">Admin: Upload Preview Image</span>
                                                        <div className="flex gap-1.5">
                                                            <input 
                                                                type="text" 
                                                                placeholder="Image URL..." 
                                                                className="flex-1 bg-black/45 border border-white/10 rounded px-1.5 py-1 text-[10px] text-white outline-none focus:border-yellow-500"
                                                                value={item.previewImage || ''}
                                                                onChange={(e) => {
                                                                    const updatedMap = { ...map };
                                                                    if (item.itemType === 'poi') {
                                                                        const targetList = item.poiType === 'suspect' ? 'suspects' : 'civilians';
                                                                        if (!updatedMap.poi) updatedMap.poi = { civilians: [], suspects: [] };
                                                                        updatedMap.poi[targetList] = (updatedMap.poi[targetList] || []).map((it: any) => {
                                                                            if (it.id === item.rawId || it.name === item.name) return { ...it, image: e.target.value };
                                                                            return it;
                                                                        });
                                                                    } else {
                                                                        updatedMap.mapObjectivesDetails = (updatedMap.mapObjectivesDetails || []).map((it: any) => {
                                                                            if (it.id === item.rawId) return { ...it, previewImage: e.target.value };
                                                                            return it;
                                                                        });
                                                                    }
                                                                    if (onUpdateMap) onUpdateMap(updatedMap);
                                                                    setPreviewObjective({ ...previewObjective, previewImage: e.target.value });
                                                                }}
                                                            />
                                                            <label className="px-2 py-1 bg-yellow-550 hover:bg-yellow-500 rounded cursor-pointer text-[9px] text-black font-bold flex items-center justify-center shrink-0 border border-yellow-500/30">
                                                                <span>Upload</span>
                                                                <input 
                                                                    type="file" accept="image/*" className="hidden"
                                                                    onChange={(e) => {
                                                                        const file = e.target.files?.[0];
                                                                        if (file) {
                                                                            const r = new FileReader();
                                                                            r.onload = (ev) => {
                                                                                const result = ev.target?.result as string;
                                                                                const updatedMap = { ...map };
                                                                                if (item.itemType === 'poi') {
                                                                                    const targetList = item.poiType === 'suspect' ? 'suspects' : 'civilians';
                                                                                    if (!updatedMap.poi) updatedMap.poi = { civilians: [], suspects: [] };
                                                                                    updatedMap.poi[targetList] = (updatedMap.poi[targetList] || []).map((it: any) => {
                                                                                        if (it.id === item.rawId || it.name === item.name) return { ...it, image: result };
                                                                                        return it;
                                                                                    });
                                                                                } else {
                                                                                    updatedMap.mapObjectivesDetails = (updatedMap.mapObjectivesDetails || []).map((it: any) => {
                                                                                        if (it.id === item.rawId) return { ...it, previewImage: result };
                                                                                        return it;
                                                                                    });
                                                                                }
                                                                                if (onUpdateMap) onUpdateMap(updatedMap);
                                                                                setPreviewObjective({ ...previewObjective, previewImage: result });
                                                                            };
                                                                            r.readAsDataURL(file);
                                                                        }
                                                                    }}
                                                                />
                                                            </label>
                                                        </div>
                                                    </div>
                                                )}

                                                {/* Action Button */}
                                                {isEp ? (
                                                    <button
                                                        onClick={() => {
                                                            setSelectedEntryPointId(item.rawId);
                                                            saveUserPreferences({ selectedEntryPointId: item.rawId });
                                                            setPreviewPoint(null);
                                                        }}
                                                        className={`w-full py-2 text-[11px] font-black uppercase tracking-wider rounded-lg transition-colors ${
                                                            isSelectedEp ? 'bg-emerald-600 text-white' : 'bg-emerald-500 hover:bg-emerald-400 text-black'
                                                        }`}
                                                    >
                                                        {isSelectedEp ? '✓ Selected Entry Point' : 'Select as Entry Point'}
                                                    </button>
                                                ) : (
                                                    <button
                                                        onClick={() => {
                                                            if (toggleDetailedObj) toggleDetailedObj(item.rawId);
                                                        }}
                                                        className={`w-full py-2 text-[10px] font-black uppercase tracking-wider rounded transition-colors ${
                                                            isObjCompleted 
                                                                ? 'bg-emerald-600 hover:bg-emerald-500 text-white' 
                                                                : 'bg-white/10 hover:bg-white/20 text-white'
                                                        }`}
                                                    >
                                                        {isObjCompleted ? '✓ Completed' : 'Mark as Completed'}
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        })}

                        {/* Mobile / Small-Window Non-Clipping Preview HUD Card */}
                        {isSmallWindow && (previewPoint || previewObjective) && (interactive && showFloorObjects) && (
                            <div className={`absolute bottom-2 left-2 right-2 ${interactive ? 'z-[90]' : 'z-30'} bg-[#090a12]/95 backdrop-blur-2xl border border-white/20 rounded-2xl p-3 shadow-[0_10px_35px_rgba(0,0,0,0.95)] animate-fadeIn pointer-events-auto`}>
                                {previewPoint && (
                                    <div>
                                        <div className="flex justify-between items-center pb-2 border-b border-white/10 mb-2">
                                            <div className="flex items-center gap-2 truncate">
                                                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono text-[9px] font-black uppercase tracking-wider flex items-center gap-1 shrink-0">
                                                    <Flag size={10} /> Entry Point
                                                </span>
                                                <span className="text-xs font-black uppercase text-white truncate">{previewPoint.name}</span>
                                            </div>
                                            <button onClick={() => setPreviewPoint(null)} className="p-1 hover:bg-white/10 rounded-full text-white/50 hover:text-white shrink-0">
                                                <X size={14} />
                                            </button>
                                        </div>
                                        <div className="flex gap-3">
                                            {previewPoint.previewImage && (
                                                <div className="w-20 h-16 rounded-lg overflow-hidden border border-white/10 bg-black shrink-0">
                                                    <Img src={previewPoint.previewImage} alt={previewPoint.name} className="w-full h-full object-cover" />
                                                </div>
                                            )}
                                            <div className="flex-1 min-w-0">
                                                <p className="text-[10px] text-white/70 leading-relaxed line-clamp-2">{getLocalizedEntryPointDesc(previewPoint, language) || (language === 'de' ? 'Keine Beschreibung vorhanden.' : 'No description available.')}</p>
                                            </div>
                                        </div>
                                        <div className="mt-2.5 flex gap-2">
                                            <button
                                                onClick={() => {
                                                    setSelectedEntryPointId(previewPoint.id);
                                                    saveUserPreferences({ selectedEntryPointId: previewPoint.id });
                                                    setPreviewPoint(null);
                                                }}
                                                className={`flex-1 py-2 text-[10px] font-black uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center gap-1 ${
                                                    selectedEntryPointId === previewPoint.id
                                                        ? 'bg-emerald-600 text-white'
                                                        : 'bg-emerald-500 hover:bg-emerald-400 text-black'
                                                }`}
                                            >
                                                {selectedEntryPointId === previewPoint.id ? '✓ Selected Entry Point' : 'Select as Entry Point'}
                                            </button>
                                            <button
                                                onClick={() => setPreviewPoint(null)}
                                                className="px-3 py-2 bg-white/10 hover:bg-white/20 text-white text-[10px] font-bold rounded-lg"
                                            >
                                                Close
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {previewObjective && (
                                    <div>
                                        <div className="flex justify-between items-center pb-2 border-b border-white/10 mb-2">
                                            <div className="flex items-center gap-2 truncate">
                                                <span className={`px-2 py-0.5 rounded font-mono text-[9px] font-black uppercase tracking-wider flex items-center gap-1 shrink-0 ${
                                                    previewObjective.type === 'main' ? 'bg-red-500/20 text-red-400' : 'bg-orange-500/20 text-orange-400'
                                                }`}>
                                                    <Target size={10} /> {previewObjective.type === 'main' ? 'Primary Goal' : 'Objective'}
                                                </span>
                                                <span className="text-xs font-black uppercase text-white truncate">{previewObjective.name}</span>
                                            </div>
                                            <button onClick={() => setPreviewObjective(null)} className="p-1 hover:bg-white/10 rounded-full text-white/50 hover:text-white shrink-0">
                                                <X size={14} />
                                            </button>
                                        </div>
                                        <div className="flex gap-3">
                                            {previewObjective.previewImage && (
                                                <div className="w-20 h-16 rounded-lg overflow-hidden border border-white/10 bg-black shrink-0">
                                                    <Img src={previewObjective.previewImage} alt={previewObjective.name} className="w-full h-full object-cover" />
                                                </div>
                                            )}
                                            <div className="flex-1 min-w-0">
                                                <p className="text-[10px] text-white/70 leading-relaxed line-clamp-2">{previewObjective.desc || 'No description available.'}</p>
                                            </div>
                                        </div>
                                        <div className="mt-2.5 flex gap-2">
                                            <button
                                                onClick={() => {
                                                    if (toggleDetailedObj) toggleDetailedObj(previewObjective.id);
                                                }}
                                                className={`flex-1 py-2 text-[10px] font-black uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center gap-1 ${
                                                    checkedObjectives.includes(previewObjective.id)
                                                        ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                                                        : 'bg-white/10 hover:bg-white/20 text-white'
                                                }`}
                                            >
                                                {checkedObjectives.includes(previewObjective.id) ? '✓ Completed' : 'Mark as Completed'}
                                            </button>
                                            <button
                                                onClick={() => setPreviewObjective(null)}
                                                className="px-3 py-2 bg-white/10 hover:bg-white/20 text-white text-[10px] font-bold rounded-lg"
                                            >
                                                Close
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Other squad member proposed markers rendering */}
                        {activeSquad && Object.entries(squadRoutes.proposals || {}).map(([opName, opMarkers]: any, index) => {
                            if (opName === squadName || !visibleProposals.includes(opName)) return null;
                            const color = OVERLAY_COLORS[index % OVERLAY_COLORS.length];
                            const floorFd = getFloorData(opMarkers);
                            return (
                                <React.Fragment key={`overlay-markers-${opName}-${index}`}>
                                    {renderMarkersForTeam('blue', floorFd.blue?.present || [], color, false, `prop-${opName}-${index}`)}
                                    {renderMarkersForTeam('red', floorFd.red?.present || [], color, false, `prop-${opName}-${index}`)}
                                </React.Fragment>
                            );
                        })}

                        {/* Squad Leader Markers display for members */}
                        {activeSquad && showLeaderPlan && activeSquad.leader !== squadName && squadRoutes.leaderMarkers && (
                            <React.Fragment key="squad-leader-markers">
                                {renderMarkersForTeam('blue', getFloorData(squadRoutes.leaderMarkers).blue?.present || [], '#06b6d4', false, `leader-${activeSquad.leader}`)}
                                {renderMarkersForTeam('red', getFloorData(squadRoutes.leaderMarkers).red?.present || [], '#06b6d4', false, `leader-${activeSquad.leader}`)}
                            </React.Fragment>
                        )}

                        {visibleSharedPlan && (
                            <React.Fragment key="shared-plan-markers">
                                {renderMarkersForTeam('blue', getFloorData(visibleSharedPlan).blue?.present || [], '#d946ef', false, 'shared')}
                                {renderMarkersForTeam('red', getFloorData(visibleSharedPlan).red?.present || [], '#d946ef', false, 'shared')}
                            </React.Fragment>
                        )}

                        {/* Co-op Revision Proposal preview overlay */}
                        {previewRevisionId && (() => {
                            const activeRev = squadRevisions.find(r => r.id === previewRevisionId);
                            if (!activeRev) return null;
                            const floorFd = getFloorData(activeRev.markers);
                            return (
                                <React.Fragment key={`preview-revision-${previewRevisionId}`}>
                                    {renderMarkersForTeam('blue', floorFd.blue?.present || [], '#f59e0b', false, `rev-${activeRev.from}-${previewRevisionId}`)}
                                    {renderMarkersForTeam('red', floorFd.red?.present || [], '#f59e0b', false, `rev-${activeRev.from}-${previewRevisionId}`)}
                                </React.Fragment>
                            );
                        })()}

                        {/* Personal Live Drawing Markers (interactive on dbclick) */}
                        <React.Fragment key="personal-blue-markers">
                            {renderMarkersForTeam('blue', floorData.blue?.present || [], undefined, true, 'personal')}
                        </React.Fragment>
                        <React.Fragment key="personal-red-markers">
                            {renderMarkersForTeam('red', floorData.red?.present || [], undefined, true, 'personal')}
                        </React.Fragment>
                    </div>

                    {interactive && (
                        <div
                            className={`absolute inset-0 z-20 touch-none ${activeTool === 'pan' ? 'cursor-grab' : 'cursor-crosshair'}`}
                            onPointerDown={handlePointerDown}
                            onPointerMove={handlePointerMove}
                            onPointerUp={handlePointerUp}
                            onPointerLeave={handlePointerUp}
                            onClick={(e) => {
                                // The canvas around this layer listens too and would set the point twice.
                                e.stopPropagation();
                                handleMapClick(e);
                            }}
                        />
                    )}
                </div>
            </div>
            {/* Hidden Inputs for Direct Canvas Background Uploads */}
            <input 
                id="canvas-floor-file-upload" type="file" accept="image/*" className="hidden"
                onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                        const r = new FileReader();
                        r.onload = (ev) => {
                            const updatedBlueprints = [...blueprints];
                            updatedBlueprints[activeFloor] = {
                                ...updatedBlueprints[activeFloor],
                                url: ev.target?.result as string
                            };
                            updateBlueprints(updatedBlueprints);
                        };
                        r.readAsDataURL(file);
                    }
                }}
            />
            <input 
                id="canvas-plan-a-file-upload" type="file" accept="image/*" className="hidden"
                onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                        const r = new FileReader();
                        r.onload = (ev) => {
                            const updatedMap = { ...map, planAImage: ev.target?.result as string };
                            if (onUpdateMap) onUpdateMap(updatedMap);
                        };
                        r.readAsDataURL(file);
                    }
                }}
            />
            <input 
                id="canvas-plan-b-file-upload" type="file" accept="image/*" className="hidden"
                onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                        const r = new FileReader();
                        r.onload = (ev) => {
                            const updatedMap = { ...map, planBImage: ev.target?.result as string };
                            if (onUpdateMap) onUpdateMap(updatedMap);
                        };
                        r.readAsDataURL(file);
                    }
                }}
            />
            <input 
                id="canvas-plan-blue1-file-upload" type="file" accept="image/*" className="hidden"
                onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                        const r = new FileReader();
                        r.onload = (ev) => {
                            const result = ev.target?.result as string;
                            const nextBps = [...blueprints];
                            const currentPlanUrls = { ...(nextBps[activeFloor]?.planUrls || {}) };
                            currentPlanUrls['Plan Blue1'] = result;
                            nextBps[activeFloor] = { ...nextBps[activeFloor], planUrls: currentPlanUrls };
                            updateBlueprints(nextBps);
                            if (onUpdateMap) onUpdateMap({ ...map, blue1Image: result, blueprints: nextBps });
                        };
                        r.readAsDataURL(file);
                    }
                }}
            />
            <input 
                id="canvas-plan-blue2-file-upload" type="file" accept="image/*" className="hidden"
                onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                        const r = new FileReader();
                        r.onload = (ev) => {
                            const result = ev.target?.result as string;
                            const nextBps = [...blueprints];
                            const currentPlanUrls = { ...(nextBps[activeFloor]?.planUrls || {}) };
                            currentPlanUrls['Plan Blue2'] = result;
                            nextBps[activeFloor] = { ...nextBps[activeFloor], planUrls: currentPlanUrls };
                            updateBlueprints(nextBps);
                            if (onUpdateMap) onUpdateMap({ ...map, blue2Image: result, blueprints: nextBps });
                        };
                        r.readAsDataURL(file);
                    }
                }}
            />
            <input 
                id="canvas-dynamic-plan-file-upload" type="file" accept="image/*" className="hidden"
                onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                        const r = new FileReader();
                        r.onload = (ev) => {
                            const result = ev.target?.result as string;
                            const nextBps = [...blueprints];
                            const currentPlanUrls = nextBps[activeFloor].planUrls || {};
                            nextBps[activeFloor] = {
                                ...nextBps[activeFloor],
                                planUrls: {
                                    ...currentPlanUrls,
                                    [activePlan]: result
                                }
                            };
                            updateBlueprints(nextBps);
                        };
                        r.readAsDataURL(file);
                    }
                }}
            />
        </div>
    );

    return (
        <div className="space-y-6">
            {/* Selection & Objectives Row */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <h3 className="text-xl md:text-2xl font-black uppercase italic tracking-tighter border-l-4 border-red-600 pl-4 text-white">TACTICAL BLUEPRINT</h3>

                <div className="flex flex-wrap items-center gap-2.5 self-start md:self-auto">
                    {/* Existing Floors / Etagen Switcher */}
                    <div className="flex items-center gap-1 bg-black/70 p-1 rounded-xl border border-white/10 shadow-lg shrink-0 overflow-x-auto max-w-full">
                        <span className="text-[9px] font-mono text-white/50 uppercase px-2 font-bold flex items-center gap-1.5 shrink-0">
                            <Layers size={12} className="text-red-500" />
                            <span>{language === 'de' ? 'Etage:' : 'Floor:'}</span>
                        </span>
                        {blueprints.map((bp, idx) => (
                            <div key={`bp-tab-${bp.name || 'floor'}-${idx}`} className="flex items-center shrink-0">
                                <button
                                    onClick={() => { handleFloorChange(idx); setScale(1); setPan({ x: 0, y: 0 }); }}
                                    className={`px-2.5 py-1 text-[10px] font-mono font-bold uppercase rounded-lg transition-all cursor-pointer flex items-center gap-1 shrink-0 ${
                                        activeFloor === idx
                                            ? 'bg-red-600 text-white shadow-[0_0_12px_rgba(239,68,68,0.5)]'
                                            : 'text-white/60 hover:text-white hover:bg-white/5'
                                    }`}
                                    title={`Etage: ${bp.name}`}
                                >
                                    <span>{bp.name}</span>
                                    {blueprints.length > 1 && (
                                        <span className="text-[8px] opacity-70 font-mono">L{idx}</span>
                                    )}
                                </button>
                                {isSuperadmin && blueprints.length > 1 && (
                                    <button
                                        type="button"
                                        onClick={(e) => { e.stopPropagation(); deleteFloor(idx); }}
                                        className="ml-0.5 px-1 py-0.5 text-[9px] font-bold text-white/40 hover:text-red-400 hover:bg-red-500/20 rounded transition-colors cursor-pointer"
                                        title={language === 'de' ? `Etage "${bp.name}" entfernen` : `Remove floor "${bp.name}"`}
                                    >
                                        ✕
                                    </button>
                                )}
                            </div>
                        ))}
                        {isSuperadmin && (
                            <button
                                type="button"
                                onClick={addFloor}
                                className="px-2 py-1 text-[10px] font-mono font-bold text-red-400 hover:text-white hover:bg-red-600/30 rounded-lg transition-colors border border-dashed border-red-500/30 shrink-0 cursor-pointer"
                                title={language === 'de' ? 'Neue Etage hinzufügen' : 'Add new floor'}
                            >
                                +
                            </button>
                        )}
                    </div>

                    {/* Operationspläne Switcher: Plan A & B (Original), Plan Blue1 & Blue2 (Blueprint) */}
                    <div className="flex items-center gap-1 bg-black/70 p-1 rounded-xl border border-white/10 overflow-x-auto max-w-full shadow-lg shrink-0">
                        <span className="text-[9px] font-mono text-white/50 uppercase px-2 font-bold hidden sm:inline-flex items-center gap-1 shrink-0">
                            <span>{language === 'de' ? 'Plan:' : 'Plan:'}</span>
                        </span>
                        {getMapPlans(map).map((planName) => {
                            const isPlanA = planName === 'Plan A';
                            const isPlanB = planName === 'Plan B';
                            const isBlue1 = planName === 'Plan Blue1';
                            const isBlue2 = planName === 'Plan Blue2';
                            const isActive = activePlan === planName;
                            return (
                                <button
                                    key={planName}
                                    onClick={() => {
                                        setActivePlan(planName);
                                        saveUserPreferences({ activePlan: planName });
                                    }}
                                    className={`px-2.5 py-1 text-[10px] font-mono font-bold uppercase rounded-lg transition-all flex items-center gap-1 cursor-pointer shrink-0 ${
                                        isActive
                                            ? (isBlue1 || isBlue2)
                                                ? 'bg-cyan-600 text-white shadow-[0_0_12px_rgba(6,182,212,0.4)]'
                                                : 'bg-red-600 text-white shadow-[0_0_12px_rgba(239,68,68,0.4)]'
                                            : 'text-white/50 hover:text-white hover:bg-white/5'
                                    }`}
                                >
                                    <span>{planName}</span>
                                    <span className={`text-[8px] px-1 py-0.2 rounded font-mono ${
                                        isActive 
                                            ? 'bg-black/30 text-white' 
                                            : (isBlue1 || isBlue2) ? 'text-cyan-400 bg-cyan-950/50' : 'text-white/30'
                                    }`}>
                                        {(isBlue1 || isBlue2) ? 'Blueprint' : isPlanA ? 'Orig' : isPlanB ? 'Alt' : ''}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Entry Point Selector - Tactical Loadout Card Style */}
            {entryPoints.length > 0 && (
                <div className="space-y-3">
                    <h4 className="text-[10px] uppercase font-black tracking-[0.2em] text-white/40 border-b border-white/10 pb-2">Selected Entry Point</h4>
                    <div
                        onClick={() => setIsEntryPointModalOpen(true)}
                        className="flex items-center gap-4 bg-black/60 border border-white/10 hover:border-green-500/50 rounded-2xl p-4 cursor-pointer transition-all shadow-xl group"
                    >
                        <div className="w-28 h-20 bg-white/5 rounded-xl p-1 flex items-center justify-center border border-white/5 overflow-hidden shrink-0">
                            {selectedEntryPoint?.previewImage ? (
                                <Img
                                    src={selectedEntryPoint.previewImage}
                                    className="w-full h-full object-cover rounded-lg transition-transform group-hover:scale-105"
                                    alt={selectedEntryPoint.name}
                                />
                            ) : (
                                <Flag size={28} className="text-white/20" />
                            )}
                        </div>
                        <div className="flex-1 overflow-hidden">
                            <p className="text-[10px] text-green-500 uppercase font-black tracking-widest mb-1 flex items-center gap-1.5">
                                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                Entry Active
                            </p>
                            <p className="text-lg font-black text-white uppercase truncate">{selectedEntryPoint?.name}</p>
                            <p className="text-xs text-white/40 truncate mt-0.5">{selectedEntryPoint?.desc}</p>
                        </div>
                        <ChevronDown className="text-white/20 group-hover:text-white/60 transition-colors mr-2 shrink-0" />
                    </div>
                </div>
            )}

            {/* Quick Floor Objects Bar - Collapsible Object Layer */}
            {!showFloorObjects ? (
                <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 bg-black/60 border border-white/10 rounded-2xl p-2.5 sm:p-3 shadow-lg">
                    <div className="flex items-center gap-2.5 min-w-0">
                        <span className="p-1.5 rounded-xl bg-white/5 text-white/60 border border-white/10 shrink-0">
                            <EyeOff size={14} />
                        </span>
                        <div className="flex items-center gap-2 min-w-0">
                            <span className="text-xs font-black uppercase tracking-wider text-white truncate">
                                Objects Level {activeFloor} ({floorObjectCount})
                            </span>
                            <span className="text-[9px] font-mono text-white/50 bg-white/5 border border-white/10 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider hidden sm:inline-flex items-center gap-1 shrink-0">
                                Ausgeblendet
                            </span>
                        </div>
                    </div>

                    <button
                        onClick={() => {
                            setShowFloorObjects(true);
                            setShowObjectives(true);
                        }}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/20 active:scale-95 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all border border-white/10 hover:border-white/30 shrink-0 cursor-pointer shadow-md"
                        title="Objekt-Ebene einblenden"
                    >
                        <Eye size={13} className="text-emerald-400" />
                        <span>Show Objects</span>
                    </button>
                </div>
            ) : (
                <div className="flex flex-col gap-2.5 bg-black/70 border border-white/15 rounded-2xl p-2.5 sm:p-3 shadow-xl backdrop-blur-md transition-all animate-fadeIn">
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/10">
                        <div className="flex items-center gap-2 min-w-0">
                            <span className="p-1.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shrink-0">
                                <Eye size={14} />
                            </span>
                            <span className="text-xs font-black uppercase tracking-wider text-white truncate">
                                Objects Level {activeFloor} ({floorObjectCount})
                            </span>
                            <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider hidden sm:inline-block shrink-0">
                                {language === 'de' ? 'Eingeblendet' : 'Visible'}
                            </span>
                        </div>

                        <button
                            onClick={() => {
                                setShowFloorObjects(false);
                                setShowObjectives(false);
                                setPreviewPoint(null);
                                setPreviewObjective(null);
                            }}
                            className="flex items-center gap-1.5 px-2.5 py-1 bg-white/5 hover:bg-white/15 active:scale-95 text-white/70 hover:text-white rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors border border-white/10 shrink-0 cursor-pointer"
                            title="Objekt-Ebene ausblenden"
                        >
                            <EyeOff size={12} className="text-white/60" />
                            <span>Hide Objects</span>
                        </button>
                    </div>

                    {/* Scrollable Object Chips */}
                    {floorItems.length > 0 && (
                        <div className="flex items-center gap-1.5 overflow-x-auto max-w-full pb-0.5 no-scrollbar">
                            {floorItems.map((item, itemIdx) => {
                                const isEp = item.itemType === 'entryPoint';
                                const isDone = !isEp && checkedObjectives.includes(item.rawId);
                                const isSelected = isEp && selectedEntryPointId === item.rawId;
                                const isPreview = (isEp && previewPoint?.id === item.rawId) || (!isEp && previewObjective?.id === item.rawId);

                                return (
                                    <button
                                        key={`chip-${item.id}-${itemIdx}`}
                                        onClick={() => {
                                            if (isEp) {
                                                setPreviewObjective(null);
                                                setPreviewPoint(previewPoint?.id === item.rawId ? null : item.raw);
                                            } else {
                                                setPreviewPoint(null);
                                                setPreviewObjective(previewObjective?.id === item.rawId ? null : item.raw);
                                            }
                                        }}
                                        className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase shrink-0 transition-all border ${
                                            isPreview
                                                ? 'bg-red-600 text-white border-white shadow-[0_0_12px_rgba(239,68,68,0.7)]'
                                                : isSelected || isDone 
                                                    ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300' 
                                                    : isEp 
                                                        ? 'bg-emerald-950/60 border-emerald-700/80 text-white hover:border-emerald-400' 
                                                        : 'bg-white/5 border-white/10 text-white/80 hover:text-white hover:border-white/30'
                                        }`}
                                    >
                                        <span>{isEp ? '🚩' : isDone ? '✓' : '🎯'}</span>
                                        <span className="truncate max-w-[130px]">{item.name}</span>
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </div>
            )}

            {/* Main Map Canvas Display */}
            <div className="relative group bg-[#000810] border border-white/10 rounded-[1.5rem] md:rounded-[2rem] overflow-hidden aspect-[4/3] md:aspect-video w-full shadow-[0_12px_40px_rgba(0,0,0,0.8)] overscroll-contain">
                {renderMapArea(false)}
                {sharedPlanBar && <div className="absolute bottom-3 left-3 z-30">{sharedPlanBar}</div>}

                {/* Floating Fullscreen / Planner Controls */}
                <div className="absolute top-3 right-3 z-30 pointer-events-auto flex items-center gap-2">
                    {scale !== 1 && (
                        <button
                            onClick={() => { setScale(1); setPan({ x: 0, y: 0 }); }}
                            className="px-2.5 py-1.5 bg-black/80 hover:bg-black text-amber-300 hover:text-amber-200 border border-amber-500/30 rounded-xl text-[10px] font-mono font-bold uppercase tracking-wider backdrop-blur-md shadow-xl transition-all cursor-pointer flex items-center gap-1.5"
                            title="Reset Zoom & Pan"
                        >
                            <span>{Math.round(scale * 100)}%</span>
                            <span className="text-white/40">|</span>
                            <span>Reset</span>
                        </button>
                    )}
                    <button
                        onClick={() => setIsFullscreen(true)}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-red-600/90 hover:bg-red-500 text-white rounded-xl text-xs font-black uppercase tracking-wider backdrop-blur-md shadow-2xl transition-transform hover:scale-105 cursor-pointer"
                        title="Open Interactive Tactical Planner"
                    >
                        <Maximize size={13} />
                        <span className="hidden sm:inline">Tactics & Planner</span>
                        <span className="sm:hidden">Planner</span>
                    </button>
                </div>

                {/* Bottom Left Subtle Guide Pill */}
                <div className="absolute bottom-3 left-3 z-20 pointer-events-none opacity-60 group-hover:opacity-100 transition-opacity">
                    <div className="bg-black/75 backdrop-blur-md border border-white/10 rounded-lg px-2.5 py-1 text-[9px] font-mono text-white/70 flex items-center gap-1.5 shadow-md">
                        <span className="text-red-400">⚡</span>
                        <span>{language === 'de' ? 'Scrollrad: Zoomen • Ziehen: Bewegen' : 'Scroll: zoom • Drag: move'}</span>
                    </div>
                </div>
            </div>

            {/* Interactive Editor Modal */}
            {isFullscreen && (
                <div className="fixed inset-0 z-[2000] bg-[#020205] flex flex-col animate-fadeIn overflow-hidden">
                    {/* Atmospheric Blurry Backdrop in Fullscreen Mode */}
                    {displayImage && (
                        <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
                            <Img
                                src={displayImage}
                                alt=""
                                aria-hidden="true"
                                className="w-full h-full object-cover blur-3xl opacity-35 scale-125 filter contrast-125 brightness-75 transition-all duration-700"
                                draggable={false}
                            />
                            <div className="absolute inset-0 bg-black/45 backdrop-blur-3xl" />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#020205] via-transparent to-[#020205]" />
                        </div>
                    )}
                    
                    {/* Editor Header Toolbar - Scrollable on small screens */}
                    <div className="absolute top-3 sm:top-4 left-3 right-3 md:left-1/2 md:right-auto md:-translate-x-1/2 flex items-center gap-1.5 md:gap-2 p-1.5 md:p-2 bg-black/95 backdrop-blur-2xl border border-white/10 rounded-2xl z-[110] shadow-2xl overflow-x-auto overflow-y-hidden max-w-[calc(100vw-1.5rem)] md:max-w-[calc(100vw-4rem)] pointer-events-auto touch-pan-x scrollbar-thin scrollbar-thumb-white/20 select-none">
                        {(objectivesData.length > 0 || entryPoints.length > 0 || allMapPois.length > 0) && (
                            <>
                                <button
                                    onClick={() => {
                                        const next = !showFloorObjects;
                                        setShowFloorObjects(next);
                                        setShowObjectives(next);
                                    }}
                                    className={`flex items-center gap-1.5 shrink-0 px-2.5 py-1.5 rounded-xl transition-all border ${
                                        showFloorObjects 
                                            ? 'bg-indigo-600/90 hover:bg-indigo-500 border-indigo-400/40 text-white shadow-[0_0_15px_rgba(99,102,241,0.5)]' 
                                            : 'bg-white/5 hover:bg-white/10 border-white/10 text-white/60 hover:text-white'
                                    }`}
                                    title={showFloorObjects ? "Hide Object Layer & Objectives" : "Show Object Layer & Objectives"}
                                >
                                    {showFloorObjects ? (
                                        <>
                                            <Eye size={15} className="text-emerald-300" />
                                            <span className="text-[11px] font-black uppercase tracking-wider hidden sm:inline">Objects ON</span>
                                        </>
                                    ) : (
                                        <>
                                            <EyeOff size={15} className="text-amber-400" />
                                            <span className="text-[11px] font-black uppercase tracking-wider hidden sm:inline">Objects OFF</span>
                                        </>
                                    )}
                                </button>
                                <div className="h-6 w-px bg-white/10 mx-1 shrink-0" />
                            </>
                        )}

                        {/* --- FLOOR IN-EDIT SWITCHER BUTTONS DIRECTLY ON TOOLBAR --- */}
                        {(blueprints.length > 1 || isSuperadmin) && (
                            <div className="flex items-center bg-white/5 rounded-xl p-1 border border-white/10 shrink-0 select-none gap-1 mr-1">
                                {blueprints.map((bp, idx) => (
                                    <div key={`bp-toolbar-${bp.name || 'floor'}-${idx}`} className="flex items-center gap-1 bg-black/30 border border-white/5 rounded-lg p-0.5">
                                        <button
                                            onClick={() => handleFloorChange(idx)}
                                            className={`px-3 py-1 text-[10px] font-black uppercase rounded-md transition-all ${activeFloor === idx ? 'bg-red-650 text-white' : 'text-white/40 hover:text-white'}`}
                                        >
                                            {bp.name}
                                        </button>
                                        
                                        {isSuperadmin && (
                                            <div className="flex items-center border-l border-white/10 pl-1 ml-0.5">
                                                {/* Reordering Controls */}
                                                {idx > 0 && (
                                                    <button 
                                                        onClick={() => moveFloor(idx, 'left')}
                                                        className="text-[9px] text-white/40 hover:text-white px-0.5"
                                                        title="Nach links verschieben"
                                                    >
                                                        ◀
                                                    </button>
                                                )}
                                                {idx < blueprints.length - 1 && (
                                                    <button 
                                                        onClick={() => moveFloor(idx, 'right')}
                                                        className="text-[9px] text-white/40 hover:text-white px-0.5"
                                                        title="Nach rechts verschieben"
                                                    >
                                                        ▶
                                                    </button>
                                                )}
                                                {/* Delete Floor Button */}
                                                <button 
                                                    onClick={() => deleteFloor(idx)}
                                                    className="text-[9px] text-red-500 hover:text-red-400 px-1 font-bold"
                                                    title="Delete Floor"
                                                >
                                                    ✕
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                ))}
                                
                                {/* Add Floor Button */}
                                {isSuperadmin && (
                                    <button
                                        onClick={addFloor}
                                        className="w-7 h-7 flex items-center justify-center bg-green-500/10 hover:bg-green-500/20 border border-green-500/20 rounded-lg text-green-400 font-extrabold text-xs transition-all shrink-0 ml-1"
                                        title="Add New Floor"
                                    >
                                        +
                                    </button>
                                )}
                            </div>
                        )}

                        {/* Always show Floor / Plan selection so they can manage alternative plans in edit mode */}
                        <div className="flex items-center shrink-0">
                            {blueprints.length > 1 && <div className="h-6 w-px bg-white/10 mx-1 shrink-0" />}

                            <select
                                value={activePlan}
                                onChange={(e) => { setActivePlan(e.target.value); saveUserPreferences({ activePlan: e.target.value }); }}
                                className="bg-white/5 border border-white/15 text-white text-xs font-bold uppercase rounded-lg px-2.5 py-2 outline-none hover:bg-white/10 cursor-pointer shrink-0 font-sans"
                            >
                                {getMapPlans(map).map((planName) => {
                                    const isPlanA = planName === 'Plan A';
                                    const isPlanB = planName === 'Plan B';
                                    const isBlue1 = planName === 'Plan Blue1';
                                    const isBlue2 = planName === 'Plan Blue2';
                                    const badge = isPlanA 
                                        ? '(Original)' 
                                        : isPlanB 
                                            ? (language === 'de' ? '(Ausweich)' : '(Alt)') 
                                            : (isBlue1 || isBlue2) 
                                                ? '(Blueprint)' 
                                                : '';
                                    return (
                                        <option key={planName} className="bg-zinc-950 text-white" value={planName}>
                                            {planName} {badge}
                                        </option>
                                    );
                                })}
                            </select>
                        </div>

                        {/* Blueprint Color / Dark Invert filter toggle button */}
                        <div className="flex items-center shrink-0">
                            <div className="h-6 w-px bg-white/10 mx-1 shrink-0" />
                            <button
                                type="button"
                                onClick={() => setBlueprintInvert(prev => prev === null ? (isBlueprintCard ? true : false) : !prev)}
                                className={`px-2.5 py-1.5 text-[10px] font-mono font-bold uppercase rounded-lg border transition-all shrink-0 cursor-pointer ${
                                    (blueprintInvert !== null ? blueprintInvert : !isBlueprintCard)
                                        ? 'bg-amber-950/40 border-amber-500/40 text-amber-300'
                                        : 'bg-cyan-950/40 border-cyan-500/40 text-cyan-300'
                                }`}
                                title="Toggle Blueprint Invert / Original Color"
                            >
                                {(blueprintInvert !== null ? blueprintInvert : !isBlueprintCard) ? 'Filter: Dark' : 'Filter: Color'}
                            </button>
                        </div>

                        {!(isSuperadmin && isTacticalStopped) && (
                            <>
                                <div className="h-6 w-px bg-white/10 mx-1 shrink-0" />

                                <div className="flex bg-black/50 rounded-lg p-1 border border-white/10 shrink-0">
                                    <button onClick={() => { setActiveTeam('blue'); saveUserPreferences({ activeTeam: 'blue' }); }} className={`px-3 py-1 text-[10px] font-black uppercase rounded-md transition-colors ${activeTeam === 'blue' ? 'bg-blue-600 text-white' : 'text-white/40 hover:text-white'}`}>Blue</button>
                                    <button onClick={() => { setActiveTeam('red'); saveUserPreferences({ activeTeam: 'red' }); }} className={`px-3 py-1 text-[10px] font-black uppercase rounded-md transition-colors ${activeTeam === 'red' ? 'bg-red-600 text-white' : 'text-white/40 hover:text-white'}`}>Red</button>
                                </div>
                            </>
                        )}

                        {/* Squad Coordination Trigger Button */}
                        {activeSquad && (
                            <>
                                <div className="h-6 w-px bg-white/10 mx-1 shrink-0" />
                                <button
                                    onClick={() => setIsSquadOpen(!isSquadOpen)}
                                    className={`relative flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-black uppercase rounded-lg border transition-all pointer-events-auto shrink-0 select-none ${
                                        isSquadOpen 
                                            ? 'bg-green-600/90 border-green-500 text-white shadow-[0_0_15px_rgba(34,197,94,0.4)]' 
                                            : 'bg-white/5 hover:bg-white/10 border-white/10 text-green-400 hover:text-white'
                                    }`}
                                    title="Open Squad Coordination"
                                >
                                    <Users size={13} className="text-green-400" />
                                    <span>{activeSquad.name}</span>
                                    {((showLeaderPlan && activeSquad.leader !== squadName) || visibleProposals.length > 0) && (
                                        <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse ml-0.5" />
                                    )}
                                    {squadRevisions.filter((r: any) => r.to === squadName && r.status === 'pending').length > 0 && (
                                        <span className="px-1.5 py-0.5 bg-yellow-500 text-black rounded-full text-[8px] font-black leading-none">
                                            {squadRevisions.filter((r: any) => r.to === squadName && r.status === 'pending').length}
                                        </span>
                                    )}
                                    <ChevronDown size={11} className={`transition-transform duration-200 ${isSquadOpen ? 'rotate-180' : ''}`} />
                                </button>
                            </>
                        )}

                        {/* Share Squad Link Button */}
                        <div className="h-6 w-px bg-white/10 mx-1 shrink-0" />
                        <button
                            onClick={handleShareSquadLink}
                            className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-black uppercase rounded-lg border transition-all pointer-events-auto shrink-0 select-none bg-blue-600/20 hover:bg-blue-600/35 border-blue-500/40 text-blue-300 hover:text-white shadow-[0_0_15px_rgba(59,130,246,0.2)]"
                            title="Copy shareable link with current blueprint, floor, plan and objectives for your squad"
                        >
                            <Share2 size={13} className="text-blue-400" />
                            <span>Share Plan</span>
                        </button>

                        {/* Admin Console Action Button */}
                        {isSuperadmin && (
                            <>
                                <div className="h-6 w-px bg-red-500/20 mx-1 shrink-0 animate-pulse" />
                                <button
                                    onClick={() => setShowAdminConsole(!showAdminConsole)}
                                    className={`flex items-center gap-1.5 shrink-0 px-3 py-1.5 rounded-lg border text-[10px] font-black uppercase tracking-wider transition-all pointer-events-auto ${showAdminConsole ? 'bg-red-600 border-red-500 text-white shadow-[0_0_15px_rgba(239,68,68,0.25)]' : 'bg-red-500/10 hover:bg-red-500/25 border-red-500/20 text-red-500 hover:text-red-400'}`}
                                    title="Open Tactical Administration"
                                >
                                    <Settings size={12} className={showAdminConsole ? 'animate-spin' : ''} />
                                    <span>Tactical Admin</span>
                                </button>

                                <button
                                    onClick={handleSuperadminSaveBlueprint}
                                    className={`flex items-center gap-1.5 shrink-0 px-3 py-1.5 rounded-lg border text-[10px] font-black uppercase tracking-wider transition-all pointer-events-auto select-none ${
                                        justSavedBlueprint 
                                            ? 'bg-green-600 border-green-500 text-white shadow-[0_0_15px_rgba(34,197,94,0.5)]' 
                                            : 'bg-emerald-600/25 hover:bg-emerald-600/40 border-emerald-500/40 text-emerald-300 hover:text-white shadow-[0_0_15px_rgba(16,185,129,0.2)]'
                                    }`}
                                    title="Save all blueprint modifications, objectives and POIs permanently"
                                >
                                    <Save size={12} className={justSavedBlueprint ? 'text-white' : 'text-emerald-400'} />
                                    <span>{justSavedBlueprint ? 'Saved (100%)!' : 'Save Blueprint'}</span>
                                </button>
                            </>
                        )}

                        {/* Drawing route planning tools (Hidden in Edit Mode) */}
                        {!(isSuperadmin && isTacticalStopped) && (
                            <>
                                <div className="h-6 w-px bg-white/10 mx-1 shrink-0" />

                                {[
                                    { id: 'pan', icon: Hand, color: 'text-white', label: 'Pan (Hold Middle Mouse)' },
                                    { id: 'move', icon: MapPin, color: 'text-green-500', label: 'Set Waypoint' },
                                    { id: 'breach', icon: Target, color: 'text-red-500', label: 'Breach / Entry' },
                                    { id: 'hold', icon: Shield, color: 'text-blue-500', label: 'Secure / Hold' },
                                    { id: 'suspect', icon: Skull, color: 'text-orange-500', label: 'Hostile Contact' },
                                    { id: 'flashbang', icon: Flame, color: 'text-yellow-450', label: 'Flashbang Deployed' },
                                    { id: 'door', icon: LogIn, color: 'text-purple-400', label: 'Breach / Clear Door' },
                                    { id: 'sniper', icon: Eye, color: 'text-cyan-400', label: 'Sniper Overwatch' },
                                    { id: 'heal', icon: HeartPulse, color: 'text-pink-500', label: 'Medic / First Aid' },
                                    { id: 'smoke', icon: Wind, color: 'text-neutral-350', label: 'Smoke Deployed' },
                                    { id: 'shield_riot', icon: ShieldAlert, color: 'text-amber-500', label: 'Riot Shield Cover' }
                                ].map(m => (
                                    <button
                                        key={m.id}
                                        onClick={() => setActiveTool(m.id)}
                                        className={`flex items-center shrink-0 p-2.5 rounded-lg transition-all ${activeTool === m.id ? 'bg-white/15 border border-white/10 shadow-inner' : 'hover:bg-white/5'}`}
                                        title={m.label}
                                    >
                                        <m.icon size={16} className={m.color} />
                                    </button>
                                ))}

                                <div className="h-6 w-px bg-white/10 mx-1 shrink-0" />

                                <button onClick={undo} disabled={!canUndo} className={`p-2.5 rounded-lg transition-all shrink-0 ${canUndo ? 'text-white hover:bg-white/10' : 'text-white/20 cursor-not-allowed'}`} title="Undo (Ctrl+Z)"><Undo size={16}/></button>
                                <button onClick={redo} disabled={!canRedo} className={`p-2.5 rounded-lg transition-all shrink-0 ${canRedo ? 'text-white hover:bg-white/10' : 'text-white/20 cursor-not-allowed'}`} title="Redo (Ctrl+Y)"><Redo size={16}/></button>

                                <div className="h-6 w-px bg-white/10 mx-1 shrink-0" />
                                <button onClick={clearMarkers} className="p-2.5 rounded-lg text-red-500 hover:bg-red-500/10 transition-all shrink-0" title="Clear entire route"><X size={16}/></button>
                            </>
                        )}
                    </div>

                    {/* Goals Overlay Panel */}
                    {(showObjectives && showFloorObjects) && (
                        <div className={`absolute top-20 left-4 ${
                            isMainOpen 
                                ? 'w-80 lg:w-96 max-h-[50vh] rounded-2xl' 
                                : 'w-auto rounded-xl'
                        } bg-black/95 backdrop-blur-3xl border border-white/15 shadow-2xl flex flex-col z-[120] pointer-events-auto overflow-hidden transition-all duration-200 animate-slideIn`}>
                            <div 
                                className={`flex items-center justify-between cursor-pointer select-none transition-colors hover:bg-white/5 ${
                                    isMainOpen ? 'p-3.5 sm:p-4 border-b border-white/10 bg-indigo-950/20' : 'px-3 py-2 bg-indigo-950/30'
                                }`} 
                                onClick={() => setIsMainOpen(!isMainOpen)}
                            >
                                <div className="flex items-center gap-2.5">
                                    <Crosshair className="text-indigo-400 animate-pulse shrink-0" size={isMainOpen ? 18 : 15} />
                                    <h3 className="font-black text-xs uppercase tracking-wider text-white whitespace-nowrap">
                                        Mission Objectives <span className="text-white/40 font-mono text-[10px] ml-1.5 font-normal">({checkedObjectives.length}/{objectivesData.length})</span>
                                    </h3>
                                </div>
                                <ChevronUp size={16} className={`text-white/40 shrink-0 ml-3 transition-transform duration-300 ${!isMainOpen ? 'rotate-180' : ''}`} />
                            </div>

                            {isMainOpen && (
                                <>
                                    <div className="overflow-y-auto p-2 space-y-2 no-scrollbar flex-1">
                                        {objectivesData.length === 0 ? (
                                            <div className="p-6 text-center text-xs text-white/40 font-mono">
                                                No objectives defined on this floor. Add some below to place them on the map!
                                            </div>
                                        ) : (
                                            objectivesData.map((obj, objIdx) => {
                                                const isChecked = checkedObjectives.includes(obj.id);
                                                const isEditingThis = isSuperadmin && localEditingObjId === obj.id;
                                                return (
                                                    <div key={`admin-obj-${obj.id || objIdx}-${objIdx}`} className="p-3 rounded-xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.03]">
                                                        {isEditingThis ? (
                                                            <div className="space-y-1.5 text-left bg-black/40 p-2 rounded-lg border border-white/5">
                                                                <input
                                                                    value={localEditingObjName}
                                                                    onChange={e => setLocalEditingObjName(e.target.value)}
                                                                    className="w-full bg-[#151515] border border-white/10 rounded px-2 py-1 text-xs text-white"
                                                                    placeholder="Objective Name"
                                                                />
                                                                <input
                                                                    value={localEditingObjDesc}
                                                                    onChange={e => setLocalEditingObjDesc(e.target.value)}
                                                                    className="w-full bg-[#151515] border border-white/10 rounded px-2 py-1 text-[11px] text-white/70"
                                                                    placeholder="Location / Description"
                                                                />
                                                                <div className="grid grid-cols-2 gap-1.5">
                                                                    <div className="space-y-0.5">
                                                                        <label className="text-[7px] text-white/40 block uppercase">Icon</label>
                                                                        <select 
                                                                            className="w-full bg-[#151515] border border-white/10 rounded-lg px-1.5 py-1 text-[10px] text-white outline-none cursor-pointer"
                                                                            value={localEditingObjIcon} onChange={e => setLocalEditingObjIcon(e.target.value)}
                                                                        >
                                                                            {CUSTOM_TAC_ICONS.map(item => (
                                                                                <option key={item.value} value={item.value}>{item.label}</option>
                                                                            ))}
                                                                        </select>
                                                                    </div>
                                                                    <div className="space-y-0.5">
                                                                        <label className="text-[7px] text-white/40 block uppercase">Color</label>
                                                                        <select 
                                                                            className="w-full bg-[#151515] border border-white/10 rounded-lg px-1.5 py-1 text-[10px] text-white outline-none cursor-pointer"
                                                                            value={localEditingObjColor} onChange={e => setLocalEditingObjColor(e.target.value)}
                                                                        >
                                                                            <option value="bg-orange-500">Orange</option>
                                                                            <option value="bg-purple-600">Purple</option>
                                                                            <option value="bg-blue-600">Blue</option>
                                                                            <option value="bg-red-600">Red</option>
                                                                            <option value="bg-emerald-500">Green</option>
                                                                        </select>
                                                                    </div>
                                                                </div>
                                                                <div className="space-y-0.5 text-left">
                                                                    <label className="text-[7px] text-white/40 block uppercase">Preview Image</label>
                                                                    <div className="flex gap-1.5">
                                                                        <input 
                                                                            type="text" placeholder="Image URL..." 
                                                                            className="flex-1 bg-[#151515] border border-white/10 rounded-lg px-2 py-1 text-[10px] text-white outline-none"
                                                                            value={localEditingObjImage} onChange={e => setLocalEditingObjImage(e.target.value)}
                                                                        />
                                                                        <label className="px-2 py-1 bg-white/10 hover:bg-white/25 border border-white/10 rounded-lg cursor-pointer text-[9px] text-white flex items-center justify-center shrink-0">
                                                                            <span>Upload</span>
                                                                            <input 
                                                                                type="file" accept="image/*" className="hidden"
                                                                                onChange={(e) => {
                                                                                    const file = e.target.files?.[0];
                                                                                    if (file) {
                                                                                        const r = new FileReader();
                                                                                        r.onload = (ev) => {
                                                                                            setLocalEditingObjImage(ev.target?.result as string);
                                                                                        };
                                                                                        r.readAsDataURL(file);
                                                                                    }
                                                                                }}
                                                                            />
                                                                        </label>
                                                                    </div>
                                                                </div>
                                                                <div className="flex gap-2 justify-end pt-1">
                                                                    <button
                                                                        onClick={() => {
                                                                            if (!isSuperadmin) return;
                                                                            const updatedMap = { ...map };
                                                                            updatedMap.mapObjectivesDetails = (updatedMap.mapObjectivesDetails || []).map(o => {
                                                                                if (o.id === obj.id) return { 
                                                                                    ...o, 
                                                                                    name: localEditingObjName, 
                                                                                    desc: localEditingObjDesc,
                                                                                    icon: localEditingObjIcon,
                                                                                    color: localEditingObjColor,
                                                                                    previewImage: localEditingObjImage || undefined
                                                                                };
                                                                                return o;
                                                                            });
                                                                            if (onUpdateMap) onUpdateMap(updatedMap);
                                                                            setLocalEditingObjId(null);
                                                                        }}
                                                                        className="px-2.5 py-1 bg-green-600 hover:bg-green-500 text-white rounded text-[10px] font-bold"
                                                                    >
                                                                        Save
                                                                    </button>
                                                                    <button
                                                                        onClick={() => setLocalEditingObjId(null)}
                                                                        className="px-2.5 py-1 bg-white/10 hover:bg-white/20 text-white rounded text-[10px]"
                                                                    >
                                                                        Cancel
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        ) : (
                                                            <div className="flex gap-3">
                                                                <div className="mt-0.5 shrink-0 cursor-pointer" onClick={() => toggleDetailedObj(obj.id)}>
                                                                    {isChecked ? <CheckCircle size={18} className="text-green-500" /> : <Circle size={18} className="text-white/30" />}
                                                                </div>
                                                                <div className="flex-1 min-w-0">
                                                                    <h4 className="font-black uppercase text-xs text-white truncate mb-0.5">{obj.name}</h4>
                                                                    <p className="text-[10px] text-white/50 leading-relaxed truncate">{obj.desc}</p>
                                                                </div>
                                                                <div className="flex items-center gap-1.5 shrink-0">
                                                                    {isSuperadmin && (
                                                                        <>
                                                                            <button
                                                                                onClick={() => {
                                                                                    setLocalEditingObjId(obj.id);
                                                                                    setLocalEditingObjName(obj.name);
                                                                                    setLocalEditingObjDesc(obj.desc || '');
                                                                                    setLocalEditingObjIcon(obj.icon || 'flag');
                                                                                    setLocalEditingObjColor(obj.color || 'bg-orange-500');
                                                                                    setLocalEditingObjImage(obj.previewImage || '');
                                                                                }}
                                                                                className="p-1 hover:bg-white/5 text-white/60 hover:text-white rounded"
                                                                                title="Edit"
                                                                            >
                                                                                <Edit2 size={11} />
                                                                            </button>
                                                                            <button
                                                                                onClick={async () => {
                                                                                    if (!isSuperadmin) return;
                                                                                    const ok = await requestTacticalConfirm({
                                                                                        title: 'Delete Objective',
                                                                                        message: `Do you really want to delete objective "${obj.name}"?`,
                                                                                        confirmLabel: 'Delete',
                                                                                        variant: 'danger'
                                                                                    });
                                                                                    if (ok) {
                                                                                        const updatedMap = { ...map };
                                                                                        updatedMap.mapObjectivesDetails = (updatedMap.mapObjectivesDetails || []).filter(o => o.id !== obj.id);
                                                                                        if (onUpdateMap) onUpdateMap(updatedMap);
                                                                                        showTacticalToast(`Objective "${obj.name}" deleted.`, 'info');
                                                                                    }
                                                                                }}
                                                                                className="p-1 hover:bg-red-500/10 text-red-500/60 hover:text-red-500 rounded"
                                                                                title="Delete"
                                                                            >
                                                                                <Trash2 size={11} />
                                                                            </button>
                                                                        </>
                                                                    )}
                                                                    <button
                                                                        onClick={() => handleShowObjective(obj)}
                                                                        className="flex items-center gap-1 px-2 py-1 bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/30 rounded text-[9px] font-black uppercase text-indigo-400 transition-colors"
                                                                    >
                                                                        View
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        )}
                                                    </div>
                                                );
                                            })
                                        )}
                                    </div>

                                    {/* Custom Objective placement form / POIs creator builder */}
                                    {isSuperadmin ? (
                                        <div className="p-3.5 border-t border-white/10 bg-white/[0.02] space-y-2 mt-auto">
                                            <span className="text-[9px] font-black tracking-widest uppercase text-yellow-500 block">Add & Place Objectives / POIs</span>
                                            <div className="space-y-1.5">
                                                <input
                                                    value={newObjectiveInputName}
                                                    onChange={(e) => setNewObjectiveInputName(e.target.value)}
                                                    placeholder="Objective Name (e.g. Squad Alpha Rally Point)"
                                                    className="w-full bg-[#121212] text-white border border-white/10 placeholder-white/30 rounded-lg px-2.5 py-1.5 focus:border-yellow-500 outline-none text-xs"
                                                />
                                                <input
                                                    value={newObjectiveInputDesc}
                                                    onChange={(e) => setNewObjectiveInputDesc(e.target.value)}
                                                    placeholder="Optional Details / Intel"
                                                    className="w-full bg-[#121212] text-white border border-white/10 placeholder-white/30 rounded-lg px-2.5 py-1.5 focus:border-yellow-500 outline-none text-[11px]"
                                                />
                                                
                                                <div className="grid grid-cols-2 gap-1.5">
                                                    <div className="space-y-0.5 text-left">
                                                        <label className="text-[7px] text-white/40 block uppercase">Symbol</label>
                                                        <select 
                                                            className="w-full bg-[#121212] border border-white/10 rounded-lg px-1.5 py-1 text-[10px] text-white outline-none cursor-pointer"
                                                            value={newObjectiveInputIcon} onChange={e => setNewObjectiveInputIcon(e.target.value)}
                                                        >
                                                            {CUSTOM_TAC_ICONS.map(item => (
                                                                <option key={item.value} value={item.value}>{item.label}</option>
                                                            ))}
                                                        </select>
                                                    </div>
                                                    <div className="space-y-0.5 text-left">
                                                        <label className="text-[7px] text-white/40 block uppercase">Farbe</label>
                                                        <select 
                                                            className="w-full bg-[#121212] border border-white/10 rounded-lg px-1.5 py-1 text-[10px] text-white outline-none cursor-pointer"
                                                            value={newObjectiveInputColor} onChange={e => setNewObjectiveInputColor(e.target.value)}
                                                        >
                                                            <option value="bg-orange-500">Orange</option>
                                                            <option value="bg-purple-600">Purple (Cristal)</option>
                                                            <option value="bg-blue-600">Blue (SWAT-Key)</option>
                                                            <option value="bg-red-600">Red</option>
                                                            <option value="bg-emerald-500">Green</option>
                                                        </select>
                                                    </div>
                                                </div>

                                                <div className="space-y-0.5 text-left">
                                                    <label className="text-[7px] text-white/40 block uppercase">Vorschau Bild</label>
                                                    <div className="flex gap-1.5">
                                                        <input 
                                                            type="text" placeholder="Image URL..." 
                                                            className="flex-1 bg-[#121212] border border-white/10 rounded-lg px-2 py-1 text-[10px] text-white outline-none focus:border-yellow-500"
                                                            value={newObjectiveInputImage} onChange={e => setNewObjectiveInputImage(e.target.value)}
                                                        />
                                                        <label className="px-2 py-1 bg-white/10 hover:bg-white/25 border border-white/10 rounded-lg cursor-pointer text-[9px] text-white flex items-center justify-center shrink-0">
                                                            <span>Upload</span>
                                                            <input 
                                                                type="file" accept="image/*" className="hidden"
                                                                onChange={(e) => {
                                                                    const file = e.target.files?.[0];
                                                                    if (file) {
                                                                        const r = new FileReader();
                                                                        r.onload = (ev) => {
                                                                            setNewObjectiveInputImage(ev.target?.result as string);
                                                                        };
                                                                        r.readAsDataURL(file);
                                                                    }
                                                                }}
                                                            />
                                                        </label>
                                                    </div>
                                                </div>

                                                <button
                                                    onClick={() => {
                                                        if (!isSuperadmin) {
                                                            showTacticalToast("Only superadmins can add mission objectives.", 'warning');
                                                            return;
                                                        }
                                                        if (!newObjectiveInputName.trim()) return;
                                                        const id = 'custom_obj_' + Date.now();
                                                        const newObj = {
                                                            id,
                                                            name: newObjectiveInputName.trim(),
                                                            desc: newObjectiveInputDesc.trim(),
                                                            x: 50,
                                                            y: 50,
                                                            floor: activeFloor,
                                                            type: 'soft',
                                                            color: newObjectiveInputColor,
                                                            icon: newObjectiveInputIcon,
                                                            previewImage: newObjectiveInputImage || undefined
                                                        };
                                                        const updatedMap = { ...map };
                                                        updatedMap.mapObjectivesDetails = [...(updatedMap.mapObjectivesDetails || []), newObj];
                                                        if (onUpdateMap) onUpdateMap(updatedMap);
                                                        setNewObjectiveInputName('');
                                                        setNewObjectiveInputDesc('');
                                                        setNewObjectiveInputImage('');
                                                        showTacticalToast(`Objective "${newObj.name}" spawned at (50%, 50%). Drag and drop it to its tactical position!`, 'success');
                                                    }}
                                                    className="w-full py-2 bg-yellow-500 hover:bg-yellow-400 text-black font-black uppercase text-[10px] tracking-wider rounded-lg transition-colors cursor-pointer text-center"
                                                >
                                                    + Spawn Objective
                                                </button>
                                            </div>
                                        </div>
                                    ) : null}
                                </>
                            )}
                        </div>
                    )}

                    {/* --- FLOAT SQUAD LAYERS & PROPOSALS OPTION PANEL --- */}
                    {activeSquad && isSquadOpen && (
                        <div className="absolute top-16 sm:top-20 right-4 w-72 sm:w-80 max-h-[calc(100vh-10rem)] overflow-y-auto bg-black/95 backdrop-blur-3xl border border-white/15 rounded-2xl shadow-2xl flex flex-col z-[120] pointer-events-auto p-4 space-y-3 animate-slideIn text-left scrollbar-thin scrollbar-thumb-white/20">
                            <div className="flex items-center justify-between pb-2 border-b border-white/10">
                                <h4 className="text-[10px] font-black tracking-widest uppercase text-green-400 flex items-center gap-1.5">
                                    <Users size={12}/> {activeSquad.name} COORDINATION
                                </h4>
                                <button
                                    onClick={() => setIsSquadOpen(false)}
                                    className="p-1 rounded-lg text-white/40 hover:text-white hover:bg-white/10 transition-colors"
                                    title="Close"
                                >
                                    <X size={14} />
                                </button>
                            </div>
                            <div className="flex flex-col gap-1.5">
                                {(() => {
                                    const allUserSquads = getUserSquads(squadName || '');
                                    if (allUserSquads.length > 1) {
                                        return (
                                            <div className="mt-1 flex flex-col gap-1">
                                                <label className="text-[8px] font-black tracking-wider text-white/30 uppercase">Switch Squad:</label>
                                                <select
                                                    value={activeSquad.id}
                                                    onChange={(e) => {
                                                        const val = e.target.value;
                                                        setSelectedSquadId(val);
                                                        appStorage.setItem(`ACTIVESQUAD_ID_${currentUsername || 'guest'}`, val);
                                                    }}
                                                    className="w-full bg-white/5 border border-white/10 rounded px-2 py-1 text-[10px] text-white font-mono uppercase focus:outline-none focus:border-green-500 transition-colors cursor-pointer"
                                                >
                                                    {allUserSquads.map(s => (
                                                        <option key={s.id} value={s.id} className="bg-black text-white">
                                                            {s.name} ({s.leader === squadName ? 'LDR' : 'MBR'})
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>
                                        );
                                    }
                                    return null;
                                })()}
                            </div>
                            <p className="text-[9px] text-white/40 leading-normal">Overlay tactical plans and proposals from squad mates on your map.</p>
                            
                            {/* Proposer revision progress and submit triggers */}
                            {editingTeammatePlanName && (
                                <div className="p-3 bg-blue-950/40 border border-blue-500/30 rounded-xl space-y-2 text-left">
                                    <p className="text-[10px] text-white/80 leading-normal">
                                        You are currently editing the plan by <strong className="text-yellow-400 font-bold">{editingTeammatePlanName}</strong>.
                                    </p>
                                    <div className="flex gap-1.5">
                                        <button
                                            onClick={sendCopyAsProposal}
                                            className="flex-1 py-1 bg-yellow-500 hover:bg-yellow-400 text-black font-black uppercase text-[9px] rounded-lg tracking-wider"
                                        >
                                            Propose Revision
                                        </button>
                                        <button
                                            onClick={stopEditingCopy}
                                            className="px-2 py-1 bg-white/10 hover:bg-white/20 text-white rounded-lg text-[9px]"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* Pending revisions inbox alert list */}
                            {(() => {
                                const pendingToMe = squadRevisions.filter((r: any) => r.to === squadName && r.status === 'pending');
                                if (pendingToMe.length === 0) return null;
                                return (
                                    <div className="p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-xl space-y-2.5 text-left">
                                        <span className="text-[9px] font-black tracking-widest uppercase text-yellow-500 block">
                                            ⚠️ {pendingToMe.length} Plan Revision Proposed!
                                        </span>
                                        {pendingToMe.map((rev) => (
                                            <div key={rev.id} className="p-2 bg-black/55 rounded-lg space-y-2 text-[10px] text-white border border-white/5">
                                                <p className="font-mono text-white/80 leading-snug"><strong>{rev.from}</strong> proposes changes:</p>
                                                <div className="flex gap-1.5 pt-0.5">
                                                    <button
                                                        onClick={() => {
                                                            if (previewRevisionId === rev.id) {
                                                                setPreviewRevisionId(null);
                                                            } else {
                                                                setPreviewRevisionId(rev.id);
                                                            }
                                                        }}
                                                        className={`px-2 py-1 rounded text-[8px] font-black uppercase transition-colors shrink-0 ${
                                                            previewRevisionId === rev.id 
                                                                ? 'bg-blue-600 text-white' 
                                                                : 'bg-white/10 hover:bg-white/20 text-white/80'
                                                        }`}
                                                    >
                                                        {previewRevisionId === rev.id ? 'Vorschau aus' : 'Vorschau an'}
                                                    </button>
                                                    <button
                                                        onClick={() => answerProposal(rev.id, true)}
                                                        className="px-2 py-1 bg-green-600 hover:bg-green-500 text-white rounded text-[8px] font-black uppercase shrink-0"
                                                    >
                                                        Freigeben
                                                    </button>
                                                    <button
                                                        onClick={() => answerProposal(rev.id, false)}
                                                        className="px-2 py-1 bg-red-600 hover:bg-red-500 text-white rounded text-[8px] font-black uppercase shrink-0"
                                                    >
                                                        Ablehnen
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                );
                            })()}

                            <div className="space-y-2 text-xs border-t border-white/5 pt-2">
                                {/* Leader Route Plan Layer */}
                                {activeSquad.leader !== squadName && (
                                    <div className="flex items-center justify-between py-1 border-b border-white/5">
                                        <label className="flex items-center gap-2 text-white/80 hover:text-white cursor-pointer block">
                                            <input
                                                type="checkbox"
                                                checked={showLeaderPlan}
                                                onChange={(e) => setShowLeaderPlan(e.target.checked)}
                                                className="accent-cyan-500 rounded border-white/20 bg-transparent"
                                            />
                                            <span className="flex items-center gap-1 font-mono uppercase text-[10px]">
                                                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"/>
                                                Leader Plan ({activeSquad.leader})
                                            </span>
                                        </label>
                                        <button
                                            onClick={() => startEditingCopy(activeSquad.leader, squadRoutes.leaderMarkers)}
                                            className="px-2 py-0.5 bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-500 rounded text-[8px] font-black uppercase transition-all"
                                            title="Copy and revise plan"
                                        >
                                            Copy
                                        </button>
                                    </div>
                                )}

                                {/* Member Proposals Overlays Checkboxes */}
                                {Object.keys(squadRoutes.proposals || {}).length > 0 ? (
                                    <div className="space-y-1 pt-1 border-t border-white/5">
                                        <p className="text-[8px] font-black tracking-wider text-white/30 uppercase mb-1">Proposals from other operators:</p>
                                        {Object.keys(squadRoutes.proposals || {}).map((opName, idx) => {
                                            if (opName === squadName) return null;
                                            const isChecked = visibleProposals.includes(opName);
                                            const color = OVERLAY_COLORS[idx % OVERLAY_COLORS.length];
                                            const isLeader = activeSquad?.leader === squadName;
                                            return (
                                                <div key={opName} className="flex flex-col gap-1.5 py-1.5 border-b border-white/5">
                                                    <div className="flex items-center justify-between text-[10px] font-mono group/prop">
                                                        <label className="flex items-center gap-2 text-white/75 hover:text-white cursor-pointer select-none">
                                                            <input
                                                                type="checkbox"
                                                                checked={isChecked}
                                                                onChange={(e) => {
                                                                    if (e.target.checked) {
                                                                        setVisibleProposals(prev => [...prev, opName]);
                                                                    } else {
                                                                        setVisibleProposals(prev => prev.filter(name => name !== opName));
                                                                    }
                                                                }}
                                                                className="rounded border-white/20 bg-transparent"
                                                                style={{ accentColor: color }}
                                                            />
                                                            <span className="uppercase">{opName}</span>
                                                        </label>
                                                        <div className="flex items-center gap-2">
                                                            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
                                                            {isLeader ? (
                                                                <button
                                                                    onClick={(e) => {
                                                                        e.preventDefault();
                                                                        e.stopPropagation();
                                                                        removeProposalRoute(opName);
                                                                    }}
                                                                    className="text-white/40 hover:text-red-500 hover:bg-white/5 p-1 rounded transition-all"
                                                                    title="Delete this operator's sketch"
                                                                >
                                                                    <X size={10} />
                                                                </button>
                                                            ) : (
                                                                <span className="text-[7px] text-white/25 uppercase px-1 py-0.5 bg-white/5 rounded" title="Nur Squad Leader">Mbr</span>
                                                            )}
                                                        </div>
                                                    </div>
                                                    <div className="flex justify-end gap-1 pb-1">
                                                        <button
                                                            onClick={() => startEditingCopy(opName, squadRoutes.proposals?.[opName])}
                                                            className="px-2 py-0.5 bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-500 rounded text-[8px] font-black uppercase tracking-wider transition-all"
                                                            title="Copy & Edit"
                                                        >
                                                            Copy & Edit
                                                        </button>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                ) : (
                                    <p className="text-[8px] text-white/30 italic py-1">No other proposals for this map yet.</p>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Admin Setup Overlay Console inside Fullscreen Plotting */}
                    {showAdminConsole && isSuperadmin && (
                        <div className="absolute top-24 left-4 bottom-24 w-80 lg:w-96 bg-black/95 backdrop-blur-3xl border border-red-500/30 rounded-2xl shadow-2xl flex flex-col z-[120] pointer-events-auto overflow-hidden animate-slideIn text-left font-sans">
                            <div className="p-4 border-b border-red-500/20 bg-red-950/10 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <Settings className="text-red-500 animate-spin-slow" size={18} />
                                    <h3 className="font-black text-xs uppercase tracking-wider text-red-500">Admin-Planungszentrale</h3>
                                </div>
                                <button onClick={() => setShowAdminConsole(false)} className="text-white/40 hover:text-white"><X size={16} /></button>
                            </div>

                            <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar">
                                {/* TAB 1: GRUNDRISSE HOCHLADEN */}
                                <div className="space-y-3">
                                    <span className="text-[10px] font-mono uppercase bg-purple-500/10 border border-purple-500/20 px-2 py-0.5 rounded text-purple-400 font-bold block">1. Plan A & Plan B Layouts</span>
                                    <div className="grid grid-cols-1 gap-2.5 bg-white/[0.02] p-3 rounded-xl border border-white/5">
                                        {/* Plan A Upload */}
                                        <div className="space-y-1">
                                            <span className="text-[9px] text-white/40 uppercase font-mono block">Plan A Grundriss (Live-Bild oder File)</span>
                                            <div className="flex gap-1.5">
                                                <input 
                                                    type="text" placeholder="Image URL..."
                                                    value={map?.planAImage || ''}
                                                    onChange={(e) => {
                                                        const updatedMap = { ...map, planAImage: e.target.value };
                                                        if (onUpdateMap) onUpdateMap(updatedMap);
                                                    }}
                                                    className="flex-1 bg-[#181818] border border-white/10 rounded-lg px-2.5 py-1 text-[11px] text-white outline-none"
                                                />
                                                <button
                                                    onClick={() => document.getElementById('full-plan-a-upload')?.click()}
                                                    className="px-2.5 bg-[#e31e24] text-white hover:bg-opacity-90 rounded-lg text-[9px] font-bold uppercase transition-all"
                                                >
                                                    Upload
                                                </button>
                                                <input 
                                                    id="full-plan-a-upload" type="file" accept="image/*" className="hidden"
                                                    onChange={(e) => {
                                                        const file = e.target.files?.[0];
                                                        if (file) {
                                                            const r = new FileReader();
                                                            r.onload = (ev) => {
                                                                const updatedMap = { ...map, planAImage: ev.target?.result as string };
                                                                if (onUpdateMap) onUpdateMap(updatedMap);
                                                                showTacticalToast("Plan A Grundriss hochgeladen!", 'success');
                                                            };
                                                            r.readAsDataURL(file);
                                                        }
                                                    }}
                                                />
                                            </div>
                                        </div>

                                        {/* Plan B Upload */}
                                        <div className="space-y-1 pt-1.5 border-t border-white/5">
                                            <span className="text-[9px] text-white/40 uppercase font-mono block">Plan B Grundriss (Live-Bild oder File)</span>
                                            <div className="flex gap-1.5">
                                                <input 
                                                    type="text" placeholder="Image URL..."
                                                    value={map?.planBImage || ''}
                                                    onChange={(e) => {
                                                        const updatedMap = { ...map, planBImage: e.target.value };
                                                        if (onUpdateMap) onUpdateMap(updatedMap);
                                                    }}
                                                    className="flex-1 bg-[#181818] border border-white/10 rounded-lg px-2.5 py-1 text-[11px] text-white outline-none"
                                                />
                                                <button
                                                    onClick={() => document.getElementById('full-plan-b-upload')?.click()}
                                                    className="px-2.5 bg-[#e31e24] text-white hover:bg-opacity-90 rounded-lg text-[9px] font-bold uppercase transition-all"
                                                >
                                                    Upload
                                                </button>
                                                <input 
                                                    id="full-plan-b-upload" type="file" accept="image/*" className="hidden"
                                                    onChange={(e) => {
                                                        const file = e.target.files?.[0];
                                                        if (file) {
                                                            const r = new FileReader();
                                                            r.onload = (ev) => {
                                                                const updatedMap = { ...map, planBImage: ev.target?.result as string };
                                                                if (onUpdateMap) onUpdateMap(updatedMap);
                                                                showTacticalToast("Plan B Grundriss hochgeladen!", 'success');
                                                            };
                                                            r.readAsDataURL(file);
                                                        }
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* TAB 2: CREATE AND PLACE SOFT OBJECTS */}
                                <div className="space-y-3 pt-2 border-t border-white/5">
                                    <span className="text-[10px] font-mono uppercase bg-red-400/10 border border-red-500/20 px-2 py-0.5 rounded text-red-550 font-bold block">2. Mission Objectives & Secondary POIs</span>
                                    <div className="space-y-2 bg-[#111] p-3 rounded-xl border border-white/5 text-xs">
                                        <div className="space-y-1">
                                            <label className="text-[9px] text-white/40 uppercase">Objective Name / Room Identifier</label>
                                            <input 
                                                type="text" placeholder="e.g. Server Room Backdoor"
                                                className="w-full bg-[#181818] border border-white/10 rounded-lg px-2.5 py-1.5 focus:border-red-500 outline-none text-white text-xs"
                                                value={newObjName} onChange={e => setNewObjName(e.target.value)}
                                            />
                                        </div>
                                        <div className="grid grid-cols-2 gap-2 text-[11px]">
                                            <div className="space-y-0.5">
                                                <label className="text-[8px] text-white/40">Objective Category</label>
                                                <select 
                                                    className="w-full bg-[#181818] border border-white/10 rounded-lg px-1.5 py-1 text-white outline-none"
                                                    value={newObjType} onChange={e => setNewObjType(e.target.value as any)}
                                                >
                                                    <option className="bg-[#181818]" value="main">{language === 'de' ? 'Hauptziel' : 'Primary Target'}</option>
                                                    <option className="bg-[#181818]" value="soft">{language === 'de' ? 'Neben-Objekt' : 'Secondary Object'}</option>
                                                </select>
                                            </div>
                                            <div className="space-y-0.5">
                                                <label className="text-[8px] text-white/40">{language === 'de' ? 'Taktisches Symbol' : 'Tactical Symbol'}</label>
                                                <select 
                                                    className="w-full bg-[#181818] border border-white/10 rounded-lg px-1.5 py-1 text-white outline-none cursor-pointer"
                                                    value={newObjIcon || 'flag'} onChange={e => setNewObjIcon(e.target.value)}
                                                >
                                                    {CUSTOM_TAC_ICONS.map(item => (
                                                         <option key={item.value} className="bg-[#181818]" value={item.value}>{item.label}</option>
                                                     ))}
                                                </select>
                                            </div>
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[9px] text-white/40 uppercase">Description</label>
                                            <input 
                                                type="text" placeholder="Details..."
                                                className="w-full bg-[#181818] border border-white/10 rounded-lg px-2.5 py-1.5 focus:border-red-500 outline-none text-white text-xs"
                                                value={newObjDesc} onChange={e => setNewObjDesc(e.target.value)}
                                            />
                                        </div>
                                        <button 
                                            onClick={() => {
                                                if (!newObjName) { showTacticalToast("Bitte trag einen Namen ein.", 'warning'); return; }
                                                const newObj = {
                                                    id: 'obj_' + Date.now(),
                                                    name: newObjName,
                                                    desc: newObjDesc || (language === 'de' ? 'Keine spezifischen Details.' : 'No specific details recorded.'),
                                                    type: newObjType,
                                                    icon: newObjIcon,
                                                    color: newObjType === 'main' ? 'bg-red-650' : 'bg-orange-500',
                                                    floor: activeFloor,
                                                    x: 50,
                                                    y: 50
                                                };
                                                const updatedMap = { ...map };
                                                updatedMap.mapObjectivesDetails = [...(updatedMap.mapObjectivesDetails || []), newObj];
                                                if (onUpdateMap) onUpdateMap(updatedMap);
                                                
                                                setNewObjName('');
                                                setNewObjDesc('');
                                                showTacticalToast(`Soft object "${newObjName}" spawned in center of map! You can now reposition it directly on the tactical map.`, 'success');
                                            }}
                                            className="w-full py-1.5 bg-[#e31e24] hover:bg-opacity-95 text-white border border-transparent rounded-lg text-[9px] font-black uppercase tracking-wider transition-colors mt-1"
                                        >
                                            Spawn Soft Object
                                        </button>
                                    </div>
                                </div>

                                {/* TAB 3: FLAGS */}
                                <div className="space-y-3 pt-2 border-t border-white/5">
                                    <span className="text-[10px] font-mono uppercase bg-green-500/10 border border-green-500/20 px-2 py-0.5 rounded text-green-400 font-bold block">3. Spawn Entry Points (Flags)</span>
                                    <div className="space-y-2 bg-[#111] p-3 rounded-xl border border-white/5 text-xs">
                                        <div className="space-y-1">
                                            <label className="text-[9px] text-white/40 uppercase">Entry Point Name</label>
                                            <input 
                                                type="text" placeholder="e.g. Rooftop or Westgate"
                                                className="w-full bg-[#181818] border border-white/10 rounded-lg px-2.5 py-1.5 focus:border-red-500 outline-none text-white text-xs"
                                                value={newEntryPointName} onChange={e => setNewEntryPointName(e.target.value)}
                                            />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[9px] text-white/40 uppercase">Description</label>
                                            <input 
                                                type="text" placeholder="Entry point description..."
                                                className="w-full bg-[#181818] border border-white/10 rounded-lg px-2.5 py-1.5 focus:border-red-500 outline-none text-white text-xs"
                                                value={newEntryPointDesc} onChange={e => setNewEntryPointDesc(e.target.value)}
                                            />
                                        </div>
                                        <div className="grid grid-cols-2 gap-2">
                                            <div className="space-y-1 text-left">
                                                <label className="text-[9px] text-white/40 uppercase block">Entry Symbol</label>
                                                <select 
                                                    className="w-full bg-[#181818] border border-white/10 rounded-lg px-2 py-1.5 focus:border-red-500 outline-none text-white text-xs cursor-pointer"
                                                    value={newEpIcon || 'flag'} onChange={e => setNewEpIcon(e.target.value)}
                                                >
                                                    {CUSTOM_TAC_ICONS.map(item => (
                                                        <option key={item.value} className="bg-[#181818]" value={item.value}>{item.label}</option>
                                                    ))}
                                                </select>
                                            </div>
                                            <div className="space-y-1 text-left">
                                                <label className="text-[9px] text-white/40 uppercase block">Preview Image</label>
                                                <div className="flex gap-2">
                                                    <input 
                                                        type="text" placeholder="Image URL (Optional)"
                                                        className="flex-1 bg-[#181818] border border-white/10 rounded-lg px-2.5 py-1.5 focus:border-red-500 outline-none text-white text-xs"
                                                        value={newEntryPointImage} onChange={e => setNewEntryPointImage(e.target.value)}
                                                    />
                                                    <label className="px-2 py-1.5 bg-white/10 hover:bg-white/20 rounded-lg cursor-pointer text-[10px] text-white flex items-center justify-center shrink-0 border border-white/10">
                                                        <span>Upload</span>
                                                        <input 
                                                            type="file" accept="image/*" className="hidden"
                                                            onChange={(e) => {
                                                                const file = e.target.files?.[0];
                                                                if (file) {
                                                                    const r = new FileReader();
                                                                    r.onload = (ev) => {
                                                                        setNewEntryPointImage(ev.target?.result as string);
                                                                    };
                                                                    r.readAsDataURL(file);
                                                                }
                                                            }}
                                                        />
                                                    </label>
                                                </div>
                                            </div>
                                        </div>
                                        <button 
                                            onClick={() => {
                                                if (!newEntryPointName) { showTacticalToast("Please enter a name.", 'warning'); return; }
                                                const newEp = {
                                                    id: 'ep_custom_' + Date.now(),
                                                    name: newEntryPointName,
                                                    desc: newEntryPointDesc || 'Custom entry point.',
                                                    floor: activeFloor,
                                                    x: 50,
                                                    y: 50,
                                                    icon: newEpIcon,
                                                    previewImage: newEntryPointImage || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300'
                                                };
                                                const updatedMap = { ...map };
                                                updatedMap.entryPoints = [...(updatedMap.entryPoints || []), newEp];
                                                if (onUpdateMap) onUpdateMap(updatedMap);
                                                
                                                setSelectedEntryPointId(newEp.id);
                                                saveUserPreferences({ selectedEntryPointId: newEp.id, activeFloor: activeFloor });
                                                
                                                setNewEntryPointName('');
                                                setNewEntryPointDesc('');
                                                setNewEntryPointImage('');
                                                showTacticalToast(`Entry point "${newEntryPointName}" spawned in center of map! You can now reposition it directly on the tactical map.`, 'success');
                                            }}
                                            className="w-full py-1.5 bg-[#e31e24] hover:bg-opacity-95 text-white border border-transparent rounded-lg text-[9px] font-black uppercase tracking-wider transition-colors mt-1"
                                        >
                                            Spawn Entry Point
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {renderMapArea(true)}

                    {sharedPlanBar && <div className="absolute bottom-20 left-6 z-[110]">{sharedPlanBar}</div>}

                    {/* Active Layer Info Overlay - Positioned cleanly in bottom-left */}
                    {Boolean(activeSquad) && (showLeaderPlan || visibleProposals.length > 0) && (
                        <div className="absolute bottom-6 left-6 bg-black/90 backdrop-blur-md border border-indigo-500/40 rounded-full px-4 py-2 flex items-center gap-2.5 z-[110] shadow-[0_4px_25px_rgba(99,102,241,0.2)] animate-slideIn pointer-events-auto">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 bg-indigo-400"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                            </span>
                            <span className="text-[9px] font-bold text-white uppercase tracking-widest font-mono">
                                Co-Planning: {(showLeaderPlan ? 1 : 0) + visibleProposals.length} Layers Active
                            </span>
                        </div>
                    )}

                    {/* Map Controls & Close / Minimize Button */}
                    <div className="absolute bottom-6 md:bottom-24 right-6 flex flex-col gap-2.5 z-[110] pointer-events-auto items-center">
                        <button
                            onClick={() => setIsFullscreen(false)}
                            className="w-12 h-12 flex items-center justify-center bg-red-600/90 hover:bg-red-500 border border-red-400/50 rounded-full text-white shadow-[0_4px_20px_rgba(220,38,38,0.4)] transition-all hover:scale-105 active:scale-95"
                            title="Close planner / minimize map"
                        >
                            <Minimize size={18} />
                        </button>
                        <div className="w-8 h-px bg-white/15 my-0.5" />
                        <button 
                            onClick={() => { setScale(1); setPan({ x: 0, y: 0 }); }} 
                            className="w-12 h-12 flex items-center justify-center bg-black/85 backdrop-blur border border-white/20 rounded-full text-white font-black text-xs shadow-xl hover:bg-white/10 active:scale-95 transition-all"
                            title="Reset zoom & view"
                        >
                            R
                        </button>
                        <button 
                            onClick={() => setScale(s => Math.min(s + 0.4, 5))} 
                            className="w-12 h-12 flex items-center justify-center bg-black/85 backdrop-blur border border-white/20 rounded-full text-white shadow-xl hover:bg-white/10 active:scale-95 transition-all"
                            title="Zoom in"
                        >
                            <ZoomIn size={18} />
                        </button>
                        <button 
                            onClick={() => setScale(s => Math.max(s - 0.4, 0.5))} 
                            className="w-12 h-12 flex items-center justify-center bg-black/85 backdrop-blur border border-white/20 rounded-full text-white shadow-xl hover:bg-white/10 active:scale-95 transition-all"
                            title="Verkleinern"
                        >
                            <ZoomOut size={18} />
                        </button>
                    </div>
                </div>
            )}

            {/* Entry Point Tactical Loadout Selection Modal */}
            {isEntryPointModalOpen && (
                <div className="fixed inset-0 z-[9999] bg-black/95 backdrop-blur-2xl flex flex-col animate-fadeIn">
                    <div className="flex items-center justify-between p-6 border-b border-white/10 bg-black/40">
                        <h2 className="text-2xl font-black uppercase italic tracking-tighter text-white flex items-center gap-3">
                            <Flag className="text-green-500" /> Select Entry Point
                        </h2>
                        <button onClick={() => setIsEntryPointModalOpen(false)} className="p-2 bg-white/5 hover:bg-red-500 text-white rounded-full transition-all">
                            <X size={20} />
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto p-6 md:p-12">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
                            {entryPoints.filter(ep => (ep.floor ?? 0) === activeFloor).map(ep => (
                                <div
                                    key={ep.id}
                                    onClick={() => {
                                        setSelectedEntryPointId(ep.id);
                                        saveUserPreferences({ selectedEntryPointId: ep.id });
                                        setIsEntryPointModalOpen(false);
                                    }}
                                    className={`flex flex-col rounded-3xl border cursor-pointer group overflow-hidden transition-all duration-300 ${selectedEntryPointId === ep.id
                                            ? 'bg-green-500/10 border-green-500 shadow-[0_0_30px_rgba(34,197,94,0.25)]'
                                            : 'bg-white/[0.02] border-white/10 hover:bg-white/[0.05] hover:border-white/25'
                                        }`}
                                >
                                    <div className="aspect-video bg-white/5 relative overflow-hidden border-b border-white/10">
                                        {ep.previewImage ? (
                                            <Img
                                                src={ep.previewImage}
                                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                                alt={ep.name}
                                            />
                                        ) : (
                                            <div className="absolute inset-0 flex items-center justify-center text-white/10"><Flag size={48} /></div>
                                        )}
                                        {selectedEntryPointId === ep.id && (
                                            <div className="absolute top-4 right-4 bg-green-500 text-black text-[10px] font-black px-3 py-1.5 rounded-lg shadow-lg uppercase tracking-wider">
                                                Activated
                                            </div>
                                        )}
                                    </div>
                                    <div className="p-5 flex-1 flex flex-col justify-between">
                                        <div>
                                            <h4 className="text-lg font-black uppercase text-white tracking-wide mb-1.5">{ep.name}</h4>
                                            <p className="text-xs text-white/50 leading-relaxed">{ep.desc}</p>
                                        </div>
                                        {selectedEntryPointId !== ep.id && (
                                            <button className="w-full mt-6 py-2.5 bg-white/5 group-hover:bg-white/10 border border-white/10 group-hover:border-white/20 text-white text-[11px] font-black uppercase tracking-widest rounded-xl transition-all">
                                                Select Entry
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* BUILDER SUITE FOR SUPERADMIN IN STOPPED STATE */}
            {isSuperadmin && (
                <div className="mt-8 bg-red-950/10 border border-red-500/30 rounded-3xl p-6 md:p-8 space-y-6 font-sans">
                    <div className="flex items-center justify-between border-b border-red-500/20 pb-4">
                        <div className="flex items-center gap-3">
                            <div className="w-[12px] h-[32px] bg-red-600 animate-pulse shadow-[0_0_12px_rgba(239,68,68,0.5)]" />
                            <div>
                                <h3 className="text-xl font-black uppercase text-red-500 tracking-wider">TACTICAL BLUEPRINT BUILDER</h3>
                                <p className="text-[10px] text-white/40 uppercase font-mono mt-0.5">OPERATIONAL STATUS: Stopped (Developer Tooling Active)</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <button
                                onClick={handleSuperadminSaveBlueprint}
                                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all shadow-xl cursor-pointer ${
                                    justSavedBlueprint 
                                        ? 'bg-green-600 text-white border border-green-500' 
                                        : 'bg-red-600 hover:bg-red-500 text-white border border-red-500/80 shadow-[0_0_20px_rgba(239,68,68,0.4)] hover:scale-105 active:scale-95'
                                }`}
                                title="Permanently save all blueprint modifications, objectives and POIs"
                            >
                                <Save size={14} />
                                <span>{justSavedBlueprint ? 'Blueprint & Objectives Saved (100%)!' : 'Save All Blueprint & Objectives'}</span>
                            </button>
                            <span className="text-[9px] font-mono font-black uppercase bg-red-600/10 border border-red-500/30 px-3 py-1 rounded text-red-400">ADMIN CONTROL</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* LEFT COLUMN: PLACEMENT & REPOSITION / EDIT */}
                        <div className="bg-black/40 border border-white/5 rounded-2xl p-5 space-y-4">
                            <h4 className="text-xs uppercase font-black tracking-widest text-red-400 font-mono">1. Free Blueprint Positioning</h4>
                            <p className="text-xs text-white/50 leading-relaxed">
                                Select an element. Then in <b>fullscreen mode (maximize blueprint)</b> click the exact location on the map or use the fine coordinate sliders below!
                            </p>

                            <div className="space-y-3">
                                <label className="block text-[10px] text-white/40 uppercase font-bold">Select Element</label>
                                <select
                                    className="w-full bg-[#111] border border-white/10 rounded-xl px-3 py-2 text-xs text-white font-bold uppercase outline-none focus:border-red-500"
                                    value={selectedElementForPlacement ? (selectedElementForPlacement.type === 'poi' ? `poi-${selectedElementForPlacement.poiType || 'civ'}-${selectedElementForPlacement.id}` : `${selectedElementForPlacement.type}-${selectedElementForPlacement.id}`) : ''}
                                    onChange={(e) => {
                                        const val = e.target.value;
                                        if (!val) {
                                            setSelectedElementForPlacement(null);
                                            return;
                                        }
                                        if (val.startsWith('entryPoint-')) {
                                            const id = val.replace('entryPoint-', '');
                                            const name = entryPoints.find(ep => ep.id === id)?.name || id;
                                            setSelectedElementForPlacement({ id, type: 'entryPoint', name });
                                        } else if (val.startsWith('softObject-')) {
                                            const id = val.replace('softObject-', '');
                                            const name = objectivesData.find(o => o.id === id)?.name || id;
                                            setSelectedElementForPlacement({ id, type: 'softObject', name });
                                        } else if (val.startsWith('poi-')) {
                                            const parts = val.split('-');
                                            const poiType = parts[1] as 'civilian' | 'suspect';
                                            const id = parts.slice(2).join('-');
                                            const target = allMapPois.find(p => p.id === id);
                                            setSelectedElementForPlacement({ id, type: 'poi', poiType, name: target?.name || id });
                                        }
                                    }}
                                >
                                    <option value="">-- No element selected --</option>
                                    <optgroup label="Entry Points (Flags)">
                                        {entryPoints.filter(ep => (ep.floor ?? 0) === activeFloor).map((ep, idx) => (
                                            <option key={`opt-ep-${ep.id || idx}`} value={`entryPoint-${ep.id}`}>Entry: {ep.name} (X: {ep.x}%, Y: {ep.y}%)</option>
                                        ))}
                                    </optgroup>
                                    <optgroup label="Mission Objectives (Main & Secondary)">
                                        {objectivesData.filter(o => (o.floor ?? 0) === activeFloor).map((o, idx) => (
                                            <option key={`opt-obj-${o.id || idx}`} value={`softObject-${o.id}`}>{o.type === 'main' ? 'Main Objective' : 'Object'}: {o.name} (X: {o.x}%, Y: {o.y}%)</option>
                                        ))}
                                    </optgroup>
                                    <optgroup label="POI Persons (Civilians & Suspects)">
                                        {allMapPois.filter(p => !p.unplaced && (p.floor ?? p.floorId ?? 0) === activeFloor).map((p, idx) => (
                                            <option key={`opt-poi-${p.poiType}-${p.id || idx}`} value={`poi-${p.poiType}-${p.id}`}>{p.poiType === 'suspect' ? 'Suspect' : 'Civilian'}: {p.name} (X: {p.x}%, Y: {p.y}%)</option>
                                        ))}
                                    </optgroup>
                                </select>
                            </div>

                            {selectedElementForPlacement && (() => {
                                const currentElement = selectedElementForPlacement.type === 'entryPoint'
                                    ? entryPoints.find(ep => ep.id === selectedElementForPlacement.id || ep.name === selectedElementForPlacement.name)
                                    : selectedElementForPlacement.type === 'poi'
                                        ? allMapPois.find(p => p.id === selectedElementForPlacement.id || p.name === selectedElementForPlacement.name)
                                        : objectivesData.find(o => o.id === selectedElementForPlacement.id || o.name === selectedElementForPlacement.name);
                                const currX = currentElement?.x ?? 50;
                                const currY = currentElement?.y ?? 50;
                                const currFloor = currentElement?.floor ?? 0;

                                return (
                                <div className="space-y-4 pt-3 border-t border-white/5">
                                    <div className="flex justify-between items-center bg-red-600/10 border border-red-500/20 px-3 py-2 rounded-xl text-red-400 text-[10px] font-mono uppercase">
                                        <span>Aktiv: {selectedElementForPlacement.name}</span>
                                        <button onClick={() => setSelectedElementForPlacement(null)} className="hover:text-white"><X size={12} /></button>
                                    </div>

                                    {/* SLIDERS FOR XY COORDINATES */}
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-1.5">
                                            <div className="flex justify-between text-[9px] font-mono text-white/40">
                                                <span>X-KOORDINATE</span>
                                                <span className="text-red-400 font-bold">{currX}%</span>
                                            </div>
                                            <input 
                                                type="range" min="0" max="100" 
                                                className="w-full accent-red-600 animate-none"
                                                value={currX}
                                                onChange={(e) => {
                                                    const val = parseInt(e.target.value, 10);
                                                    const updatedMap = { ...map };
                                                    if (selectedElementForPlacement.type === 'entryPoint') {
                                                        updatedMap.entryPoints = (updatedMap.entryPoints || []).map(ep => {
                                                            if (ep.id === selectedElementForPlacement.id || ep.name === selectedElementForPlacement.name) return { ...ep, x: val };
                                                            return ep;
                                                        });
                                                    } else if (selectedElementForPlacement.type === 'poi') {
                                                        const targetList = selectedElementForPlacement.poiType === 'suspect' ? 'suspects' : 'civilians';
                                                        if (!updatedMap.poi) updatedMap.poi = { civilians: [], suspects: [] };
                                                        updatedMap.poi[targetList] = (updatedMap.poi[targetList] || []).map((it: any, itIdx: number) => {
                                                            const isMatch = it.id === selectedElementForPlacement.id || it.name === selectedElementForPlacement.name || (!it.id && selectedElementForPlacement.id === `${selectedElementForPlacement.poiType === 'suspect' ? 'sus' : 'civ'}_${itIdx}`);
                                                            return isMatch ? { ...it, id: it.id || selectedElementForPlacement.id, x: val } : it;
                                                        });
                                                    } else {
                                                        updatedMap.mapObjectivesDetails = (updatedMap.mapObjectivesDetails || []).map(o => {
                                                            if (o.id === selectedElementForPlacement.id || o.name === selectedElementForPlacement.name) return { ...o, x: val };
                                                            return o;
                                                        });
                                                    }
                                                    if (onUpdateMap) onUpdateMap(updatedMap);
                                                }}
                                            />
                                        </div>
                                        <div className="space-y-1.5">
                                            <div className="flex justify-between text-[9px] font-mono text-white/40">
                                                <span>Y-KOORDINATE</span>
                                                <span className="text-red-400 font-bold">{currY}%</span>
                                            </div>
                                            <input 
                                                type="range" min="0" max="100" 
                                                className="w-full accent-red-600 animate-none"
                                                value={currY}
                                                onChange={(e) => {
                                                    const val = parseInt(e.target.value, 10);
                                                    const updatedMap = { ...map };
                                                    if (selectedElementForPlacement.type === 'entryPoint') {
                                                        updatedMap.entryPoints = (updatedMap.entryPoints || []).map(ep => {
                                                            if (ep.id === selectedElementForPlacement.id || ep.name === selectedElementForPlacement.name) return { ...ep, y: val };
                                                            return ep;
                                                        });
                                                    } else if (selectedElementForPlacement.type === 'poi') {
                                                        const targetList = selectedElementForPlacement.poiType === 'suspect' ? 'suspects' : 'civilians';
                                                        if (!updatedMap.poi) updatedMap.poi = { civilians: [], suspects: [] };
                                                        updatedMap.poi[targetList] = (updatedMap.poi[targetList] || []).map((it: any, itIdx: number) => {
                                                            const isMatch = it.id === selectedElementForPlacement.id || it.name === selectedElementForPlacement.name || (!it.id && selectedElementForPlacement.id === `${selectedElementForPlacement.poiType === 'suspect' ? 'sus' : 'civ'}_${itIdx}`);
                                                            return isMatch ? { ...it, id: it.id || selectedElementForPlacement.id, y: val } : it;
                                                        });
                                                    } else {
                                                        updatedMap.mapObjectivesDetails = (updatedMap.mapObjectivesDetails || []).map(o => {
                                                            if (o.id === selectedElementForPlacement.id || o.name === selectedElementForPlacement.name) return { ...o, y: val };
                                                            return o;
                                                        });
                                                    }
                                                    if (onUpdateMap) onUpdateMap(updatedMap);
                                                }}
                                            />
                                        </div>
                                    </div>

                                    {/* FLOOR SELECTOR DROPDOWN FOR SELECTED ELEMENT */}
                                    <div className="space-y-1.5 text-left">
                                        <label className="text-[9px] font-mono text-white/40 block">SPAWN FLOOR</label>
                                        <select
                                            className="w-full bg-[#111] border border-white/10 rounded-xl px-2.5 py-1.5 text-xs text-white outline-none cursor-pointer focus:border-red-500"
                                            value={currFloor}
                                            onChange={(e) => {
                                                const val = parseInt(e.target.value, 10);
                                                const updatedMap = { ...map };
                                                if (selectedElementForPlacement.type === 'entryPoint') {
                                                    updatedMap.entryPoints = (updatedMap.entryPoints || []).map(ep => {
                                                        if (ep.id === selectedElementForPlacement.id) return { ...ep, floor: val };
                                                        return ep;
                                                    });
                                                } else if (selectedElementForPlacement.type === 'poi') {
                                                    const targetList = selectedElementForPlacement.poiType === 'suspect' ? 'suspects' : 'civilians';
                                                    if (!updatedMap.poi) updatedMap.poi = { civilians: [], suspects: [] };
                                                    updatedMap.poi[targetList] = (updatedMap.poi[targetList] || []).map((it: any, itIdx: number) => {
                                                        const isMatch = it.id === selectedElementForPlacement.id || it.name === selectedElementForPlacement.name || (!it.id && selectedElementForPlacement.id === `${selectedElementForPlacement.poiType === 'suspect' ? 'sus' : 'civ'}_${itIdx}`);
                                                        return isMatch ? { ...it, id: it.id || selectedElementForPlacement.id, floor: val, floorId: val } : it;
                                                    });
                                                } else {
                                                    updatedMap.mapObjectivesDetails = (updatedMap.mapObjectivesDetails || []).map(o => {
                                                        if (o.id === selectedElementForPlacement.id) return { ...o, floor: val };
                                                        return o;
                                                    });
                                                }
                                                if (onUpdateMap) onUpdateMap(updatedMap);
                                            }}
                                        >
                                            {blueprints.map((bp, idx) => (
                                                <option key={`bp-spawn-opt-${bp.name || 'floor'}-${idx}`} value={idx}>{bp.name || `Floor ${idx + 1}`}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                                );
                            })()}
                        </div>

                        {/* RIGHT COLUMN: MAP PREVIEW, MISSION PLANS & OBJECT SPAWNING */}
                        <div className="bg-black/40 border border-white/5 rounded-2xl p-5 space-y-4">
                            {/* --- MAP CARD IMAGE & PLANS MANAGEMENT --- */}
                            <div className="border-b border-white/5 pb-4 space-y-3 font-sans">
                                <h4 className="text-xs uppercase font-black tracking-widest text-[#ef4444] font-mono">MAP IDENTITY & MISSION PLANS</h4>
                                
                                {/* Map Card Image URL + Upload */}
                                <div className="space-y-1 p-2.5 bg-[#111] border border-white/5 rounded-xl text-left">
                                    <label className="text-[9px] text-white/40 uppercase font-mono block">Map Primary Image (Dossier / Preview)</label>
                                    <div className="flex gap-2">
                                        <input 
                                            type="text" placeholder="Image URL..."
                                            value={map?.image || ''}
                                            onChange={(e) => {
                                                const updatedMap = { ...map, image: e.target.value };
                                                if (onUpdateMap) onUpdateMap(updatedMap);
                                            }}
                                            className="flex-1 bg-[#181818] border border-white/10 rounded-xl px-2.5 py-1 text-xs text-white outline-none focus:border-red-500"
                                        />
                                        <button
                                            onClick={() => document.getElementById('sidebar-map-card-image-upload')?.click()}
                                            className="px-3 bg-[#e41d24] hover:bg-opacity-90 text-white rounded-xl text-[10px] font-bold uppercase transition-all shrink-0"
                                        >
                                            Upload
                                        </button>
                                        <input 
                                            id="sidebar-map-card-image-upload" type="file" accept="image/*" className="hidden"
                                            onChange={(e) => {
                                                const file = e.target.files?.[0];
                                                if (file) {
                                                    const r = new FileReader();
                                                    r.onload = (ev) => {
                                                        const updatedMap = { ...map, image: ev.target?.result as string };
                                                        if (onUpdateMap) onUpdateMap(updatedMap);
                                                        showTacticalToast("Map primary dossier image updated!", 'success');
                                                    };
                                                    r.readAsDataURL(file);
                                                }
                                            }}
                                        />
                                    </div>
                                </div>

                                {/* Dynamic Plan Manager & Blueprint Image Configurator */}
                                <div className="space-y-3 p-3 bg-[#111] border border-white/5 rounded-xl text-left">
                                    <div className="flex items-center justify-between">
                                        <label className="text-[10px] text-cyan-400 font-mono font-bold uppercase block tracking-wider">
                                            Operationspläne & Blueprint-Karten
                                        </label>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                const steamBp = 'https://images.steamusercontent.com/ugc/2523778827659601613/1C290698DF614012E3FCB7B8DDCB485652BE9376/';
                                                const nextBps = [...blueprints];
                                                const curUrls = { ...(nextBps[activeFloor]?.planUrls || {}) };
                                                curUrls['Plan Blue1'] = steamBp;
                                                curUrls['Plan Blue2'] = steamBp;
                                                nextBps[activeFloor] = { ...nextBps[activeFloor], planUrls: curUrls };
                                                updateBlueprints(nextBps);
                                                if (onUpdateMap) onUpdateMap({
                                                    ...map,
                                                    blue1Image: steamBp,
                                                    blue2Image: steamBp,
                                                    blueprints: nextBps
                                                });
                                                showTacticalToast("4U Steam Blueprint für Plan Blue1 & Blue2 hinterlegt!", 'success');
                                            }}
                                            className="text-[9px] font-mono font-bold uppercase px-2 py-0.5 bg-cyan-950/60 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-900/60 rounded transition-colors"
                                        >
                                            4U Steam Blueprint Link
                                        </button>
                                    </div>
                                    <p className="text-[9px] text-white/40 leading-relaxed font-mono">
                                        Plan A und B zeigen die Originalen Karten. Plan Blue1 und Blue2 sind detaillierte Blueprint-Karten.
                                    </p>

                                    {/* Add New Plan input */}
                                    <div className="flex gap-2">
                                        <input 
                                            type="text" placeholder="Neuer Plan (z.B. Plan C, Plan Red)..."
                                            value={newPlanName}
                                            onChange={(e) => setNewPlanName(e.target.value)}
                                            className="flex-1 bg-[#181818] border border-white/10 rounded-xl px-2.5 py-1 text-xs text-white outline-none focus:border-red-500 font-sans"
                                        />
                                        <button
                                            onClick={() => {
                                                if (!newPlanName.trim()) return showTacticalToast("Plan name cannot be empty!", 'warning');
                                                const currentPlans = getMapPlans(map);
                                                if (currentPlans.includes(newPlanName.trim())) return showTacticalToast("This plan name already exists!", 'warning');
                                                const updatedMap = {
                                                    ...map,
                                                    plans: [...currentPlans, newPlanName.trim()]
                                                };
                                                if (onUpdateMap) onUpdateMap(updatedMap);
                                                setActivePlan(newPlanName.trim());
                                                saveUserPreferences({ activePlan: newPlanName.trim() });
                                                setNewPlanName('');
                                                showTacticalToast(`Plan "${newPlanName.trim()}" created successfully!`, 'success');
                                            }}
                                            className="px-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-[10px] font-black uppercase transition-all shrink-0 font-sans"
                                        >
                                            + Hinzufügen
                                        </button>
                                    </div>

                                    {/* List of all plans with their dedicated blueprint image input & file upload */}
                                    <div className="space-y-2 max-h-64 overflow-y-auto pr-1 no-scrollbar text-xs">
                                        {getMapPlans(map).map((planName) => {
                                            const isPlanA = planName === 'Plan A';
                                            const isPlanB = planName === 'Plan B';
                                            const isBlue1 = planName === 'Plan Blue1';
                                            const isBlue2 = planName === 'Plan Blue2';
                                            const isCore = ['Plan A', 'Plan B', 'Plan Blue1', 'Plan Blue2'].includes(planName);

                                            const currentVal = isPlanA
                                                ? (map?.planAImage || activeBlueprint?.planAUrl || '')
                                                : isPlanB
                                                    ? (map?.planBImage || activeBlueprint?.planBUrl || '')
                                                    : isBlue1
                                                        ? (activeBlueprint?.planUrls?.['Plan Blue1'] || map?.blue1Image || (map?.id === 'ron_gas' ? 'https://images.steamusercontent.com/ugc/2523778827659601613/1C290698DF614012E3FCB7B8DDCB485652BE9376/' : ''))
                                                        : isBlue2
                                                            ? (activeBlueprint?.planUrls?.['Plan Blue2'] || map?.blue2Image || (map?.id === 'ron_gas' ? 'https://images.steamusercontent.com/ugc/2523778827659601613/1C290698DF614012E3FCB7B8DDCB485652BE9376/' : ''))
                                                            : (activeBlueprint?.planUrls?.[planName] || '');

                                            return (
                                                <div key={planName} className="p-2 bg-black/50 border border-white/5 rounded-xl space-y-1.5">
                                                    <div className="flex items-center justify-between">
                                                        <div className="flex items-center gap-1.5">
                                                            <span className="text-white font-mono font-bold text-[11px]">{planName}</span>
                                                            <span className={`text-[8px] font-mono px-1.5 py-0.2 rounded border font-semibold ${
                                                                (isBlue1 || isBlue2)
                                                                    ? 'bg-cyan-950/60 border-cyan-500/40 text-cyan-300'
                                                                    : isPlanA
                                                                        ? 'bg-zinc-800 border-zinc-700 text-zinc-300'
                                                                        : isPlanB
                                                                            ? 'bg-amber-950/50 border-amber-500/40 text-amber-300'
                                                                            : 'bg-purple-950/50 border-purple-500/40 text-purple-300'
                                                            }`}>
                                                                {(isBlue1 || isBlue2) ? 'Blueprint' : isPlanA ? 'Original' : isPlanB ? 'Ausweich' : 'Custom'}
                                                            </span>
                                                        </div>
                                                        <div className="flex items-center gap-1">
                                                            {planName === activePlan && (
                                                                <span className="text-[8px] text-emerald-400 font-mono font-bold">AKTIV</span>
                                                            )}
                                                            {!isCore && (
                                                                <button
                                                                    onClick={async () => {
                                                                        const ok = await requestTacticalConfirm({
                                                                            title: 'Delete Operational Plan',
                                                                            message: `Operational plan "${planName}" löschen?`,
                                                                            confirmLabel: 'Löschen',
                                                                            variant: 'danger'
                                                                        });
                                                                        if (ok) {
                                                                            const currentPlans = getMapPlans(map);
                                                                            const nextPlans = currentPlans.filter(p => p !== planName);
                                                                            const updatedMap = {
                                                                                ...map,
                                                                                plans: nextPlans
                                                                            };
                                                                            if (onUpdateMap) onUpdateMap(updatedMap);
                                                                            if (activePlan === planName) {
                                                                                setActivePlan(nextPlans[0]);
                                                                                saveUserPreferences({ activePlan: nextPlans[0] });
                                                                            }
                                                                            showTacticalToast(`Plan "${planName}" gelöscht.`, 'info');
                                                                        }
                                                                    }}
                                                                    className="text-red-400 hover:text-red-300 text-[10px] px-1 hover:bg-red-500/10 rounded"
                                                                >
                                                                    ✕
                                                                </button>
                                                            )}
                                                        </div>
                                                    </div>

                                                    <div className="flex items-center gap-2">
                                                        <input 
                                                            type="text"
                                                            placeholder={`${planName} Bild-URL...`}
                                                            value={currentVal}
                                                            onChange={(e) => {
                                                                const val = e.target.value;
                                                                const nextBps = [...blueprints];
                                                                if (isPlanA) {
                                                                    nextBps[activeFloor] = { ...nextBps[activeFloor], planAUrl: val };
                                                                    updateBlueprints(nextBps);
                                                                    if (onUpdateMap) onUpdateMap({ ...map, planAImage: val, blueprints: nextBps });
                                                                } else if (isPlanB) {
                                                                    nextBps[activeFloor] = { ...nextBps[activeFloor], planBUrl: val };
                                                                    updateBlueprints(nextBps);
                                                                    if (onUpdateMap) onUpdateMap({ ...map, planBImage: val, blueprints: nextBps });
                                                                } else if (isBlue1) {
                                                                    const curUrls = { ...(nextBps[activeFloor]?.planUrls || {}) };
                                                                    curUrls['Plan Blue1'] = val;
                                                                    nextBps[activeFloor] = { ...nextBps[activeFloor], planUrls: curUrls };
                                                                    updateBlueprints(nextBps);
                                                                    if (onUpdateMap) onUpdateMap({ ...map, blue1Image: val, blueprints: nextBps });
                                                                } else if (isBlue2) {
                                                                    const curUrls = { ...(nextBps[activeFloor]?.planUrls || {}) };
                                                                    curUrls['Plan Blue2'] = val;
                                                                    nextBps[activeFloor] = { ...nextBps[activeFloor], planUrls: curUrls };
                                                                    updateBlueprints(nextBps);
                                                                    if (onUpdateMap) onUpdateMap({ ...map, blue2Image: val, blueprints: nextBps });
                                                                } else {
                                                                    const curUrls = { ...(nextBps[activeFloor]?.planUrls || {}) };
                                                                    curUrls[planName] = val;
                                                                    nextBps[activeFloor] = { ...nextBps[activeFloor], planUrls: curUrls };
                                                                    updateBlueprints(nextBps);
                                                                    if (onUpdateMap) onUpdateMap({ ...map, blueprints: nextBps });
                                                                }
                                                            }}
                                                            className="flex-1 bg-black/60 border border-white/10 rounded-lg px-2 py-1 text-[11px] text-white outline-none focus:border-cyan-500 font-mono"
                                                        />
                                                        <label className="bg-white/5 hover:bg-white/10 px-2 py-1 rounded-lg border border-white/10 text-white cursor-pointer uppercase font-mono text-[9px] flex items-center justify-center font-bold shrink-0">
                                                            Datei
                                                            <input 
                                                                type="file" accept="image/*" className="hidden"
                                                                onChange={(e) => {
                                                                    const file = e.target.files?.[0];
                                                                    if (file) {
                                                                        const r = new FileReader();
                                                                        r.onload = (ev) => {
                                                                            const res = ev.target?.result as string;
                                                                            const nextBps = [...blueprints];
                                                                            if (isPlanA) {
                                                                                nextBps[activeFloor] = { ...nextBps[activeFloor], planAUrl: res };
                                                                                updateBlueprints(nextBps);
                                                                                if (onUpdateMap) onUpdateMap({ ...map, planAImage: res, blueprints: nextBps });
                                                                            } else if (isPlanB) {
                                                                                nextBps[activeFloor] = { ...nextBps[activeFloor], planBUrl: res };
                                                                                updateBlueprints(nextBps);
                                                                                if (onUpdateMap) onUpdateMap({ ...map, planBImage: res, blueprints: nextBps });
                                                                            } else if (isBlue1) {
                                                                                const curUrls = { ...(nextBps[activeFloor]?.planUrls || {}) };
                                                                                curUrls['Plan Blue1'] = res;
                                                                                nextBps[activeFloor] = { ...nextBps[activeFloor], planUrls: curUrls };
                                                                                updateBlueprints(nextBps);
                                                                                if (onUpdateMap) onUpdateMap({ ...map, blue1Image: res, blueprints: nextBps });
                                                                            } else if (isBlue2) {
                                                                                const curUrls = { ...(nextBps[activeFloor]?.planUrls || {}) };
                                                                                curUrls['Plan Blue2'] = res;
                                                                                nextBps[activeFloor] = { ...nextBps[activeFloor], planUrls: curUrls };
                                                                                updateBlueprints(nextBps);
                                                                                if (onUpdateMap) onUpdateMap({ ...map, blue2Image: res, blueprints: nextBps });
                                                                            } else {
                                                                                const curUrls = { ...(nextBps[activeFloor]?.planUrls || {}) };
                                                                                curUrls[planName] = res;
                                                                                nextBps[activeFloor] = { ...nextBps[activeFloor], planUrls: curUrls };
                                                                                updateBlueprints(nextBps);
                                                                                if (onUpdateMap) onUpdateMap({ ...map, blueprints: nextBps });
                                                                            }
                                                                        };
                                                                        r.readAsDataURL(file);
                                                                    }
                                                                }}
                                                            />
                                                        </label>
                                                        {currentVal && (
                                                            <Img src={currentVal} alt={planName} className="w-6 h-6 object-cover rounded border border-white/20 shrink-0" />
                                                        )}
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>

                            <h4 className="text-xs uppercase font-black tracking-widest text-[#ef4444] font-mono border-t border-white/5 pt-3">2. Spawn Objects (Add)</h4>
                            
                            <div className="border-b border-white/5 pb-4 space-y-3">
                                <span className="text-[10px] font-mono uppercase bg-green-500/10 border border-green-500/20 px-2.5 py-0.5 rounded text-green-400 font-bold block">A. Create Entry Point</span>
                                <div className="grid grid-cols-1 gap-2">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                        <div className="space-y-0.5 text-left">
                                            <label className="text-[8px] text-white/40 block">NAME (E.G. NORTH ALLEY)</label>
                                            <input 
                                                type="text" placeholder="Name..."
                                                className="w-full bg-[#111] border border-white/10 rounded-xl px-2.5 py-1 text-xs text-white outline-none focus:border-red-500"
                                                value={newEntryPointName} onChange={e => setNewEntryPointName(e.target.value)}
                                            />
                                        </div>
                                        <div className="space-y-0.5 text-left">
                                            <label className="text-[8px] text-white/40 block">SPAWN FLOOR</label>
                                            <select 
                                                className="w-full bg-[#111] border border-white/10 rounded-xl px-2.5 py-1 text-xs text-white outline-none cursor-pointer"
                                                value={spawnEpFloor !== null ? spawnEpFloor : activeFloor}
                                                onChange={e => setSpawnEpFloor(parseInt(e.target.value, 10))}
                                            >
                                                {blueprints.map((bp, idx) => (
                                                    <option key={idx} value={idx}>{bp.name || `Floor ${idx + 1}`}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-2">
                                        <div className="space-y-0.5 text-left">
                                            <label className="text-[8px] text-white/40 block">ENTRY SYMBOL</label>
                                            <select 
                                                className="w-full bg-[#111] border border-white/10 rounded-xl px-2 py-1 text-xs text-white outline-none cursor-pointer"
                                                value={newEpIcon || 'flag'} onChange={e => setNewEpIcon(e.target.value)}
                                            >
                                                {CUSTOM_TAC_ICONS.map(item => (
                                                    <option key={item.value} value={item.value}>{item.label}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="space-y-0.5 text-left">
                                            <label className="text-[8px] text-white/40 block">IMAGE / PREVIEW</label>
                                            <div className="flex gap-1">
                                                <input 
                                                    type="text" placeholder="URL..."
                                                    className="flex-1 bg-[#111] border border-white/10 rounded-xl px-2 py-1 text-xs text-white outline-none focus:border-red-500"
                                                    value={newEntryPointImage} onChange={e => setNewEntryPointImage(e.target.value)}
                                                />
                                                <label className="px-2 py-1 bg-white/15 hover:bg-white/25 rounded-xl cursor-pointer text-[9px] text-white flex items-center justify-center shrink-0 border border-white/10">
                                                    <span>Upload</span>
                                                    <input 
                                                        type="file" accept="image/*" className="hidden"
                                                        onChange={(e) => {
                                                            const file = e.target.files?.[0];
                                                            if (file) {
                                                                const r = new FileReader();
                                                                r.onload = (ev) => {
                                                                    setNewEntryPointImage(ev.target?.result as string);
                                                                };
                                                                r.readAsDataURL(file);
                                                            }
                                                        }}
                                                    />
                                                </label>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <input 
                                    type="text" placeholder="Description..."
                                    className="w-full bg-[#111] border border-white/10 rounded-xl px-2.5 py-1 text-xs text-white outline-none focus:border-red-500"
                                    value={newEntryPointDesc} onChange={e => setNewEntryPointDesc(e.target.value)}
                                />
                                <button 
                                    onClick={() => {
                                        if (!newEntryPointName) { showTacticalToast("Entry point requires a name!", 'warning'); return; }
                                        const finalEpFloor = spawnEpFloor !== null ? spawnEpFloor : activeFloor;
                                        const newEp = {
                                            id: 'ep_custom_' + Date.now(),
                                            name: newEntryPointName,
                                            desc: newEntryPointDesc || 'Custom entry point.',
                                            floor: finalEpFloor,
                                            x: 50,
                                            y: 50,
                                            icon: newEpIcon,
                                            previewImage: newEntryPointImage || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300'
                                        };
                                        const updatedMap = { ...map };
                                        updatedMap.entryPoints = [...(updatedMap.entryPoints || []), newEp];
                                        if (onUpdateMap) onUpdateMap(updatedMap);
                                        
                                        setSelectedEntryPointId(newEp.id);
                                        saveUserPreferences({ selectedEntryPointId: newEp.id, activeFloor: finalEpFloor });
                                        setNewEntryPointName('');
                                        setNewEntryPointDesc('');
                                        setNewEntryPointImage('');
                                        showTacticalToast(`Entry point successfully spawned on "${blueprints[finalEpFloor]?.name || `Floor ${finalEpFloor + 1}`}" at grid center (50%, 50%)!`, 'success');
                                    }}
                                    className="w-full py-1.5 bg-green-950/40 hover:bg-green-600 hover:text-black border border-green-500/30 text-green-400 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all"
                                >
                                    Spawn Entry Point
                                </button>
                            </div>

                            <div className="space-y-3">
                                <span className="text-[10px] font-mono uppercase bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded text-indigo-400 font-bold">B. Create Blueprint Object (Objectives/POIs)</span>
                                <div className="grid grid-cols-2 gap-2">
                                    <div className="col-span-2 text-left">
                                        <label className="text-[8px] text-white/40 block mb-0.5">NAME (E.G. BACK ROOM)</label>
                                        <input 
                                            type="text" placeholder="Name..."
                                            className="w-full bg-[#111] border border-white/10 rounded-xl px-2.5 py-1 text-xs text-white outline-none focus:border-[#4f46e5]"
                                            value={newObjName} onChange={e => setNewObjName(e.target.value)}
                                        />
                                    </div>
                                    
                                    <div className="text-left">
                                        <label className="text-[8px] text-white/40 block mb-0.5">TYPE</label>
                                        <select 
                                            className="w-full bg-[#111] border border-white/10 rounded-xl px-2 py-1 text-xs text-white outline-none cursor-pointer"
                                            value={newObjType} onChange={e => setNewObjType(e.target.value as any)}
                                        >
                                            <option value="main">Main Objective</option>
                                            <option value="soft">Secondary Object</option>
                                        </select>
                                    </div>

                                    <div className="text-left">
                                        <label className="text-[8px] text-white/40 block mb-0.5">SYMBOL</label>
                                        <select 
                                            className="w-full bg-[#111] border border-white/10 rounded-xl px-2 py-1 text-xs text-white outline-none cursor-pointer"
                                            value={newObjIcon || 'flag'} onChange={e => setNewObjIcon(e.target.value)}
                                        >
                                            {CUSTOM_TAC_ICONS.map(item => (
                                                <option key={item.value} value={item.value}>{item.label}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="text-left">
                                        <label className="text-[8px] text-white/40 block mb-0.5">COLOR</label>
                                        <select 
                                            className="w-full bg-[#111] border border-white/10 rounded-xl px-2 py-1 text-xs text-white outline-none cursor-pointer"
                                            value={newObjColor} onChange={e => setNewObjColor(e.target.value)}
                                        >
                                            <option value="bg-orange-500">Orange</option>
                                            <option value="bg-purple-600">Purple (Cristal)</option>
                                            <option value="bg-blue-600">Blue (SWAT-Key)</option>
                                            <option value="bg-red-600">Red</option>
                                            <option value="bg-emerald-500">Green</option>
                                        </select>
                                    </div>

                                    <div className="text-left">
                                        <label className="text-[8px] text-white/40 block mb-0.5">SPAWN FLOOR</label>
                                        <select 
                                            className="w-full bg-[#111] border border-white/10 rounded-xl px-2 py-1 text-xs text-white outline-none cursor-pointer"
                                            value={spawnObjFloor !== null ? spawnObjFloor : activeFloor}
                                            onChange={e => setSpawnObjFloor(parseInt(e.target.value, 10))}
                                        >
                                            {blueprints.map((bp, idx) => (
                                                <option key={idx} value={idx}>{bp.name || `Floor ${idx + 1}`}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="col-span-2 text-left">
                                        <label className="text-[8px] text-white/40 block mb-0.5">DESCRIPTION</label>
                                        <input 
                                            type="text" placeholder="Description..."
                                            className="w-full bg-[#111] border border-white/10 rounded-xl px-2.5 py-1 text-xs text-white outline-none focus:border-[#4f46e5]"
                                            value={newObjDesc} onChange={e => setNewObjDesc(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <button 
                                    onClick={() => {
                                        if (!newObjName) { showTacticalToast("Blueprint object requires a name!", 'warning'); return; }
                                        const finalObjFloor = spawnObjFloor !== null ? spawnObjFloor : activeFloor;
                                        const newObj = {
                                            id: 'obj_custom_' + Date.now(),
                                            type: newObjType,
                                            name: newObjName,
                                            desc: newObjDesc || 'Description pending.',
                                            floor: finalObjFloor,
                                            x: 50,
                                            y: 50,
                                            icon: newObjIcon,
                                            color: newObjColor
                                        };
                                        const updatedMap = { ...map };
                                        updatedMap.mapObjectivesDetails = [...(updatedMap.mapObjectivesDetails || []), newObj];
                                        if (onUpdateMap) onUpdateMap(updatedMap);
                                        setNewObjName('');
                                        setNewObjDesc('');
                                        showTacticalToast(`Object successfully spawned on "${blueprints[finalObjFloor]?.name || `Floor ${finalObjFloor + 1}`}" at blueprint center (50%, 50%)!`, 'success');
                                    }}
                                    className="w-full py-1.5 bg-indigo-950/40 hover:bg-[#6366f1] hover:text-white border border-[#4f46e5]/30 text-indigo-400 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all"
                                >
                                    Spawn Blueprint Object
                                </button>
                            </div>

                            {/* C. Add Civilians & Suspects */}
                             <div className="border-t border-white/5 pt-4 space-y-3">
                                 <div className="flex justify-between items-center bg-yellow-500/10 border border-yellow-500/20 px-2 py-0.5 rounded text-yellow-400">
                                     <span className="text-[10px] font-mono uppercase font-bold block">C. Add Civilian or Suspect</span>
                                     <button
                                         type="button"
                                         onClick={() => {
                                             const maleNames = ["Jonas", "Max", "Lukas", "Leon", "Felix", "David", "Tyler", "Christian", "Julian", "Gerard", "Andre", "Amos"];
                                             const femaleNames = ["Laura", "Anna", "Julia", "Leonie", "Marie", "Sarah", "Emily", "Lisa", "Sophie", "Sharla", "Chloe", "Ashley"];
                                             const lastNames = ["Müller", "Schmidt", "Weber", "Becker", "Hoffmann", "Williams", "Voll", "Leighton", "Carter", "Davis", "Smith"];
                                             const selectedSex = Math.random() > 0.4 ? 'Male' : 'Female';
                                             const nameList = selectedSex === 'Male' ? maleNames : femaleNames;
                                             const randName = nameList[Math.floor(Math.random() * nameList.length)] + " " + lastNames[Math.floor(Math.random() * lastNames.length)];
                                             
                                             const randYear = 1970 + Math.floor(Math.random() * 35);
                                             const randMonth = 1 + Math.floor(Math.random() * 11);
                                             const randDay = 1 + Math.floor(Math.random() * 27);
                                             const randDob = `${randDay.toString().padStart(2, '0')}/${randMonth.toString().padStart(2, '0')}/${randYear}`;
                                             
                                             const portraitUrls = [
                                                 "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300",
                                                 "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300",
                                                 "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300",
                                                 "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=300",
                                                 "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=300"
                                             ];
                                             const randImage = portraitUrls[Math.floor(Math.random() * portraitUrls.length)];
                                             
                                             const isSuspect = newCivSex === 'suspect';
                                              const randDescEn = isSuspect 
                                                  ? "Armed with sidearm. Extremely unpredictable and hostile towards law enforcement units."
                                                  : "Terrified civilian, likely hiding under a desk or in a closet.";
                                              const randDescDe = isSuspect 
                                                  ? "Bewaffnet mit Handfeuerwaffe. Extrem unberechenbar und feindselig gegenüber Einsatzkräften."
                                                  : "Verängstigter Zivilist, versteckt sich vermutlich unter einem Tisch oder im Schrank.";

                                              setNewCivName(randName);
                                              setNewCivBuild(selectedSex === 'Male' ? 'Male' : 'Female');
                                              setNewCivDob(randDob);
                                              setNewCivImage(randImage);
                                              setNewCivDesc(randDescEn);
                                              setNewCivDescEn(randDescEn);
                                              setNewCivDescDe(randDescDe);
                                         }}
                                         className="px-2 py-0.5 bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-300 border border-yellow-500/40 rounded font-bold text-[8px] uppercase tracking-wider transition-all"
                                     >
                                         🎲 Random Fill
                                     </button>
                                 </div>
                                 <div className="grid grid-cols-2 gap-2 bg-[#111] p-3 rounded-xl border border-white/5 space-y-2">
                                     <div className="col-span-2 text-left">
                                         <label className="text-[8px] text-white/40 block mb-0.5">NAME POI</label>
                                         <input 
                                             type="text" placeholder="z.B. Amos Voll"
                                             className="w-full bg-[#181818] border border-white/10 rounded-xl px-2 py-1 text-xs text-white outline-none"
                                             value={newCivName} onChange={e => setNewCivName(e.target.value)}
                                         />
                                     </div>
                                     <div className="text-left">
                                         <label className="text-[8px] text-white/40 block mb-0.5">TYPE</label>
                                         <select 
                                             className="w-full bg-[#181818] border border-white/10 rounded-xl px-2 py-1 text-xs text-white outline-none cursor-pointer"
                                             value={newCivSex} onChange={e => setNewCivSex(e.target.value)}
                                         >
                                             <option value="civilian">Civilian</option>
                                             <option value="suspect">Suspect</option>
                                         </select>
                                     </div>
                                     <div className="text-left">
                                         <label className="text-[8px] text-white/40 block mb-0.5">SEX / GENDER</label>
                                          <select 
                                              className="w-full bg-[#181818] border border-[#333] rounded-xl px-2 py-1 text-xs text-white outline-none cursor-pointer"
                                              value={newCivBuild} onChange={e => setNewCivBuild(e.target.value)}
                                          >
                                              <option value="Male">Male</option>
                                              <option value="Female">Female</option>
                                          </select>
                                      </div>
                                      <div className="text-left">
                                          <label className="text-[8px] text-white/40 block mb-0.5 flex items-center gap-1">
                                              <Layers size={9} className="text-blue-400" />
                                              <span>ASSIGNED FLOOR / LEVEL</span>
                                          </label>
                                          <select 
                                              className="w-full bg-[#181818] border border-white/10 rounded-xl px-2 py-1 text-xs text-white outline-none cursor-pointer"
                                              value={newCivFloor !== null ? newCivFloor : activeFloor}
                                              onChange={e => setNewCivFloor(parseInt(e.target.value, 10))}
                                          >
                                              {blueprints.map((bp, idx) => (
                                                  <option key={idx} value={idx}>Level {idx + 1}: {bp.name || `Floor ${idx + 1}`} (ID: {idx})</option>
                                              ))}
                                          </select>
                                      </div>
                                      <div className="text-left">
                                          <label className="text-[8px] text-white/40 block mb-0.5">DATE OF BIRTH</label>
                                          <input 
                                              type="text" placeholder="DD/MM/YYYY..."
                                              className="w-full bg-[#181818] border border-white/10 rounded-xl px-2 py-1 text-xs text-white"
                                              value={newCivDob} onChange={e => setNewCivDob(e.target.value)}
                                          />
                                      </div>
                                      <div className="text-left col-span-2">
                                          <label className="text-[8px] text-white/40 block mb-0.5">PHOTO URL</label>
                                          <div className="flex gap-1.5 items-center">
                                              <input 
                                                  type="text" placeholder="https://..."
                                                  className="flex-1 bg-[#181818] border border-white/10 rounded-xl px-2 py-1 text-xs text-white outline-none min-w-0"
                                                  value={newCivImage} onChange={e => setNewCivImage(e.target.value)}
                                              />
                                              <label className="bg-white/5 hover:bg-white/10 border border-[#333] px-2 py-1 rounded-lg text-white text-[9px] font-mono cursor-pointer shrink-0 uppercase">
                                                  File
                                                  <input 
                                                      type="file" accept="image/*" className="hidden"
                                                      onChange={(e) => {
                                                          const file = e.target.files?.[0];
                                                          if (file) {
                                                              const r = new FileReader();
                                                              r.onload = (ev) => {
                                                                  if (ev.target?.result) setNewCivImage(ev.target.result as string);
                                                              };
                                                              r.readAsDataURL(file);
                                                          }
                                                      }}
                                                  />
                                              </label>
                                          </div>
                                      </div>
                                      <div className="text-left">
                                          <label className="text-[8px] text-white/40 block mb-0.5 flex justify-between">
                                              <span>BRIEFING / STATUS (ENGLISH)</span>
                                              <span className="text-[8px] text-blue-400 font-bold bg-blue-500/10 border border-blue-500/30 px-1 rounded">EN</span>
                                          </label>
                                          <input 
                                              type="text" placeholder="Flight risk, unarmed..."
                                              className="w-full bg-[#181818] border border-white/10 rounded-xl px-2 py-1 text-xs text-white outline-none"
                                              value={newCivDescEn} onChange={e => { setNewCivDescEn(e.target.value); setNewCivDesc(e.target.value); }}
                                          />
                                      </div>
                                      <div className="text-left">
                                          <label className="text-[8px] text-white/40 block mb-0.5 flex justify-between">
                                              <span>BRIEFING / STATUS (GERMAN)</span>
                                              <span className="text-[8px] text-yellow-400 font-bold bg-yellow-500/10 border border-yellow-500/30 px-1 rounded">DE</span>
                                          </label>
                                          <input 
                                              type="text" placeholder="Fluchtgefahr, unbewaffnet..."
                                              className="w-full bg-[#181818] border border-white/10 rounded-xl px-2 py-1 text-xs text-white outline-none"
                                              value={newCivDescDe} onChange={e => setNewCivDescDe(e.target.value)}
                                          />
                                      </div>
                                      <button 
                                          onClick={() => {
                                              if (!newCivName) { showTacticalToast("Name of POI person is required!", 'warning'); return; }
                                              const targetList = newCivSex === 'suspect' ? 'suspects' : 'civilians';
                                              const finalDesc = newCivDescEn || newCivDesc || newCivDescDe || 'No threat assessment provided.';
                                              const finalFloor = newCivFloor !== null ? newCivFloor : activeFloor;
                                              const newPoi = {
                                                  id: 'poi_' + Date.now(),
                                                  name: newCivName,
                                                  gender: newCivBuild,
                                                  sex: newCivBuild,
                                                  dob: newCivDob || 'N/A',
                                                  image: newCivImage || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300',
                                                  status: finalDesc,
                                                  status_en: newCivDescEn || newCivDesc || '',
                                                  status_de: newCivDescDe || '',
                                                  desc: finalDesc,
                                                  desc_en: newCivDescEn || newCivDesc || '',
                                                  desc_de: newCivDescDe || '',
                                                  floor: finalFloor,
                                                  floorId: finalFloor,
                                                  floorName: blueprints[finalFloor]?.name || `Floor ${finalFloor + 1}`,
                                                  x: 50,
                                                  y: 50,
                                                  threatLevel: newCivSex === 'suspect' ? 'high' : 'low',
                                                  height: '180 cm',
                                                  weight: '80 kg',
                                                  build: 'Normal'
                                              };

                                               const updatedMap = { ...map };
                                               if (!updatedMap.poi) {
                                                   updatedMap.poi = { civilians: [], suspects: [] };
                                               }
                                               if (!updatedMap.poi[targetList]) {
                                                   updatedMap.poi[targetList] = [];
                                               }
                                               updatedMap.poi[targetList] = [...updatedMap.poi[targetList], newPoi];
                                               if (onUpdateMap) onUpdateMap(updatedMap);

                                               setNewCivName('');
                                               setNewCivImage('');
                                               setNewCivDesc('');
                                               setNewCivDescEn('');
                                               setNewCivDescDe('');
                                               showTacticalToast(`${newCivName} recorded!`, 'success');
                                          }}
                                      className="w-full py-1.5 bg-yellow-950/40 hover:bg-yellow-500 hover:text-black border border-yellow-500/20 text-yellow-400 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all col-span-2"
                                  >
                                      Register Person & Save Dossier
                                  </button>
                             </div>
                         </div>

                             {/* D. Add Intel Footage (Screenshot) */}
                             <div className="border-t border-white/5 pt-4 space-y-3">
                                 <span className="text-[10px] font-mono uppercase bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded text-blue-400 font-bold block">D. Add Intel Footage Image</span>
                                 <div className="flex gap-2">
                                     <input 
                                         type="text" placeholder="https://images.unsplash.com/photo-..."
                                         className="flex-1 bg-[#111] border border-[#333] rounded-xl px-3 py-1.5 text-xs text-white outline-none font-sans"
                                         value={newEntryPointImage} onChange={e => setNewEntryPointImage(e.target.value)}
                                     />
                                     <button 
                                         onClick={() => {
                                             if (!newEntryPointImage) { showTacticalToast("Please provide an image URL.", 'warning'); return; }
                                             const updatedMap = { ...map };
                                             updatedMap.screenshots = [...(updatedMap.screenshots || []), newEntryPointImage];
                                             if (onUpdateMap) onUpdateMap(updatedMap);
                                             setNewEntryPointImage('');
                                             showTacticalToast("Intel footage (recon image) registered successfully!", 'success');
                                         }}
                                         className="px-3 bg-blue-900/40 text-blue-400 border border-blue-500/30 rounded-xl font-bold uppercase text-[9px] hover:bg-blue-600 hover:text-white transition-all"
                                     >
                                         SAVE IMAGE
                                     </button>
                                 </div>
                             </div>

                             {/* E. Add mission objectives */}
                             <div className="border-t border-white/5 pt-4 space-y-3">
                                 <span className="text-[10px] font-mono uppercase bg-red-500/10 border border-red-500/20 px-2 py-0.5 rounded text-red-500 font-bold block">E. Add Individual Mission Objective</span>
                                 <div className="flex gap-2">
                                     <input 
                                         type="text" placeholder="e.g. Diffuse chemical containers..."
                                         className="flex-1 bg-[#111] border border-[#333] rounded-xl px-3 py-1.5 text-xs text-white outline-none font-sans"
                                         value={newObjDesc} onChange={e => setNewObjDesc(e.target.value)}
                                     />
                                     <button 
                                         onClick={() => {
                                             if (!newObjDesc) { showTacticalToast("Please enter an objective description.", 'warning'); return; }
                                             const updatedMap = { ...map };
                                             updatedMap.objectives = [...(updatedMap.objectives || []), newObjDesc];
                                             if (onUpdateMap) onUpdateMap(updatedMap);
                                             setNewObjDesc('');
                                             showTacticalToast("Mission objective declared in dispatch successfully!", 'success');
                                         }}
                                         className="px-3 bg-red-900/40 text-red-400 border border-red-500/30 rounded-xl font-bold uppercase text-[9px] hover:bg-red-650 hover:text-white transition-all"
                                     >
                                         SAVE OBJECTIVE
                                     </button>
                                 </div>
                             </div>

                             {/* F. Plan A & Plan B Planlayouts hochladen */}
                             <div className="border-t border-white/5 pt-4 space-y-3 font-sans">
                                 <span className="text-[10px] font-mono uppercase bg-purple-500/10 border border-purple-500/20 px-2 py-0.5 rounded text-purple-400 font-bold block">F. Upload Plan A & Plan B Layouts</span>
                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-3 bg-[#111] p-3 rounded-xl border border-white/5">
                                     <div className="space-y-1">
                                         <label className="text-[9px] text-white/45 uppercase font-mono block">Plan A Layout (URL / File)</label>
                                         <input 
                                             type="text" placeholder="https://..."
                                             value={map?.planAImage || ''}
                                             onChange={(e) => {
                                                 const updatedMap = { ...map, planAImage: e.target.value };
                                                 if (onUpdateMap) onUpdateMap(updatedMap);
                                             }}
                                             className="w-full bg-[#181818] border border-[#333] rounded-xl px-2.5 py-1 text-[11px] text-white outline-none"
                                         />
                                         <div 
                                             className="border border-dashed border-white/10 hover:border-purple-500/50 rounded-xl p-2 flex flex-col items-center justify-center cursor-pointer bg-black/20"
                                             onClick={() => document.getElementById('plan-a-upload')?.click()}
                                         >
                                             <input 
                                                 id="plan-a-upload" type="file" accept="image/*" className="hidden animate-none"
                                                 onChange={(e) => {
                                                     const file = e.target.files?.[0];
                                                     if (file) {
                                                         const r = new FileReader();
                                                         r.onload = (ev) => {
                                                             const updatedMap = { ...map, planAImage: ev.target?.result as string };
                                                             if (onUpdateMap) onUpdateMap(updatedMap);
                                                             showTacticalToast("Plan A floorplan uploaded!", 'success');
                                                         };
                                                         r.readAsDataURL(file);
                                                     }
                                                 }}
                                             />
                                             <span className="text-[8px] text-white/40 uppercase font-mono">Upload Plan A</span>
                                         </div>
                                         {map?.planAImage && (
                                             <button 
                                                 onClick={() => {
                                                     const updatedMap = { ...map, planAImage: undefined };
                                                     if (onUpdateMap) onUpdateMap(updatedMap);
                                                 }}
                                                 className="text-[8px] text-red-500 hover:underline uppercase block mt-1"
                                             >
                                                 Reset
                                             </button>
                                         )}
                                     </div>

                                     <div className="space-y-1">
                                         <label className="text-[9px] text-white/45 uppercase font-mono block">Plan B Layout (URL / File)</label>
                                         <input 
                                             type="text" placeholder="https://..."
                                             value={map?.planBImage || ''}
                                             onChange={(e) => {
                                                 const updatedMap = { ...map, planBImage: e.target.value };
                                                 if (onUpdateMap) onUpdateMap(updatedMap);
                                             }}
                                             className="w-full bg-[#181818] border border-[#333] rounded-xl px-2.5 py-1 text-[11px] text-white outline-none"
                                         />
                                         <div 
                                             className="border border-dashed border-white/10 hover:border-purple-500/50 rounded-xl p-2 flex flex-col items-center justify-center cursor-pointer bg-black/20"
                                             onClick={() => document.getElementById('plan-b-upload')?.click()}
                                         >
                                             <input 
                                                 id="plan-b-upload" type="file" accept="image/*" className="hidden animate-none"
                                                 onChange={(e) => {
                                                     const file = e.target.files?.[0];
                                                     if (file) {
                                                         const r = new FileReader();
                                                         r.onload = (ev) => {
                                                             const updatedMap = { ...map, planBImage: ev.target?.result as string };
                                                             if (onUpdateMap) onUpdateMap(updatedMap);
                                                             showTacticalToast("Plan B floorplan uploaded!", 'success');
                                                         };
                                                         r.readAsDataURL(file);
                                                     }
                                                 }}
                                             />
                                             <span className="text-[8px] text-white/40 uppercase font-mono">Upload Plan B</span>
                                         </div>
                                         {map?.planBImage && (
                                             <button 
                                                 onClick={() => {
                                                     const updatedMap = { ...map, planBImage: undefined };
                                                     if (onUpdateMap) onUpdateMap(updatedMap);
                                                 }}
                                                 className="text-[8px] text-red-500 hover:underline uppercase block mt-1"
                                             >
                                                 Reset
                                             </button>
                                         )}
                                     </div>
                                 </div>
                             </div>
                        </div>
                    </div>

                               {/* G. Manage Floors & Blueprint Images */}
                              <div className="border-t border-white/5 pt-4 space-y-3 font-sans">
                                  <span className="text-[10px] font-mono uppercase bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded text-emerald-400 font-bold block">G. Manage Floor Images & Layouts</span>
                                  <div className="space-y-4 bg-[#111] p-3 rounded-xl border border-white/5">
                                      <p className="text-[10px] text-white/55 leading-normal">
                                          Upload or configure standard blueprints and tactical plan layouts for each floor individually:
                                      </p>
                                      <div className="space-y-4">
                                          {blueprints.map((bp, idx) => (
                                              <div key={`bp-admin-${bp.name || 'floor'}-${idx}`} className="bg-black/35 border border-white/5 rounded-xl p-3.5 space-y-3">
                                                  <div className="flex justify-between items-center border-b border-white/5 pb-2">
                                                      <div className="flex items-center gap-2">
                                                          <span className="text-xs font-black text-white uppercase">{bp.name}</span>
                                                          {activeFloor === idx ? (
                                                              <span className="text-[8px] bg-red-600/20 text-red-400 border border-red-500/30 px-1.5 py-0.5 rounded font-mono uppercase font-bold">Active</span>
                                                          ) : (
                                                              <button
                                                                  onClick={() => handleFloorChange(idx)}
                                                                  className="text-[8px] bg-white/5 hover:bg-white/10 text-white/60 border border-white/10 px-1.5 py-0.5 rounded font-mono uppercase font-bold transition-all"
                                                              >
                                                                  Aktivieren
                                                              </button>
                                                          )}
                                                      </div>
                                                      <div className="flex items-center gap-1.5">
                                                          {/* Move Up/Down (reorder) */}
                                                          {idx > 0 && (
                                                              <button 
                                                                  onClick={() => moveFloor(idx, 'left')}
                                                                  className="text-[10px] bg-white/5 hover:bg-white/15 text-white/85 px-1.5 py-0.5 rounded transition-colors"
                                                                  title="Move Up"
                                                              >
                                                                  ▲
                                                              </button>
                                                          )}
                                                          {idx < blueprints.length - 1 && (
                                                              <button 
                                                                  onClick={() => moveFloor(idx, 'right')}
                                                                  className="text-[10px] bg-white/5 hover:bg-white/15 text-white/85 px-1.5 py-0.5 rounded transition-colors"
                                                                  title="Move Down"
                                                              >
                                                                  ▼
                                                              </button>
                                                          )}
                                                          {/* Rename */}
                                                          <button 
                                                              onClick={() => {
                                                                  setCustomModal({
                                                                      isOpen: true,
                                                                      type: 'rename_floor',
                                                                      title: 'Rename Floor',
                                                                      message: `Enter new name for "${bp.name}":`,
                                                                      inputValue: bp.name,
                                                                      index: idx
                                                                  });
                                                              }}
                                                              className="text-[9px] bg-blue-600/20 hover:bg-blue-600/35 text-blue-400 px-1.5 py-0.5 rounded border border-blue-500/20 font-bold"
                                                              title="Rename"
                                                          >
                                                              ✎
                                                          </button>
                                                          {/* Delete Floor */}
                                                          <button 
                                                              onClick={() => deleteFloor(idx)}
                                                              className="text-[9px] bg-red-600/20 hover:bg-red-600/35 text-red-400 px-1.5 py-0.5 rounded border border-red-500/20 font-bold"
                                                              title="Delete"
                                                          >
                                                              ✕
                                                          </button>
                                                      </div>
                                                  </div>
                                                  <div className="grid grid-cols-1 gap-2 text-[10px]">
                                                      {/* Standard Blueprint */}
                                                      <div className="bg-[#181818] p-2.5 rounded-lg border border-white/5 space-y-2">
                                                          <div className="flex justify-between items-center">
                                                              <span className="font-mono font-black text-white/40 uppercase">Standard Blueprint (Main Image)</span>
                                                              {bp.url && <span className="text-[8px] text-emerald-400 font-semibold">Configured</span>}
                                                          </div>
                                                          <div className="flex gap-2">
                                                              <input 
                                                                  type="text" placeholder="Standard blueprint URL..."
                                                                  className="flex-1 bg-black/40 border border-[#333] rounded-lg px-2 py-1 text-[11px] text-white outline-none animate-none"
                                                                  value={bp.url || ''}
                                                                  onChange={(e) => {
                                                                      const nextBps = [...blueprints];
                                                                      nextBps[idx] = { ...nextBps[idx], url: e.target.value };
                                                                      updateBlueprints(nextBps);
                                                                  }}
                                                              />
                                                              <label className="bg-white/5 hover:bg-white/10 px-2.5 py-1 rounded-lg border border-white/10 text-white cursor-pointer uppercase font-mono text-[9px] flex items-center justify-center font-bold shrink-0">
                                                                  File
                                                                  <input 
                                                                      type="file" accept="image/*" className="hidden"
                                                                      onChange={(e) => {
                                                                          const file = e.target.files?.[0];
                                                                          if (file) {
                                                                              const r = new FileReader();
                                                                              r.onload = (ev) => {
                                                                                  const nextBps = [...blueprints];
                                                                                  nextBps[idx] = { ...nextBps[idx], url: ev.target?.result as string };
                                                                                  updateBlueprints(nextBps);
                                                                              };
                                                                              r.readAsDataURL(file);
                                                                          }
                                                                      }}
                                                                  />
                                                              </label>
                                                          </div>
                                                      </div>

                                                      {/* Dynamic Plan Images */}
                                                      {getMapPlans(map).map((planName) => {
                                                          const isPlanA = planName === 'Plan A';
                                                          const isPlanB = planName === 'Plan B';
                                                          const isBlue1 = planName === 'Plan Blue1';
                                                          const isBlue2 = planName === 'Plan Blue2';
                                                          const valUrl = isPlanA 
                                                              ? (bp.planAUrl || map?.planAImage || '') 
                                                              : isPlanB 
                                                                  ? (bp.planBUrl || map?.planBImage || '') 
                                                                  : isBlue1
                                                                      ? (bp.planUrls?.['Plan Blue1'] || map?.blue1Image || (map?.id === 'ron_gas' ? 'https://images.steamusercontent.com/ugc/2523778827659601613/1C290698DF614012E3FCB7B8DDCB485652BE9376/' : ''))
                                                                      : isBlue2
                                                                          ? (bp.planUrls?.['Plan Blue2'] || map?.blue2Image || (map?.id === 'ron_gas' ? 'https://images.steamusercontent.com/ugc/2523778827659601613/1C290698DF614012E3FCB7B8DDCB485652BE9376/' : ''))
                                                                          : (bp.planUrls?.[planName] || '');
                                                          return (
                                                              <div key={planName} className="bg-[#181818] p-2.5 rounded-lg border border-white/5 space-y-2">
                                                                  <div className="flex justify-between items-center">
                                                                      <span className="font-mono font-black text-white/40 uppercase">{planName} Grundriss</span>
                                                                      {valUrl && <span className="text-[8px] text-green-400 font-semibold">Configured</span>}
                                                                  </div>
                                                                  <div className="flex gap-2">
                                                                      <input 
                                                                          type="text" placeholder={`${planName}-Bild-URL...`}
                                                                          className="flex-1 bg-black/40 border border-[#333] rounded-lg px-2 py-1 text-[11px] text-white outline-none animate-none"
                                                                          value={valUrl}
                                                                          onChange={(e) => {
                                                                              const nextBps = [...blueprints];
                                                                              const updatedMap = { ...map };
                                                                              if (isPlanA) {
                                                                                  nextBps[idx] = { ...nextBps[idx], planAUrl: e.target.value };
                                                                                  if (idx === 0) updatedMap.planAImage = e.target.value;
                                                                              } else if (isPlanB) {
                                                                                  nextBps[idx] = { ...nextBps[idx], planBUrl: e.target.value };
                                                                                  if (idx === 0) updatedMap.planBImage = e.target.value;
                                                                              } else if (isBlue1) {
                                                                                  const nextPlanUrls = { ...(nextBps[idx].planUrls || {}) };
                                                                                  nextPlanUrls['Plan Blue1'] = e.target.value;
                                                                                  nextBps[idx] = { ...nextBps[idx], planUrls: nextPlanUrls };
                                                                                  if (idx === 0) updatedMap.blue1Image = e.target.value;
                                                                              } else if (isBlue2) {
                                                                                  const nextPlanUrls = { ...(nextBps[idx].planUrls || {}) };
                                                                                  nextPlanUrls['Plan Blue2'] = e.target.value;
                                                                                  nextBps[idx] = { ...nextBps[idx], planUrls: nextPlanUrls };
                                                                                  if (idx === 0) updatedMap.blue2Image = e.target.value;
                                                                              } else {
                                                                                  const nextPlanUrls = { ...(nextBps[idx].planUrls || {}) };
                                                                                  nextPlanUrls[planName] = e.target.value;
                                                                                  nextBps[idx] = { ...nextBps[idx], planUrls: nextPlanUrls };
                                                                              }
                                                                              updateBlueprints(nextBps);
                                                                              if (onUpdateMap) onUpdateMap({ ...updatedMap, blueprints: nextBps });
                                                                          }}
                                                                      />
                                                                      <label className="bg-white/5 hover:bg-white/10 px-2.5 py-1 rounded-lg border border-white/10 text-white cursor-pointer uppercase font-mono text-[9px] flex items-center justify-center font-bold shrink-0">
                                                                          File
                                                                          <input 
                                                                              type="file" accept="image/*" className="hidden"
                                                                              onChange={(e) => {
                                                                                  const file = e.target.files?.[0];
                                                                                  if (file) {
                                                                                      const r = new FileReader();
                                                                                      r.onload = (ev) => {
                                                                                          const result = ev.target?.result as string;
                                                                                          const nextBps = [...blueprints];
                                                                                          const updatedMap = { ...map };
                                                                                          if (isPlanA) {
                                                                                              nextBps[idx] = { ...nextBps[idx], planAUrl: result };
                                                                                              if (idx === 0) updatedMap.planAImage = result;
                                                                                          } else if (isPlanB) {
                                                                                              nextBps[idx] = { ...nextBps[idx], planBUrl: result };
                                                                                              if (idx === 0) updatedMap.planBImage = result;
                                                                                          } else if (isBlue1) {
                                                                                              const nextPlanUrls = { ...(nextBps[idx].planUrls || {}) };
                                                                                              nextPlanUrls['Plan Blue1'] = result;
                                                                                              nextBps[idx] = { ...nextBps[idx], planUrls: nextPlanUrls };
                                                                                              if (idx === 0) updatedMap.blue1Image = result;
                                                                                          } else if (isBlue2) {
                                                                                              const nextPlanUrls = { ...(nextBps[idx].planUrls || {}) };
                                                                                              nextPlanUrls['Plan Blue2'] = result;
                                                                                              nextBps[idx] = { ...nextBps[idx], planUrls: nextPlanUrls };
                                                                                              if (idx === 0) updatedMap.blue2Image = result;
                                                                                          } else {
                                                                                              const nextPlanUrls = { ...(nextBps[idx].planUrls || {}) };
                                                                                              nextPlanUrls[planName] = result;
                                                                                              nextBps[idx] = { ...nextBps[idx], planUrls: nextPlanUrls };
                                                                                          }
                                                                                          updateBlueprints(nextBps);
                                                                                          if (onUpdateMap) onUpdateMap({ ...updatedMap, blueprints: nextBps });
                                                                                      };
                                                                                      r.readAsDataURL(file);
                                                                                  }
                                                                              }}
                                                                          />
                                                                      </label>
                                                                  </div>
                                                              </div>
                                                          );
                                                      })}
                                                  </div>
                                              </div>
                                          ))}

                                          {/* Add Floor Button */}
                                          <button
                                              onClick={addFloor}
                                              className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs uppercase tracking-wider rounded-xl transition-all shadow-[0_0_15px_rgba(16,185,129,0.2)]"
                                          >
                                              + Add New Floor
                                          </button>
                                      </div>
                                  </div>
                              </div>

                    {/* DUST BIN SECTION: DELETE ITEMS */}
                    <div className="bg-black/60 border border-white/5 rounded-2xl p-5 space-y-4">
                        <h4 className="text-xs uppercase font-black tracking-widest text-[#ef4444] font-mono flex items-center gap-1.5">
                            <Trash2 size={13} /> 3. Manage & Edit Existing Symbols/Data
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[280px] overflow-y-auto custom-scrollbar pr-2">
                            {/* Entry points list */}
                            <div className="space-y-2">
                                <span className="text-[9px] font-bold text-white/40 block border-b border-white/5 pb-1 uppercase tracking-wider">Entry Points (Floor: {activeFloor})</span>
                                {entryPoints.filter(ep => (ep.floor ?? 0) === activeFloor).length === 0 ? (
                                    <p className="text-[10px] font-mono text-white/20">No elements.</p>
                                ) : (
                                    entryPoints.filter(ep => (ep.floor ?? 0) === activeFloor).map((ep, epIdx) => (
                                        editingEpId === ep.id ? (
                                            <div key={`edit-ep-${ep.id || epIdx}`} className="flex flex-col bg-[#111] p-3 rounded-xl border border-white/10 space-y-2">
                                                <div className="text-left w-full space-y-1">
                                                    <label className="text-[8px] text-white/40 uppercase block">Name</label>
                                                    <input 
                                                        type="text" 
                                                        value={editingEpName} 
                                                        onChange={(e) => setEditingEpName(e.target.value)} 
                                                        className="w-full bg-[#181818] border border-white/10 rounded-lg px-2 py-1 text-xs text-white outline-none"
                                                    />
                                                </div>
                                                <div className="text-left w-full space-y-1">
                                                    <label className="text-[8px] text-white/40 uppercase block">Floor</label>
                                                    <select 
                                                        className="w-full bg-[#181818] border border-white/10 rounded-lg px-2 py-1 text-xs text-white outline-none cursor-pointer"
                                                        value={editingEpFloor !== null ? editingEpFloor : (ep.floor ?? 0)}
                                                        onChange={(e) => setEditingEpFloor(parseInt(e.target.value, 10))}
                                                    >
                                                        {blueprints.map((bp, idx) => (
                                                            <option key={idx} value={idx}>{bp.name || `Floor ${idx + 1}`}</option>
                                                        ))}
                                                    </select>
                                                </div>
                                                <div className="text-left w-full space-y-1">
                                                    <label className="text-[8px] text-white/40 uppercase block flex justify-between">
                                                        <span>Description (English)</span>
                                                        <span className="text-[8px] text-blue-400 font-bold bg-blue-500/10 border border-blue-500/30 px-1 rounded">EN</span>
                                                    </label>
                                                    <textarea 
                                                        rows={2}
                                                        value={editingEpDescEn} 
                                                        onChange={(e) => { setEditingEpDescEn(e.target.value); setEditingEpDesc(e.target.value); }} 
                                                        className="w-full bg-[#181818] border border-white/10 rounded-lg px-2 py-1 text-[11px] text-white outline-none resize-none"
                                                        placeholder="Description in English..."
                                                    />
                                                </div>
                                                <div className="text-left w-full space-y-1">
                                                    <label className="text-[8px] text-white/40 uppercase block flex justify-between">
                                                        <span>Description (German / Deutsch)</span>
                                                        <span className="text-[8px] text-yellow-400 font-bold bg-yellow-500/10 border border-yellow-500/30 px-1 rounded">DE</span>
                                                    </label>
                                                    <textarea 
                                                        rows={2}
                                                        value={editingEpDescDe} 
                                                        onChange={(e) => setEditingEpDescDe(e.target.value)} 
                                                        className="w-full bg-[#181818] border border-white/10 rounded-lg px-2 py-1 text-[11px] text-white outline-none resize-none"
                                                        placeholder="Beschreibung auf Deutsch..."
                                                    />
                                                </div>
                                                <div className="text-left w-full space-y-1">
                                                    <label className="text-[8px] text-white/40 uppercase block">Image / URL</label>
                                                    <div className="flex gap-1.5">
                                                        <input 
                                                            type="text" 
                                                            value={editingEpImage} 
                                                            onChange={(e) => setEditingEpImage(e.target.value)} 
                                                            className="flex-1 bg-[#181818] border border-white/10 rounded-lg px-2 py-1 text-xs text-white outline-none"
                                                            placeholder="https://... or upload"
                                                        />
                                                        <label className="px-2.5 py-1 bg-white/10 hover:bg-white/20 rounded-lg cursor-pointer text-[9px] text-white flex items-center justify-center shrink-0 border border-white/10">
                                                            <span>Upload</span>
                                                            <input 
                                                                 type="file" accept="image/*" className="hidden"
                                                                 onChange={(e) => {
                                                                     const file = e.target.files?.[0];
                                                                     if (file) {
                                                                         const r = new FileReader();
                                                                         r.onload = (ev) => {
                                                                             setEditingEpImage(ev.target?.result as string);
                                                                         };
                                                                         r.readAsDataURL(file);
                                                                     }
                                                                 }}
                                                            />
                                                        </label>
                                                    </div>
                                                </div>
                                                <div className="flex justify-end gap-1.5 pt-1 border-t border-white/5">
                                                    <button 
                                                        onClick={() => {
                                                            const updatedMap = { ...map };
                                                            const finalEpFloor = editingEpFloor !== null ? editingEpFloor : (ep.floor ?? 0);
                                                            const finalDesc = editingEpDescEn || editingEpDesc || editingEpDescDe || '';
                                                            updatedMap.entryPoints = (updatedMap.entryPoints || []).map(item => {
                                                                if (item.id === ep.id) return { 
                                                                    ...item, 
                                                                    name: editingEpName, 
                                                                    desc: finalDesc,
                                                                    desc_en: editingEpDescEn || editingEpDesc,
                                                                    desc_de: editingEpDescDe,
                                                                    previewImage: editingEpImage,
                                                                    floor: finalEpFloor
                                                                };
                                                                return item;
                                                            });
                                                            if (onUpdateMap) onUpdateMap(updatedMap);
                                                            setEditingEpId(null);
                                                            setEditingEpFloor(null);
                                                        }} 
                                                        className="px-2.5 py-1 bg-green-600 hover:bg-green-500 rounded-lg text-[10px] text-white font-bold"
                                                    >
                                                        Save
                                                    </button>
                                                    <button 
                                                        onClick={() => {
                                                            setEditingEpId(null);
                                                            setEditingEpFloor(null);
                                                        }} 
                                                        className="px-2.5 py-1 bg-white/10 hover:bg-white/20 rounded-lg text-[10px] text-white"
                                                    >
                                                        Cancel
                                                    </button>
                                                </div>
                                            </div>
                                        ) : (
                                            <div key={`view-ep-${ep.id || epIdx}`} className="flex justify-between items-center bg-[#151515] p-2 rounded-xl border border-white/5">
                                                <div className="flex flex-col text-left truncate pr-2">
                                                    <span className="text-xs font-black uppercase text-white truncate max-w-[130px]">{ep.name}</span>
                                                    {(ep.desc || ep.desc_en || ep.desc_de) && <span className="text-[9px] text-white/45 truncate max-w-[130px]">{getLocalizedEntryPointDesc(ep, language)}</span>}
                                                </div>
                                                <div className="flex gap-1 shrink-0">
                                                    <button 
                                                        onClick={() => {
                                                            setEditingEpId(ep.id);
                                                            setEditingEpName(ep.name);
                                                            setEditingEpDesc(ep.desc || '');
                                                            setEditingEpDescEn(ep.desc_en || ep.desc || '');
                                                            setEditingEpDescDe(ep.desc_de || '');
                                                            setEditingEpImage(ep.previewImage || '');
                                                            setEditingEpFloor(ep.floor ?? 0);
                                                        }}
                                                        className="text-indigo-400 hover:text-indigo-300 p-1 bg-indigo-950/20 rounded hover:bg-indigo-900/30 transition-colors"
                                                        title="Edit"
                                                    >
                                                        <Edit2 size={12} />
                                                    </button>
                                                    <button 
                                                        onClick={() => {
                                                            const updatedMap = { ...map };
                                                            const remaining = (updatedMap.entryPoints || []).filter(item => item.id !== ep.id);
                                                            updatedMap.entryPoints = remaining;
                                                            if (onUpdateMap) onUpdateMap(updatedMap);
                                                            if (selectedElementForPlacement?.id === ep.id) setSelectedElementForPlacement(null);
                                                            
                                                            if (selectedEntryPointId === ep.id) {
                                                                const floorEPs = remaining.filter(item => (item.floor ?? 0) === activeFloor);
                                                                const newSelectedId = floorEPs[0]?.id || remaining[0]?.id || null;
                                                                setSelectedEntryPointId(newSelectedId);
                                                                saveUserPreferences({ selectedEntryPointId: newSelectedId });
                                                            }
                                                        }}
                                                        className="text-red-500 hover:text-red-400 p-1 bg-red-950/20 rounded hover:bg-red-900/30 transition-colors"
                                                        title="Delete"
                                                    >
                                                        <X size={12} />
                                                    </button>
                                                </div>
                                            </div>
                                        )
                                    ))
                                )}
                            </div>

                            {/* Objectives deletion list */}
                            <div className="space-y-2">
                                <span className="text-[9px] font-bold text-white/40 block border-b border-white/5 pb-1 uppercase tracking-wider">Objectives/Markers (Floor: {activeFloor})</span>
                                {objectivesData.filter(o => (o.floor ?? 0) === activeFloor).length === 0 ? (
                                    <p className="text-[10px] font-mono text-white/20">No elements.</p>
                                ) : (
                                    objectivesData.filter(o => (o.floor ?? 0) === activeFloor).map((o, oIdx) => (
                                        editingObjId === o.id ? (
                                            <div key={`edit-obj-${o.id || oIdx}`} className="flex flex-col bg-[#111] p-3 rounded-xl border border-white/10 space-y-2 text-left">
                                                <div className="text-left w-full space-y-1">
                                                    <label className="text-[8px] text-white/40 uppercase block">Name</label>
                                                    <input 
                                                        type="text" 
                                                        value={editingObjName} 
                                                        onChange={(e) => setEditingObjName(e.target.value)} 
                                                        className="w-full bg-[#181818] border border-white/10 rounded-lg px-2 py-1 text-xs text-white outline-none"
                                                    />
                                                </div>
                                                <div className="text-left w-full space-y-1">
                                                    <label className="text-[8px] text-white/40 uppercase block">Floor</label>
                                                    <select 
                                                        className="w-full bg-[#181818] border border-white/10 rounded-lg px-2 py-1 text-xs text-white outline-none cursor-pointer"
                                                        value={editingObjFloor !== null ? editingObjFloor : (o.floor ?? 0)}
                                                        onChange={(e) => setEditingObjFloor(parseInt(e.target.value, 10))}
                                                    >
                                                        {blueprints.map((bp, idx) => (
                                                            <option key={idx} value={idx}>{bp.name || `Floor ${idx + 1}`}</option>
                                                        ))}
                                                    </select>
                                                </div>
                                                <div className="text-left w-full space-y-1">
                                                    <label className="text-[8px] text-white/40 uppercase block">Description</label>
                                                    <textarea 
                                                        rows={2}
                                                        value={editingObjDesc} 
                                                        onChange={(e) => setEditingObjDesc(e.target.value)} 
                                                        className="w-full bg-[#181818] border border-white/10 rounded-lg px-2 py-1 text-[11px] text-white outline-none resize-none"
                                                        placeholder="Additional information..."
                                                    />
                                                </div>
                                                <div className="grid grid-cols-2 gap-2">
                                                    <div className="space-y-1">
                                                        <label className="text-[8px] text-white/40 uppercase block">Symbol</label>
                                                        <select 
                                                            className="w-full bg-[#181818] border border-white/10 rounded-lg px-2 py-1 text-xs text-white outline-none cursor-pointer"
                                                            value={editingObjIcon} onChange={e => setEditingObjIcon(e.target.value)}
                                                        >
                                                            {CUSTOM_TAC_ICONS.map(item => (
                                                                <option key={item.value} value={item.value}>{item.label}</option>
                                                            ))}
                                                        </select>
                                                    </div>
                                                    <div className="space-y-1">
                                                        <label className="text-[8px] text-white/40 uppercase block">Farbe</label>
                                                        <select 
                                                            className="w-full bg-[#181818] border border-white/10 rounded-lg px-2 py-1 text-xs text-white outline-none cursor-pointer"
                                                            value={editingObjColor} onChange={e => setEditingObjColor(e.target.value)}
                                                        >
                                                            <option value="bg-orange-500">Orange</option>
                                                            <option value="bg-purple-600">Purple (Cristal)</option>
                                                            <option value="bg-blue-600">Blue (SWAT-Key)</option>
                                                            <option value="bg-red-600">Red</option>
                                                            <option value="bg-emerald-500">Green</option>
                                                        </select>
                                                    </div>
                                                </div>
                                                <div className="space-y-1">
                                                    <label className="text-[8px] text-white/40 uppercase block">Vorschau Bild</label>
                                                    <div className="flex gap-1.5">
                                                        <input 
                                                            type="text" 
                                                            value={editingObjImage} 
                                                            onChange={(e) => setEditingObjImage(e.target.value)} 
                                                            className="flex-1 bg-[#181818] border border-white/10 rounded-lg px-2 py-1 text-xs text-white outline-none"
                                                            placeholder="https://... or upload"
                                                        />
                                                        <label className="px-2.5 py-1 bg-white/10 hover:bg-white/20 rounded-lg cursor-pointer text-[9px] text-white flex items-center justify-center shrink-0 border border-white/10">
                                                            <span>Upload</span>
                                                            <input 
                                                                type="file" accept="image/*" className="hidden"
                                                                onChange={(e) => {
                                                                    const file = e.target.files?.[0];
                                                                    if (file) {
                                                                        const r = new FileReader();
                                                                        r.onload = (ev) => {
                                                                            setEditingObjImage(ev.target?.result as string);
                                                                        };
                                                                        r.readAsDataURL(file);
                                                                    }
                                                                }}
                                                            />
                                                        </label>
                                                    </div>
                                                </div>
                                                <div className="flex justify-end gap-1.5 pt-1 border-t border-white/5">
                                                    <button 
                                                        onClick={() => {
                                                            const updatedMap = { ...map };
                                                            const finalObjFloor = editingObjFloor !== null ? editingObjFloor : (o.floor ?? 0);
                                                            updatedMap.mapObjectivesDetails = (updatedMap.mapObjectivesDetails || []).map(item => {
                                                                if (item.id === o.id) return { 
                                                                    ...item, 
                                                                    name: editingObjName, 
                                                                    desc: editingObjDesc,
                                                                    icon: editingObjIcon,
                                                                    color: editingObjColor,
                                                                    previewImage: editingObjImage || undefined,
                                                                    floor: finalObjFloor
                                                                };
                                                                return item;
                                                            });
                                                            if (onUpdateMap) onUpdateMap(updatedMap);
                                                            setEditingObjId(null);
                                                            setEditingObjFloor(null);
                                                        }} 
                                                        className="px-2.5 py-1 bg-green-600 hover:bg-green-500 rounded-lg text-[10px] text-white font-bold"
                                                    >
                                                        Save
                                                    </button>
                                                    <button 
                                                        onClick={() => {
                                                            setEditingObjId(null);
                                                            setEditingObjFloor(null);
                                                        }} 
                                                        className="px-2.5 py-1 bg-white/10 hover:bg-white/20 rounded-lg text-[10px] text-white"
                                                    >
                                                        Cancel
                                                    </button>
                                                </div>
                                            </div>
                                        ) : (
                                            <div key={`view-obj-${o.id || oIdx}`} className="flex justify-between items-center bg-[#151515] p-2 rounded-xl border border-white/5">
                                                <div className="flex flex-col text-left truncate pr-2">
                                                    <span className="text-xs font-black uppercase text-white truncate max-w-[130px]">{o.name}</span>
                                                    {o.desc && <span className="text-[9px] text-white/45 truncate max-w-[130px]">{o.desc}</span>}
                                                </div>
                                                <div className="flex gap-1 shrink-0">
                                                    <button 
                                                        onClick={() => {
                                                            setEditingObjId(o.id);
                                                            setEditingObjName(o.name);
                                                            setEditingObjDesc(o.desc || '');
                                                            setEditingObjIcon(o.icon || 'flag');
                                                            setEditingObjColor(o.color || 'bg-orange-500');
                                                            setEditingObjImage(o.previewImage || '');
                                                            setEditingObjFloor(o.floor ?? 0);
                                                        }}
                                                        className="text-indigo-400 hover:text-indigo-300 p-1 bg-indigo-950/20 rounded hover:bg-indigo-900/30 transition-colors"
                                                        title="Edit"
                                                    >
                                                        <Edit2 size={12} />
                                                    </button>
                                                    <button 
                                                        onClick={() => {
                                                            const updatedMap = { ...map };
                                                            updatedMap.mapObjectivesDetails = (updatedMap.mapObjectivesDetails || []).filter(item => item.id !== o.id);
                                                            if (onUpdateMap) onUpdateMap(updatedMap);
                                                            if (selectedElementForPlacement?.id === o.id) setSelectedElementForPlacement(null);
                                                        }}
                                                        className="text-red-500 hover:text-red-400 p-1 bg-red-950/20 rounded hover:bg-red-900/30 transition-colors"
                                                        title="Delete"
                                                    >
                                                        <X size={12} />
                                                    </button>
                                                </div>
                                            </div>
                                        )
                                    ))
                                )}
                            </div>

                            {/* POI Persons List with Inline Editing */}
                            <div className="space-y-2 col-span-1 md:col-span-2 border-t border-white/5 pt-2">
                                <span className="text-[9px] font-bold text-white/40 block border-b border-white/5 pb-1 uppercase tracking-wider">POI Persons (Civilians & Suspects)</span>
                                {(!map?.poi?.civilians?.length && !map?.poi?.suspects?.length) ? (
                                    <p className="text-[10px] font-mono text-white/20">No POI persons defined.</p>
                                ) : (
                                    <div className="grid grid-cols-2 gap-2">
                                        {(map?.poi?.civilians || []).map((p: any, pIdx: number) => {
                                            const pKey = `civ-${p.id || p.name || 'civ'}-${pIdx}`;
                                            return (
                                                editingPoiType === 'civilian' && editingPoiId === pKey ? (
                                                    <div key={pKey} className="flex flex-col bg-[#111] p-3 rounded-xl border border-white/10 space-y-2 col-span-2">
                                                        <span className="text-[8px] font-mono font-bold text-green-400 uppercase">Edit Civilian</span>
                                                        <div className="grid grid-cols-2 gap-2">
                                                            <div className="text-left space-y-1">
                                                                <label className="text-[8px] text-white/40 block">Name</label>
                                                                <input 
                                                                    type="text" 
                                                                    value={editingPoiName} 
                                                                    onChange={(e) => setEditingPoiName(e.target.value)} 
                                                                    className="w-full bg-[#181818] border border-white/10 rounded-lg px-2 py-1 text-xs text-white outline-none"
                                                                />
                                                            </div>
                                                            <div className="text-left space-y-1">
                                                                <label className="text-[8px] text-white/40 block">D.O.B.</label>
                                                                <input 
                                                                    type="text" 
                                                                    value={editingPoiDob} 
                                                                    onChange={(e) => setEditingPoiDob(e.target.value)} 
                                                                    className="w-full bg-[#181818] border border-white/10 rounded-lg px-2 py-1 text-xs text-white outline-none"
                                                                />
                                                            </div>
                                                            <div className="text-left space-y-1">
                                                                <label className="text-[8px] text-white/40 block">Sex</label>
                                                                <input 
                                                                    type="text" 
                                                                    value={editingPoiSex} 
                                                                    onChange={(e) => setEditingPoiSex(e.target.value)} 
                                                                    className="w-full bg-[#181818] border border-white/10 rounded-lg px-2 py-1 text-xs text-white outline-none"
                                                                />
                                                            </div>
                                                            <div className="text-left space-y-1">
                                                                <label className="text-[8px] text-white/40 block flex items-center gap-1">
                                                                    <Layers size={9} className="text-blue-400" />
                                                                    <span>Floor / Level</span>
                                                                </label>
                                                                <select 
                                                                    className="w-full bg-[#181818] border border-white/10 rounded-lg px-2 py-1 text-xs text-white outline-none cursor-pointer"
                                                                    value={editingPoiFloor !== null ? editingPoiFloor : (p.floor ?? p.floorId ?? 0)}
                                                                    onChange={(e) => setEditingPoiFloor(parseInt(e.target.value, 10))}
                                                                >
                                                                    {blueprints.map((bp, idx) => (
                                                                        <option key={idx} value={idx}>Level {idx + 1}: {bp.name || `Floor ${idx + 1}`}</option>
                                                                    ))}
                                                                </select>
                                                            </div>
                                                            <div className="text-left space-y-1">
                                                                <label className="text-[8px] text-white/40 block">Height</label>
                                                                <input 
                                                                    type="text" 
                                                                    value={editingPoiHeight} 
                                                                    onChange={(e) => setEditingPoiHeight(e.target.value)} 
                                                                    className="w-full bg-[#181818] border border-white/10 rounded-lg px-2 py-1 text-xs text-white outline-none"
                                                                />
                                                            </div>
                                                            <div className="text-left space-y-1 col-span-2">
                                                                <label className="text-[8px] text-white/40 block">Bild / Photo URL</label>
                                                                <div className="flex gap-1">
                                                                    <input 
                                                                        type="text" 
                                                                        value={editingPoiImage} 
                                                                        onChange={(e) => setEditingPoiImage(e.target.value)} 
                                                                        className="flex-1 bg-[#181818] border border-white/10 rounded-lg px-2 py-1 text-xs text-white outline-none"
                                                                    />
                                                                    <label className="bg-white/5 hover:bg-white/10 border border-[#333] px-2 py-1 rounded text-[9px] font-mono cursor-pointer shrink-0 uppercase flex items-center">
                                                                        File
                                                                        <input 
                                                                            type="file" accept="image/*" className="hidden"
                                                                            onChange={(e) => {
                                                                                const file = e.target.files?.[0];
                                                                                if (file) {
                                                                                    const r = new FileReader();
                                                                                    r.onload = (ev) => {
                                                                                        if (ev.target?.result) setEditingPoiImage(ev.target.result as string);
                                                                                    };
                                                                                    r.readAsDataURL(file);
                                                                                }
                                                                            }}
                                                                        />
                                                                    </label>
                                                                </div>
                                                            </div>
                                                            <div className="text-left space-y-1">
                                                                <label className="text-[8px] text-white/40 block flex justify-between">
                                                                    <span>Status / Intel (English)</span>
                                                                    <span className="text-[8px] text-blue-400 font-bold bg-blue-500/10 border border-blue-500/30 px-1 rounded">EN</span>
                                                                </label>
                                                                <textarea 
                                                                    value={editingPoiDescEn} 
                                                                    onChange={(e) => { setEditingPoiDescEn(e.target.value); setEditingPoiStatus(e.target.value); }} 
                                                                    placeholder="Intel in English..."
                                                                    className="w-full h-14 bg-[#181818] border border-white/10 rounded-lg px-2 py-1 text-xs text-white outline-none resize-none"
                                                                />
                                                            </div>
                                                            <div className="text-left space-y-1">
                                                                <label className="text-[8px] text-white/40 block flex justify-between">
                                                                    <span>Status / Intel (German / Deutsch)</span>
                                                                    <span className="text-[8px] text-yellow-400 font-bold bg-yellow-500/10 border border-yellow-500/30 px-1 rounded">DE</span>
                                                                </label>
                                                                <textarea 
                                                                    value={editingPoiDescDe} 
                                                                    onChange={(e) => setEditingPoiDescDe(e.target.value)} 
                                                                    placeholder="Intel auf Deutsch..."
                                                                    className="w-full h-14 bg-[#181818] border border-white/10 rounded-lg px-2 py-1 text-xs text-white outline-none resize-none"
                                                                />
                                                            </div>
                                                        </div>
                                                        <div className="flex justify-end gap-1.5 pt-1 border-t border-white/5">
                                                            <button 
                                                                onClick={() => {
                                                                    const updatedMap = { ...map };
                                                                    const finalDesc = editingPoiDescEn || editingPoiStatus || editingPoiDescDe || 'No intel recorded.';
                                                                    const finalFloor = editingPoiFloor !== null ? editingPoiFloor : (p.floor ?? p.floorId ?? 0);
                                                                    updatedMap.poi.civilians = (updatedMap.poi.civilians || []).map(item => {
                                                                        const itemKey = item.id || item.name;
                                                                        if (itemKey === pKey) return { 
                                                                            ...item, 
                                                                            name: editingPoiName, 
                                                                            status: finalDesc,
                                                                            status_en: editingPoiDescEn || editingPoiStatus,
                                                                            status_de: editingPoiDescDe,
                                                                            desc: finalDesc,
                                                                            desc_en: editingPoiDescEn || editingPoiStatus,
                                                                            desc_de: editingPoiDescDe,
                                                                            floor: finalFloor,
                                                                            floorId: finalFloor,
                                                                            floorName: blueprints[finalFloor]?.name || `Floor ${finalFloor + 1}`,
                                                                            sex: editingPoiSex,
                                                                            gender: editingPoiSex,
                                                                            dob: editingPoiDob,
                                                                            image: editingPoiImage,
                                                                            height: editingPoiHeight,
                                                                            weight: editingPoiWeight,
                                                                            build: editingPoiBuild
                                                                        };
                                                                        return item;
                                                                    });
                                                                    if (onUpdateMap) onUpdateMap(updatedMap);
                                                                    setEditingPoiType(null);
                                                                    setEditingPoiId(null);
                                                                    setEditingPoiFloor(null);
                                                                }} 
                                                                className="px-2 py-0.5 bg-green-600 hover:bg-green-500 rounded text-[9px] text-white font-bold"
                                                            >
                                                                Save
                                                            </button>
                                                            <button 
                                                                onClick={() => {
                                                                    setEditingPoiType(null);
                                                                    setEditingPoiId(null);
                                                                    setEditingPoiFloor(null);
                                                                }} 
                                                                className="px-2 py-0.5 bg-white/10 hover:bg-white/20 rounded text-[9px] text-white"
                                                            >
                                                                Cancel
                                                            </button>
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <div key={pKey} className="flex justify-between items-center bg-[#151515] p-2 rounded-xl border border-white/5 col-span-1">
                                                        <div className="flex flex-col text-left truncate pr-2">
                                                            <span className="text-xs font-black text-green-400 truncate max-w-[130px] flex items-center gap-1">
                                                                <span>Civ: {p.name}</span>
                                                                <span className="text-[8px] font-mono text-blue-300 bg-blue-500/10 border border-blue-500/20 px-1 rounded font-normal">
                                                                    {p.floorName || (p.floor !== undefined ? `F${p.floor + 1}` : 'L1')}
                                                                </span>
                                                            </span>
                                                            {(p.status || p.desc || p.desc_en || p.desc_de) && <span className="text-[9px] text-white/45 truncate max-w-[130px] leading-tight">{getLocalizedPoiDesc(p, language)}</span>}
                                                        </div>
                                                        <div className="flex gap-1 shrink-0">
                                                            <button 
                                                                onClick={() => {
                                                                    setEditingPoiType('civilian');
                                                                    setEditingPoiId(pKey);
                                                                    setEditingPoiFloor(p.floor ?? p.floorId ?? 0);
                                                                    setEditingPoiName(p.name);
                                                                    setEditingPoiStatus(p.status || p.desc || '');
                                                                    setEditingPoiDescEn(p.desc_en || p.status_en || p.desc || p.status || '');
                                                                    setEditingPoiDescDe(p.desc_de || p.status_de || '');
                                                                    setEditingPoiSex(p.sex || p.gender || 'Female');
                                                                    setEditingPoiDob(p.dob || 'N/A');
                                                                    setEditingPoiImage(p.image || '');
                                                                    setEditingPoiHeight(p.height || '170 cm');
                                                                    setEditingPoiWeight(p.weight || '65 kg');
                                                                    setEditingPoiBuild(p.build || 'Normal');
                                                                }}
                                                                className="text-indigo-400 hover:text-indigo-300 p-1 bg-indigo-950/20 rounded hover:bg-indigo-900/30 transition-colors"
                                                                title="Edit"
                                                            >
                                                                <Edit2 size={12} />
                                                            </button>
                                                            <button 
                                                                onClick={() => {
                                                                    const updatedMap = { ...map };
                                                                    updatedMap.poi.civilians = (updatedMap.poi.civilians || []).filter(item => p.id ? item.id !== p.id : item.name !== p.name);
                                                                    if (onUpdateMap) onUpdateMap(updatedMap);
                                                                }}
                                                                className="text-red-500 hover:text-red-400 p-1 bg-red-950/20 rounded hover:bg-red-900/30 transition-colors"
                                                                title="Delete"
                                                            >
                                                                <X size={12} />
                                                            </button>
                                                        </div>
                                                    </div>
                                                )
                                            );
                                        })}
                                        {(map?.poi?.suspects || []).map((p: any, pIdx: number) => {
                                            const pKey = `suspect-${p.id || p.name || 'suspect'}-${pIdx}`;
                                            return (
                                                editingPoiType === 'suspect' && editingPoiId === pKey ? (
                                                    <div key={pKey} className="flex flex-col bg-[#111] p-3 rounded-xl border border-white/10 space-y-2 col-span-2">
                                                        <span className="text-[8px] font-mono font-bold text-red-500 uppercase">Edit Suspect</span>
                                                        <div className="grid grid-cols-2 gap-2">
                                                            <div className="text-left space-y-1">
                                                                <label className="text-[8px] text-white/40 block">Name</label>
                                                                <input 
                                                                    type="text" 
                                                                    value={editingPoiName} 
                                                                    onChange={(e) => setEditingPoiName(e.target.value)} 
                                                                    className="w-full bg-[#181818] border border-white/10 rounded-lg px-2 py-1 text-xs text-white outline-none"
                                                                />
                                                            </div>
                                                            <div className="text-left space-y-1">
                                                                <label className="text-[8px] text-white/40 block">D.O.B.</label>
                                                                <input 
                                                                    type="text" 
                                                                    value={editingPoiDob} 
                                                                    onChange={(e) => setEditingPoiDob(e.target.value)} 
                                                                    className="w-full bg-[#181818] border border-white/10 rounded-lg px-2 py-1 text-xs text-white outline-none"
                                                                />
                                                            </div>
                                                            <div className="text-left space-y-1">
                                                                <label className="text-[8px] text-white/40 block">Sex</label>
                                                                <input 
                                                                    type="text" 
                                                                    value={editingPoiSex} 
                                                                    onChange={(e) => setEditingPoiSex(e.target.value)} 
                                                                    className="w-full bg-[#181818] border border-white/10 rounded-lg px-2 py-1 text-xs text-white outline-none"
                                                                />
                                                            </div>
                                                            <div className="text-left space-y-1">
                                                                <label className="text-[8px] text-white/40 block flex items-center gap-1">
                                                                    <Layers size={9} className="text-blue-400" />
                                                                    <span>Floor / Level</span>
                                                                </label>
                                                                <select 
                                                                    className="w-full bg-[#181818] border border-white/10 rounded-lg px-2 py-1 text-xs text-white outline-none cursor-pointer"
                                                                    value={editingPoiFloor !== null ? editingPoiFloor : (p.floor ?? p.floorId ?? 0)}
                                                                    onChange={(e) => setEditingPoiFloor(parseInt(e.target.value, 10))}
                                                                >
                                                                    {blueprints.map((bp, idx) => (
                                                                        <option key={idx} value={idx}>Level {idx + 1}: {bp.name || `Floor ${idx + 1}`}</option>
                                                                    ))}
                                                                </select>
                                                            </div>
                                                            <div className="text-left space-y-1">
                                                                <label className="text-[8px] text-white/40 block">Height</label>
                                                                <input 
                                                                    type="text" 
                                                                    value={editingPoiHeight} 
                                                                    onChange={(e) => setEditingPoiHeight(e.target.value)} 
                                                                    className="w-full bg-[#181818] border border-white/10 rounded-lg px-2 py-1 text-xs text-white outline-none"
                                                                />
                                                            </div>
                                                            <div className="text-left space-y-1 col-span-2">
                                                                <label className="text-[8px] text-white/40 block">Bild / Photo URL</label>
                                                                <div className="flex gap-1">
                                                                    <input 
                                                                        type="text" 
                                                                        value={editingPoiImage} 
                                                                        onChange={(e) => setEditingPoiImage(e.target.value)} 
                                                                        className="flex-1 bg-[#181818] border border-white/10 rounded-lg px-2 py-1 text-xs text-white outline-none"
                                                                    />
                                                                    <label className="bg-white/5 hover:bg-white/10 border border-[#333] px-2 py-1 rounded text-[9px] font-mono cursor-pointer shrink-0 uppercase flex items-center">
                                                                        File
                                                                        <input 
                                                                            type="file" accept="image/*" className="hidden"
                                                                            onChange={(e) => {
                                                                                const file = e.target.files?.[0];
                                                                                if (file) {
                                                                                    const r = new FileReader();
                                                                                    r.onload = (ev) => {
                                                                                        if (ev.target?.result) setEditingPoiImage(ev.target.result as string);
                                                                                    };
                                                                                    r.readAsDataURL(file);
                                                                                }
                                                                            }}
                                                                        />
                                                                    </label>
                                                                </div>
                                                            </div>
                                                            <div className="text-left space-y-1">
                                                                <label className="text-[8px] text-white/40 block flex justify-between">
                                                                    <span>Status / Threat (English)</span>
                                                                    <span className="text-[8px] text-blue-400 font-bold bg-blue-500/10 border border-blue-500/30 px-1 rounded">EN</span>
                                                                </label>
                                                                <textarea 
                                                                    value={editingPoiDescEn} 
                                                                    onChange={(e) => { setEditingPoiDescEn(e.target.value); setEditingPoiStatus(e.target.value); }} 
                                                                    placeholder="Threat assessment in English..."
                                                                    className="w-full h-14 bg-[#181818] border border-white/10 rounded-lg px-2 py-1 text-xs text-white outline-none resize-none"
                                                                />
                                                            </div>
                                                            <div className="text-left space-y-1">
                                                                <label className="text-[8px] text-white/40 block flex justify-between">
                                                                    <span>Status / Threat (German / Deutsch)</span>
                                                                    <span className="text-[8px] text-yellow-400 font-bold bg-yellow-500/10 border border-yellow-500/30 px-1 rounded">DE</span>
                                                                </label>
                                                                <textarea 
                                                                    value={editingPoiDescDe} 
                                                                    onChange={(e) => setEditingPoiDescDe(e.target.value)} 
                                                                    placeholder="Bedrohungslage auf Deutsch..."
                                                                    className="w-full h-14 bg-[#181818] border border-white/10 rounded-lg px-2 py-1 text-xs text-white outline-none resize-none"
                                                                />
                                                            </div>
                                                        </div>
                                                        <div className="flex justify-end gap-1.5 pt-1 border-t border-white/5">
                                                            <button 
                                                                onClick={() => {
                                                                    const updatedMap = { ...map };
                                                                    const finalDesc = editingPoiDescEn || editingPoiStatus || editingPoiDescDe || 'No threat assessment recorded.';
                                                                    const finalFloor = editingPoiFloor !== null ? editingPoiFloor : (p.floor ?? p.floorId ?? 0);
                                                                    updatedMap.poi.suspects = (updatedMap.poi.suspects || []).map(item => {
                                                                        const itemKey = item.id || item.name;
                                                                        if (itemKey === pKey) return { 
                                                                            ...item, 
                                                                            name: editingPoiName, 
                                                                            status: finalDesc,
                                                                            status_en: editingPoiDescEn || editingPoiStatus,
                                                                            status_de: editingPoiDescDe,
                                                                            desc: finalDesc,
                                                                            desc_en: editingPoiDescEn || editingPoiStatus,
                                                                            desc_de: editingPoiDescDe,
                                                                            floor: finalFloor,
                                                                            floorId: finalFloor,
                                                                            floorName: blueprints[finalFloor]?.name || `Floor ${finalFloor + 1}`,
                                                                            sex: editingPoiSex,
                                                                            gender: editingPoiSex,
                                                                            dob: editingPoiDob,
                                                                            image: editingPoiImage,
                                                                            height: editingPoiHeight,
                                                                            weight: editingPoiWeight,
                                                                            build: editingPoiBuild
                                                                        };
                                                                        return item;
                                                                    });
                                                                    if (onUpdateMap) onUpdateMap(updatedMap);
                                                                    setEditingPoiType(null);
                                                                    setEditingPoiId(null);
                                                                    setEditingPoiFloor(null);
                                                                }} 
                                                                className="px-2 py-0.5 bg-green-600 hover:bg-green-500 rounded text-[9px] text-white font-bold"
                                                            >
                                                                Save
                                                            </button>
                                                            <button 
                                                                onClick={() => {
                                                                    setEditingPoiType(null);
                                                                    setEditingPoiId(null);
                                                                    setEditingPoiFloor(null);
                                                                }} 
                                                                className="px-2 py-0.5 bg-white/10 hover:bg-white/20 rounded text-[9px] text-white"
                                                            >
                                                                Cancel
                                                            </button>
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <div key={pKey} className="flex justify-between items-center bg-[#151515] p-2 rounded-xl border border-white/5 col-span-1">
                                                        <div className="flex flex-col text-left truncate pr-2">
                                                            <span className="text-xs font-black text-red-500 truncate max-w-[130px] flex items-center gap-1">
                                                                <span>Susp: {p.name}</span>
                                                                <span className="text-[8px] font-mono text-blue-300 bg-blue-500/10 border border-blue-500/20 px-1 rounded font-normal">
                                                                    {p.floorName || (p.floor !== undefined ? `F${p.floor + 1}` : 'L1')}
                                                                </span>
                                                            </span>
                                                            {(p.status || p.desc || p.desc_en || p.desc_de) && <span className="text-[9px] text-white/45 truncate max-w-[130px] leading-tight">{getLocalizedPoiDesc(p, language)}</span>}
                                                        </div>
                                                        <div className="flex gap-1 shrink-0">
                                                            <button 
                                                                onClick={() => {
                                                                    setEditingPoiType('suspect');
                                                                    setEditingPoiId(pKey);
                                                                    setEditingPoiFloor(p.floor ?? p.floorId ?? 0);
                                                                    setEditingPoiName(p.name);
                                                                    setEditingPoiStatus(p.status || p.desc || '');
                                                                    setEditingPoiDescEn(p.desc_en || p.status_en || p.desc || p.status || '');
                                                                    setEditingPoiDescDe(p.desc_de || p.status_de || '');
                                                                    setEditingPoiSex(p.sex || p.gender || 'Male');
                                                                    setEditingPoiDob(p.dob || 'N/A');
                                                                    setEditingPoiImage(p.image || '');
                                                                    setEditingPoiHeight(p.height || '180 cm');
                                                                    setEditingPoiWeight(p.weight || '80 kg');
                                                                    setEditingPoiBuild(p.build || 'Normal');
                                                                }}
                                                                className="text-indigo-400 hover:text-indigo-300 p-1 bg-indigo-950/20 rounded hover:bg-indigo-900/30 transition-colors"
                                                                title="Edit"
                                                            >
                                                                <Edit2 size={12} />
                                                            </button>
                                                            <button 
                                                                onClick={() => {
                                                                    const updatedMap = { ...map };
                                                                    updatedMap.poi.suspects = (updatedMap.poi.suspects || []).filter(item => p.id ? item.id !== p.id : item.name !== p.name);
                                                                    if (onUpdateMap) onUpdateMap(updatedMap);
                                                                }}
                                                                className="text-red-500 hover:text-red-400 p-1 bg-red-950/20 rounded hover:bg-red-900/30 transition-colors"
                                                                title="Delete"
                                                            >
                                                                <X size={12} />
                                                            </button>
                                                        </div>
                                                    </div>
                                                )
                                            );
                                        })}
                                    </div>
                                )}
                            </div>

                            {/* Screenshots Deletion List */}
                            <div className="space-y-2 col-span-1 md:col-span-2 border-t border-white/5 pt-2">
                                <span className="text-[9px] font-bold text-white/40 block border-b border-white/5 pb-1 uppercase tracking-wider">Intel Footage (Bilder-Galerie)</span>
                                {(!map?.screenshots || map.screenshots.length === 0) ? (
                                    <p className="text-[10px] font-mono text-white/20">No screenshots recorded.</p>
                                ) : (
                                    <div className="grid grid-cols-2 gap-2">
                                        {map.screenshots.map((url: string, idx: number) => (
                                            <div key={`screenshot-${idx}-${(url || '').slice(-15)}`} className="flex justify-between items-center bg-[#151515] p-2 rounded-xl border border-white/5">
                                                <span className="text-[10px] font-mono text-white/60 truncate max-w-[150px]">{url}</span>
                                                <button 
                                                    onClick={() => {
                                                        const updatedMap = { ...map };
                                                        updatedMap.screenshots = updatedMap.screenshots.filter((_, i) => i !== idx);
                                                        if (onUpdateMap) onUpdateMap(updatedMap);
                                                    }}
                                                    className="text-red-500 hover:text-red-400 p-1 bg-red-950/20 rounded hover:bg-red-900/30 transition-colors"
                                                >
                                                    <X size={12} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Core Objectives Deletion List */}
                            <div className="space-y-2 col-span-1 md:col-span-2 border-t border-white/5 pt-2">
                                <span className="text-[9px] font-bold text-white/40 block border-b border-white/5 pb-1 uppercase tracking-wider">Mission Goals & Objectives</span>
                                {(!map?.objectives || map.objectives.length === 0) ? (
                                    <p className="text-[10px] font-mono text-white/20">No mission objectives recorded.</p>
                                ) : (
                                    <div className="space-y-1.5">
                                        {map.objectives.map((obj: string, idx: number) => (
                                            <div key={`mission-goal-${idx}-${(obj || '').slice(0, 15)}`} className="flex justify-between items-center bg-[#151515] p-2 rounded-xl border border-white/5">
                                                <span className="text-xs text-white/80">{obj}</span>
                                                <button 
                                                    onClick={() => {
                                                        const updatedMap = { ...map };
                                                        updatedMap.objectives = updatedMap.objectives.filter((_, i) => i !== idx);
                                                        if (onUpdateMap) onUpdateMap(updatedMap);
                                                    }}
                                                    className="text-red-500 hover:text-red-400 p-1 bg-red-950/20 rounded hover:bg-red-900/30 transition-colors ml-4"
                                                >
                                                    <X size={12} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Custom Dialog Modal */}
            {customModal.isOpen && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-[9999] flex items-center justify-center p-4" onClick={(e) => e.stopPropagation()}>
                    <div className="w-full max-w-md bg-[#0d0d0d] border border-white/10 rounded-2xl shadow-2xl overflow-hidden animate-slideIn">
                        <div className="p-5 border-b border-white/10 bg-black/40 flex items-center justify-between">
                            <h3 className="text-xs font-black uppercase text-white tracking-widest flex items-center gap-2">
                                <Settings size={16} className="text-red-500 animate-pulse" />
                                {customModal.title}
                            </h3>
                            <button 
                                onClick={() => setCustomModal(prev => ({ ...prev, isOpen: false }))} 
                                className="text-white/40 hover:text-white p-1 hover:bg-white/5 rounded-full transition-all"
                            >
                                <X size={16} />
                            </button>
                        </div>
                        <div className="p-6 space-y-4">
                            <p className="text-xs text-white/75 leading-relaxed">{customModal.message}</p>
                            
                            {(customModal.type === 'add_floor' || customModal.type === 'rename_floor') && (
                                <input
                                    type="text"
                                    value={customModal.inputValue || ''}
                                    placeholder="Floor designation / name..."
                                    className="w-full bg-black border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-red-500"
                                    onChange={(e) => setCustomModal(prev => ({ ...prev, inputValue: e.target.value }))}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') handleCustomModalConfirm();
                                        if (e.key === 'Escape') setCustomModal(prev => ({ ...prev, isOpen: false }));
                                    }}
                                    autoFocus
                                />
                            )}
                        </div>
                        <div className="p-5 border-t border-white/5 bg-black/20 flex justify-end gap-3">
                            <button
                                onClick={() => setCustomModal(prev => ({ ...prev, isOpen: false }))}
                                className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-[10px] font-black uppercase text-white/80 hover:text-white transition-all"
                            >
                                Cancel
                            </button>
                            {customModal.type !== 'alert' && (
                                <button
                                    onClick={handleCustomModalConfirm}
                                    className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white rounded-xl text-[10px] font-black uppercase tracking-wider transition-all shadow-[0_0_15px_rgba(220,38,38,0.4)]"
                                >
                                    Confirm
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Share Squad Link Modal Dialog */}
            {shareModalOpen && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-[9999] flex items-center justify-center p-4" onClick={() => setShareModalOpen(false)}>
                    <div className="w-full max-w-lg bg-[#0d0d0d] border border-blue-500/40 rounded-2xl shadow-2xl overflow-hidden text-left font-sans animate-slideIn" onClick={(e) => e.stopPropagation()}>
                        <div className="p-5 border-b border-white/10 bg-blue-950/20 flex items-center justify-between">
                            <div className="flex items-center gap-2.5">
                                <Share2 size={18} className="text-blue-400" />
                                <div>
                                    <h3 className="text-xs font-black uppercase text-white tracking-widest">Share Tactical Blueprint</h3>
                                    <p className="text-[10px] text-white/50 font-mono">{map?.name} · {blueprints[activeFloor]?.name || `Floor ${activeFloor + 1}`} · {activePlan}</p>
                                </div>
                            </div>
                            <button onClick={() => setShareModalOpen(false)} className="text-white/40 hover:text-white p-1 rounded-full"><X size={16} /></button>
                        </div>
                        <div className="p-6 space-y-4">
                            <div className="p-3.5 bg-blue-500/10 border border-blue-500/25 rounded-xl flex items-center gap-2.5 text-blue-300 text-xs">
                                <CheckCircle size={18} className="text-green-400 shrink-0" />
                                <span>{window.location.protocol === 'file:'
                                    ? say('Dieser Link zeigt auf eine Datei auf deinem Computer. Andere können ihn erst öffnen, wenn die Site online ist.', 'This link points to a file on your computer. Others can open it once the site is online.')
                                    : say('Link kopiert. Er öffnet diese Map mit Etage, Plan, Eingang und deinen eingezeichneten Punkten.', 'Link copied. It opens this map with floor, plan, entry point and the points you drew.')}</span>
                            </div>
                            
                            <div className="space-y-1.5">
                                <label className="text-[9px] font-mono uppercase text-white/40 block">Shareable Squad URL</label>
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        readOnly
                                        value={generatedShareUrl}
                                        className="flex-1 bg-black/80 border border-white/15 rounded-xl px-3 py-2 text-xs text-white font-mono outline-none select-all focus:border-blue-500"
                                        onClick={(e) => (e.target as HTMLInputElement).select()}
                                    />
                                    <button
                                        onClick={() => {
                                            if (navigator.clipboard && navigator.clipboard.writeText) {
                                                navigator.clipboard.writeText(generatedShareUrl);
                                            }
                                            setCopiedSuccess(true);
                                            setTimeout(() => setCopiedSuccess(false), 2500);
                                        }}
                                        className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center gap-1.5 shrink-0 ${
                                            copiedSuccess 
                                                ? 'bg-green-600 text-white shadow-[0_0_15px_rgba(34,197,94,0.4)]' 
                                                : 'bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]'
                                        }`}
                                    >
                                        {copiedSuccess ? <Check size={14} /> : <Copy size={14} />}
                                        <span>{copiedSuccess ? 'Copied!' : 'Copy'}</span>
                                    </button>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-2 pt-2 text-[10px] font-mono text-white/60 bg-white/[0.02] p-3 rounded-xl border border-white/5">
                                <div><span className="text-white/30">MAP:</span> <strong className="text-white">{map?.name}</strong></div>
                                <div><span className="text-white/30">FLOOR:</span> <strong className="text-white">{blueprints[activeFloor]?.name || `Floor ${activeFloor + 1}`}</strong></div>
                                <div><span className="text-white/30">PLAN:</span> <strong className="text-white">{activePlan}</strong></div>
                                <div><span className="text-white/30">TEAM:</span> <strong className="text-white uppercase">{activeTeam}</strong></div>
                            </div>
                        </div>
                        <div className="p-4 border-t border-white/5 bg-black/30 flex justify-end">
                            <button
                                onClick={() => setShareModalOpen(false)}
                                className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold uppercase transition-all"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
