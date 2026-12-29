import { appStorage } from '../../lib/appStorage';
import { Img } from '../../components/Img';
import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
    MapPin, Search, ChevronUp, ChevronDown, Circle, Edit2, Crosshair, Flag, X, Check,
    ZoomIn, ZoomOut, Keyboard, Maximize, Minimize, Hand, Target, Skull, Shield, CheckCircle, Undo, Redo, Users, Trash2, Plus, Settings,
    Flame, LogIn, Eye, HeartPulse, Wind, ShieldAlert,
    Bomb, Lock, Unlock, HelpCircle, AlertTriangle, Radio, Activity, Compass, Footprints,
    Sparkles, List, EyeOff, Maximize2, Minimize2, Layers, User,
    Share2, Save, Copy, ArrowUp, ArrowDown, ArrowUpDown, KeyRound, Monitor, Phone, DoorOpen, Cctv, Lightbulb, Volume2
} from 'lucide-react';
import { type Squad, getUserSquads, saveSquadRoute, getSquadRoutes, squadIdentity, proposeRevision, answerRevision, deleteSquadRoute } from '../../lib/squadDb';
import { notifySquadsChanged, say } from '../../lib/squadCloud';
import { useSquads } from '../../lib/useSquads';
import { useMapView } from '../../lib/useMapView';
import { arrangePlans, forgetPosition, getPlanKey, getPlanView, getShownPosition, joinBluePlans, moveOldDrawings, placeOnPlan, type PlanView } from '../../lib/planLayout';
import { getPlacePosition, getPlaces, PLACE_NAMES, type Place, type PlaceKind } from '../../lib/markerPositions';
import { encodePlan, isEmptyPlan, isSamePlan, isTeam, presentOf, TEAMS, type Markers, type Team } from '../../lib/plan';
import { getFloorLabel, getFloorOrder, hasFixedFloorOrder, renameFloor } from '../../lib/floorNames';
import { PlanCrop, StairsWindow, type StairsExit } from '../../components/StairsWindow';
import { SlidingHighlight } from '../../components/SlidingHighlight';
import { getSecretHint, getSecrets, SECRET_KINDS, type SecretKind } from '../../lib/pubgSecrets';
import { PlannerShortcuts, redoKeys, undoKeys } from '../../components/PlannerShortcuts';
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

const PLACE_ICONS: Record<PlaceKind, typeof ArrowUp> = {
    up: ArrowUp, down: ArrowDown, upDown: ArrowUpDown, keyCard: KeyRound, password: Lock, pc: Monitor, phone: Phone,
    entrance: DoorOpen, camera: Cctv, light: Lightbulb, hidden: Eye, door: DoorOpen, charge: Bomb, speaker: Volume2
};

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

const LEADER_COLOR = '#06b6d4';
/** One color per player, none of them close to the team colors blue, red and gold. */
const OVERLAY_COLORS = ['#22c55e', '#a78bfa', '#f472b6', '#a3e635', '#fb923c'];
const TEAM_COLORS: Record<Team, string> = { blue: '#3b82f6', red: '#ef4444', gold: '#facc15' };
const TEAM_NAMES: Record<Team, string> = { blue: 'Blue', red: 'Red', gold: 'Gold' };
const TEAM_BUTTONS: Record<Team, string> = { blue: 'bg-blue-600', red: 'bg-red-600', gold: 'bg-yellow-400' };
const TEAM_TEXT: Record<Team, string> = { blue: 'text-white', red: 'text-white', gold: 'text-black' };
/** Every symbol keeps its own color for every team. Only the waypoint shows the color of the team, it belongs to the route. */
const PLANNER_TOOLS = [
    { key: 'V', id: 'pan', icon: Hand, color: '#ffffff', label: 'Pan' },
    { key: '1', id: 'move', icon: MapPin, color: '', label: 'Set Waypoint' },
    { key: '2', id: 'breach', icon: Target, color: '#ef4444', label: 'Breach / Entry' },
    { key: '3', id: 'hold', icon: Shield, color: '#60a5fa', label: 'Secure / Hold' },
    { key: '4', id: 'suspect', icon: Skull, color: '#f97316', label: 'Hostile Contact' },
    { key: '5', id: 'flashbang', icon: Flame, color: '#fde047', label: 'Flashbang Deployed' },
    { key: '6', id: 'door', icon: LogIn, color: '#c084fc', label: 'Breach / Clear Door' },
    { key: '7', id: 'sniper', icon: Eye, color: '#22d3ee', label: 'Sniper Overwatch' },
    { key: '8', id: 'heal', icon: HeartPulse, color: '#f472b6', label: 'Medic / First Aid' },
    { key: '9', id: 'smoke', icon: Wind, color: '#d4d4d4', label: 'Smoke Deployed' },
    { key: '0', id: 'shield_riot', icon: ShieldAlert, color: '#34d399', label: 'Riot Shield Cover' }
];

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
                        return arrangePlans(map);
                    }
                    return arrangePlans({
                        ...map,
                        ...parsed,
                        blueprints: Array.isArray(parsed.blueprints) && parsed.blueprints.length > 0 ? parsed.blueprints : (map.blueprints || [{ name: 'Ground Floor', url: map.image || '' }]),
                        entryPoints: Array.isArray(parsed.entryPoints) ? parsed.entryPoints : (map.entryPoints || []),
                        mapObjectivesDetails: Array.isArray(parsed.mapObjectivesDetails) ? parsed.mapObjectivesDetails : (map.mapObjectivesDetails || []),
                        poi: parsed.poi || map.poi || { civilians: [], suspects: [] }
                    });
                }
            }
        } catch (_) {}
        return arrangePlans(map);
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
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [showAdminConsole, setShowAdminConsole] = useState(false);
    const [activePlan, setActivePlan] = useState('Plan A');
    const [blueprintInvert, setBlueprintInvert] = useState<boolean | null>(null);
    const [activeTeam, setActiveTeam] = useState<Team>('gold');
    const [arePlansHidden, setArePlansHidden] = useState(false);
    const [isShortcutsOpen, setIsShortcutsOpen] = useState(false);
    const plannerOpenedAtRef = useRef(0);
    const [activeTool, setActiveTool] = useState('pan'); // 'pan' | 'move' | 'breach' | 'hold' | 'suspect'
    // Markers would give away where everything is, so they start hidden. Editing needs them.
    const [showObjectives, setShowObjectives] = useState(false);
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
        if (isTeam(initialTeam)) {
            setActiveTeam(initialTeam);
        }
        if (initialEntryPointId) {
            setSelectedEntryPointId(initialEntryPointId);
        }
    }, [initialFloor, initialPlan, initialTeam, initialEntryPointId]);

    const planViewRef = useRef<PlanView | null>(null);
    const placeAt = (item: any, x: number, y: number) => planViewRef.current ? placeOnPlan(item, planViewRef.current, x, y) : { x, y };
    /** New objects start in the middle, also on a drawing where positions of other plans mean nothing. */
    const startPosition = () => ({ x: 50, y: 50, ...(planViewRef.current?.hasPositions === false && placeAt({}, 50, 50)) });

    // High performance local drag state for superadmin object drag-and-drop
    const [activeDragItem, setActiveDragItem] = useState<{
        id: string;
        itemType: 'entryPoint' | 'objective' | 'poi';
        poiType?: 'civilian' | 'suspect';
        name?: string;
        x: number;
        y: number;
        startX: number;
        startY: number;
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
    useEffect(() => {
        setShowFloorObjects(isSuperadmin);
        setShowObjectives(isSuperadmin);
    }, [map?.id, isSuperadmin]);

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
            let newX = Math.round(((e.clientX - rect.left) / rect.width) * 1000) / 10;
            let newY = Math.round(((e.clientY - rect.top) / rect.height) * 1000) / 10;
            newX = Math.max(0, Math.min(100, newX));
            newY = Math.max(0, Math.min(100, newY));
            if (!current.hasMoved && Math.hypot(e.clientX - current.startX, e.clientY - current.startY) < 4) return;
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
                            (it.id === current.id || it.name === current.name || (!it.id && current.id === `ep_${itIdx}`)) ? { ...it, id: it.id || current.id, ...placeAt(it, finalX, finalY) } : it
                        );
                    } else if (current.itemType === 'poi') {
                        const targetList = current.poiType === 'suspect' ? 'suspects' : 'civilians';
                        if (!updatedMap.poi) updatedMap.poi = { civilians: [], suspects: [] };
                        updatedMap.poi[targetList] = (updatedMap.poi[targetList] || []).map((it: any, itIdx: number) => {
                            const isMatch = it.id === current.id || it.name === current.name || (!it.id && current.id === `${current.poiType === 'suspect' ? 'sus' : 'civ'}_${itIdx}`);
                            return isMatch ? { ...it, id: it.id || current.id, ...placeAt(it, finalX, finalY) } : it;
                        });
                    } else {
                        updatedMap.mapObjectivesDetails = (updatedMap.mapObjectivesDetails || []).map((it: any, itIdx: number) => {
                            const isMatch = it.id === current.id || it.name === current.name || (!it.id && current.id === `obj_${itIdx}`);
                            return isMatch ? { ...it, id: it.id || current.id, ...placeAt(it, finalX, finalY) } : it;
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
    const [showFloorObjects, setShowFloorObjects] = useState<boolean>(false);
    /** Hidden places on PUBG maps. Nothing is shown until the player asks for it. */
    const [shownSecrets, setShownSecrets] = useState<SecretKind[]>([]);
    const secrets = getSecrets(map?.id);
    const secretKinds = (Object.keys(SECRET_KINDS) as SecretKind[]).filter(kind => secrets.some(secret => secret.kind === kind));
    const secretHint = getSecretHint(map?.id);
    useEffect(() => setShownSecrets([]), [map?.id]);
    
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
    /** Stairs whose exits are shown in a window: while the mouse is on them, or to choose between several floors. */
    const [openStairs, setOpenStairs] = useState<{ id: string; isChoice: boolean } | null>(null);
    /** Stairs one just came out of. */
    const [arrival, setArrival] = useState<{ mapId: string; floor: number; plan: string; ids: string[]; fromFloor: number } | null>(null);
    const mapView = useMapView(mapContainerRef, previewContainerRef, isFullscreen);
    // Mouse button or fingers that are down on the map right now, by pointer id.
    const pointersRef = useRef(new Map<number, { x: number; y: number }>());
    const downPointRef = useRef({ x: 0, y: 0 });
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
                updated[index] = renameFloor(map, updated[index], val);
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
            saveUserPreferences({ activeFloor, activePlan, selectedEntryPointId });
            const prefs = { activeFloor, activePlan, selectedEntryPointId };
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
        // The floor where the team arrives.
        const startFloor = blueprints[entryPoints[0]?.floor ?? 0] ? entryPoints[0]?.floor ?? 0 : 0;
        if (typeof initialFloor === 'number' || initialPlan || initialEntryPointId) {
            return;
        }
        const key = getUserSavedStateKey();
        if (!key) return;
        // Every map starts with the entire team.
        setActiveTeam('gold');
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
                    setActiveFloor(startFloor);
                }
                if (prefs.activePlan !== undefined) {
                    setActivePlan(prefs.activePlan);
                } else {
                    setActivePlan('Plan A');
                }
            } catch (e) {
                console.error(e);
            }
        } else {
            // Default reset
            setSelectedEntryPointId(entryPoints[0]?.id || null);
            setActiveFloor(startFloor);
            setActivePlan('Plan A');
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
            const saved = JSON.parse(appStorage.getItem(`DRAFT_ROUTE_${map.id}`) || appStorage.getItem(`MAP_TACTICAL_DRAWINGS_${map.id}`) || '{}') || {};
            if (appStorage.getItem(`DRAFT_PLANS_${map.id}`) === '2') return saved;
            const moved = moveOldDrawings(map, saved);
            if (moved !== saved) appStorage.setItem(`DRAFT_ROUTE_${map.id}`, JSON.stringify(moved));
            appStorage.setItem(`DRAFT_PLANS_${map.id}`, '2');
            return moved;
        } catch (_) {
            return {};
        }
    };

    const joinBlue = (plan: Markers | null | undefined): Markers => joinBluePlans({ ...map, blueprints }, plan || {});

    const readOwnPlan = (squad: any): Markers => {
        if (!squad) return joinBlue(readDraft());
        const routes = getSquadRoutes(squad.id, map.id);
        return joinBlue(squad.leader === squadName ? routes.leaderMarkers : routes.proposals?.[squadName as string]);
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
        setMarkersData(JSON.parse(JSON.stringify(joinBlue(plan))));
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
        setMarkersData(joinBlue(sharedPlan));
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

    const currentFloorKey = `${getPlanKey(map, blueprints[activeFloor] || blueprints[0], activePlan)}_${activeFloor}`;

    const getFloorData = (data): Record<Team, { past: any[]; present: any[]; future: any[] }> => {
        const fd = data[currentFloorKey];
        return Object.fromEntries(TEAMS.map(team => [team, {
            past: fd?.[team]?.past || [],
            present: presentOf(fd, team),
            future: fd?.[team]?.future || []
        }])) as any;
    };

    const floorData = getFloorData(markersData);

    // Undo takes back the last step on this floor, whichever team it belonged to.
    const undoSteps = useRef<{ floor: string; team: Team }[]>([]);
    const redoSteps = useRef<{ floor: string; team: Team }[]>([]);
    const nextTeam = (steps: { floor: string; team: Team }[], list: 'past' | 'future'): Team | undefined =>
        [...steps].reverse().find(step => step.floor === currentFloorKey && floorData[step.team][list].length > 0)?.team
        || [activeTeam, ...TEAMS].find(team => floorData[team][list].length > 0);
    const undoTeam = nextTeam(undoSteps.current, 'past');
    const redoTeam = nextTeam(redoSteps.current, 'future');
    const canUndo = Boolean(undoTeam);
    const canRedo = Boolean(redoTeam);

    /** Moves the last step of a team on this floor from one list to the other. */
    const moveStep = (from: typeof undoSteps, to: typeof undoSteps, team: Team) => {
        const index = from.current.findLastIndex(step => step.floor === currentFloorKey && step.team === team);
        if (index >= 0) from.current.splice(index, 1);
        to.current.push({ floor: currentFloorKey, team });
    };

    const updateTeam = (team: Team, change: (td: { past: any[]; present: any[]; future: any[] }) => typeof td) =>
        setMarkersData(prev => {
            const fd = getFloorData(prev);
            return { ...prev, [currentFloorKey]: { ...fd, [team]: change(fd[team]) } };
        });

    const editTeam = (team: Team, change: (present: any[]) => any[]) => {
        undoSteps.current.push({ floor: currentFloorKey, team });
        redoSteps.current = redoSteps.current.filter(step => step.floor !== currentFloorKey);
        updateTeam(team, td => ({ past: [...td.past, td.present], present: change(td.present), future: [] }));
    };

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

    const handlePointerDown = (e: React.PointerEvent) => {
        if (draggedElement) return;
        const pointers = pointersRef.current;
        if (pointers.size === 0) hasMovedRef.current = false;

        const isMouseOnTool = e.pointerType === 'mouse' && isFullscreen && activeTool !== 'pan' && e.button === 0;
        if (isMouseOnTool) return;
        pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        downPointRef.current = { x: e.clientX, y: e.clientY };
        if (pointers.size > 1) hasMovedRef.current = true;
    };

    const handlePointerMove = (e: React.PointerEvent) => {
        const pointers = pointersRef.current;
        const last = pointers.get(e.pointerId);
        if (!last || draggedElement) return;

        if (!hasMovedRef.current) {
            // A trembling click is still a click.
            if (Math.hypot(e.clientX - downPointRef.current.x, e.clientY - downPointRef.current.y) < 5) return;
            hasMovedRef.current = true;
        }
        if (!isPanning) {
            setIsPanning(true);
            try {
                e.currentTarget.setPointerCapture(e.pointerId);
            } catch(_) {}
        }

        const before = [...pointers.values()];
        pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        const after = [...pointers.values()];
        if (after.length === 1) {
            mapView.panBy(e.clientX - last.x, e.clientY - last.y);
            return;
        }
        const middle = ([a, b]: typeof after) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
        const spread = ([a, b]: typeof after) => Math.max(1, Math.hypot(a.x - b.x, a.y - b.y));
        mapView.panBy(middle(after).x - middle(before).x, middle(after).y - middle(before).y);
        mapView.zoomBy(spread(after) / spread(before), middle(after).x, middle(after).y);
    };

    const handlePointerUp = (e: React.PointerEvent) => {
        pointersRef.current.delete(e.pointerId);
        if (pointersRef.current.size === 0) setIsPanning(false);
    };

    const handleDoubleClick = (e: any) => {
        e.preventDefault();
        mapView.reset();
    };

    /** A plain click on the map of the page opens the planner. Markers, stairs and buttons keep their own click. */
    const openPlannerFromMap = (e: React.MouseEvent<HTMLElement>) => {
        if (isPanning || hasMovedRef.current || justFinishedDragRef.current || draggedElement || selectedElementForPlacement) return;
        const own = (e.target as HTMLElement).closest('button, a, input, label, .pointer-events-auto, [data-map-popup]');
        if (own && e.currentTarget.contains(own)) return;
        plannerOpenedAtRef.current = Date.now();
        setIsFullscreen(true);
    };

    const handleMapClick = (e) => {
        // The second half of a double click on the page must not place a marker in the planner.
        if (Date.now() - plannerOpenedAtRef.current < 500) return;
        if (isPanning || hasMovedRef.current || justFinishedDragRef.current || e.button === 2) return;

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
                    return isMatch ? { ...ep, id: ep.id || selectedElementForPlacement.id, ...placeAt(ep, x, y), floor: activeFloor } : ep;
                });
            } else if (selectedElementForPlacement.type === 'poi') {
                const targetList = selectedElementForPlacement.poiType === 'suspect' ? 'suspects' : 'civilians';
                if (!updatedMap.poi) updatedMap.poi = { civilians: [], suspects: [] };
                updatedMap.poi[targetList] = (updatedMap.poi[targetList] || []).map((p: any, itIdx: number) => {
                    const isMatch = p.id === selectedElementForPlacement.id || p.name === selectedElementForPlacement.name || (!p.id && selectedElementForPlacement.id === `${selectedElementForPlacement.poiType === 'suspect' ? 'sus' : 'civ'}_${itIdx}`);
                    return isMatch ? { ...p, id: p.id || selectedElementForPlacement.id, ...placeAt(p, x, y), floor: activeFloor } : p;
                });
            } else {
                updatedMap.mapObjectivesDetails = (updatedMap.mapObjectivesDetails || []).map((o: any, itIdx: number) => {
                    const isMatch = o.id === selectedElementForPlacement.id || o.name === selectedElementForPlacement.name || (!o.id && selectedElementForPlacement.id === `obj_${itIdx}`);
                    return isMatch ? { ...o, id: o.id || selectedElementForPlacement.id, ...placeAt(o, x, y), floor: activeFloor } : o;
                });
            }
            if (onUpdateMap) onUpdateMap(updatedMap);
            setSelectedElementForPlacement(null);
            return;
        }

        if (!isFullscreen || activeTool === 'pan') return;

        const newMarker = { id: Date.now(), ...(planViewRef.current?.toShared(x, y) || { x, y }), type: activeTool };
        editTeam(activeTeam, present => [...present, newMarker]);
    };

    const handleMarkerDoubleClick = (e, mId, team: Team) => {
        e.stopPropagation();
        editTeam(team, present => present.filter(m => m.id !== mId));
    };

    const undo = () => {
        if (!undoTeam) return;
        moveStep(undoSteps, redoSteps, undoTeam);
        updateTeam(undoTeam, td => td.past.length === 0 ? td : {
            past: td.past.slice(0, -1),
            present: td.past[td.past.length - 1],
            future: [td.present, ...td.future]
        });
    };

    const redo = () => {
        if (!redoTeam) return;
        moveStep(redoSteps, undoSteps, redoTeam);
        updateTeam(redoTeam, td => td.future.length === 0 ? td : {
            past: [...td.past, td.present],
            present: td.future[0],
            future: td.future.slice(1)
        });
    };

    const clearMarkers = () => {
        if (floorData[activeTeam].present.length > 0) editTeam(activeTeam, () => []);
    };

    const chooseTeam = (team: Team) => {
        setActiveTeam(team);
    };

    // --- KEYBOARD SHORTCUTS OF THE PLANNER ---
    const canDraw = !(isSuperadmin && isTacticalStopped);
    const handlePlannerKey = (e: KeyboardEvent) => {
        const target = e.target as HTMLElement;
        const isTyping = target.isContentEditable || Boolean(target.closest?.('textarea, select, input:not([type=checkbox]):not([type=radio]):not([type=button])'));
        if (e.defaultPrevented || isTyping || isEntryPointModalOpen || shareModalOpen || customModal.isOpen || document.querySelector('[role="dialog"], [role="alertdialog"]')) return;
        const key = e.key.toLowerCase();

        if (e.ctrlKey || e.metaKey) {
            if (e.altKey || !canDraw) return;
            if (key === 'z' && !e.shiftKey) undo();
            else if (key === 'z' || (key === 'y' && !e.shiftKey)) redo();
            else return;
            e.preventDefault();
            return;
        }
        if (e.altKey) return;

        const plans = getMapPlans(map);
        const step = (length: number, now: number, by: number) => (now + by + length) % length;
        const showPlan = (by: number) => {
            const plan = plans[step(plans.length, Math.max(0, plans.indexOf(activePlan)), by)];
            setActivePlan(plan);
            saveUserPreferences({ activePlan: plan });
        };
        const showFloor = (by: number) => {
            if (blueprints.length > 1) handleFloorChange(floorOrder[step(blueprints.length, floorOrder.indexOf(activeFloor), by)]);
        };
        const tool = canDraw && !e.repeat && PLANNER_TOOLS.find(entry => entry.key.toLowerCase() === key);
        const actions: Record<string, () => void> = {
            arrowup: () => showFloor(1),
            arrowdown: () => showFloor(-1),
            arrowleft: () => showPlan(-1),
            arrowright: () => showPlan(1),
            '+': () => mapView.zoomBy(1.4),
            '=': () => mapView.zoomBy(1.4),
            '-': () => mapView.zoomBy(1 / 1.4),
            f: () => mapView.reset(),
            h: () => setArePlansHidden(isHidden => !isHidden),
            '?': () => setIsShortcutsOpen(isOpen => !isOpen),
            escape: () => {
                if (isShortcutsOpen) setIsShortcutsOpen(false);
                else if (activeTool !== 'pan') setActiveTool('pan');
                else setIsFullscreen(false);
            },
            ...(canDraw && { b: () => chooseTeam('blue'), r: () => chooseTeam('red'), g: () => chooseTeam('gold') }),
        };
        if (tool) setActiveTool(tool.id);
        else if (Object.hasOwn(actions, key)) actions[key]();
        else return;
        e.preventDefault();
    };
    const plannerKeyRef = useRef(handlePlannerKey);
    plannerKeyRef.current = handlePlannerKey;
    useEffect(() => {
        if (!isFullscreen) return;
        const onKey = (e: KeyboardEvent) => plannerKeyRef.current(e);
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [isFullscreen]);

    const handleShowObjective = (obj) => {
        if (activeFloor !== obj.floor) setActiveFloor(obj.floor);
        setActiveObjHighlight(obj.id);
        setTimeout(() => setActiveObjHighlight(null), 3000);
    };

    const getTeamHex = (team: Team) => TEAM_COLORS[team];

    const renderMarkerIcon = (type, team: Team) => {
        const tool = PLANNER_TOOLS.find(entry => entry.id === type && type !== 'move');
        if (!tool) return <MapPin size={24} className="drop-shadow-md" style={{ color: getTeamHex(team) }} />;
        return <tool.icon size={15} strokeWidth={2.5} style={{ color: tool.color }} />;
    };

    // --- VECTOR DRAWINGS (WITH STROKE PROTECTION & MULTI-USER MARKERS) ---
    /** Drawings are kept once for both Blue plans, so Blue2 needs them in its own scale. */
    const toShownMarker = (m: any) => ({ ...m, ...planViewRef.current?.fromShared(m.x, m.y) });

    const renderTeamLines = (team: Team, markers, customColorHex?: string, opName?: string) => {
        let lastNode = null;
        return markers.map(toShownMarker).map((m, i) => {
            if (m.type === 'suspect') { lastNode = null; return null; }

            const current = m;
            const prev = lastNode;
            lastNode = current;

            if (!prev) return null;
            const ends = { x1: `${prev.x}%`, y1: `${prev.y}%`, x2: `${current.x}%`, y2: `${current.y}%`, vectorEffect: 'non-scaling-stroke' };
            return (
                <g key={`line-${opName || 'self'}-${team}-${i}`} style={{ filter: customColorHex ? undefined : 'drop-shadow(0px 2px 4px rgba(0,0,0,0.8))' }}>
                    {/* Lines of other players are thin, so that the drawing below stays readable. */}
                    {customColorHex && <line {...ends} stroke="#000" strokeWidth={4} strokeOpacity={0.45} strokeLinecap="round" />}
                    <line {...ends} stroke={getTeamHex(team)} strokeWidth={customColorHex ? 2 : 3} strokeDasharray={customColorHex ? undefined : '6,6'} />
                </g>
            );
        });
    };

    const hasDraggedMarkerRef = useRef(false);
    const renderMarkersForTeam = (team: Team, markers, customColorHex?: string, isInteractive = true, opName?: string, author?: string) => {
        // The name stands once per route, at its start.
        const labelIndex = Math.max(0, markers.findIndex(m => m.type !== 'suspect'));
        return markers.map(toShownMarker).map((m, mIdx) => {
            const isPin = m.type === 'move' && !author;
            return (
                <div
                    key={`marker-${opName || 'self'}-${team}-${m.id ?? mIdx}-${mIdx}`}
                    onDoubleClick={isInteractive ? (e) => handleMarkerDoubleClick(e, m.id, team) : undefined}
                    onPointerDown={isInteractive ? (e) => {
                        e.stopPropagation();
                        try {
                            (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
                        } catch(_) {}
                        hasDraggedMarkerRef.current = false;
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

                        const isFirstMove = !hasDraggedMarkerRef.current;
                        if (isFirstMove && newX === m.x && newY === m.y) return;
                        hasDraggedMarkerRef.current = true;
                        const place = (present: any[]) => present.map(item => item.id === m.id ? { ...item, ...(planViewRef.current?.toShared(newX, newY) || { x: newX, y: newY }) } : item);
                        // The whole drag is one step for undo.
                        if (isFirstMove) editTeam(team, place);
                        else updateTeam(team, td => ({ ...td, present: place(td.present) }));
                    } : undefined}
                    onPointerUp={isInteractive ? (e) => {
                        e.stopPropagation();
                        try {
                            (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
                        } catch(_) {}
                        setDraggedElement(null);
                    } : undefined}
                    className={`absolute z-20 select-none ${isInteractive ? 'cursor-move pointer-events-auto' : 'pointer-events-none'}`}
                    style={{
                        left: `${m.x}%`,
                        top: `${m.y}%`,
                        transform: `translate(-50%, ${isPin ? '-100%' : '-50%'}) scale(var(--marker-scale, 1))`,
                        transformOrigin: isPin ? 'bottom center' : 'center center'
                    }}
                    title={author ? `${author}, Team ${TEAM_NAMES[team]}` : say('Doppelklick zum Entfernen, Ziehen zum Bewegen', 'Double-click to remove, drag to move')}
                >
                    {!author && (isPin
                        ? renderMarkerIcon(m.type, team)
                        : <div data-plan-marker={m.type} className="flex items-center justify-center w-6 h-6 rounded-full border-2 bg-zinc-950/90 shadow-md" style={{ borderColor: getTeamHex(team) }}>{renderMarkerIcon(m.type, team)}</div>)}
                    {author && (m.type === 'move'
                        ? <div data-plan-marker className="w-3 h-3 rounded-full border-2 shadow" style={{ backgroundColor: getTeamHex(team), borderColor: customColorHex }} />
                        : <div data-plan-marker className="p-[3px] rounded-full border bg-zinc-950/90 [&>svg]:w-3 [&>svg]:h-3" style={{ borderColor: customColorHex }}>{renderMarkerIcon(m.type, team)}</div>)}
                    {author && mIdx === labelIndex && (
                        <span className="absolute left-1/2 bottom-full mb-0.5 -translate-x-1/2 px-1 rounded text-[9px] leading-[14px] font-bold text-black whitespace-nowrap max-w-24 truncate" style={{ backgroundColor: customColorHex }}>{author}</span>
                    )}
                    {/* The ring stands for the player here, so a dot tells the team. */}
                    {author && m.type !== 'move' && <span className="absolute rounded-full border border-black -bottom-px -left-px w-2 h-2" style={{ backgroundColor: getTeamHex(team) }} />}
                </div>
            );
        });
    };

    const getPlanImage = (floor: any, planName: string): string => {
        let image = '';
        if (floor?.planUrls?.[planName]) {
            image = floor.planUrls[planName];
        } else if (planName === 'Plan A') {
            image = floor?.planAUrl || map?.planAImage || floor?.url || map?.image || '';
        } else if (planName === 'Plan B') {
            image = floor?.planBUrl || map?.planBImage || floor?.planAUrl || map?.planAImage || floor?.url || map?.image || '';
        } else if (planName === 'Plan Blue1' || planName === 'Plan Blue 1' || planName === 'Blue1' || planName === 'Blue 1') {
            image = floor?.planUrls?.['Plan Blue1'] 
                || floor?.planUrls?.['Blue1'] 
                || floor?.blue1Url 
                || map?.blue1Image 
                || map?.planBlue1Image 
                || (map?.id === 'ron_gas' ? 'https://images.steamusercontent.com/ugc/2523778827659601613/1C290698DF614012E3FCB7B8DDCB485652BE9376/' : '');
        } else if (planName === 'Plan Blue2' || planName === 'Plan Blue 2' || planName === 'Blue2' || planName === 'Blue 2') {
            image = floor?.planUrls?.['Plan Blue2'] 
                || floor?.planUrls?.['Blue2'] 
                || floor?.blue2Url 
                || map?.blue2Image 
                || map?.planBlue2Image 
                || floor?.planUrls?.['Plan Blue1'] 
                || map?.blue1Image 
                || (map?.id === 'ron_gas' ? 'https://images.steamusercontent.com/ugc/2523778827659601613/1C290698DF614012E3FCB7B8DDCB485652BE9376/' : '');
        } else {
            image = floor?.url || map?.image || '';
        }
        return image;
    };
    const floorMap = { id: map?.id, blueprints };
    const floorOrder = getFloorOrder(floorMap);
    const activeBlueprint = blueprints[activeFloor] || blueprints[0];
    const displayImage = getPlanImage(activeBlueprint, activePlan);

    const planView = getPlanView(map, activeBlueprint, activePlan, displayImage);
    planViewRef.current = planView;

    // --- STAIRS: a click leads to the floor where one comes out ---
    const places = getPlaces(map?.id).filter((place) => blueprints[place.floor]);
    const getFloorName = (floor: number) => getFloorLabel(floorMap, floor);
    const isArrivalShown = arrival && arrival.mapId === map?.id && arrival.floor === activeFloor && arrival.plan === activePlan;
    /** Exits of a staircase, one entry per floor. If the plan shown lacks the exit, Plan Blue1 shows it. */
    const getExits = (stairs: Place): StairsExit[] => {
        const byFloor = new Map<number, Place[]>();
        for (const id of stairs.exits || []) {
            const exit = places.find((place) => place.id === id);
            if (exit) byFloor.set(exit.floor, [...(byFloor.get(exit.floor) || []), exit]);
        }
        return [...byFloor].map(([floor, exits]) => {
            for (const plan of [activePlan, 'Plan Blue1']) {
                const image = getPlanImage(blueprints[floor], plan);
                const view = getPlanView(map, blueprints[floor], plan, image);
                const points = exits.map((exit) => getPlacePosition(exit, view));
                if (points.every((point) => point !== null)) return { floor, floorName: getFloorName(floor), plan, image, points: points as { x: number; y: number }[], ids: exits.map((exit) => exit.id as string) };
            }
            return null;
        }).filter((exit) => exit !== null);
    };
    /** Part of the floor plan with the entry point. If the plan shown lacks it, Plan Blue1 shows it. */
    const getEntryPointView = (ep: any) => {
        const floor = blueprints[ep?.floor ?? 0];
        if (!floor) return null;
        for (const plan of [activePlan, 'Plan Blue1']) {
            const image = getPlanImage(floor, plan);
            const point = image && getShownPosition(ep, getPlanView(map, floor, plan, image));
            if (point) return { image, points: [point] };
        }
        return null;
    };
    /** Without a text of its own only the floor is worth reading. */
    const getEntryPointInfo = (ep: any) => {
        const floor = getFloorName(ep?.floor ?? 0);
        return !ep?.desc || /^(Insertion point\.|Einstiegspunkt\.)$/.test(ep.desc) ? floor : `${floor} · ${ep.desc}`;
    };
    const chooseEntryPoint = (ep: any) => {
        const floor = ep.floor ?? 0;
        setSelectedEntryPointId(ep.id);
        if (blueprints[floor] && floor !== activeFloor) {
            setActiveFloor(floor);
            mapView.reset();
        }
        saveUserPreferences({ selectedEntryPointId: ep.id, activeFloor: floor });
        setIsEntryPointModalOpen(false);
    };
    const renderEntryPointPicture = (ep: any, className: string) => {
        const view = getEntryPointView(ep);
        if (view) return <PlanCrop {...view} isInverted={isInverted} className={className} />;
        return ep?.previewImage
            ? <Img src={ep.previewImage} className={`${className} object-cover`} alt={ep.name} />
            : <span className={`${className} flex items-center justify-center text-white/20`}><Flag size={28} /></span>;
    };
    const renderSecretToggle = (kind: SecretKind) => {
        const { icon: SecretIcon, color, de, en } = SECRET_KINDS[kind];
        const isShown = shownSecrets.includes(kind);
        return (
            <button
                key={kind}
                type="button"
                data-secret-toggle={kind}
                aria-pressed={isShown}
                onClick={() => setShownSecrets(previous => isShown ? previous.filter(entry => entry !== kind) : [...previous, kind])}
                className={`shrink-0 inline-flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-bold transition-colors duration-200 cursor-pointer ${isShown ? 'bg-white text-black border-white' : 'bg-white/5 hover:bg-white/10 border-white/10 text-white/80'}`}
            >
                <span className="w-4 h-4 rounded-full flex items-center justify-center text-black" style={{ backgroundColor: color }}><SecretIcon size={10} strokeWidth={2.75} /></span>
                {language === 'de' ? de : en} ({secrets.filter(secret => secret.kind === kind).length})
            </button>
        );
    };
    const takeStairs = (exit: StairsExit, isPlanner: boolean) => {
        setOpenStairs(null);
        setPreviewPoint(null);
        setPreviewObjective(null);
        setArrival({ mapId: map.id, floor: exit.floor, plan: exit.plan, ids: exit.ids, fromFloor: activeFloor });
        handleFloorChange(exit.floor);
        if (exit.plan !== activePlan) {
            showTacticalToast(language === 'de' ? `${activePlan} zeigt diesen Ausgang nicht. Du siehst jetzt ${exit.plan}.` : `${activePlan} does not show this exit. You now see ${exit.plan}.`, 'info');
            setActivePlan(exit.plan);
            saveUserPreferences({ activePlan: exit.plan });
        }
        // On a phone a zoomed map below the text would catch the finger that scrolls the page.
        const canZoom = isPlanner || window.matchMedia('(hover: hover)').matches;
        const x = exit.points.reduce((sum, point) => sum + point.x, 0) / exit.points.length;
        const y = exit.points.reduce((sum, point) => sum + point.y, 0) / exit.points.length;
        requestAnimationFrame(() => mapView.lookAt(x, y, canZoom ? Math.max(1.8, mapView.getScale()) : mapView.getScale()));
    };
    const onStairsClick = (stairs: Place, isPlanner: boolean) => {
        const exits = getExits(stairs);
        if (exits.length === 1) takeStairs(exits[0], isPlanner);
        else if (exits.length > 1) {
            setPreviewPoint(null);
            setPreviewObjective(null);
            setOpenStairs(openStairs?.id === stairs.id && openStairs?.isChoice ? null : { id: stairs.id as string, isChoice: true });
        }
    };
    const renderStairsWindow = (isPlanner: boolean) => {
        const stairs = openStairs && places.find((place) => place.id === openStairs.id && place.floor === activeFloor);
        const point = stairs && getPlacePosition(stairs, planView);
        if (!stairs || !point || (!openStairs.isChoice && floorItems.some(isPreviewed))) return null;
        return <StairsWindow x={point.x} y={point.y} exits={getExits(stairs)} isInverted={isInverted} onTake={openStairs.isChoice ? (exit) => takeStairs(exit, isPlanner) : undefined} onClose={() => setOpenStairs(null)} />;
    };

    const isInverted = blueprintInvert ?? false;

    const mainObjectives = objectivesData.filter(o => o.type === 'main');
    const softObjectives = objectivesData.filter(o => o.type === 'soft');

    // MAPPED COLORS FOR SPECIAL MEMBER OVERLAYS
    /** Plans of other people that are switched on, each with its own color. */
    const planLayers: { id: string; author: string; color: string; plan: Markers }[] = [];
    if (activeSquad && showLeaderPlan && activeSquad.leader !== squadName && squadRoutes.leaderMarkers) {
        planLayers.push({ id: 'leader', author: activeSquad.leader, color: LEADER_COLOR, plan: squadRoutes.leaderMarkers });
    }
    if (activeSquad) Object.entries(squadRoutes.proposals || {}).forEach(([author, plan]: any, index) => {
        if (author !== squadName && visibleProposals.includes(author)) planLayers.push({ id: `prop-${author}`, author, color: OVERLAY_COLORS[index % OVERLAY_COLORS.length], plan });
    });
    if (visibleSharedPlan) planLayers.push({ id: 'shared', author: say('Geteilt', 'Shared'), color: '#d946ef', plan: visibleSharedPlan });
    const previewedRevision = previewRevisionId && squadRevisions.find(r => r.id === previewRevisionId);
    if (previewedRevision) planLayers.push({ id: `rev-${previewRevisionId}`, author: previewedRevision.from, color: '#ffffff', plan: previewedRevision.markers });
    const shownLayers = isFullscreen && arePlansHidden ? [] : planLayers.map(layer => ({ ...layer, plan: joinBlue(layer.plan) }));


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
            floorName: getFloorName(c.floor ?? 0),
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
            floorName: getFloorName(s.floor ?? 0),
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
        /** No known position in the plan shown. */
        offPlan?: boolean;
    }

    const storedFloorItems: FloorItem[] = [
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
    const floorItems = storedFloorItems.map((item) => {
        const shown = getShownPosition({ ...item.raw, x: item.x, y: item.y }, planView);
        return shown ? { ...item, ...shown } : { ...item, offPlan: true };
    });

    /** Changes one object of the map: an entry point, a person or an objective. */
    const changeObject = (target: { type: string; poiType?: string; id: any; name?: string }, change: (it: any) => any) => {
        const prefix = target.type === 'entryPoint' ? 'ep' : target.type === 'poi' ? (target.poiType === 'suspect' ? 'sus' : 'civ') : 'obj';
        const update = (list: any[] = []) => list.map((it, index) => {
            const isMatch = it.id ? it.id === target.id : it.name === target.name || target.id === `${prefix}_${index}`;
            return isMatch ? { ...it, id: it.id || target.id, ...change(it) } : it;
        });
        const updatedMap = { ...map };
        if (target.type === 'entryPoint') updatedMap.entryPoints = update(updatedMap.entryPoints);
        else if (target.type === 'poi') {
            const list = target.poiType === 'suspect' ? 'suspects' : 'civilians';
            updatedMap.poi = { civilians: [], suspects: [], ...updatedMap.poi, [list]: update(updatedMap.poi?.[list]) };
        } else updatedMap.mapObjectivesDetails = update(updatedMap.mapObjectivesDetails);
        if (onUpdateMap) onUpdateMap(updatedMap);
    };

    /** For the superadmin: an object that was moved on this plan only can go back to following Plan A. */
    const renderOwnPosition = (item: any) => {
        if (!isSuperadmin || !planView.isSeparate || Object.keys(forgetPosition(item?.raw, planView)).length === Object.keys(item?.raw?.planPos || {}).length) return null;
        return (
            <div className="flex items-center justify-between gap-3 p-2 rounded-lg bg-white/5 border border-white/10 text-xs text-white/80 text-left">
                <span>{planView.positionKey === 'Plan Blue1' ? say('Eigene Position auf Blue1 und Blue2', 'Own position on Blue1 and Blue2') : say(`Eigene Position auf ${planView.positionKey}`, `Own position on ${planView.positionKey}`)}</span>
                <button
                    type="button"
                    onClick={() => changeObject({ type: item.itemType, poiType: item.poiType, id: item.rawId, name: item.name }, it => ({ planPos: forgetPosition(it, planView) }))}
                    className="shrink-0 px-2 py-1 rounded-md bg-white/10 hover:bg-white/20 text-white font-bold cursor-pointer"
                >
                    {say('Wie Plan A', 'Same as Plan A')}
                </button>
            </div>
        );
    };

    const isPreviewed = (item: any) => (item.itemType === 'entryPoint' ? previewPoint : previewObjective)?.id === item.rawId;

    /** Lies above the map instead of on it, so that zooming never changes its size. */
    const renderItemPopup = () => {
        const item: any = floorItems.find(isPreviewed);
        if (!item || item.offPlan || isSmallWindow) return null;
        const isEp = item.itemType === 'entryPoint';
        const isSelectedEp = isEp && selectedEntryPointId === item.rawId;
        const isObjCompleted = !isEp && item.isCompleted;
        return (
            <div
                data-map-popup="true"
                data-x={item.x}
                data-y={item.y}
                onPointerDown={(e) => e.stopPropagation()}
                onDoubleClick={(e) => e.stopPropagation()}
                className="absolute z-[60] w-72 bg-[#0c0d12]/98 backdrop-blur-xl border border-white/20 rounded-xl shadow-2xl overflow-x-hidden overflow-y-auto overscroll-contain animate-fadeIn pointer-events-auto cursor-default"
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
                    {renderOwnPosition(item)}
                    <p className="text-xs text-white/70 leading-relaxed text-left">{item.desc || (language === 'de' ? 'Keine Beschreibung vorhanden.' : 'No description available.')}</p>
                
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
        );
    };

    /** The same for phones: over the lower edge of the planner, below the map on the mission page. */
    const renderItemCard = (interactive: boolean) => {
        if (!isSmallWindow || !floorItems.some(isPreviewed)) return null;
        return (
            <div onPointerDown={(e) => e.stopPropagation()} onDoubleClick={(e) => e.stopPropagation()} className={`${interactive ? 'absolute bottom-2 left-2 right-2 z-[120]' : 'relative mt-3'} bg-[#090a12]/95 backdrop-blur-2xl border border-white/20 rounded-2xl p-3 shadow-[0_10px_35px_rgba(0,0,0,0.95)] animate-fadeIn pointer-events-auto`}>
                {renderOwnPosition(floorItems.find(isPreviewed))}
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
        );
    };

    const planNotes = [
        planView.note === 'noOriginal' && (language === 'de' ? 'Für diese Mission gibt es keinen Originalplan. Du siehst den Plan von readyormaps.' : 'The game has no plan for this mission. This is the plan from readyormaps.'),
        planView.note === 'missing' && (language === 'de' ? 'Für diese Etage gibt es keinen eigenen Originalplan.' : 'The game has no separate plan for this floor.'),
        !planView.hasPositions && floorItems.some((item) => item.offPlan) && (floorItems.some((item) => !item.offPlan)
            ? (language === 'de' ? 'Die Marker sitzen hier ungefähr. Weitere siehst du auf Plan Blue1.' : 'Markers are approximate here. Plan Blue1 shows more of them.')
            : (language === 'de' ? 'Objekte siehst du auf Plan Blue1.' : 'Objects are shown on Plan Blue1.')),
    ].filter(Boolean);

    const renderMapArea = (interactive: boolean) => (
        <div
            className={`absolute inset-0 overflow-hidden ${interactive || mapView.isZoomed ? 'touch-none overscroll-contain' : 'touch-pan-y'} rounded-2xl md:rounded-[2rem] select-none [container-type:size]`}
            ref={interactive ? mapContainerRef : previewContainerRef}
            onContextMenu={(e) => e.preventDefault()}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onPointerLeave={handlePointerUp}
            onDoubleClick={handleDoubleClick}
            onClick={interactive ? undefined : openPlannerFromMap}
        >
            <div
                data-map-pan="true"
                className="absolute inset-0 w-full h-full flex items-center justify-center z-10"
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
                        let newX = Math.round(((e.clientX - rect.left) / rect.width) * 1000) / 10;
                        let newY = Math.round(((e.clientY - rect.top) / rect.height) * 1000) / 10;
                        newX = Math.max(0, Math.min(100, newX));
                        newY = Math.max(0, Math.min(100, newY));
                        if (!current.hasMoved && Math.hypot(e.clientX - current.startX, e.clientY - current.startY) < 4) return;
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
                                    (it.id === current.id || it.name === current.name) ? { ...it, ...placeAt(it, finalX, finalY) } : it
                                );
                            } else if (current.itemType === 'poi') {
                                const targetList = current.poiType === 'suspect' ? 'suspects' : 'civilians';
                                if (!updatedMap.poi) updatedMap.poi = { civilians: [], suspects: [] };
                                updatedMap.poi[targetList] = (updatedMap.poi[targetList] || []).map((it: any, itIdx: number) => {
                                    const isMatch = it.id === current.id || it.name === current.name || (!it.id && current.id === `${current.poiType === 'suspect' ? 'sus' : 'civ'}_${itIdx}`);
                                    return isMatch ? { ...it, id: it.id || current.id, ...placeAt(it, finalX, finalY) } : it;
                                });
                            } else {
                                updatedMap.mapObjectivesDetails = (updatedMap.mapObjectivesDetails || []).map((it: any) =>
                                    (it.id === current.id || it.name === current.name) ? { ...it, ...placeAt(it, finalX, finalY) } : it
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
                                filter: isInverted
                                    ? 'invert(1) hue-rotate(180deg) brightness(0.85)'
                                    : 'none'
                            }}
                            alt="Tactical Floorplan"
                            draggable={false}
                        />
                    )}

                    {isSuperadmin && interactive && displayImage && (
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 origin-bottom flex items-center gap-2 bg-black/95 backdrop-blur-md border border-white/10 rounded-xl p-1.5 shadow-2xl z-40 pointer-events-auto flex-wrap justify-center" style={{ transform: 'scale(var(--marker-scale, 1))' }}>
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
                            {shownLayers.map(layer => TEAMS.map(team => (
                                <g key={`${layer.id}-${team}`}>{renderTeamLines(team, getFloorData(layer.plan)[team].present, layer.color, layer.id)}</g>
                            )))}
                            {TEAMS.map(team => <g key={team}>{renderTeamLines(team, floorData[team].present, undefined, 'personal')}</g>)}
                        </svg>

                        {secrets.filter(secret => shownSecrets.includes(secret.kind)).map(secret => {
                            const { icon: SecretIcon, color, de, en } = SECRET_KINDS[secret.kind];
                            const label = language === 'de' ? de : en;
                            return (
                                <div
                                    key={`${secret.kind}-${secret.x}-${secret.y}`}
                                    data-secret={secret.kind}
                                    title={label}
                                    className={`absolute z-40 flex items-center justify-center w-5 h-5 rounded-full border-2 border-white shadow-md text-black ${interactive && activeTool !== 'pan' ? 'pointer-events-none' : 'pointer-events-auto'}`}
                                    style={{ left: `${secret.x}%`, top: `${secret.y}%`, backgroundColor: color, transform: 'translate(-50%, -50%) scale(var(--marker-scale, 1))' }}
                                >
                                    <SecretIcon size={11} strokeWidth={2.75} aria-label={label} />
                                </div>
                            );
                        })}

                        {/* Stairs and further places. Small, so that they do not cover the plan. */}
                        {places.filter((place) => place.floor === activeFloor && (showFloorObjects || place.exits)).map((place) => {
                            const point = getPlacePosition(place, planView);
                            if (!point) return null;
                            const PlaceIcon = PLACE_ICONS[place.kind];
                            const label = PLACE_NAMES[place.kind][language === 'de' ? 'de' : 'en'];
                            const shared = 'absolute z-40 flex items-center justify-center w-4 h-4 rounded border shadow-md text-white';
                            const position = { left: `${point.x}%`, top: `${point.y}%`, transform: 'translate(-50%, -50%) scale(var(--marker-scale, 1))' };
                            const clickable = interactive && activeTool !== 'pan' ? 'pointer-events-none' : 'pointer-events-auto';
                            if (!place.exits) {
                                return (
                                    <div key={`place-${place.kind}-${place.x}-${place.y}`} data-place={place.kind} title={label} className={`${shared} ${clickable} bg-amber-600 border-amber-100/80`} style={position}>
                                        <PlaceIcon size={11} strokeWidth={2.5} aria-label={label} />
                                    </div>
                                );
                            }
                            const isExit = isArrivalShown && arrival.ids.includes(place.id as string);
                            const targets = [...new Set(place.exits.map((id) => places.find((other) => other.id === id)?.floor))]
                                .filter((floor) => floor !== undefined).map((floor) => getFloorName(floor as number)).join(' / ');
                            return (
                                <button
                                    key={`stairs-${place.id}`}
                                    type="button"
                                    data-place={place.kind}
                                    data-stairs={place.id}
                                    aria-label={`${label}: ${targets}`}
                                    // The larger area around the small symbol makes it easy to hit with a finger.
                                    className={`${shared} ${clickable} cursor-pointer bg-sky-700 border-sky-200/80 hover:bg-sky-500 after:absolute after:-inset-2.5 after:content-[''] ${isExit ? 'z-[56] ring-2 ring-yellow-300' : ''}`}
                                    style={position}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        if (e.detail === 0 || !hasMovedRef.current) onStairsClick(place, interactive);
                                    }}
                                    onPointerEnter={(e) => { if (e.pointerType === 'mouse' && !openStairs?.isChoice) setOpenStairs({ id: place.id as string, isChoice: false }); }}
                                    onPointerLeave={() => { if (!openStairs?.isChoice) setOpenStairs(null); }}
                                >
                                    {isExit && <span aria-hidden="true" className="absolute -inset-1 rounded-md border-2 border-yellow-300 animate-ping [animation-iteration-count:4] [animation-fill-mode:forwards] pointer-events-none" />}
                                    <PlaceIcon size={11} strokeWidth={2.5} />
                                    {isExit && (
                                        <span data-stairs-exit className={`absolute ${point.y < 15 ? 'top-full mt-2' : 'bottom-full mb-2'} ${point.x > 65 ? '-right-1' : point.x < 35 ? '-left-1' : 'left-1/2 -translate-x-1/2'} px-2 py-1 rounded-md bg-yellow-300 text-black text-[11px] leading-tight font-bold whitespace-nowrap shadow-lg pointer-events-none`}>
                                            {isSmallWindow ? (language === 'de' ? 'Ausgang' : 'Exit') : (language === 'de' ? 'Hier kommst du heraus' : 'You come out here')}
                                            <span className={isSmallWindow ? 'hidden' : 'block font-medium'}>{language === 'de' ? `von: ${getFloorName(arrival.fromFloor)}` : `from: ${getFloorName(arrival.fromFloor)}`}</span>
                                        </span>
                                    )}
                                </button>
                            );
                        })}

                        {/* Unified Floor Objects (Entry Points & Objectives & POIs) */}
                        {showFloorObjects && floorItems.filter((item) => !item.offPlan).map((item, itemIdx) => {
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
                                    className={`absolute pointer-events-auto p-3 ${isSuperadmin || interactive || mapView.isZoomed ? 'touch-none' : 'touch-pan-y'} select-none ${isSuperadmin ? (isThisItemDragged ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-pointer'} ${
                                        isPreviewActive || isThisItemDragged ? 'z-[95]' : 'z-50'
                                    }`}
                                    style={{
                                        left: `${posX}%`,
                                        top: `${posY}%`,
                                        transform: `translate(-50%, -50%) scale(calc(var(--marker-scale, 1) * ${isThisItemDragged ? 1.15 : 1}))`
                                    }}
                                    onPointerDown={(e) => {
                                        if (!isSuperadmin) return;
                                        if (e.button !== 0) return;
                                        e.preventDefault();
                                        e.stopPropagation();
                                        // No pointer capture: it would keep the click from the button. The window listens during a drag.
                                        justFinishedDragRef.current = false;
                                        const initialItem = {
                                            id: item.rawId,
                                            itemType: item.itemType,
                                            poiType: item.poiType,
                                            name: item.name,
                                            x: item.x,
                                            y: item.y,
                                            startX: e.clientX,
                                            startY: e.clientY,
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
                                        let newX = Math.round(((e.clientX - rect.left) / rect.width) * 1000) / 10;
                                        let newY = Math.round(((e.clientY - rect.top) / rect.height) * 1000) / 10;
                                        newX = Math.max(0, Math.min(100, newX));
                                        newY = Math.max(0, Math.min(100, newY));
                                        if (!current.hasMoved && Math.hypot(e.clientX - current.startX, e.clientY - current.startY) < 4) return;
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
                                                    (it.id === current.id || it.name === current.name) ? { ...it, ...placeAt(it, finalX, finalY) } : it
                                                );
                                            } else if (current.itemType === 'poi') {
                                                const targetList = current.poiType === 'suspect' ? 'suspects' : 'civilians';
                                                if (!updatedMap.poi) updatedMap.poi = { civilians: [], suspects: [] };
                                                updatedMap.poi[targetList] = (updatedMap.poi[targetList] || []).map((it: any, itIdx: number) => {
                                                    const isMatch = it.id === current.id || it.name === current.name || (!it.id && current.id === `${current.poiType === 'suspect' ? 'sus' : 'civ'}_${itIdx}`);
                                                    return isMatch ? { ...it, id: it.id || current.id, ...placeAt(it, finalX, finalY) } : it;
                                                });
                                            } else {
                                                updatedMap.mapObjectivesDetails = (updatedMap.mapObjectivesDetails || []).map((it: any) => 
                                                    (it.id === current.id || it.name === current.name) ? { ...it, ...placeAt(it, finalX, finalY) } : it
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
                                                if (isSuperadmin && showAdminConsole) {
                                                    setSelectedElementForPlacement({ id: item.rawId, type: 'poi', poiType: item.poiType, name: item.name });
                                                }
                                                setPreviewObjective(previewObjective?.id === item.rawId ? null : { ...item.raw, isPoi: true, poiType: item.poiType, floorName: item.floorName, floor: item.floor });
                                            } else {
                                                setPreviewPoint(null);
                                                if (isSuperadmin && showAdminConsole) {
                                                    setSelectedElementForPlacement({ id: item.rawId, type: 'softObject', name: item.name });
                                                }
                                                setPreviewObjective(previewObjective?.id === item.rawId ? null : item.raw);
                                            }
                                        }}
                                        className={`relative flex items-center justify-center rounded-full border-2 shadow-[0_4px_14px_rgba(0,0,0,0.9)] hover:scale-115 active:scale-95 transition-all duration-300 ring-2 ring-black/80 ${isSuperadmin || interactive || mapView.isZoomed ? 'touch-none' : 'touch-pan-y'} select-none ${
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
                                </div>
                            );
                        })}

                        {shownLayers.map(layer => TEAMS.map(team => (
                            <React.Fragment key={`${layer.id}-${team}`}>{renderMarkersForTeam(team, getFloorData(layer.plan)[team].present, layer.color, false, layer.id, layer.author)}</React.Fragment>
                        )))}

                        {/* Personal Live Drawing Markers (interactive on dbclick) */}
                        {TEAMS.map(team => <React.Fragment key={team}>{renderMarkersForTeam(team, floorData[team].present, undefined, true, 'personal')}</React.Fragment>)}
                    </div>

                    {interactive && (
                        <div
                            className={`absolute inset-0 z-20 touch-none ${activeTool === 'pan' ? 'cursor-grab' : 'cursor-crosshair'}`}
                            onClick={(e) => {
                                // The canvas around this layer listens too and would set the point twice.
                                e.stopPropagation();
                                handleMapClick(e);
                            }}
                        />
                    )}
                </div>
            </div>
            {interactive === isFullscreen && renderStairsWindow(interactive)}
            {showFloorObjects && interactive === isFullscreen && renderItemPopup()}
            {interactive && renderItemCard(true)}
            {planNotes.length > 0 && (
                <div className={`absolute left-3 right-3 z-30 flex justify-center pointer-events-none ${interactive ? 'bottom-6 pr-16' : 'bottom-10'}`}>
                    <p className="px-3 py-1.5 rounded-lg bg-black/85 border border-white/15 text-xs text-white/85 leading-snug text-center">{planNotes.join(' ')}</p>
                </div>
            )}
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

            </div>

            {/* Entry Point Selector - Tactical Loadout Card Style */}
            {entryPoints.length > 0 && (
                <div className="space-y-3">
                    <h4 className="text-[10px] uppercase font-black tracking-[0.2em] text-white/40 border-b border-white/10 pb-2">{language === 'de' ? 'Einstiegspunkt' : 'Entry point'}</h4>
                    <div
                        onClick={() => setIsEntryPointModalOpen(true)}
                        className="flex items-center gap-4 bg-black/60 border border-white/10 hover:border-green-500/50 rounded-2xl p-4 cursor-pointer transition-all shadow-xl group"
                    >
                        <div className="w-28 h-20 bg-white/5 rounded-xl p-1 flex items-center justify-center border border-white/5 overflow-hidden shrink-0">
                            {renderEntryPointPicture(selectedEntryPoint, 'w-full h-full rounded-lg')}
                        </div>
                        <div className="flex-1 overflow-hidden">
                            <p className="text-[10px] text-green-500 uppercase font-black tracking-widest mb-1 flex items-center gap-1.5">
                                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                {language === 'de' ? `Ausgewählt, ${entryPoints.length} möglich` : `Selected, ${entryPoints.length} available`}
                            </p>
                            <p className="text-lg font-black text-white uppercase truncate">{selectedEntryPoint?.name}</p>
                            <p className="text-xs text-white/40 truncate mt-0.5">{getEntryPointInfo(selectedEntryPoint)}</p>
                        </div>
                        <ChevronDown className="text-white/20 group-hover:text-white/60 transition-colors mr-2 shrink-0" />
                    </div>
                </div>
            )}

            {secrets.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 bg-black/60 border border-white/10 rounded-2xl p-3">
                    <span className="w-full sm:w-auto sm:mr-2 text-xs font-black text-white">{language === 'de' ? 'Geheime Orte' : 'Hidden places'}</span>
                    {secretKinds.map(renderSecretToggle)}
                    {secretHint && <p className="w-full text-xs leading-relaxed text-white/60">{language === 'de' ? secretHint.de : secretHint.en}</p>}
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
                                {language === 'de' ? 'Marker' : 'Markers'}: {getFloorName(activeFloor)} ({floorObjectCount})
                            </span>
                            <span className="text-[9px] font-mono text-white/50 bg-white/5 border border-white/10 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider hidden sm:inline-flex items-center gap-1 shrink-0">
                                {language === 'de' ? 'Ausgeblendet, Spoiler' : 'Hidden, spoilers'}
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
                        <span>{language === 'de' ? 'Marker zeigen' : 'Show markers'}</span>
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
                                {language === 'de' ? 'Marker' : 'Markers'}: {getFloorName(activeFloor)} ({floorObjectCount})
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
                            <span>{language === 'de' ? 'Marker ausblenden' : 'Hide markers'}</span>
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
                                            if (item.offPlan) {
                                                setActivePlan('Plan Blue1');
                                                saveUserPreferences({ activePlan: 'Plan Blue1' });
                                            } else if (!isPreview) mapView.reveal(item.x, item.y);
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

            {/* Floor and plan sit right at the map they switch. */}
            <div className="space-y-2" data-map-switcher>
                <div className="flex flex-wrap items-center justify-between gap-2">
                    {/* Existing Floors / Etagen Switcher */}
                    <div className="flex items-center gap-1 bg-black/70 p-1 rounded-xl border border-white/10 shadow-lg shrink-0 overflow-x-auto max-w-full">
                        <span className="text-[9px] font-mono text-white/50 uppercase px-2 font-bold flex items-center gap-1.5 shrink-0">
                            <Layers size={12} className="text-red-500" />
                            <span>{language === 'de' ? 'Etage:' : 'Floor:'}</span>
                        </span>
                        {floorOrder.map((idx) => ({ bp: blueprints[idx], idx })).map(({ bp, idx }) => (
                            <div key={`bp-tab-${bp.name || 'floor'}-${idx}`} className="flex items-center shrink-0">
                                <button
                                    onClick={() => { handleFloorChange(idx); mapView.reset(); }}
                                    className={`px-2.5 py-1 text-[10px] font-mono font-bold uppercase rounded-lg transition-all cursor-pointer flex items-center gap-1 shrink-0 ${
                                        activeFloor === idx
                                            ? 'bg-red-600 text-white shadow-[0_0_12px_rgba(239,68,68,0.5)]'
                                            : 'text-white/60 hover:text-white hover:bg-white/5'
                                    }`}
                                    title={`${language === 'de' ? 'Etage' : 'Floor'}: ${getFloorName(idx)}`}
                                >
                                    <span>{getFloorName(idx)}</span>
                                </button>
                                {isSuperadmin && blueprints.length > 1 && (
                                    <button
                                        type="button"
                                        onClick={(e) => { e.stopPropagation(); deleteFloor(idx); }}
                                        className="ml-0.5 px-1 py-0.5 text-[9px] font-bold text-white/40 hover:text-red-400 hover:bg-red-500/20 rounded transition-colors cursor-pointer"
                                        title={language === 'de' ? `Etage "${getFloorName(idx)}" entfernen` : `Remove floor "${getFloorName(idx)}"`}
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

                    {/* Operationspläne Switcher: Plan A & B (from the game), Plan Blue1 (readyormaps), Plan Blue2 (blueprint) */}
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
                                        {isBlue1 ? 'Map' : isBlue2 ? 'Blueprint' : isPlanA || isPlanB ? 'Orig' : ''}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>

            {/* Main Map Canvas Display */}
            <div className="relative group bg-[#000810]/40 border border-white/10 rounded-[1.5rem] md:rounded-[2rem] overflow-hidden aspect-[4/3] md:aspect-video w-full shadow-[0_12px_40px_rgba(0,0,0,0.8)]">
                {renderMapArea(false)}
                {sharedPlanBar && <div className="absolute bottom-3 left-3 z-30">{sharedPlanBar}</div>}

                {/* Floating Fullscreen / Planner Controls */}
                <div className="absolute top-3 right-3 z-30 pointer-events-auto flex items-center gap-2">
                    {mapView.isZoomed && (
                        <button
                            onClick={() => { mapView.reset(); }}
                            className="px-2.5 py-1.5 bg-black/80 hover:bg-black text-amber-300 hover:text-amber-200 border border-amber-500/30 rounded-xl text-[10px] font-mono font-bold uppercase tracking-wider backdrop-blur-md shadow-xl transition-all cursor-pointer flex items-center gap-1.5"
                            title="Reset Zoom & Pan"
                        >
                            <span ref={mapView.labelRef} />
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
                <div className="hidden md:block absolute bottom-3 left-3 z-20 pointer-events-none opacity-60 group-hover:opacity-100 transition-opacity">
                    <div className="bg-black/75 backdrop-blur-md border border-white/10 rounded-lg px-2.5 py-1 text-[9px] font-mono text-white/70 flex items-center gap-1.5 shadow-md">
                        <span className="text-red-400">⚡</span>
                        <span>{language === 'de' ? 'Klick: Planer öffnen • Scrollrad: Zoomen • Ziehen: Bewegen' : 'Click: open planner • Scroll: zoom • Drag: move'}</span>
                    </div>
                </div>
            </div>

            </div>

            {!isFullscreen && renderItemCard(false)}

            {/* Interactive Editor Modal */}
            {isFullscreen && (
                <div className="fixed inset-0 !m-0 z-[2000] bg-[#020205] flex flex-col animate-fadeIn overflow-hidden">
                    {/* The photo of the mission shines through, as on the page behind. */}
                    {map?.image && (
                        <div className="absolute inset-0 pointer-events-none select-none">
                            <Img src={map.image} alt="" aria-hidden="true" className="w-full h-full object-cover opacity-45" draggable={false} />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#020205]/70 via-transparent to-[#020205]/60" />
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
                                {floorOrder.map((idx) => ({ bp: blueprints[idx], idx })).map(({ bp, idx }) => (
                                    <div key={`bp-toolbar-${bp.name || 'floor'}-${idx}`} className="flex items-center gap-1 bg-black/30 border border-white/5 rounded-lg p-0.5">
                                        <button
                                            onClick={() => handleFloorChange(idx)}
                                            className={`px-3 py-1 text-[10px] font-black uppercase rounded-md transition-all ${activeFloor === idx ? 'bg-red-650 text-white' : 'text-white/40 hover:text-white'}`}
                                        >
                                            {getFloorName(idx)}
                                        </button>
                                        
                                        {isSuperadmin && (
                                            <div className="flex items-center border-l border-white/10 pl-1 ml-0.5">
                                                {/* Reordering Controls */}
                                                {idx > 0 && !hasFixedFloorOrder(floorMap) && (
                                                    <button 
                                                        onClick={() => moveFloor(idx, 'left')}
                                                        className="text-[9px] text-white/40 hover:text-white px-0.5"
                                                        title="Nach links verschieben"
                                                    >
                                                        ◀
                                                    </button>
                                                )}
                                                {idx < blueprints.length - 1 && !hasFixedFloorOrder(floorMap) && (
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
                                    const badge = isPlanA || isPlanB ? '(Original)' : isBlue1 ? '(readyormaps)' : isBlue2 ? '(Blueprint)' : '';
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
                                onClick={() => setBlueprintInvert(!isInverted)}
                                className={`px-2.5 py-1.5 text-[10px] font-mono font-bold uppercase rounded-lg border transition-all shrink-0 cursor-pointer ${
                                    isInverted
                                        ? 'bg-amber-950/40 border-amber-500/40 text-amber-300'
                                        : 'bg-cyan-950/40 border-cyan-500/40 text-cyan-300'
                                }`}
                                title="Toggle Blueprint Invert / Original Color"
                            >
                                {isInverted ? 'Filter: Dark' : 'Filter: Color'}
                            </button>
                        </div>

                        {secrets.length > 0 && (
                            <>
                                <div className="h-6 w-px bg-white/10 mx-1 shrink-0" />
                                {secretKinds.map(renderSecretToggle)}
                            </>
                        )}

                        {!(isSuperadmin && isTacticalStopped) && (
                            <>
                                <div className="h-6 w-px bg-white/10 mx-1 shrink-0" />

                                <div className="relative flex bg-black/50 rounded-lg p-1 border border-white/10 shrink-0">
                                    <SlidingHighlight className={`rounded-md transition-colors ${TEAM_BUTTONS[activeTeam]}`} />
                                    {TEAMS.map(team => (
                                        <button
                                            key={team}
                                            data-chosen={activeTeam === team}
                                            onClick={() => chooseTeam(team)}
                                            aria-pressed={activeTeam === team}
                                            className={`relative px-3 py-1 text-[10px] font-black uppercase rounded-md transition-colors duration-200 ${activeTeam === team ? TEAM_TEXT[team] : 'text-white/40 hover:text-white'}`}
                                            title={`${team === 'gold' ? say('Gold: gesamtes Team', 'Gold: entire team') : `Team ${TEAM_NAMES[team]}`} (${team[0].toUpperCase()})`}
                                        >
                                            {TEAM_NAMES[team]}
                                        </button>
                                    ))}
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

                                <div className="relative flex shrink-0">
                                    <SlidingHighlight className="rounded-lg bg-white/15 ring-1 ring-inset ring-white/20" />
                                    {PLANNER_TOOLS.map(m => (
                                        <button
                                            key={m.id}
                                            data-chosen={activeTool === m.id}
                                            aria-pressed={activeTool === m.id}
                                            onClick={() => setActiveTool(m.id)}
                                            className={`relative flex items-center shrink-0 p-2.5 rounded-lg transition-opacity duration-200 ${activeTool === m.id ? '' : 'opacity-65 hover:opacity-100'}`}
                                            title={`${m.label} (${m.key})`}
                                        >
                                            <m.icon size={16} className="transition-colors duration-200" style={{ color: m.color || getTeamHex(activeTeam) }} />
                                        </button>
                                    ))}
                                </div>

                                <div className="h-6 w-px bg-white/10 mx-1 shrink-0" />

                                <button onClick={undo} disabled={!canUndo} className={`p-2.5 rounded-lg transition-all shrink-0 ${canUndo ? 'text-white hover:bg-white/10' : 'text-white/20 cursor-not-allowed'}`} title={`${say('Rückgängig', 'Undo')} (${undoKeys()})`}><Undo size={16}/></button>
                                <button onClick={redo} disabled={!canRedo} className={`p-2.5 rounded-lg transition-all shrink-0 ${canRedo ? 'text-white hover:bg-white/10' : 'text-white/20 cursor-not-allowed'}`} title={`${say('Wiederholen', 'Redo')} (${redoKeys()})`}><Redo size={16}/></button>

                                <div className="h-6 w-px bg-white/10 mx-1 shrink-0" />
                                <button onClick={clearMarkers} className="p-2.5 rounded-lg text-red-500 hover:bg-red-500/10 transition-all shrink-0" title={say(`Alles von Team ${TEAM_NAMES[activeTeam]} auf dieser Etage löschen`, `Clear team ${TEAM_NAMES[activeTeam]} on this floor`)}><X size={16}/></button>
                            </>
                        )}
                    </div>

                    {/* Goals Overlay Panel */}
                    {(showObjectives && showFloorObjects) && (
                        <div data-map-panel="true" onTransitionEnd={mapView.apply} className={`absolute top-20 left-4 ${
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
                                                            ...startPosition(),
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
                                                    ...startPosition()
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
                                                    ...startPosition(),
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
                    {planLayers.length > 0 && (
                        <div className="absolute bottom-6 left-6 max-w-[calc(100vw-7rem)] bg-black/90 border border-white/15 rounded-2xl px-4 py-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 z-[110] shadow-xl animate-slideIn pointer-events-auto text-[10px] font-bold text-white">
                            {planLayers.map(layer => (
                                <span key={layer.id} className={`flex items-center gap-1.5 ${arePlansHidden ? 'opacity-40' : ''}`}>
                                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: layer.color }} />
                                    {layer.author}
                                </span>
                            ))}
                            <button
                                type="button"
                                onClick={() => setArePlansHidden(!arePlansHidden)}
                                aria-pressed={arePlansHidden}
                                className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
                                title={`${say('Pläne der anderen ein- oder ausblenden', 'Show or hide the plans of others')} (H)`}
                            >
                                {arePlansHidden ? <Eye size={12} /> : <EyeOff size={12} />}
                                {arePlansHidden ? say('Einblenden', 'Show') : say('Ausblenden', 'Hide')}
                            </button>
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
                            onClick={() => { mapView.reset(); }} 
                            className="w-12 h-12 flex items-center justify-center bg-black/85 backdrop-blur border border-white/20 rounded-full text-white font-black text-xs shadow-xl hover:bg-white/10 active:scale-95 transition-all"
                            title={`${say('Ganze Karte zeigen', 'Fit map')} (F)`}
                        >
                            1:1
                        </button>
                        <button 
                            onClick={() => mapView.zoomBy(1.4)} 
                            className="w-12 h-12 flex items-center justify-center bg-black/85 backdrop-blur border border-white/20 rounded-full text-white shadow-xl hover:bg-white/10 active:scale-95 transition-all"
                            title="Zoom (+)"
                        >
                            <ZoomIn size={18} />
                        </button>
                        <button 
                            onClick={() => mapView.zoomBy(1 / 1.4)} 
                            className="w-12 h-12 flex items-center justify-center bg-black/85 backdrop-blur border border-white/20 rounded-full text-white shadow-xl hover:bg-white/10 active:scale-95 transition-all"
                            title="Zoom (−)"
                        >
                            <ZoomOut size={18} />
                        </button>
                        <button
                            onClick={() => setIsShortcutsOpen(!isShortcutsOpen)}
                            aria-expanded={isShortcutsOpen}
                            className="hidden md:flex w-12 h-12 items-center justify-center bg-black/85 border border-white/20 rounded-full text-white shadow-xl hover:bg-white/10 active:scale-95 transition-all"
                            title={`${say('Tastenkürzel', 'Keyboard shortcuts')} (?)`}
                        >
                            <Keyboard size={18} />
                        </button>
                    </div>
                    {isShortcutsOpen && <PlannerShortcuts tools={PLANNER_TOOLS} onClose={() => setIsShortcutsOpen(false)} />}
                </div>
            )}

            {/* Entry Point Tactical Loadout Selection Modal */}
            {isEntryPointModalOpen && (
                <div className="fixed inset-0 z-[9999] bg-black/95 backdrop-blur-2xl flex flex-col animate-fadeIn">
                    <div className="flex items-center justify-between p-6 border-b border-white/10 bg-black/40">
                        <h2 className="text-2xl font-black uppercase italic tracking-tighter text-white flex items-center gap-3">
                            <Flag className="text-green-500" /> {language === 'de' ? 'Einstiegspunkt wählen' : 'Select entry point'}
                        </h2>
                        <button onClick={() => setIsEntryPointModalOpen(false)} className="p-2 bg-white/5 hover:bg-red-500 text-white rounded-full transition-all">
                            <X size={20} />
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto p-6 md:p-12">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
                            {entryPoints.map(ep => (
                                <div
                                    key={ep.id}
                                    onClick={() => chooseEntryPoint(ep)}
                                    className={`flex flex-col rounded-3xl border cursor-pointer group overflow-hidden transition-all duration-300 ${selectedEntryPointId === ep.id
                                            ? 'bg-green-500/10 border-green-500 shadow-[0_0_30px_rgba(34,197,94,0.25)]'
                                            : 'bg-white/[0.02] border-white/10 hover:bg-white/[0.05] hover:border-white/25'
                                        }`}
                                >
                                    <div className="aspect-video bg-white/5 relative overflow-hidden border-b border-white/10">
                                        {renderEntryPointPicture(ep, 'w-full h-full')}
                                        {selectedEntryPointId === ep.id && (
                                            <div className="absolute top-4 right-4 bg-green-500 text-black text-[10px] font-black px-3 py-1.5 rounded-lg shadow-lg uppercase tracking-wider">
                                                {language === 'de' ? 'Ausgewählt' : 'Selected'}
                                            </div>
                                        )}
                                    </div>
                                    <div className="p-5 flex-1 flex flex-col justify-between">
                                        <div>
                                            <h4 className="text-lg font-black uppercase text-white tracking-wide mb-1.5">{ep.name}</h4>
                                            <p className="text-xs text-white/50 leading-relaxed">{getEntryPointInfo(ep)}</p>
                                        </div>
                                        {selectedEntryPointId !== ep.id && (
                                            <button className="w-full mt-6 py-2.5 bg-white/5 group-hover:bg-white/10 border border-white/10 group-hover:border-white/20 text-white text-[11px] font-black uppercase tracking-widest rounded-xl transition-all">
                                                {language === 'de' ? 'Auswählen' : 'Select'}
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
                                const currFloor = currentElement?.floor ?? 0;
                                // The sliders move the object on the plan shown, if that is its floor.
                                const isOnShownFloor = currFloor === activeFloor;
                                const shown = (isOnShownFloor && getShownPosition(currentElement, planView)) || currentElement;
                                const currX = Math.round(shown?.x ?? 50);
                                const currY = Math.round(shown?.y ?? 50);
                                const moveTo = (x: number, y: number) => changeObject(selectedElementForPlacement, it => isOnShownFloor ? placeAt(it, x, y) : { x, y });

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
                                                onChange={(e) => moveTo(parseInt(e.target.value, 10), currY)}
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
                                                onChange={(e) => moveTo(currX, parseInt(e.target.value, 10))}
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
                                                <option key={`bp-spawn-opt-${bp.name || 'floor'}-${idx}`} value={idx}>{getFloorName(idx)}</option>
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
                                                                {isBlue1 ? 'readyormaps' : isBlue2 ? 'Blueprint' : isPlanA || isPlanB ? 'Original' : 'Custom'}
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
                                                    <option key={idx} value={idx}>{getFloorName(idx)}</option>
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
                                            ...startPosition(),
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
                                                <option key={idx} value={idx}>{getFloorName(idx)}</option>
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
                                            ...startPosition(),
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
                                                  <option key={idx} value={idx}>Level {idx + 1}: {getFloorName(idx)} (ID: {idx})</option>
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
                                                  ...startPosition(),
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
                                                          <span className="text-xs font-black text-white uppercase">{getFloorName(idx)}</span>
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
                                                                      message: `Enter new name for "${getFloorName(idx)}":`,
                                                                      inputValue: getFloorName(idx),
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
                                                            <option key={idx} value={idx}>{getFloorName(idx)}</option>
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
                                                            <option key={idx} value={idx}>{getFloorName(idx)}</option>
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
                                                                        <option key={idx} value={idx}>Level {idx + 1}: {getFloorName(idx)}</option>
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
                                                                        <option key={idx} value={idx}>Level {idx + 1}: {getFloorName(idx)}</option>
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
