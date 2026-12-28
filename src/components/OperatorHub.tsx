import { Img } from './Img';
import React from 'react';
import { motion } from 'motion/react';
import { 
  Users, Mail, Award, AlertTriangle, ShieldCheck, 
  ChevronRight, ExternalLink, Shield, Crosshair, Sparkles
} from 'lucide-react';
import { getUserSquads, getOperatorByUsername, squadIdentity } from '../lib/squadDb';
import { useLanguage } from '../lib/i18n.tsx';

interface OperatorHubProps {
  currentUser: any;
  mapProgress: any;
  allRonMaps: any[];
  allPubgMaps: any[];
  setShowProfileModal: (show: boolean) => void;
  setProfileActiveSubTab: (tab: 'stats' | 'squads' | 'search' | 'inbox') => void;
  setShowAuthModal: (show: boolean) => void;
  setAuthMode: (mode: string) => void;
  setAuthError: (err: string) => void;
  getAverageRank: () => string;
  handleBriefingOpen: (map: any) => void;
  handleHomeAcceptInbox: (itemId: string) => void;
  handleHomeDeclineInbox: (itemId: string) => void;
}

export const OperatorHub: React.FC<OperatorHubProps> = ({
  currentUser,
  mapProgress,
  allRonMaps,
  allPubgMaps,
  setShowProfileModal,
  setProfileActiveSubTab,
  setShowAuthModal,
  setAuthMode,
  setAuthError,
  getAverageRank,
  handleBriefingOpen,
  handleHomeAcceptInbox,
  handleHomeDeclineInbox
}) => {
  const { t } = useLanguage();
  const [expandedSquadId, setExpandedSquadId] = React.useState<string | null>(null);
  const currentUsername = (currentUser && currentUser.username && currentUser.username !== 'Anonymous Operator') 
    ? currentUser.username 
    : null;

  const completedMissions = [...allRonMaps, ...allPubgMaps].filter(m => !!mapProgress[m.id]);
  const pendingMissions = [...allRonMaps, ...allPubgMaps].filter(m => !mapProgress[m.id]);

  const GlassCard = ({ children, className = '', onClick }: { children: React.ReactNode; className?: string; onClick?: () => void }) => (
    <div 
      onClick={onClick}
      className={`relative overflow-hidden rounded-3xl bg-black/40 backdrop-blur-3xl border border-white/10 ${onClick ? 'cursor-pointer active:scale-[0.99] transition-all hover:bg-black/50 hover:border-white/20' : ''} ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.01] to-transparent pointer-events-none" />
      {children}
    </div>
  );

  if (!currentUsername) {
    return (
      <GlassCard className="p-6 md:p-8 bg-gradient-to-r from-red-950/10 via-black/50 to-blue-950/10 text-center space-y-4 max-w-4xl mx-auto shadow-2xl border border-white/5">
        <div className="inline-flex items-center justify-center bg-white/5 p-3 rounded-full border border-white/10 mb-2">
          <ShieldCheck size={28} className="text-blue-500/70" />
        </div>
        <h3 className="text-xl font-black italic uppercase tracking-tighter text-white">
          {t('hub_mission_control', 'SPECIAL UNITS MISSION CONTROL')}
        </h3>
        <p className="text-xs md:text-sm text-white/50 max-w-2xl mx-auto leading-relaxed">
          {t('hub_desc', 'Sign in with your verified operator credentials to access the tactical inbox, squad assignments, mission history, and loadout telemetry.')}
        </p>
        <div className="flex justify-center">
          <button 
            onClick={() => { setAuthMode('login'); setAuthError(''); setShowAuthModal(true); }} 
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 rounded-full text-xs text-white uppercase font-black tracking-widest transition-all shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:scale-[1.02] cursor-pointer"
          >
            {t('hub_apply_duty', 'Service Application // Login / Register')}
          </button>
        </div>
      </GlassCard>
    );
  }

  const squads = getUserSquads(currentUsername);
  const operatorRecord = getOperatorByUsername(squadIdentity(currentUsername) as string);
  const inbox = operatorRecord?.inbox || [];

  return (
    <div className="space-y-6 md:space-y-8 animate-fadeIn text-left">
      {/* Header section of the Hub */}
      <div className="border-l-4 border-l-blue-500 pl-4 py-2 bg-gradient-to-r from-blue-950/20 to-transparent p-4 rounded-r-2xl border border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-400">Tactical Control Hub</p>
          <h2 className="text-2xl md:text-3xl font-black italic uppercase tracking-tighter text-white">
            {t('hub_mission_control_sub', 'MISSION CONTROL')} // OPERATOR: {currentUsername}
          </h2>
        </div>
        <div className="flex items-center gap-3 bg-blue-500/10 border border-blue-500/20 px-3 py-1.5 rounded-xl font-mono text-xs text-blue-300">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          {t('hub_connection_active', 'CONNECTION ACTIVE')}
        </div>
      </div>

      {/* Grid with 3 Columns: 1. Squad Status, 2. Tactical Inbox, 3. Performance Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        
        {/* COLUMN 1: SQUAD STATUS */}
        <GlassCard className="p-6 border border-white/5 relative bg-gradient-to-b from-black/50 to-black/20 flex flex-col justify-between h-full min-h-[300px]">
          <div>
            <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-2">
              <h4 className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-white">
                <Users size={14} className="text-blue-400" /> {t('hub_squad_status', 'Squad Team Status')}
              </h4>
              <span className="text-[9px] font-mono text-white/40">{t('hub_hq', 'HEADQUARTERS')}</span>
            </div>

            {squads.length > 0 ? (
              squads.map((squad) => {
                const nextMap = [...allRonMaps, ...allPubgMaps].find(m => m.id === squad.nextMissionMapId);
                const isExpanded = expandedSquadId === squad.id;
                return (
                  <div key={squad.id} className="space-y-3">
                    <button
                      type="button"
                      onClick={() => setExpandedSquadId(isExpanded ? null : squad.id)}
                      className="w-full text-left focus:outline-none bg-white/5 border border-white/10 hover:border-blue-500/30 p-3 rounded-xl transition-all cursor-pointer block"
                    >
                      <p className="text-[10px] font-black uppercase tracking-widest text-blue-400">{t('hub_tactical_unit', 'Tactical Fireteam')}</p>
                      <p className="text-lg font-black text-white uppercase italic tracking-tight">{squad.name}</p>
                      <div className="flex items-center justify-between mt-1">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-mono text-white/50">{squad.members.length}/5 {t('hub_operators_count', 'operators')}</span>
                          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                        </div>
                        <span className="text-[9px] font-mono text-blue-400 uppercase font-bold tracking-wider">
                          {isExpanded ? t('hub_hide', 'Hide ▲') : t('hub_members', 'Members ▼')}
                        </span>
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="bg-black/60 border border-white/10 p-3.5 rounded-xl space-y-2 mt-1 animate-fadeIn text-xs">
                        <p className="text-[9px] font-bold font-mono text-white/40 uppercase tracking-wider border-b border-white/5 pb-1">
                          {t('hub_squad_composition', 'Operator Roster:')}
                        </p>
                        <div className="space-y-1.5 pt-1">
                          {squad.members.map((member, mIdx) => (
                            <div key={`${member}-${mIdx}`} className="flex items-center justify-between py-0.5 font-mono">
                              <span className={`font-black uppercase text-[11px] ${member === squad.leader ? 'text-green-400' : 'text-white'}`}>
                                {member}
                              </span>
                              {member === squad.leader && (
                                <span className="text-[8px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 px-1 rounded font-sans uppercase font-bold scale-90">Leader</span>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* NEXT MISSION BLOCK */}
                    <div className="bg-black/40 border border-white/5 p-3 rounded-xl space-y-2">
                      <p className="text-[9px] font-bold uppercase text-white/40 tracking-wider">
                        {t('hub_current_squad_goal', 'Current Squad Objective')}
                      </p>
                      {nextMap ? (
                        <div className="space-y-2">
                          <div className="flex items-center gap-3">
                            <Img src={nextMap.image} alt={nextMap.name} className="w-10 h-10 object-cover rounded-md border border-white/10" />
                            <div className="min-w-0">
                              <p className="text-xs font-black text-white uppercase truncate">{nextMap.name}</p>
                              <p className="text-[9px] font-mono text-white/40 uppercase truncate">{nextMap.codename || 'OPERATION'}</p>
                            </div>
                          </div>
                          <button 
                            onClick={() => handleBriefingOpen(nextMap)}
                            className="w-full py-1.5 bg-blue-600/20 hover:bg-blue-600 border border-blue-500/30 text-white text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer"
                          >
                            {t('hub_go_to_briefing', 'GO TO BRIEFING')}
                          </button>
                        </div>
                      ) : (
                        <p className="text-xs text-white/40 italic">{t('hub_no_mission_set', 'No mission assigned.')}</p>
                      )}
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="text-center py-6 space-y-3">
                <p className="text-xs text-white/40 leading-relaxed font-sans">
                  {t('hub_no_squad_yet', 'You are not currently assigned to an active fireteam.')}
                </p>
                <button 
                  onClick={() => { setProfileActiveSubTab('squads'); setShowProfileModal(true); }}
                  className="px-4 py-2 bg-blue-600/10 hover:bg-blue-600/20 border border-blue-500/30 text-white text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer"
                >
                  {t('hub_join_create_squad', 'Join / Create Squad')}
                </button>
              </div>
            )}
          </div>

          {squads.length > 0 && (
            <button 
              onClick={() => { setProfileActiveSubTab('squads'); setShowProfileModal(true); }}
              className="mt-4 w-full py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-[10px] font-bold uppercase tracking-wider rounded-lg text-center transition-all cursor-pointer"
            >
              {t('hub_manage_squads', 'Manage Squads')}
            </button>
          )}
        </GlassCard>

        {/* COLUMN 2: TACTICAL INBOX / MAIL */}
        <GlassCard className="p-6 border border-white/5 relative bg-gradient-to-b from-black/50 to-black/20 flex flex-col justify-between h-full min-h-[300px]">
          <div>
            <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-2">
              <h4 className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-white">
                <Mail size={14} className="text-yellow-400" /> {t('hub_inbox_title', 'Inbox & Dispatch')}
              </h4>
              {inbox.length > 0 && (
                <span className="bg-yellow-500 text-black text-[9px] font-black px-1.5 py-0.5 rounded animate-pulse">{inbox.length} {t('hub_inbox_new', 'new')}</span>
              )}
            </div>

            {inbox.length === 0 ? (
              <div className="text-center py-8">
                <Mail size={24} className="mx-auto text-white/15 mb-2" />
                <p className="text-xs text-white/40 italic font-sans leading-relaxed">
                  {t('hub_inbox_empty', 'No pending tactical messages or dispatch notifications.')}
                </p>
              </div>
            ) : (
              <div className="space-y-3 max-h-[180px] overflow-y-auto pr-1">
                {inbox.map((item) => (
                  <div key={item.id} className="p-3 bg-white/5 border border-white/5 hover:border-white/10 rounded-xl space-y-2 transition-all text-xs">
                    <p className="text-[10px] text-white/70 leading-relaxed font-sans">
                      {item.type === 'friend_request' ? (
                        <>Operator <strong className="text-blue-400 font-bold">{item.from}</strong> sent you a connection request.</>
                      ) : item.type === 'squad_request' ? (
                        <>Operator <strong className="text-blue-400 font-bold">{item.from}</strong> {t('inbox_request_msg', 'wants to join your squad')} <strong className="text-green-400 font-bold">"{item.squadName}"</strong>.</>
                      ) : (
                        <>Squad invitation to <strong className="text-green-400 font-bold">"{item.squadName}"</strong> from Commander <strong className="text-white font-bold">{item.from}</strong>.</>
                      )}
                    </p>
                    <div className="flex gap-2 justify-end pt-1">
                      <button 
                        onClick={() => handleHomeDeclineInbox(item.id)}
                        className="px-2.5 py-1 bg-red-500/10 hover:bg-red-500/20 text-red-400 text-[9px] font-bold uppercase tracking-wider rounded border border-red-500/10 transition-colors cursor-pointer"
                      >
                        {t('hub_decline', 'Decline')}
                      </button>
                      <button 
                        onClick={() => handleHomeAcceptInbox(item.id)}
                        className="px-2.5 py-1 bg-green-500/20 hover:bg-green-500/90 hover:text-black text-green-400 text-[9px] font-bold uppercase tracking-wider rounded border border-green-500/30 transition-colors cursor-pointer"
                      >
                        {t('hub_accept', 'Accept')}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button 
            onClick={() => { setProfileActiveSubTab('inbox'); setShowProfileModal(true); }}
            className="mt-4 w-full py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-[10px] font-bold uppercase tracking-wider rounded-lg text-center transition-all cursor-pointer"
          >
            {t('hub_open_inbox', 'Open Inbox')}
          </button>
        </GlassCard>

        {/* COLUMN 3: PERFORMANCE STATS */}
        <GlassCard className="p-6 border border-white/5 relative bg-gradient-to-b from-black/50 to-black/20 flex flex-col justify-between h-full min-h-[300px]">
          <div>
            <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-2">
              <h4 className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-white">
                <Award size={14} className="text-green-400" /> {t('hub_stats_title', 'Stats & Classification')}
              </h4>
              <span className="text-[9px] font-mono text-white/40">{t('hub_file', 'DOSSIER')}</span>
            </div>

            <div className="space-y-4">
              {/* STATS COUNT */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white/5 border border-white/15 p-2.5 rounded-xl text-center">
                  <p className="text-[9px] font-bold uppercase text-white/40 tracking-wider">{t('hub_successful', 'Successful')}</p>
                  <p className="text-lg font-black text-white mt-0.5">
                    {completedMissions.length} <span className="text-[10px] text-white/30">Missions</span>
                  </p>
                </div>
                <div className="bg-white/5 border border-white/15 p-2.5 rounded-xl text-center">
                  <p className="text-[9px] font-bold uppercase text-white/40 tracking-wider font-sans">{t('hub_avg_rank', 'Avg. Rank')}</p>
                  <p className="text-lg font-black text-green-400 mt-0.5">{getAverageRank()}</p>
                </div>
              </div>

              {/* COMPLETED LIST */}
              <div className="space-y-1.5">
                <p className="text-[10px] font-bold uppercase text-white/45 tracking-wider">
                  {t('hub_completed_missions', 'Completed Missions')}
                </p>
                {completedMissions.length > 0 ? (
                  <div className="space-y-1 max-h-[105px] overflow-y-auto pr-1 text-xs">
                    {completedMissions.map((missionMap, mIdx) => {
                      const progress = mapProgress[missionMap.id];
                      return (
                        <div 
                          key={`${missionMap.id}-${mIdx}`} 
                          onClick={() => handleBriefingOpen(missionMap)}
                          className="flex items-center justify-between p-1.5 bg-black/40 hover:bg-white/5 border border-white/5 rounded-lg text-[11px] cursor-pointer transition-colors"
                        >
                          <div className="font-bold text-white truncate max-w-[130px]">{missionMap.name}</div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-[8px] text-white/30 uppercase font-mono">{progress?.difficulty || 'Normal'}</span>
                            <span className={`px-1 py-0.2 rounded text-[8px] font-bold ${
                              progress?.rank === 'S' ? 'text-blue-400 bg-blue-500/10' :
                              progress?.rank === 'A' ? 'text-green-400 bg-green-500/10' :
                              'text-yellow-500 bg-yellow-500/10'
                            }`}>{progress?.rank || 'S'}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-[10px] text-white/30 italic font-sans leading-relaxed">
                    {t('hub_no_missions_yet', 'No deployments logged yet.')}
                  </p>
                )}
              </div>

              {/* PUBG FAVORITES */}
              <div className="bg-white/5 border border-white/5 p-3 rounded-xl space-y-2 mt-4">
                <p className="text-[9px] uppercase font-bold tracking-wider text-yellow-500/85 flex items-center gap-1 font-mono">
                  <Crosshair size={11} className="text-yellow-500 animate-spin-slow" /> {t('hub_pubg_recon_status', 'PUBG Recon Status')}
                </p>
                <div className="space-y-1.5 text-[10px] font-mono text-white/75">
                  <div className="flex justify-between py-0.5 border-b border-white/[0.02]">
                    <span className="text-white/35 uppercase">{t('hub_service_weapon', 'Duty Weapon:')}</span>
                    <span className="font-bold text-white uppercase">{
                      operatorRecord?.globalStandardLoadout?.pubgFavoriteWeapon === 'pubg_m416' ? 'M416' :
                      operatorRecord?.globalStandardLoadout?.pubgFavoriteWeapon === 'pubg_beryl' ? 'Beryl M762' :
                      operatorRecord?.globalStandardLoadout?.pubgFavoriteWeapon === 'pubg_akm' ? 'AKM' :
                      operatorRecord?.globalStandardLoadout?.pubgFavoriteWeapon === 'pubg_mini14' ? 'Mini 14' :
                      operatorRecord?.globalStandardLoadout?.pubgFavoriteWeapon === 'pubg_kar98k' ? 'Kar98k' :
                      operatorRecord?.globalStandardLoadout?.pubgFavoriteWeapon === 'pubg_m24' ? 'M24' :
                      'M416'
                    }</span>
                  </div>
                  <div className="flex justify-between py-0.5 border-b border-white/[0.02]">
                    <span className="text-white/35 uppercase">{t('hub_vehicle', 'Vehicle:')}</span>
                    <span className="font-bold text-white uppercase">{
                      operatorRecord?.globalStandardLoadout?.pubgFavoriteVehicle === 'pubg_uaz' ? 'UAZ' :
                      operatorRecord?.globalStandardLoadout?.pubgFavoriteVehicle === 'pubg_dacia' ? 'Dacia 1300' :
                      operatorRecord?.globalStandardLoadout?.pubgFavoriteVehicle === 'pubg_buggy' ? 'Buggy' :
                      operatorRecord?.globalStandardLoadout?.pubgFavoriteVehicle === 'pubg_motorglider' ? 'Motor Glider' :
                      'UAZ'
                    }</span>
                  </div>
                  <div className="flex justify-between py-0.5 border-b border-white/[0.02]">
                    <span className="text-white/35 uppercase">{t('hub_home_region', 'Primary Sector:')}</span>
                    <span className="font-bold text-yellow-500 uppercase">{
                      operatorRecord?.globalStandardLoadout?.pubgFavoriteMap === 'pubg_erangel' ? 'Erangel' :
                      operatorRecord?.globalStandardLoadout?.pubgFavoriteMap === 'pubg_miramar' ? 'Miramar' :
                      operatorRecord?.globalStandardLoadout?.pubgFavoriteMap === 'pubg_sanhok' ? 'Sanhok' :
                      operatorRecord?.globalStandardLoadout?.pubgFavoriteMap === 'pubg_vikendi' ? 'Vikendi' :
                      operatorRecord?.globalStandardLoadout?.pubgFavoriteMap === 'pubg_rondo' ? 'Rondo' :
                      'Erangel'
                    }</span>
                  </div>
                  <div className="flex justify-between py-0.5 border-b border-white/[0.02]">
                    <span className="text-white/35 uppercase">{t('hub_survival_rank', 'Survival Rank:')}</span>
                    <span className="font-black text-amber-400 uppercase">{
                      operatorRecord?.globalStandardLoadout?.pubgSurvivalRank || 'GOLD'
                    }</span>
                  </div>
                  <div className="flex justify-between py-0.5 font-mono">
                    <span className="text-white/35 uppercase">{t('hub_extractions', 'Extractions:')}</span>
                    <span className="font-black text-white">{
                      operatorRecord?.globalStandardLoadout?.pubgChickenDinners || '0'
                    } Dinners</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <button 
            onClick={() => { setProfileActiveSubTab('stats'); setShowProfileModal(true); }}
            className="mt-4 w-full py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-[10px] font-bold uppercase tracking-wider rounded-lg text-center transition-all cursor-pointer"
          >
            {t('hub_view_all_stats', 'View All Statistics')}
          </button>
        </GlassCard>

      </div>
    </div>
  );
};
