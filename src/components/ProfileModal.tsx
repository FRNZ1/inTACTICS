import { SlidingHighlight } from './SlidingHighlight';
import { appStorage } from '../lib/appStorage';
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  User, X, LogOut, Users, Search, Mail, Check, Shield, Zap, Award,
  Activity, UserPlus, Trash2, MapPin, ChevronRight, ChevronLeft, FileText, CheckCircle, Plus, Crosshair,
  Skull, ShieldAlert, Filter, Database, AlertTriangle, RefreshCw, Settings, Globe, Cloud, Upload, Lock, Unlock, ExternalLink
} from 'lucide-react';
import {
  getOperatorByUsername, searchOperators, sendFriendRequest,
  createSquad, inviteToSquad, acceptInboxItem, declineInboxItem,
  getUserSquads, setSquadNextMission, leaveSquad, Squad, UserRecord,
  ensureUserSocialFields, getAllSquadsOnSystem, joinSquadDirectly,
  getLocalUsersRaw, saveLocalUsersRaw, deleteOperatorUser, getAllRegisteredUsers,
  removeSquadMember, squadIdentity
} from '../lib/squadDb';
import { refreshDirectory } from '../lib/squadCloud';
import { useSquads } from '../lib/useSquads';
import { SquadConnect } from './SquadConnect';
import { GoogleLoginButton } from './GoogleLoginButton';
import { requestTacticalConfirm } from './TacticalGlobalToast';
import { RON_MAPS } from '../data/Maps/ron_maps.js';
import { POIManagerModal } from './POIManagerModal';
import { SuperadminActivityLogModal } from './SuperadminActivityLogModal';
import { useLanguage } from '../lib/i18n.tsx';
import { onAuthStateChanged } from 'firebase/auth';
import {
  auth,
  checkCloudAdminStatus,
  verifyCloudAdminWithGoogle,
  FIREBASE_CONSOLE_AUTH_URL,
  type CloudAdminStatus
} from '../lib/firebase';
import {
  syncAllLocalToCloud,
  saveMapToCloud,
  hasPendingLocalSync,
  type CloudSyncReport,
  type LocalCustomSnapshot
} from '../lib/cloudCatalog';

export const ProfileModal = ({
  isOpen, onClose, user, authMode, setAuthMode, handleAuth, handleGoogleLogin,
  username, setUsername, password, setPassword, authError,
  handleLogout, openCallsignAccount, callsignError, mapProgress, setActiveTab, initialSubTab,
  onUpdateParentLoadout = undefined,
  localCloudSnapshot = undefined
}: any) => {
  const { language, setLanguage, t } = useLanguage();
  const [activeSubTab, setActiveSubTab] = useState<'stats' | 'squads' | 'search' | 'inbox' | 'settings' | 'admin'>('stats');
  const [showSquadComposition, setShowSquadComposition] = useState<boolean>(false);
  
  const currentUsername = user?.email ? user.email.split('@')[0] : 'Operator';
  const isSuperadmin = currentUsername === 'superadminfortac';
  const { version: squadVersion, cloudState } = useSquads();
  const isCloudReady = cloudState === 'ready';
  /** Name in squads. Differs from the account name if the callsign was chosen separately. */
  const squadName = squadIdentity(currentUsername) as string;

  // Superadmin Modal & Delete Confirmation states
  const [showPoiManager, setShowPoiManager] = useState<boolean>(false);
  const [showActivityLog, setShowActivityLog] = useState<boolean>(false);
  const [userDeleteConfirm, setUserDeleteConfirm] = useState<{ isOpen: boolean; username: string } | null>(null);
  const [adminSearchQuery, setAdminSearchQuery] = useState<string>('');
  const [cloudStatus, setCloudStatus] = useState<CloudAdminStatus>({ authorized: false, uid: null });
  const [isSyncingCloud, setIsSyncingCloud] = useState<boolean>(false);
  const [isVerifyingCloud, setIsVerifyingCloud] = useState<boolean>(false);
  const [cloudSyncReport, setCloudSyncReport] = useState<CloudSyncReport | null>(null);
  const [pendingSyncFlag, setPendingSyncFlag] = useState<boolean>(() => hasPendingLocalSync());

  useEffect(() => {
    if (isOpen && initialSubTab) {
      setActiveSubTab(initialSubTab);
    }
  }, [isOpen, initialSubTab]);

  useEffect(() => {
    if (!isSuperadmin) return;
    let mounted = true;
    const refreshStatus = async () => {
      const status = await checkCloudAdminStatus();
      if (mounted) {
        setCloudStatus(status);
        setPendingSyncFlag(hasPendingLocalSync());
      }
    };
    refreshStatus();
    const unsubAuth = onAuthStateChanged(auth, () => {
      refreshStatus();
    });
    const onPendingEvt = () => {
      if (mounted) setPendingSyncFlag(hasPendingLocalSync());
    };
    window.addEventListener('intactics-cloud-status', onPendingEvt);
    return () => {
      mounted = false;
      unsubAuth();
      window.removeEventListener('intactics-cloud-status', onPendingEvt);
    };
  }, [isSuperadmin, isOpen]);

  const isSuperadminLogin = username?.trim().toLowerCase() === 'superadminfortac';

  const handleVerifyCloudAccess = async () => {
    setIsVerifyingCloud(true);
    try {
      const res = await verifyCloudAdminWithGoogle();
      setCloudStatus(res.status);
      showToast(res.message, !res.success);
      return res.success;
    } finally {
      setIsVerifyingCloud(false);
    }
  };

  const handleSyncAllToCloud = async () => {
    setIsSyncingCloud(true);
    setCloudSyncReport(null);
    try {
      let authorized = cloudStatus.authorized;
      if (!authorized) {
        const res = await verifyCloudAdminWithGoogle();
        setCloudStatus(res.status);
        authorized = res.success;
        if (!authorized) {
          showToast(res.message, true);
          return;
        }
      }
      const report = await syncAllLocalToCloud(localCloudSnapshot);
      setCloudSyncReport(report);
      setPendingSyncFlag(hasPendingLocalSync());
      if (report.success) {
        showToast('Alle lokalen Änderungen wurden global in der Cloud gespeichert!');
      } else {
        showToast(report.error || 'Cloud-Sync fehlgeschlagen.', true);
      }
    } finally {
      setIsSyncingCloud(false);
    }
  };

  const getCombinedProfileRonMaps = () => {
    let customRonMaps: any[] = [];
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
      if (best?.ronMaps && Array.isArray(best.ronMaps)) {
        customRonMaps = best.ronMaps;
      }
    } catch (_) {}
    const customIds = new Set(customRonMaps.map((m: any) => m.id));
    const baseFiltered = RON_MAPS.filter(m => !customIds.has(m.id));
    return [...baseFiltered, ...customRonMaps];
  };

  const allProfileRonMaps = getCombinedProfileRonMaps();

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [newSquadName, setNewSquadName] = useState('');
  const [selectedOperator, setSelectedOperator] = useState<any | null>(null);
  const [sysMessage, setSysMessage] = useState<{ text: string; isError?: boolean } | null>(null);
  const [userSquads, setUserSquads] = useState<Squad[]>([]);
  const [activeSquad, setActiveSquad] = useState<Squad | null>(null);

  const isLoggedIn = user && !user.isAnonymous;
  const [expandedOtherSquadId, setExpandedOtherSquadId] = useState<string | null>(null);

  // Trigger system toast briefly
  const showToast = (text: string, isError = false) => {
    setSysMessage({ text, isError });
    setTimeout(() => setSysMessage(null), 4000);
  };

  // Reload squads
  const reloadSquadsInfo = () => {
    if (!isLoggedIn) return;
    const sqs = getUserSquads(currentUsername);
    setUserSquads(sqs);
    if (sqs.length > 0) {
      // Set first squad as active by default if none selected
      if (!activeSquad || !sqs.some(s => s.id === activeSquad.id)) {
        setActiveSquad(sqs[0]);
      } else {
        const fresh = sqs.find(s => s.id === activeSquad.id);
        if (fresh) setActiveSquad(fresh);
      }
    } else {
      setActiveSquad(null);
    }
  };

  useEffect(() => {
    setShowSquadComposition(false);
  }, [activeSquad?.id, activeSubTab]);

  const handlePubgLoadoutPreference = (field: string, value: string) => {
    if (!isLoggedIn) return;
    try {
      const users = getLocalUsersRaw();
      const cleanUsername = currentUsername.trim().toLowerCase();
      const userRecord = users[cleanUsername];
      if (userRecord) {
        const currentLoadout = userRecord.globalStandardLoadout || {};
        const updatedLoadout = { ...currentLoadout, [field]: value };
        users[cleanUsername] = { ...userRecord, globalStandardLoadout: updatedLoadout };
        saveLocalUsersRaw(users);
        showToast("PUBG reconnaissance file updated.");
        
        if (onUpdateParentLoadout) {
          onUpdateParentLoadout(updatedLoadout);
        }
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    if (isOpen && isLoggedIn) {
      reloadSquadsInfo();
    }
  }, [isOpen, isLoggedIn, activeSubTab, squadVersion]);

  useEffect(() => {
    if (isOpen && activeSubTab === 'squads') refreshDirectory();
  }, [isOpen, activeSubTab, isCloudReady]);

  if (!isOpen) return null;

  const records = mapProgress || {};
  const completedMissionsCount = Object.keys(records).length;
  const rankCounts = Object.values(records).reduce((acc: any, curr: any) => {
    acc[curr.rank] = (acc[curr.rank] || 0) + 1;
    return acc;
  }, {});

  // Fetch current user details
  const myDetails = isLoggedIn ? getOperatorByUsername(squadName) : null;
  const unreadInboxCount = myDetails?.inbox?.length || 0;

  // Search Operators
  const latestSearch = useRef('');
  const handleOperatorSearch = async (q: string) => {
    setSearchQuery(q);
    latestSearch.current = q;
    if (!q.trim()) {
      setSearchResults([]);
      return;
    }
    const results = await searchOperators(q, squadName);
    // A slower answer to an earlier input must not replace the current one.
    if (latestSearch.current === q) setSearchResults(results);
  };

  /** Runs a squad action and shows its answer. */
  const runSquadAction = async (action: Promise<{ success: boolean; message: string }>) => {
    const res = await action;
    showToast(res.message, !res.success);
    reloadSquadsInfo();
    return res.success;
  };

  const handleCreateSquad = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSquadName.trim()) return;
    const res = await createSquad(newSquadName, squadName);
    showToast(res.message, !res.success);
    if (!res.success) return;
    setNewSquadName('');
    reloadSquadsInfo();
    if (res.squad) setActiveSquad(res.squad);
  };

  const handleSendFriendRequest = (targetName: string) => runSquadAction(sendFriendRequest(squadName, targetName));
  const handleInviteToSquad = (targetName: string, sId: string) => runSquadAction(inviteToSquad(squadName, targetName, sId));
  const handleAcceptInbox = (id: string) => runSquadAction(acceptInboxItem(squadName, id));
  const handleDeclineInbox = (id: string) => runSquadAction(declineInboxItem(squadName, id));
  const handleSetNextMission = (sId: string, mapId: string) => runSquadAction(setSquadNextMission(sId, mapId || null));

  const handleLeaveSquad = async (squad: Squad) => {
    const isLeader = squad.leader === squadName;
    const confirmed = await requestTacticalConfirm({
      title: isLeader ? t('squad_disband_title', 'Disband squad?') : t('squad_leave_title', 'Leave squad?'),
      message: isLeader
        ? t('squad_disband_text', 'You are the leader. If you leave, the squad and all its plans are deleted for everyone.')
        : t('squad_leave_text', 'You will no longer see the plans of this squad.'),
      confirmLabel: isLeader ? t('squad_disband_btn', 'Disband') : t('squad_leave', 'Leave'),
      cancelLabel: t('btn_cancel', 'Cancel'),
      variant: 'danger',
    });
    if (confirmed) runSquadAction(leaveSquad(squadName, squad.id));
  };

  const handleRemoveMember = async (squad: Squad, member: string) => {
    const confirmed = await requestTacticalConfirm({
      title: t('squad_remove_title', 'Remove operator?'),
      message: `${member}: ${t('squad_remove_text', 'This operator will no longer see the plans of this squad.')}`,
      confirmLabel: t('squad_remove_btn', 'Remove'),
      cancelLabel: t('btn_cancel', 'Cancel'),
      variant: 'danger',
    });
    if (confirmed) runSquadAction(removeSquadMember(squad.id, member));
  };

  // Helper: Display Operator career badge
  const getRankBadge = (username: string) => {
    const op = getOperatorByUsername(username);
    if (!op || !op.mapProgress) return 'Rekrut';
    const count = Object.keys(op.mapProgress).length;
    if (count >= 10) return 'Legende';
    if (count >= 5) return 'Veteran';
    if (count >= 2) return 'Spezialist';
    return 'Rekrut';
  };

  return (
    <div className="fixed inset-0 z-[10000] pointer-events-none">
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        exit={{ opacity: 0 }} 
        className="absolute inset-0 bg-black/40 backdrop-blur-md pointer-events-auto"
        onClick={onClose}
      />
      <motion.div
        initial={{ opacity: 0, x: 300 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 300 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="absolute top-0 right-0 bottom-0 w-full sm:w-[480px] bg-black/40 backdrop-blur-[60px] border-l border-white/10 flex flex-col shadow-2xl overflow-hidden font-sans pointer-events-auto"
      >
      {/* HEADER */}
      <div className="flex items-center justify-between p-5 border-b border-white/10 bg-black/40">
        <div>
          <h2 className="text-xl font-black uppercase italic tracking-tighter text-white flex items-center gap-2.5">
            <User size={20} className={isLoggedIn ? "text-blue-500 animate-pulse" : "text-white/40"} />
            {isLoggedIn 
              ? t('dossier_title', 'OPERATOR DOSSIER') 
              : (activeSubTab === 'settings' ? t('settings_header', 'SYSTEM SETTINGS') : t('dossier_auth_title', 'AUTHENTICATION'))
            }
          </h2>
          {isLoggedIn ? (
            <p className="text-[9px] font-mono tracking-widest text-white/40 uppercase mt-0.5">
              {t('dossier_status_ready', 'Status: Ready for Duty')} // {currentUsername}
            </p>
          ) : (
            <p className="text-[9px] font-mono tracking-widest text-white/40 uppercase mt-0.5">
              inTACTICS // {activeSubTab === 'settings' ? t('dossier_tab_settings', 'Settings') : t('dossier_auth_title', 'Authentication')}
            </p>
          )}
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setActiveSubTab(activeSubTab === 'settings' ? 'stats' : 'settings')}
            title={t('dossier_tab_settings', 'Settings')}
            className={`p-2 rounded-full transition-colors cursor-pointer ${
              activeSubTab === 'settings'
                ? 'bg-blue-600/30 text-blue-400 border border-blue-500/40'
                : 'hover:bg-white/10 text-white/60 hover:text-white'
            }`}
          >
            <Settings size={17} />
          </button>
          <button onClick={onClose} className="p-2 hover:bg-red-500/20 text-white rounded-full transition-colors cursor-pointer">
            <X size={18} />
          </button>
        </div>
      </div>

      {/* NOTIFICATION TOAST */}
      <AnimatePresence>
        {sysMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            className={`mx-5 mt-4 p-3 rounded-xl border text-[11px] font-bold uppercase tracking-wide flex items-center gap-2 z-50 shadow-lg ${
              sysMessage.isError ? 'bg-red-950/80 border-red-500/50 text-red-300' : 'bg-blue-950/80 border-blue-500/50 text-blue-300'
            }`}
          >
            <Shield size={14} className="shrink-0 animate-pulse" />
            <span className="flex-1">{sysMessage.text}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex-1 flex flex-col min-h-0">
        {!isLoggedIn && activeSubTab !== 'settings' ? (
          /* AUTH LOGIN/REGISTER MODE */
          <div className="flex-1 overflow-y-auto p-6 space-y-6 flex flex-col justify-center">
            {/* Quick Language Toggle on Auth Screen */}
            <div className="flex justify-center items-center gap-2">
              <span className="text-[10px] font-mono uppercase text-white/40 flex items-center gap-1">
                <Globe size={12} /> {t('settings_language_title', 'Language')}:
              </span>
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 rounded-full text-[10px] font-mono font-black uppercase transition-all cursor-pointer ${
                  language === 'en' ? 'bg-blue-600 text-white shadow' : 'bg-white/5 text-white/40 hover:text-white'
                }`}
              >
                EN English
              </button>
              <button
                type="button"
                onClick={() => setLanguage('de')}
                className={`px-3 py-1 rounded-full text-[10px] font-mono font-black uppercase transition-all cursor-pointer ${
                  language === 'de' ? 'bg-red-600 text-white shadow' : 'bg-white/5 text-white/40 hover:text-white'
                }`}
              >
                DE Deutsch
              </button>
            </div>

            <div className="text-center space-y-2 max-w-sm mx-auto mb-4">
              <div className="w-16 h-16 bg-blue-500/10 border border-blue-500/30 rounded-2xl flex items-center justify-center text-blue-500 mx-auto">
                <Shield size={32} />
              </div>
              <h3 className="text-lg font-black uppercase italic text-white tracking-widest">TACTICAL NETWORK</h3>
              <p className="text-xs text-white/50">{t('hub_desc', 'Join the verified inTACTICS command network, apply as squad leader, and coordinate operations.')}</p>
            </div>

            <form onSubmit={handleAuth} className="space-y-4 max-w-sm mx-auto w-full">
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-white/60 mb-2">{t('auth_callsign', 'Operator Callsign (Username)')}</label>
                <input type="text" required value={username} onChange={(e) => setUsername(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white font-mono text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" placeholder="e.g. striker_01" />
              </div>
              {!isSuperadminLogin && (
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-white/60 mb-2">{t('auth_password', 'Access Encryption (Password)')}</label>
                <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white font-mono text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" placeholder="••••••••" />
              </div>
              )}
              {authError && <p className="text-red-400 text-[10px] font-black uppercase tracking-wider">{authError}</p>}
              <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black uppercase tracking-widest text-xs py-3 rounded-xl transition-all shadow-lg shadow-blue-600/20 hover:scale-[1.02] cursor-pointer">
                {isSuperadminLogin ? t('auth_google', 'Sign in with Google') : authMode === 'login' ? t('auth_btn_login', 'Authenticate') : t('auth_btn_register', 'Register Operator')}
              </button>
            </form>
            {!isSuperadminLogin && <div className="max-w-sm mx-auto w-full"><GoogleLoginButton onClick={handleGoogleLogin} /></div>}
            <button onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')} className="w-full text-[10px] text-white/40 hover:text-white uppercase font-black tracking-[0.2em] transition-all cursor-pointer">
              {authMode === 'login' ? t('auth_switch_to_reg', 'New to territory? Request service number') : t('auth_switch_to_login', 'Already registered? Report for duty')}
            </button>
          </div>
        ) : (
          /* SETTINGS OR LOGGED IN NAVIGATION CONTROLS */
          <>
            {!isLoggedIn ? (
              <div className="flex items-center justify-between p-3 border-b border-white/10 bg-black/40">
                <button
                  type="button"
                  onClick={() => setActiveSubTab('stats')}
                  className="flex items-center gap-1.5 text-xs text-blue-400 hover:text-blue-300 font-mono uppercase font-bold cursor-pointer"
                >
                  <ChevronLeft size={14} /> {t('auth_switch_to_login', 'Back to Authentication')}
                </button>
                <span className="text-[10px] font-mono text-white/40 uppercase">{t('dossier_tab_settings', 'Settings')}</span>
              </div>
            ) : (
              /* SUB-TABS SELECTOR */
              <div className="relative flex border-b border-white/5 bg-black/20 p-2 gap-1 shrink-0 overflow-x-auto no-scrollbar">
                <SlidingHighlight className="rounded-lg bg-white/10 ring-1 ring-inset ring-white/10" />
                {[
                  { id: 'stats', label: t('dossier_tab_dossier', 'Dossier'), icon: FileText },
                  { id: 'squads', label: t('dossier_tab_squads', 'Squads'), icon: Users },
                  { id: 'search', label: t('dossier_tab_operators', 'Operators'), icon: Search },
                  { id: 'inbox', label: t('dossier_tab_inbox', 'Inbox'), icon: Mail, count: unreadInboxCount },
                  { id: 'settings', label: t('dossier_tab_settings', 'Settings'), icon: Settings },
                  ...(isSuperadmin ? [{ id: 'admin', label: t('dossier_tab_admin', 'Admin'), icon: ShieldAlert }] : [])
                ].map(tab => (
                  <button
                    key={tab.id}
                    data-chosen={activeSubTab === tab.id}
                    onClick={() => { setActiveSubTab(tab.id as any); setSelectedOperator(null); }}
                    className={`flex-1 flex flex-col md:flex-row items-center justify-center gap-1.5 py-2.5 rounded-lg text-[9px] md:text-[10px] font-black uppercase tracking-wider transition-colors duration-200 relative cursor-pointer ${
                      activeSubTab === tab.id ? 'text-white' : 'text-white/40 hover:text-white'
                    }`}
                  >
                    <tab.icon size={12} className={activeSubTab === tab.id ? "text-blue-400" : ""} />
                    <span>{tab.label}</span>
                    {tab.count !== undefined && tab.count > 0 && (
                      <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[8px] h-4 min-w-[16px] px-1 rounded-full flex items-center justify-center font-bold animate-pulse">
                        {tab.count}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}

            {/* TAB CONTENT HOUSING */}
            <div key={activeSubTab} className="dossier-tab flex-1 overflow-y-auto [scrollbar-gutter:stable] p-5 space-y-6 min-h-0">
              
              {/* DOSSIER & STATISTICS TAB */}
              {activeSubTab === 'stats' && (
                <div className="space-y-6 animate-fadeIn">
                  {/* Operator card */}
                  <div className="flex items-center gap-4 bg-white/[0.02] border border-white/5 p-4 rounded-2xl">
                    <div className="w-14 h-14 bg-gradient-to-tr from-blue-600/30 to-blue-400/10 rounded-2xl border border-blue-500/50 flex items-center justify-center text-blue-400 shadow-inner shadow-blue-500/20">
                      <User size={24} />
                    </div>
                    <div className="overflow-hidden flex-1">
                      <p className="text-[9px] text-white/40 font-black tracking-widest uppercase">{t('dossier_operator_class', 'Operator Class-S')}</p>
                      <h3 className="text-xl font-black italic uppercase text-white tracking-tight truncate">{currentUsername}</h3>
                      <p className="text-[10px] font-mono text-blue-400/80 uppercase tracking-wider mt-0.5">{getRankBadge(currentUsername)}</p>
                    </div>
                  </div>

                  {/* Career records list */}
                  <div className="space-y-3">
                    <h4 className="text-[10px] uppercase font-black tracking-[0.2em] text-white/40 border-b border-white/10 pb-2 flex items-center gap-1.5">
                      <Award size={12} /> {t('dossier_career_eval', 'Service Record & Field Evaluations')}
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-black/40 border border-white/10 rounded-xl p-4 text-center shadow-lg">
                        <p className="text-[9px] font-bold text-white/40 uppercase tracking-widest">{t('stats_missions_completed', 'Completed Missions')}</p>
                        <p className="text-3xl font-black italic mt-1 text-white">{completedMissionsCount}</p>
                      </div>
                      <div className="bg-black/40 border border-white/10 rounded-xl p-4 text-center shadow-lg">
                        <p className="text-[9px] font-bold text-white/40 uppercase tracking-widest">{t('stats_s_class_ratings', 'S-Class Ratings')}</p>
                        <p className="text-3xl font-black italic mt-1 text-blue-400">{rankCounts['S'] || 0}</p>
                      </div>
                    </div>
                  </div>

                  {/* Standard Loadout Summary */}
                  {myDetails?.globalStandardLoadout && (
                    <div className="space-y-3 bg-black/40 border border-white/5 rounded-2xl p-4 shadow-xl">
                      <h4 className="text-[10px] uppercase font-black tracking-[0.2em] text-white/50 border-b border-white/5 pb-2 flex items-center gap-1.5 font-mono">
                        <Zap size={11} className="text-blue-400" /> {t('ron_standard_loadout', 'Standard Loadout (Ready or Not)')}
                      </h4>
                      <div className="space-y-2 text-[11px] font-mono text-white/80">
                        <div className="flex justify-between py-1 border-b border-white/[0.02]">
                          <span className="text-white/40 uppercase">{t('stat_primary', 'Primary:')}</span>
                          <span className="font-bold text-white uppercase">{myDetails.globalStandardLoadout.primary || 'Default'}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-white/[0.02]">
                          <span className="text-white/40 uppercase">{t('stat_secondary', 'Secondary:')}</span>
                          <span className="font-bold text-white uppercase">{myDetails.globalStandardLoadout.secondary || 'Default'}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-white/[0.02]">
                          <span className="text-white/40 uppercase">{t('stat_armor', 'Armor:')}</span>
                          <span className="font-bold text-blue-400 uppercase">{myDetails.globalStandardLoadout.armor || 'Default'}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-white/[0.02]">
                          <span className="text-white/40 uppercase">{t('stat_tactical', 'Tactical:')}</span>
                          <span className="font-bold text-white uppercase truncate max-w-[200px]">{myDetails.globalStandardLoadout.longTactical || 'None'}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* PUBG Standard Loadout Summary */}
                  {myDetails?.globalStandardLoadout && (
                    <div className="space-y-3 bg-black/40 border border-yellow-500/10 rounded-2xl p-4 shadow-xl relative overflow-hidden">
                      <div className="absolute top-0 inset-x-0 h-[1.5px] bg-yellow-500/30" />
                      <h4 className="text-[10px] uppercase font-black tracking-[0.2em] text-yellow-500 border-b border-white/5 pb-2 flex items-center gap-1.5 font-mono">
                        <Crosshair size={11} className="text-yellow-500" /> {t('pubg_standard_loadout', 'Standard Loadout (PUBG)')}
                      </h4>
                      <div className="space-y-2 text-[11px] font-mono text-white/80">
                        <div className="flex justify-between py-1 border-b border-white/[0.02]">
                          <span className="text-white/40 uppercase">{t('hub_service_weapon', 'Duty Weapon:')}</span>
                          <span className="font-bold text-white uppercase">
                            {myDetails.globalStandardLoadout.pubgFavoriteWeapon === 'pubg_m416' ? 'M416 (AR)' :
                             myDetails.globalStandardLoadout.pubgFavoriteWeapon === 'pubg_beryl' ? 'Beryl M762 (AR)' :
                             myDetails.globalStandardLoadout.pubgFavoriteWeapon === 'pubg_akm' ? 'AKM (AR)' :
                             myDetails.globalStandardLoadout.pubgFavoriteWeapon === 'pubg_mini14' ? 'Mini 14 (DMR)' :
                             myDetails.globalStandardLoadout.pubgFavoriteWeapon === 'pubg_kar98k' ? 'Kar98k (SR)' :
                             myDetails.globalStandardLoadout.pubgFavoriteWeapon === 'pubg_m24' ? 'M24 (SR)' :
                             'M416 (AR)'}
                          </span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-white/[0.02]">
                          <span className="text-white/40 uppercase">{t('hub_vehicle', 'Field Transport:')}</span>
                          <span className="font-bold text-white uppercase">
                            {myDetails.globalStandardLoadout.pubgFavoriteVehicle === 'pubg_uaz' ? 'UAZ' :
                             myDetails.globalStandardLoadout.pubgFavoriteVehicle === 'pubg_dacia' ? 'Dacia 1300' :
                             myDetails.globalStandardLoadout.pubgFavoriteVehicle === 'pubg_buggy' ? 'Buggy' :
                             myDetails.globalStandardLoadout.pubgFavoriteVehicle === 'pubg_motorglider' ? 'Motor Glider' :
                             'UAZ'}
                          </span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-white/[0.02]">
                          <span className="text-white/40 uppercase">{t('hub_home_region', 'Primary Sector:')}</span>
                          <span className="font-bold text-yellow-500 uppercase">
                            {myDetails.globalStandardLoadout.pubgFavoriteMap === 'pubg_erangel' ? 'Erangel' :
                             myDetails.globalStandardLoadout.pubgFavoriteMap === 'pubg_miramar' ? 'Miramar' :
                             myDetails.globalStandardLoadout.pubgFavoriteMap === 'pubg_sanhok' ? 'Sanhok' :
                             myDetails.globalStandardLoadout.pubgFavoriteMap === 'pubg_vikendi' ? 'Vikendi' :
                             myDetails.globalStandardLoadout.pubgFavoriteMap === 'pubg_rondo' ? 'Rondo' :
                             'Erangel'}
                          </span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-white/[0.02]">
                          <span className="text-white/40 uppercase">{t('hub_survival_rank', 'Survival Rank:')}</span>
                          <span className="font-bold text-amber-400 uppercase">{myDetails.globalStandardLoadout.pubgSurvivalRank || 'GOLD'}</span>
                        </div>
                        <div className="flex justify-between py-1">
                          <span className="text-white/40 uppercase">{t('hub_extractions', 'Extractions:')}</span>
                          <span className="font-black text-white">{myDetails.globalStandardLoadout.pubgChickenDinners || '0'} Dinners</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* PUBG Recon Profile Preferences */}
                  {isLoggedIn && (
                    <div className="space-y-4 bg-black/40 border border-yellow-500/15 rounded-2xl p-4 shadow-xl relative overflow-hidden">
                      <div className="absolute top-0 inset-x-0 h-[1.5px] bg-yellow-500/35" />
                      
                      <h4 className="text-[10px] uppercase font-black tracking-[0.2em] text-yellow-500 border-b border-white/5 pb-2.5 flex items-center gap-1.5 font-mono">
                        <Crosshair size={12} className="text-yellow-500 animate-spin-slow" /> PUBG Recon Classification
                      </h4>

                      <div className="space-y-3 text-xs">
                        <div className="grid grid-cols-2 gap-3 font-mono text-[10px] text-white/55">
                          <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3 text-center">
                            <span className="block text-[8px] text-white/40 uppercase tracking-widest font-sans mb-0.5">Explored Zones</span>
                            <span className="text-base font-black italic mt-1 text-white">9 / 9 Maps</span>
                          </div>
                          <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3 text-center">
                            <span className="block text-[8px] text-white/40 uppercase tracking-widest font-sans mb-0.5">Recon Channel</span>
                            <span className="text-green-400 font-black tracking-widest uppercase">RADAR ON</span>
                          </div>
                        </div>

                        <div className="space-y-2.5 border-t border-white/5 pt-3">
                          <span className="text-[9px] font-mono font-black text-white/45 uppercase tracking-wider block">{t('recon_preferences', 'Reconnaissance Preferences:')}</span>
                          
                          <div className="space-y-2">
                            {/* Preferred Weapon */}
                            <div className="flex flex-col gap-1">
                              <span className="text-[8px] text-white/40 uppercase font-bold font-mono">{t('fav_weapon_pubg', 'Preferred Service Weapon (PUBG):')}</span>
                              <select 
                                value={myDetails?.globalStandardLoadout?.pubgFavoriteWeapon || 'pubg_m416'}
                                onChange={(e) => {
                                  handlePubgLoadoutPreference('pubgFavoriteWeapon', e.target.value);
                                }}
                                className="w-full bg-black/60 border border-white/10 hover:border-yellow-500/40 rounded-xl px-3 py-2 text-xs text-white font-bold uppercase transition-all"
                              >
                                <option value="pubg_m416">M416 (AR)</option>
                                <option value="pubg_beryl">Beryl M762 (AR)</option>
                                <option value="pubg_akm">AKM (AR)</option>
                                <option value="pubg_mini14">Mini 14 (DMR)</option>
                                <option value="pubg_kar98k">Kar98k (SR)</option>
                                <option value="pubg_m24">M24 (SR)</option>
                              </select>
                            </div>

                            {/* Preferred Vehicle */}
                            <div className="flex flex-col gap-1">
                              <span className="text-[8px] text-white/40 uppercase font-bold font-mono">{t('fav_vehicle_pubg', 'Preferred Vehicle (PUBG):')}</span>
                              <select 
                                value={myDetails?.globalStandardLoadout?.pubgFavoriteVehicle || 'pubg_uaz'}
                                onChange={(e) => {
                                  handlePubgLoadoutPreference('pubgFavoriteVehicle', e.target.value);
                                }}
                                className="w-full bg-black/60 border border-white/10 hover:border-yellow-500/40 rounded-xl px-3 py-2 text-xs text-white font-bold uppercase transition-all"
                              >
                                <option value="pubg_uaz">UAZ (Off-Road SUV)</option>
                                <option value="pubg_dacia">Dacia 1300 (Sedan)</option>
                                <option value="pubg_buggy">Buggy (Light Buggy)</option>
                                <option value="pubg_motorglider">Motor-Glider (Aircraft)</option>
                              </select>
                            </div>

                            {/* Preferred Tactics Center Map Drop */}
                            <div className="flex flex-col gap-1">
                              <span className="text-[8px] text-white/40 uppercase font-bold font-mono">{t('primary_theater', 'Primary Operating Theater:')}</span>
                              <select 
                                value={myDetails?.globalStandardLoadout?.pubgFavoriteMap || 'pubg_erangel'}
                                onChange={(e) => {
                                  handlePubgLoadoutPreference('pubgFavoriteMap', e.target.value);
                                }}
                                className="w-full bg-black/60 border border-white/10 hover:border-yellow-500/40 rounded-xl px-3 py-2 text-xs text-white font-bold uppercase transition-all"
                              >
                                <option value="pubg_erangel">Erangel (Eastern Europe)</option>
                                <option value="pubg_miramar">Miramar (Desert)</option>
                                <option value="pubg_sanhok">Sanhok (Jungle)</option>
                                <option value="pubg_vikendi">Vikendi (Snow)</option>
                                <option value="pubg_rondo">Rondo (East Asia)</option>
                              </select>
                            </div>

                            {/* PUBG Survival Rank Selection */}
                            <div className="flex flex-col gap-1">
                              <span className="text-[8px] text-white/40 uppercase font-bold font-mono">{t('survival_rank', 'Survival Tier / Rank:')}</span>
                              <select 
                                value={myDetails?.globalStandardLoadout?.pubgSurvivalRank || 'Gold'}
                                onChange={(e) => {
                                  handlePubgLoadoutPreference('pubgSurvivalRank', e.target.value);
                                }}
                                className="w-full bg-black/60 border border-white/10 hover:border-yellow-500/40 rounded-xl px-3 py-2 text-xs text-white font-bold uppercase transition-all"
                              >
                                <option value="Bronze">Bronze (Rekrut)</option>
                                <option value="Silber">Silber (Spezialist)</option>
                                <option value="Gold">Gold (Veteran)</option>
                                <option value="Platin">Platin (Elite)</option>
                                <option value="Diamant">Diamant (Meister)</option>
                                <option value="Meister">Meister (Survivor)</option>
                                <option value="Grandmaster">Grandmaster (Legende)</option>
                              </select>
                            </div>

                            {/* PUBG Chicken Dinners Input */}
                            <div className="flex flex-col gap-1">
                              <span className="text-[8px] text-white/40 uppercase font-bold font-mono">Evakuierungen (Chicken Dinners):</span>
                              <input 
                                type="number" 
                                min="0"
                                max="999"
                                value={myDetails?.globalStandardLoadout?.pubgChickenDinners || '0'}
                                onChange={(e) => {
                                  handlePubgLoadoutPreference('pubgChickenDinners', e.target.value);
                                }}
                                className="w-full bg-black/60 border border-white/10 hover:border-yellow-500/40 rounded-xl px-3 py-2 text-xs text-white font-bold transition-all"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Profile Logout */}
                  <div className="pt-4 border-t border-white/5">
                    <button onClick={handleLogout} className="w-full flex items-center justify-center gap-2 p-3.5 bg-red-600/10 hover:bg-red-600/20 text-red-500 border border-red-500/20 hover:border-red-500/40 rounded-xl font-black uppercase text-xs tracking-widest transition-all">
                      <LogOut size={14} /> End Session
                    </button>
                  </div>
                </div>
              )}

              {/* SQUADS TAB - JOIN AND LEAD MULTIPLE SQUADS */}
              {activeSubTab === 'squads' && (
                <div className="space-y-6 animate-fadeIn">
                  <SquadConnect key={currentUsername} localName={currentUsername} language={language} onOpenCallsign={openCallsignAccount} callsignError={callsignError} />
                  {/* Active Squad Details */}
                  {activeSquad ? (
                    <div className="space-y-6">
                      {/* Squad Header Widget */}
                      <div className="bg-gradient-to-br from-blue-950/30 to-black/80 border border-blue-500/30 p-5 rounded-2xl shadow-xl space-y-4">
                        <div className="flex items-start justify-between">
                          <div>
                            <span className="text-[8px] bg-blue-500/10 border border-blue-500/30 text-blue-400 font-mono py-0.5 px-2 rounded-full uppercase tracking-widest">
                              AKTIVE EINSATZGRUPPE
                            </span>
                            <h3 className="text-2xl font-black italic text-white uppercase mt-1 leading-none">{activeSquad.name}</h3>
                          </div>
                          <button
                            onClick={() => handleLeaveSquad(activeSquad)}
                            className="p-1 px-3 text-[9px] hover:bg-red-500 hover:text-white border border-red-500/40 text-red-400 rounded-lg font-black uppercase tracking-widest transition-colors"
                            title="Squad verlassen"
                          >
                            {t('squad_leave', 'Leave')}
                          </button>
                        </div>

                        <div className="grid grid-cols-2 gap-3 text-xs border-t border-white/5 pt-3">
                          <div>
                            <p className="text-[9px] text-white/40 uppercase font-bold tracking-widest mb-0.5">{t('squad_leader', 'Squad Leader')}</p>
                            <p className="font-black text-white uppercase flex items-center gap-1">
                              <Shield size={10} className="text-green-400" />
                              {activeSquad.leader} {activeSquad.leader === squadName && `(${t('common_you', 'You')})`}
                            </p>
                          </div>
                          <div>
                            <p className="text-[9px] text-white/40 uppercase font-bold tracking-widest mb-0.5">{t('squad_roster_count', 'Personnel')}</p>
                            <p className="font-bold text-white">{activeSquad.members.length}/5 {t('squad_operators', 'Operators')}</p>
                          </div>
                        </div>

                        {/* NEXT MISSION SITE TARGETED BY SQUAD LEADER */}
                        <div className="border-t border-white/5 pt-3">
                          <p className="text-[9px] text-white/40 uppercase font-bold tracking-widest mb-1.5">{t('squad_next_mission', 'Next Mission Site')}</p>
                          {activeSquad.leader === squadName ? (
                            /* LEADER SELECTION */
                            <select
                              value={activeSquad.nextMissionMapId || ''}
                              onChange={(e) => handleSetNextMission(activeSquad.id, e.target.value)}
                              className="w-full bg-black/60 border border-white/10 hover:border-blue-500/50 rounded-xl px-3 py-2 text-xs text-white font-bold uppercase transition-all"
                            >
                              <option value="">{t('squad_chronological', '-- Chronological Order --')}</option>
                              {allProfileRonMaps.map((m, mIdx) => (
                                <option key={`squad-map-opt-${m.id}-${mIdx}`} value={m.id}>
                                  {m.name} ({m.codename})
                                </option>
                              ))}
                            </select>
                          ) : (
                            /* MEMBER VIEW */
                            <div className="flex items-center gap-2 bg-black/60 border border-white/5 p-2 rounded-xl">
                              <MapPin size={12} className="text-blue-400" />
                              <span className="text-xs font-black uppercase text-white truncate">
                                {activeSquad.nextMissionMapId
                                  ? allProfileRonMaps.find(m => m.id === activeSquad.nextMissionMapId)?.name || activeSquad.nextMissionMapId
                                  : t('squad_chronological_short', 'Chronological Order')}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* SQUAD MEMBERS (MAX 5) MENU LIST */}
                      <div className="space-y-3">
                        <button 
                          type="button"
                          onClick={() => setShowSquadComposition(!showSquadComposition)}
                          className="w-full flex items-center justify-between border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] p-3.5 rounded-xl transition-all cursor-pointer text-left focus:outline-none"
                        >
                          <div className="flex items-center gap-2">
                            <Users size={14} className="text-blue-400" />
                            <span className="text-[10px] uppercase font-black tracking-[0.15em] text-white font-mono">
                              {t('squad_composition', 'Squad Composition')} ({activeSquad.members.length}/5)
                            </span>
                          </div>
                          <span className="text-[10px] font-mono text-blue-400 font-bold uppercase tracking-wider">
                            {showSquadComposition ? t('squad_collapse', 'Collapse ▲') : t('squad_view_roster', 'View Roster ▼')}
                          </span>
                        </button>

                        {showSquadComposition && (
                          <motion.div 
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="space-y-2 mt-2"
                          >
                            {activeSquad.members.map((member, mIdx) => (
                              <div
                                key={`${member}-${mIdx}`}
                                onClick={() => {
                                  const details = getOperatorByUsername(member);
                                  if (details) setSelectedOperator(ensureUserSocialFields(details));
                                }}
                                className="flex items-center justify-between bg-white/[0.01] border border-white/5 hover:border-white/15 p-3 rounded-xl cursor-pointer transition-colors group"
                              >
                                <div className="flex items-center gap-2.5 overflow-hidden">
                                  <div className={`w-2 h-2 rounded-full ${member === activeSquad.leader ? 'bg-green-400 animate-pulse' : 'bg-blue-400'}`} />
                                  <span className="text-xs font-black uppercase text-white truncate tracking-wide group-hover:text-blue-400 transition-colors">
                                    {member}
                                  </span>
                                  {member === activeSquad.leader && (
                                    <span className="text-[8px] border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 rounded px-1.5 py-0.5 font-black uppercase font-mono">
                                      Leader
                                    </span>
                                  )}
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className="text-[9px] uppercase font-bold text-white/40">{getRankBadge(member)}</span>
                                  {activeSquad.leader === squadName && member !== squadName ? (
                                    <button
                                      type="button"
                                      onClick={(e) => { e.stopPropagation(); handleRemoveMember(activeSquad, member); }}
                                      aria-label={`${t('squad_remove_btn', 'Remove')}: ${member}`}
                                      title={t('squad_remove_btn', 'Remove')}
                                      className="p-1.5 rounded-lg text-white/30 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                                    >
                                      <X size={12} />
                                    </button>
                                  ) : (
                                    <ChevronRight size={12} className="text-white/20 group-hover:translate-x-0.5 transition-transform" />
                                  )}
                                </div>
                              </div>
                            ))}
                          </motion.div>
                        )}
                      </div>

                      {/* OTHER SQUADS SWITCHER IF JOINED MULTIPLE */}
                      {userSquads.length > 1 && (
                        <div className="space-y-2 pt-4 border-t border-white/5">
                          <p className="text-[9px] uppercase font-black tracking-widest text-white/40">{t('squad_switch_title', 'Switch Squad:')}</p>
                          <div className="flex flex-wrap gap-2">
                            {userSquads.map(s => (
                              <button
                                key={s.id}
                                onClick={() => setActiveSquad(s)}
                                className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase border transition-all ${
                                  activeSquad.id === s.id ? 'bg-blue-500/10 border-blue-500 text-blue-400' : 'bg-black/40 border-white/10 text-white/40 hover:text-white'
                                }`}
                              >
                                {s.name}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    /* SQUAD FINDER OR CREATE SQUAD INTERFACE (IF NO SQUAD CURRENTLY SELECTED/JOINED) */
                    <div className="text-center p-8 border border-white/5 bg-white/[0.01] rounded-2xl space-y-4">
                      <Users size={40} className="text-white/20 mx-auto" />
                      <div className="space-y-1">
                        <h4 className="text-sm font-black uppercase text-white tracking-wider">{t('squad_unassigned_title', 'Unassigned to Any Squad')}</h4>
                        <p className="text-xs text-white/40 px-4 leading-relaxed">{t('squad_unassigned_desc', 'Found your own squad as a designated squad leader or receive tactical invitations from other operators.')}</p>
                      </div>
                    </div>
                  )}

                  {/* FORM TO CREATE SQUAD ("Als Squadleader bewerben") ALWAYS ACCESSIBLE FOR MULTIPLE SQUAD CREATION */}
                  <form onSubmit={handleCreateSquad} className="space-y-3 bg-black/40 border border-white/5 rounded-2xl p-4 shadow-xl">
                    <h4 className="text-[10px] uppercase font-black tracking-[0.2em] text-white/50 border-b border-white/5 pb-2 flex items-center gap-2">
                      <Plus size={12} className="text-blue-500" />
                      {t('squad_found_title', 'Found Tactical Squad')}
                    </h4>
                    <div className="space-y-3">
                      <p className="text-[9px] text-white/40 leading-normal">
                        {t('squad_found_desc', 'Create a new squad. As leader, recruit operators, designate priority operations, define entry routes, and coordinate tactical sketches.')}
                      </p>
                      <input
                        type="text"
                        required
                        placeholder="e.g. SIERRA-9"
                        value={newSquadName}
                        onChange={(e) => setNewSquadName(e.target.value)}
                        className="w-full bg-white/5 border border-white/15 hover:border-white/25 rounded-lg p-2.5 text-white font-mono text-xs uppercase tracking-wider focus:border-blue-500 outline-none"
                      />
                      <button
                        type="submit"
                        className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-[10px] font-black uppercase tracking-widest rounded-lg transition-transform hover:scale-[1.01]"
                      >
                        {t('squad_commission_btn', 'Commission Squad')}
                      </button>
                    </div>
                  </form>

                  {/* SQUAD DIRECTORY TO JOIN SQUADS */}
                  <div className="space-y-3 bg-black/40 border border-white/5 rounded-2xl p-4 shadow-xl">
                    <h4 className="text-[10px] uppercase font-black tracking-[0.2em] text-white/50 border-b border-white/5 pb-2">
                      {t('squad_join_title', 'Join Active Squads')}
                    </h4>
                    <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                      {(() => {
                        const allSquads = getAllSquadsOnSystem();
                        const otherSquads = allSquads.filter(s => !s.members.includes(squadName));

                        if (otherSquads.length === 0) {
                          return (
                            <p className="text-xs text-white/30 italic py-2 text-center">{t('squad_no_other', 'No other tactical squads registered on the network.')}</p>
                          );
                        }

                        return otherSquads.map((sq) => {
                          const isFull = sq.members.length >= 5;
                          const isExpanded = expandedOtherSquadId === sq.id;
                          return (
                            <div 
                              key={sq.id} 
                              className="p-2.5 rounded-xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.02] cursor-pointer transition-all space-y-2.5 text-left"
                              onClick={() => setExpandedOtherSquadId(isExpanded ? null : sq.id)}
                            >
                              <div className="flex items-center justify-between">
                                <div className="overflow-hidden">
                                  <span className="text-xs font-black uppercase text-white tracking-wide block truncate">{sq.name}</span>
                                  <span className="text-[8px] font-mono text-white/40 uppercase block">Leader: {sq.leader} // {sq.members.length}/5 {t('squad_members', 'Members')}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <button
                                    disabled={isFull}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      runSquadAction(joinSquadDirectly(squadName, sq.id));
                                    }}
                                    className={`px-2.5 py-1.5 rounded-lg text-[9px] font-black uppercase transition-all tracking-wider ${
                                      isFull 
                                        ? 'bg-white/10 text-white/20 cursor-not-allowed border border-white/5' 
                                        : 'bg-yellow-500 hover:bg-yellow-400 text-black shadow-[0_0_10px_rgba(234,179,8,0.15)] hover:scale-[1.02]'
                                    }`}
                                  >
                                    {isFull ? t('squad_full', 'Full') : isCloudReady ? t('squad_request_btn', 'Request') : t('squad_join_btn', 'Join')}
                                  </button>
                                </div>
                              </div>

                              {isExpanded && (
                                <div className="p-2.5 bg-black/40 rounded-lg border border-white/5 space-y-1.5 animate-fadeIn" onClick={(e) => e.stopPropagation()}>
                                  <p className="text-[8px] font-mono text-blue-400 font-bold uppercase tracking-wider">{t('squad_composition', 'Squad Composition')} ({sq.members.length}):</p>
                                  {sq.members.map((member, mIdx) => (
                                    <div key={`${member}-${mIdx}`} className="flex items-center justify-between text-[11px] font-mono text-white/70">
                                      <span className={`${member === sq.leader ? 'text-green-400 font-black' : ''}`}>{member}</span>
                                      {member === sq.leader && <span className="text-[8px] font-sans bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1 rounded uppercase font-bold">LEADER</span>}
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          );
                        });
                      })()}
                    </div>
                  </div>
                </div>
              )}

              {/* SEARCH OPERATORS TAB - SEARCH AND ADD FRIENDS OR INVITE TO SQUAD */}
              {activeSubTab === 'search' && (
                <div className="space-y-6 animate-fadeIn">
                  <SquadConnect key={currentUsername} localName={currentUsername} language={language} onOpenCallsign={openCallsignAccount} callsignError={callsignError} isCallsignHidden />
                  {/* Search box */}
                  <div className="relative">
                    <input
                      type="text"
                      placeholder={t('search_op_placeholder', 'Search operators...')}
                      value={searchQuery}
                      onChange={(e) => handleOperatorSearch(e.target.value)}
                      className="w-full bg-white/5 border border-white/15 hover:border-white/30 rounded-xl py-3 pl-10 pr-4 text-xs text-white outline-none focus:border-blue-500 transition-all font-mono uppercase"
                    />
                    <Search size={14} className="absolute left-3.5 top-3.5 text-white/40" />
                  </div>

                  {/* Active friend list (If no search query entered) */}
                  {!searchQuery.trim() && (
                    <div className="space-y-3">
                      <h4 className="text-[10px] uppercase font-black tracking-[0.2em] text-white/40 border-b border-white/10 pb-2 flex items-center gap-1.5">
                        <User size={12} className="text-blue-400" /> {t('op_contacts_title', 'My Contacts (Operators)')}
                      </h4>

                      {myDetails?.friends && myDetails.friends.length > 0 ? (
                        <div className="space-y-2">
                          {myDetails.friends.map((friend, fIdx) => (
                            <div
                              key={`${friend}-${fIdx}`}
                              onClick={() => {
                                const details = getOperatorByUsername(friend);
                                if (details) setSelectedOperator(ensureUserSocialFields(details));
                              }}
                              className="flex items-center justify-between bg-white/[0.01] border border-white/5 hover:border-white/15 p-3 rounded-xl cursor-pointer transition-colors group"
                            >
                              <div className="flex items-center gap-2.5">
                                <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                                <span className="text-xs font-black uppercase text-white tracking-wide group-hover:text-blue-400 transition-colors">{friend}</span>
                              </div>
                              <div className="flex items-center gap-3">
                                {activeSquad && activeSquad.leader === squadName && !activeSquad.members.includes(friend) && (
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleInviteToSquad(friend, activeSquad.id);
                                    }}
                                    className="px-2 py-1 bg-blue-600/10 hover:bg-blue-600 border border-blue-500/20 hover:border-blue-400 text-blue-400 hover:text-white text-[8px] font-black uppercase rounded tracking-widest transition-all"
                                  >
                                    {t('btn_recruit', 'Recruit')}
                                  </button>
                                )}
                                <span className="text-[9px] uppercase font-bold text-white/40">{getRankBadge(friend)}</span>
                                <ChevronRight size={12} className="text-white/20 mr-1" />
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-[10px] text-white/30 italic text-center py-6">{t('op_no_contacts', 'No contacts registered in the tactical network. Search callsigns above.')}</p>
                      )}
                    </div>
                  )}

                  {/* Search results list */}
                  {searchQuery.trim() && (
                    <div className="space-y-3">
                      <h4 className="text-[10px] uppercase font-black tracking-[0.2em] text-white/40 border-b border-white/10 pb-2">
                        {t('search_results_title', 'Search Results')} ({searchResults.length})
                      </h4>
                      {searchResults.length > 0 ? (
                        <div className="space-y-2">
                          {searchResults.map(op => (
                            <div
                              key={op.username}
                              onClick={() => setSelectedOperator(op)}
                              className="flex items-center justify-between bg-white/[0.01] border border-white/5 hover:border-white/15 p-3 rounded-xl cursor-pointer transition-all group"
                            >
                              <div>
                                <p className="text-xs font-black uppercase text-white tracking-wide group-hover:text-blue-400 transition-colors">{op.username}</p>
                                <p className="text-[8px] text-white/40 font-mono uppercase mt-0.5">{getRankBadge(op.username)}</p>
                              </div>
                              <div className="flex items-center gap-3">
                                {/* Send Friend Request Button */}
                                {!myDetails?.friends?.includes(op.username) && (
                                  <button
                                    onClick={(e) => { e.stopPropagation(); handleSendFriendRequest(op.username); }}
                                    className="p-1.5 hover:bg-blue-600 hover:text-white text-blue-400 border border-blue-500/20 hover:border-blue-500 bg-blue-600/5 rounded-lg text-[8px] font-black uppercase tracking-wider transition-all flex items-center gap-1"
                                  >
                                    <UserPlus size={10} /> {t('btn_contact', 'Connect')}
                                  </button>
                                )}

                                {/* Invite into squad if leader */}
                                {activeSquad && activeSquad.leader === squadName && !activeSquad.members.includes(op.username) && (
                                  <button
                                    onClick={(e) => { e.stopPropagation(); handleInviteToSquad(op.username, activeSquad.id); }}
                                    className="p-1.5 bg-green-500/10 hover:bg-green-500 hover:text-black text-green-400 border border-green-500/20 hover:border-green-400 rounded-lg text-[8px] font-black uppercase tracking-wider transition-all"
                                  >
                                    {t('btn_recruit', 'Recruit')}
                                  </button>
                                )}

                                <ChevronRight size={12} className="text-white/20" />
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-[10px] text-white/30 italic text-center py-6">{t('search_no_results', 'No matching operators found.')}</p>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* POSTFACH / INBOX TAB - ACCEPT FRIEND OR SQUAD REQUESTS */}
              {activeSubTab === 'inbox' && (
                <div className="space-y-4 animate-fadeIn">
                  <h4 className="text-[10px] uppercase font-black tracking-[0.2em] text-white/40 border-b border-white/10 pb-2">
                    {t('inbox_transmissions_title', 'Incoming Transmissions')} ({unreadInboxCount})
                  </h4>

                  {myDetails?.inbox && myDetails.inbox.length > 0 ? (
                    <div className="space-y-3">
                      {myDetails.inbox.map(item => (
                        <div key={item.id} className="bg-white/[0.02] border border-white/10 rounded-2xl p-4 flex flex-col justify-between gap-3 shadow-lg hover:border-white/20 transition-all">
                          <div className="flex items-start gap-3">
                            <div className="p-2 bg-blue-600/10 rounded-xl border border-blue-500/30 text-blue-400 mt-0.5">
                              {item.type === 'friend_request' ? <UserPlus size={16} /> : <Users size={16} />}
                            </div>
                            <div>
                              <p className="text-[9px] text-white/40 font-mono uppercase tracking-widest leading-none">
                                {item.type === 'friend_request' ? t('inbox_type_friend', 'CONTACT REQUEST') : item.type === 'squad_request' ? t('inbox_type_request', 'REQUEST TO JOIN') : t('inbox_type_squad', 'SQUAD INVITATION')}
                              </p>
                              <p className="text-xs text-white mt-1.5">
                                {item.type === 'friend_request' ? (
                                  <>
                                    Operator <strong className="text-blue-400 uppercase font-black">{item.from}</strong> {t('inbox_friend_msg', 'requested to connect with your station.')}
                                  </>
                                ) : item.type === 'squad_request' ? (
                                  <>
                                    Operator <strong className="text-blue-400 uppercase font-black">{item.from}</strong> {t('inbox_request_msg', 'wants to join your squad')} <strong className="text-white uppercase font-black">{item.squadName}</strong>
                                  </>
                                ) : (
                                  <>
                                    Leader <strong className="text-green-400 uppercase font-black">{item.from}</strong> {t('inbox_squad_msg', 'invited you to join squad')} <strong className="text-white uppercase font-black">"{item.squadName}"</strong>.
                                  </>
                                )}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 border-t border-white/5 pt-3">
                            <button
                              onClick={() => handleAcceptInbox(item.id)}
                              className="flex-1 py-1.5 px-3 bg-blue-600 hover:bg-blue-500 text-white text-[9px] font-black uppercase tracking-widest rounded-lg transition-colors flex items-center justify-center gap-1.5"
                            >
                              <Check size={12} /> {t('btn_accept', 'Accept')}
                            </button>
                            <button
                              onClick={() => handleDeclineInbox(item.id)}
                              className="py-1.5 px-3 hover:bg-red-500/10 text-red-400 border border-red-500/20 hover:border-red-500 hover:text-white text-[9px] font-black uppercase tracking-widest rounded-lg transition-colors"
                            >
                              {t('btn_dismiss', 'Dismiss')}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[10px] text-white/30 italic text-center py-6">{t('inbox_empty', 'No pending transmissions on this radio channel.')}</p>
                  )}
                </div>
              )}

              {/* SUPERADMIN ADMIN TAB */}
              {activeSubTab === 'admin' && isSuperadmin && (
                <div className="space-y-6 animate-fadeIn font-mono">
                  {/* ADMIN HEADER BADGE */}
                  <div className="p-4 bg-red-950/20 border border-red-500/30 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-2xl text-red-400">
                        <ShieldAlert size={22} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-sm font-black uppercase text-white tracking-wider italic">{t('admin_control_center', 'Superadmin Control Center')}</h3>
                          <span className="text-[8px] bg-red-500/20 text-red-400 border border-red-500/40 px-2 py-0.5 rounded font-bold uppercase">{t('status_active', 'Active')}</span>
                        </div>
                        <p className="text-[10px] text-white/50 uppercase mt-0.5">{t('admin_control_desc', 'Full access to operator registry, POI management, and operational audit logs')}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
                      <button
                        onClick={() => setShowPoiManager(true)}
                        className="flex-1 md:flex-none px-3.5 py-2 bg-purple-600/20 hover:bg-purple-600 border border-purple-500/40 text-purple-300 hover:text-white rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 shadow-md"
                      >
                        <Filter size={12} />
                        <span>{t('admin_poi_btn', 'POI Management')}</span>
                      </button>

                      <button
                        onClick={() => setShowActivityLog(true)}
                        className="flex-1 md:flex-none px-3.5 py-2 bg-red-600/20 hover:bg-red-600 border border-red-500/40 text-red-300 hover:text-white rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 shadow-md"
                      >
                        <Activity size={12} />
                        <span>{t('admin_activity_btn', 'Activity Log')}</span>
                      </button>
                    </div>
                  </div>

                  {/* GLOBAL CLOUD DATABASE SYNC PANEL */}
                  <div className="p-4 sm:p-5 bg-black/50 border border-white/10 rounded-2xl space-y-4 shadow-xl">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
                      <div className="flex items-center gap-3">
                        <div className={`p-2.5 rounded-xl border ${cloudStatus.authorized ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400' : 'bg-amber-500/15 border-amber-500/40 text-amber-400'}`}>
                          <Cloud size={18} />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="text-xs font-black uppercase text-white tracking-wider">
                              Globale Cloud-Datenbank (Firestore)
                            </h4>
                            <span className={`text-[8px] px-2 py-0.5 rounded font-bold uppercase border ${
                              cloudStatus.authorized
                                ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'
                                : 'bg-amber-500/15 text-amber-300 border-amber-500/40'
                            }`}>
                              {cloudStatus.authorized ? 'Live-Schreibrecht Aktiv' : 'Verifizierung Ausstehend'}
                            </span>
                            {pendingSyncFlag && (
                              <span className="text-[8px] px-2 py-0.5 rounded font-bold uppercase bg-red-500/20 text-red-300 border border-red-500/40 animate-pulse">
                                Lokale Änderungen ungesynct
                              </span>
                            )}
                          </div>
                          <p className="text-[10px] text-white/50 mt-0.5 leading-relaxed">
                            {cloudStatus.authorized
                              ? 'Verbunden. Alle DLC-Sortierungen und Superadmin-Änderungen werden automatisch für alle Besucher gespeichert.'
                              : 'Besucher lesen automatisch aus der Cloud. Um Superadmin-Änderungen für alle Nutzer zu speichern, einmalig das Cloud-Schreibrecht aktivieren.'}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                      {!cloudStatus.authorized && (
                        <button
                          type="button"
                          onClick={handleVerifyCloudAccess}
                          disabled={isVerifyingCloud}
                          className="px-4 py-2.5 bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-black rounded-xl text-[10px] font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg cursor-pointer"
                        >
                          {isVerifyingCloud ? <RefreshCw size={13} className="animate-spin" /> : <Unlock size={13} />}
                          <span>Cloud-Schreibrecht aktivieren (Google)</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={handleSyncAllToCloud}
                        disabled={isSyncingCloud}
                        className="flex-1 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white rounded-xl text-[10px] font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.25)] cursor-pointer"
                      >
                        {isSyncingCloud ? <RefreshCw size={13} className="animate-spin" /> : <Upload size={13} />}
                        <span>
                          {isSyncingCloud
                            ? 'Lade lokale Daten in Cloud hoch...'
                            : 'Lokale Änderungen jetzt in Cloud hochladen (Sync)'}
                        </span>
                      </button>
                    </div>

                    {cloudSyncReport && (
                      <div className={`p-3 rounded-xl border text-[10px] space-y-2 ${
                        cloudSyncReport.success
                          ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-200'
                          : 'bg-red-950/40 border-red-500/30 text-red-200'
                      }`}>
                        {cloudSyncReport.success ? (
                          <>
                            <div className="font-bold uppercase text-emerald-300 flex items-center gap-1.5">
                              <CheckCircle size={13} />
                              <span>Cloud-Sync erfolgreich abgeschlossen — jetzt für alle Nutzer live!</span>
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-[9px] text-white/80">
                              <div className="bg-black/40 px-2 py-1 rounded">DLC-Tabs: <strong>{cloudSyncReport.counts.dlcs}</strong></div>
                              <div className="bg-black/40 px-2 py-1 rounded">Maps: <strong>{cloudSyncReport.counts.maps}</strong></div>
                              <div className="bg-black/40 px-2 py-1 rounded">Waffen: <strong>{cloudSyncReport.counts.weapons}</strong></div>
                              <div className="bg-black/40 px-2 py-1 rounded">Fahrzeuge: <strong>{cloudSyncReport.counts.vehicles}</strong></div>
                              <div className="bg-black/40 px-2 py-1 rounded">Aufsätze: <strong>{cloudSyncReport.counts.attachments}</strong></div>
                              <div className="bg-black/40 px-2 py-1 rounded">Gear-Items: <strong>{cloudSyncReport.counts.loadoutOptions}</strong></div>
                              <div className="bg-black/40 px-2 py-1 rounded">PUBG Spind: <strong>{cloudSyncReport.counts.pubgLocker}</strong></div>
                              <div className="bg-black/40 px-2 py-1 rounded">RoN Spind: <strong>{cloudSyncReport.counts.ronLocker}</strong></div>
                            </div>
                            {cloudSyncReport.warnings.length > 0 && (
                              <div className="text-amber-300 text-[9px] space-y-0.5 pt-1 border-t border-white/10">
                                {cloudSyncReport.warnings.map((w, idx) => (
                                  <div key={idx}>• {w}</div>
                                ))}
                              </div>
                            )}
                          </>
                        ) : (
                          <div>{cloudSyncReport.error}</div>
                        )}
                      </div>
                    )}

                    {!cloudStatus.authorized && (
                      <div className="text-[9px] text-white/40 flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-white/5">
                        <span>Hinweis: Einmalige Verifizierung bleibt im Browser gespeichert.</span>
                        <a
                          href={FIREBASE_CONSOLE_AUTH_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-400 hover:text-blue-300 flex items-center gap-1 underline"
                        >
                          <span>Firebase Console Auth</span>
                          <ExternalLink size={10} />
                        </a>
                      </div>
                    )}
                  </div>

                  {/* OPERATOR MANAGEMENT LIST */}
                  <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
                      <h4 className="text-[10px] uppercase font-black tracking-[0.2em] text-white/60 flex items-center gap-2">
                        <Users size={14} className="text-red-400" /> {t('admin_registered_ops', 'Registered Operator Accounts')} ({getAllRegisteredUsers().length})
                      </h4>

                      <div className="relative w-full sm:w-64">
                        <input
                          type="text"
                          placeholder={t('search_op_placeholder', 'Search operators...')}
                          value={adminSearchQuery}
                          onChange={(e) => setAdminSearchQuery(e.target.value)}
                          className="w-full bg-white/5 border border-white/15 focus:border-red-500 rounded-xl py-1.5 pl-8 pr-3 text-xs text-white outline-none font-mono transition-all"
                        />
                        <Search size={12} className="absolute left-2.5 top-2.5 text-white/40" />
                      </div>
                    </div>

                    <div className="space-y-2 max-h-[350px] overflow-y-auto pr-1">
                      {getAllRegisteredUsers()
                        .filter(u => u.username.toLowerCase().includes(adminSearchQuery.toLowerCase().trim()))
                        .map(op => {
                          const isSelf = op.username === 'superadminfortac';
                          return (
                            <div
                              key={op.username}
                              className="bg-white/[0.02] border border-white/5 hover:border-white/15 p-3 rounded-2xl flex items-center justify-between transition-all group"
                            >
                              <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black uppercase ${isSelf ? 'bg-red-500/20 border border-red-500/30 text-red-400' : 'bg-blue-500/10 border border-blue-500/20 text-blue-400'}`}>
                                  {isSelf ? <ShieldAlert size={16} /> : <User size={16} />}
                                </div>
                                <div>
                                  <div className="flex items-center gap-2">
                                    <span className="text-xs font-black uppercase text-white tracking-wide">{op.username}</span>
                                    {isSelf && (
                                      <span className="text-[8px] bg-red-600/30 text-red-300 border border-red-500/40 px-1.5 py-0.2 rounded uppercase font-bold">Superadmin</span>
                                    )}
                                  </div>
                                  <p className="text-[8px] text-white/40 uppercase mt-0.5 font-mono">
                                    {t('admin_contacts_label', 'Contacts')}: {op.friends?.length || 0} | {t('admin_status_label', 'Status')}: {t('admin_registered_label', 'Registered')}
                                  </p>
                                </div>
                              </div>

                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => setSelectedOperator(ensureUserSocialFields(getOperatorByUsername(op.username) || op))}
                                  className="px-2.5 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 text-[9px] font-bold uppercase rounded-xl transition-all"
                                >
                                  {t('dossier_tab_dossier', 'Dossier')}
                                </button>

                                {!isSelf && (
                                  <button
                                    onClick={() => setUserDeleteConfirm({ isOpen: true, username: op.username })}
                                    className="px-2.5 py-1.5 bg-red-600/10 hover:bg-red-600 border border-red-500/30 hover:border-red-500 text-red-400 hover:text-white text-[9px] font-bold uppercase rounded-xl transition-all flex items-center gap-1 shadow-sm"
                                    title={t('admin_delete_user_btn', 'Permanently Delete Account')}
                                  >
                                    <Trash2 size={12} />
                                    <span>{t('btn_delete', 'Delete')}</span>
                                  </button>
                                )}
                              </div>
                            </div>
                          );
                        })}
                    </div>
                  </div>
                </div>
              )}

              {/* SETTINGS TAB */}
              {activeSubTab === 'settings' && (
                <div className="space-y-6 animate-fadeIn font-sans">
                  {/* Settings Header */}
                  <div className="p-4 bg-white/[0.02] border border-white/10 rounded-2xl flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 bg-blue-500/10 border border-blue-500/30 rounded-xl text-blue-400">
                        <Settings size={20} />
                      </div>
                      <div>
                        <h3 className="text-sm font-black uppercase text-white tracking-wider italic">
                          {t('settings_header', 'SYSTEM SETTINGS')}
                        </h3>
                        <p className="text-[10px] text-white/50 uppercase mt-0.5">
                          {t('settings_desc', 'Configure language, appearance and interface preferences.')}
                        </p>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-full font-mono text-[9px] text-white/60 font-bold uppercase">
                      {language.toUpperCase()}
                    </span>
                  </div>

                  {/* Language Selection Card */}
                  <div className="space-y-4 bg-black/40 border border-white/10 rounded-2xl p-5 shadow-xl">
                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <div className="flex items-center gap-2">
                        <Globe size={16} className="text-blue-400" />
                        <h4 className="text-xs font-black uppercase text-white tracking-wider">
                          {t('settings_language_title', 'Display Language')}
                        </h4>
                      </div>
                      <span className="text-[9px] font-mono text-white/40 uppercase">
                        {t('settings_lang_active', 'Active')}: <strong className="text-blue-400">{language === 'en' ? 'English' : 'Deutsch'}</strong>
                      </span>
                    </div>

                    <p className="text-xs text-white/60 leading-relaxed">
                      {t('settings_language_desc', 'Select your preferred interface language across the tactical terminal.')}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      {/* English Option */}
                      <button
                        type="button"
                        onClick={() => {
                          setLanguage('en');
                          showToast('Language switched to English');
                        }}
                        className={`p-4 rounded-xl border text-left flex flex-col justify-between gap-3 transition-all cursor-pointer ${
                          language === 'en'
                            ? 'bg-blue-600/15 border-blue-500 shadow-[0_0_20px_rgba(37,99,235,0.25)] text-white'
                            : 'bg-white/5 border-white/10 hover:border-white/20 text-white/70 hover:text-white'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs font-black px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">
                            EN
                          </span>
                          {language === 'en' && (
                            <span className="flex items-center gap-1 text-[10px] font-mono font-bold text-blue-400">
                              <Check size={14} /> Active
                            </span>
                          )}
                        </div>
                        <div>
                          <p className="font-black uppercase text-sm tracking-wide">English</p>
                          <p className="text-[10px] text-white/40 mt-0.5">Default Terminal Language</p>
                        </div>
                      </button>

                      {/* German Option */}
                      <button
                        type="button"
                        onClick={() => {
                          setLanguage('de');
                          showToast('Language switched to German');
                        }}
                        className={`p-4 rounded-xl border text-left flex flex-col justify-between gap-3 transition-all cursor-pointer ${
                          language === 'de'
                            ? 'bg-red-600/15 border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.25)] text-white'
                            : 'bg-white/5 border-white/10 hover:border-white/20 text-white/70 hover:text-white'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs font-black px-2 py-0.5 rounded bg-red-500/20 text-red-300 border border-red-500/30">
                            DE
                          </span>
                          {language === 'de' && (
                            <span className="flex items-center gap-1 text-[10px] font-mono font-bold text-red-400">
                              <Check size={14} /> Active
                            </span>
                          )}
                        </div>
                        <div>
                          <p className="font-black uppercase text-sm tracking-wide">Deutsch</p>
                          <p className="text-[10px] text-white/40 mt-0.5">German translation</p>
                        </div>
                      </button>
                    </div>
                  </div>

                  {/* Terminal Info Card */}
                  <div className="p-4 bg-white/[0.02] border border-white/5 rounded-2xl space-y-2 font-mono text-[10px] text-white/50">
                    <div className="flex justify-between">
                      <span>{t('settings_version', 'Terminal Version')}:</span>
                      <span className="text-white font-bold">inTACTICS v5.2.0</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Interface Status:</span>
                      <span className="text-green-400 font-bold">TACTICAL HUD // SECURE</span>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </>
        )}
      </div>

      {/* DETAILED OPERATOR VIEW OVERLAY MODAL (CLICK TO VIEW STATS & STANDARD LOADOUT SUMMARY) */}
      <AnimatePresence>
        {selectedOperator && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
            className="absolute inset-0 z-[1000] bg-[#020307]/98 backdrop-blur-3xl p-6 flex flex-col justify-between overflow-y-auto"
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-indigo-500/10 border border-indigo-500/30 rounded-xl flex items-center justify-center text-indigo-400 font-black uppercase">
                    <User size={18} />
                  </div>
                  <div>
                    <h3 className="text-lg font-black italic uppercase text-white leading-tight">{selectedOperator.username}</h3>
                    <p className="text-[8px] font-mono tracking-widest text-[#a855f7] uppercase mt-0.5">{t('stats_rank', 'Rank')}: {getRankBadge(selectedOperator.username)}</p>
                  </div>
                </div>
                <button onClick={() => setSelectedOperator(null)} className="p-2 hover:bg-white/10 text-white rounded-full transition-colors">
                  <X size={16} />
                </button>
              </div>

              {/* STATS */}
              <div className="space-y-3">
                <h4 className="text-[10px] uppercase font-black tracking-[0.2em] text-white/40 flex items-center gap-1.5 font-mono">
                  <Activity size={12} /> {t('stat_service_stats', 'Service Statistics')}
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-black/50 border border-white/5 p-4 rounded-xl text-center">
                    <p className="text-[9px] text-white/40 font-bold uppercase tracking-wider">{t('stat_successful_missions', 'Missions Completed')}</p>
                    <p className="text-2xl font-black italic text-white mt-1">
                      {selectedOperator.mapProgress ? Object.keys(selectedOperator.mapProgress || {}).length : 0}
                    </p>
                  </div>
                  <div className="bg-black/50 border border-white/5 p-4 rounded-xl text-center">
                    <p className="text-[9px] text-white/40 font-bold uppercase tracking-wider">{t('stat_s_rank_performance', 'S-Rank Performance')}</p>
                    <p className="text-2xl font-black italic text-indigo-400 mt-1">
                      {selectedOperator.mapProgress
                        ? Object.values(selectedOperator.mapProgress || {}).filter((x: any) => x.rank === 'S').length
                        : 0}
                    </p>
                  </div>
                </div>
              </div>

              {/* LOADOUT SUMMARY */}
              <div className="space-y-3 bg-black/65 border border-white/5 rounded-2xl p-4 shadow-xl">
                <h4 className="text-[10px] uppercase font-black tracking-[0.2em] text-white/50 border-b border-white/5 pb-2 flex items-center gap-1.5 font-mono">
                  <Shield size={12} className="text-blue-400" /> {t('loadout_summary_title', 'Standard Loadout Summary')}
                </h4>
                {selectedOperator.globalStandardLoadout ? (
                  <div className="space-y-2 text-[11px] font-mono text-white/80">
                    <div className="flex justify-between py-1 border-b border-white/[0.02]">
                      <span className="text-white/40 uppercase">{t('stat_primary', 'Primary Weapon')}:</span>
                      <span className="font-bold text-white uppercase">{selectedOperator.globalStandardLoadout.primary || 'M4A1'}</span>
                    </div>
                    {selectedOperator.globalStandardLoadout.primaryAttachments && (
                      <div className="pl-3 pb-1 border-b border-white/[0.02] flex flex-wrap gap-1">
                        {Object.entries(selectedOperator.globalStandardLoadout.primaryAttachments).map(([slot, item]: any) => (
                          item && (
                            <span key={slot} className="text-[8px] bg-white/5 text-white/60 px-1.5 py-0.5 rounded font-mono uppercase border border-white/5">
                              {slot}: {item}
                            </span>
                          )
                        ))}
                      </div>
                    )}
                    <div className="flex justify-between py-1 border-b border-white/[0.02]">
                      <span className="text-white/40 uppercase">{t('stat_secondary', 'Secondary Weapon')}:</span>
                      <span className="font-bold text-white uppercase">{selectedOperator.globalStandardLoadout.secondary || 'G19'}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-white/[0.02]">
                      <span className="text-white/40 uppercase">{t('stat_armor', 'Armor Class')}:</span>
                      <span className="font-bold text-blue-400 uppercase">{selectedOperator.globalStandardLoadout.armor || 'Light'}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-white/[0.02]">
                      <span className="text-white/40 uppercase">{t('stat_tactical', 'Tactical Gear')}:</span>
                      <span className="font-bold text-white uppercase truncate max-w-[150px]">
                        {selectedOperator.globalStandardLoadout.longTactical || 'None'}
                      </span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-white/[0.02]">
                      <span className="text-white/40 uppercase">{t('stat_grenades', 'Throwables')}:</span>
                      <div className="text-right">
                        {Object.entries(selectedOperator.globalStandardLoadout.throwables || {}).map(([key, count]: any) => (
                          count > 0 && (
                            <span key={key} className="text-[9px] bg-blue-500/10 text-white px-1 ml-1 rounded">
                              {count}x {key.replace('util_', '')}
                            </span>
                          )
                        ))}
                      </div>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-white/40 uppercase">{t('stat_devices', 'Devices')}:</span>
                      <div className="text-right">
                        {Object.entries(selectedOperator.globalStandardLoadout.devices || {}).map(([key, count]: any) => (
                          count > 0 && (
                            <span key={key} className="text-[9px] bg-green-500/15 text-white px-1 ml-1 rounded">
                              {count}x {key.replace('util_', '')}
                            </span>
                          )
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <p className="text-[10px] text-white/40 italic py-2">{t('loadout_no_profile', 'No standard loadout configured.')}</p>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-2 mt-6">
              {isSuperadmin && selectedOperator?.username !== 'superadminfortac' && (
                <button
                  onClick={() => setUserDeleteConfirm({ isOpen: true, username: selectedOperator.username })}
                  className="w-full py-2.5 bg-red-600/20 hover:bg-red-600 border border-red-500/40 text-red-400 hover:text-white text-[10px] font-mono font-black uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2"
                >
                  <Trash2 size={14} />
                  <span>{t('admin_delete_user_btn', 'Delete Operator Account (Admin)')}</span>
                </button>
              )}

              <button
                onClick={() => setSelectedOperator(null)}
                className="w-full py-3 bg-white hover:bg-gray-200 text-black text-[11px] font-black uppercase tracking-widest rounded-xl transition-all"
              >
                {t('dossier_close_btn', 'Close Dossier')}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* USER DELETION CONFIRMATION DIALOG OVERLAY */}
      {userDeleteConfirm?.isOpen && (
        <div className="fixed inset-0 z-[3000] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn font-mono">
          <div className="bg-[#0b0f19] border border-red-500/50 rounded-3xl p-6 max-w-md w-full shadow-[0_0_50px_rgba(239,68,68,0.2)] text-left space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-red-600/20 border border-red-500/40 rounded-2xl text-red-500">
                <AlertTriangle size={24} />
              </div>
              <div>
                <h3 className="text-base font-black uppercase text-white tracking-wider">{t('confirm_delete_account', 'Confirm Account Deletion')}</h3>
                <p className="text-[10px] text-red-400 font-mono font-bold uppercase">{t('irreversible_action', 'Irreversible Admin Action')}</p>
              </div>
            </div>

            <p className="text-xs text-white/80 font-mono leading-relaxed bg-black/40 p-3 rounded-xl border border-white/5">
              {t('confirm_delete_prompt', 'Are you sure you want to permanently delete operator account')} <strong className="text-red-400 uppercase font-black">{userDeleteConfirm.username}</strong> {t('confirm_delete_tail', 'from the tactical network?')}
              <br /><br />
              <span className="text-[10px] text-white/50">{t('delete_account_disclaimer', 'This action deletes the service profile, friend links, and removes the user from all squads.')}</span>
            </p>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setUserDeleteConfirm(null)}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-mono font-bold uppercase transition-all"
              >
                {t('btn_cancel', 'Cancel')}
              </button>
              <button
                onClick={() => {
                  const target = userDeleteConfirm.username;
                  const res = deleteOperatorUser(target);
                  setUserDeleteConfirm(null);
                  if (selectedOperator?.username === target) {
                    setSelectedOperator(null);
                  }
                  if (res.success) {
                    showToast(res.message);
                  } else {
                    showToast(res.message, true);
                  }
                }}
                className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all shadow-lg flex items-center gap-1.5"
              >
                <Trash2 size={14} />
                <span>{t('btn_delete_perm', 'Permanently Delete Account')}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* POI MANAGER MODAL FOR SUPERADMIN */}
      <POIManagerModal
        isOpen={showPoiManager}
        onClose={() => setShowPoiManager(false)}
        maps={allProfileRonMaps}
        onUpdateMapPoi={(mapId, newPoi) => {
          try {
            const now = Date.now();
            const draftStr = appStorage.getItem('INTACTICS_SUPERADMIN_DRAFT');
            const publicStr = appStorage.getItem('INTACTICS_PUBLIC_PUBLISHED');
            let savedData: any = { ronMaps: [] };
            if (publicStr) {
              try { savedData = JSON.parse(publicStr); } catch (_) {}
            } else if (draftStr) {
              try { savedData = JSON.parse(draftStr); } catch (_) {}
            }
            const existingMaps = savedData.ronMaps || [];
            const exists = existingMaps.some((m: any) => m.id === mapId);
            const updatedMaps = exists
              ? existingMaps.map((m: any) => m.id === mapId ? { ...m, poi: newPoi, updatedAt: now } : m)
              : [...existingMaps, { id: mapId, poi: newPoi, updatedAt: now }];
            savedData.ronMaps = updatedMaps;
            savedData.updatedAt = now;
            const jsonStr = JSON.stringify(savedData);

            try {
              const currentMapObj = updatedMaps.find((m: any) => m.id === mapId);
              if (currentMapObj) {
                appStorage.setItem(`MAP_OVERRIDE_${mapId}`, JSON.stringify(currentMapObj));
                appStorage.setItem(`INTACTICS_MAP_DATA_${mapId}`, JSON.stringify(currentMapObj));
                saveMapToCloud(currentMapObj).catch(console.error);
              }
            } catch (_) {}

            appStorage.setItem('INTACTICS_SUPERADMIN_DRAFT', jsonStr);
            appStorage.setItem('INTACTICS_PUBLIC_PUBLISHED', jsonStr);
            appStorage.setItem('INTACTICS_CUSTOM_COLLECTIONS_BACKUP', jsonStr);
            appStorage.setItem('INTACTICS_CUSTOM_COLLECTIONS_TIME', String(now));
            window.dispatchEvent(new Event('storage'));
            showToast(`POI dossier for map '${mapId}' permanently saved.`);
          } catch (e) {
            console.error("Failed to update POI", e);
          }
        }}
      />

      {/* ACTIVITY LOG MODAL FOR SUPERADMIN */}
      <SuperadminActivityLogModal
        isOpen={showActivityLog}
        onClose={() => setShowActivityLog(false)}
      />
    </motion.div>
    </div>
  );
};
