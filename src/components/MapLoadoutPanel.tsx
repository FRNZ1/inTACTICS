import { useState } from 'react';
import { Check, Send, Users } from 'lucide-react';
import { RON_WEAPONS } from '../data/Armory/ron_weapons.js';
import { RON_ARMOR_OPTIONS, RON_HEADWEAR_OPTIONS, RON_UTILITIES } from '../data/Armory/loadout_constants.js';
import { useLanguage } from '../lib/i18n';
import { buildRoleLoadout, getMissionNeeds, LOADOUT_ROLES, ROLE_ORDER, type LoadoutRole } from '../lib/mapLoadouts';
import { cloudCallsign, isSquadCloudReady, ledCloudSquads, receivedLoadouts, sendCloudLoadouts } from '../lib/squadCloud';
import { useSquads } from '../lib/useSquads';
import { showTacticalToast } from './TacticalGlobalToast';

const nameOf = (list: any[], id: string) => list.find(entry => entry.id === id)?.name || id;

/** The equipment in one line, in words. */
function summary(loadout: any): string {
  const count = (items: Record<string, number>) =>
    Object.entries(items || {}).filter(([, amount]) => amount > 0).map(([id, amount]) => `${amount}x ${nameOf(RON_UTILITIES, id)}`);
  const face = (loadout.headwear || []).slice(1).map((id: string) => nameOf(RON_HEADWEAR_OPTIONS, id));
  return [
    nameOf(RON_WEAPONS as any[], loadout.primary), nameOf(RON_ARMOR_OPTIONS, loadout.armor), ...face,
    nameOf(RON_UTILITIES, loadout.longTactical), ...count(loadout.throwables), ...count(loadout.devices),
  ].join(', ');
}

interface MapLoadoutPanelProps {
  mapId: string;
  preferredSkins?: Record<string, string>;
  onTake: (loadout: any) => void;
}

/** Suggested equipment per role. The squad leader can hand the roles out to the squad. */
export function MapLoadoutPanel({ mapId, preferredSkins, onTake }: MapLoadoutPanelProps) {
  const { language } = useLanguage();
  const de = language === 'de';
  useSquads();
  const [chosen, setChosen] = useState<Record<string, LoadoutRole>>({});
  const [squadId, setSquadId] = useState('');
  const [isSending, setIsSending] = useState(false);

  const isReady = isSquadCloudReady();
  const squads = isReady ? ledCloudSquads() : [];
  const squad = squads.find(entry => entry.id === squadId) || squads[0];
  const received = isReady ? receivedLoadouts(mapId) : [];
  const roleName = (role: LoadoutRole) => LOADOUT_ROLES[role][de ? 'de' : 'en'];
  const roleOf = (member: string, index: number) => chosen[`${squad?.id}/${member}`] || ROLE_ORDER[index % ROLE_ORDER.length];
  const needs = getMissionNeeds(mapId);

  const take = (loadout: any, role: LoadoutRole) => {
    onTake({ ...loadout, preferredSkins: { ...(preferredSkins || {}) } });
    showTacticalToast(de ? `Ausrüstung „${roleName(role)}“ übernommen.` : `Equipment "${roleName(role)}" taken.`, 'success');
  };
  const send = async () => {
    if (!squad) return;
    setIsSending(true);
    const byMember = Object.fromEntries(squad.members.map((member, index) => {
      const role = roleOf(member, index);
      return [member, { role, loadout: buildRoleLoadout(mapId, role) }];
    }));
    const result = await sendCloudLoadouts(squad.id, mapId, byMember);
    setIsSending(false);
    showTacticalToast(result.message, result.success ? 'success' : 'error');
  };

  return (
    <section className="p-4 sm:p-6 md:p-8 rounded-3xl bg-black/50 border border-white/10 space-y-5">
      <div className="space-y-2">
        <h3 className="text-xl md:text-2xl font-black uppercase italic tracking-tighter border-l-4 border-blue-500 pl-4 text-white">{de ? 'Ausrüstung für diese Mission' : 'Equipment for this mission'}</h3>
        <p className="text-sm text-white/75 leading-relaxed">{needs[de ? 'de' : 'en']}</p>
      </div>

      {received.map(entry => (
        <div key={entry.squadId} data-received-loadout className="p-4 rounded-2xl bg-blue-600/15 border border-blue-400/40 flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex-1 min-w-0 space-y-1">
            <p className="text-sm font-bold text-white">{de ? `${entry.from} schlägt dir vor: ${roleName(entry.role)}` : `${entry.from} suggests for you: ${roleName(entry.role)}`}</p>
            <p className="text-xs text-white/70 leading-relaxed">{summary(entry.loadout)}</p>
          </div>
          <button type="button" onClick={() => take(entry.loadout, entry.role)} className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-black cursor-pointer"><Check size={16} /> {de ? 'Übernehmen' : 'Take it'}</button>
        </div>
      ))}

      <ul className="grid sm:grid-cols-2 xl:grid-cols-5 gap-3">
        {ROLE_ORDER.map(role => {
          const loadout = buildRoleLoadout(mapId, role);
          return (
            <li key={role} className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 flex flex-col gap-2">
              <p className="text-sm font-black text-white">{roleName(role)}</p>
              <p className="text-xs text-white/60">{LOADOUT_ROLES[role][de ? 'descDe' : 'descEn']}</p>
              <p className="flex-1 text-xs text-white/80 leading-relaxed">{summary(loadout)}</p>
              <button type="button" data-take-role={role} onClick={() => take(loadout, role)} className="py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold cursor-pointer">{de ? 'Für mich übernehmen' : 'Take for me'}</button>
            </li>
          );
        })}
      </ul>

      <div className="pt-5 border-t border-white/10 space-y-4">
        <h4 className="flex items-center gap-2 text-sm font-black text-white"><Users size={16} className="text-blue-400" /> {de ? 'An den Squad verteilen' : 'Hand out to the squad'}</h4>
        {squad ? (
          <>
            {squads.length > 1 && (
              <select value={squad.id} onChange={event => setSquadId(event.target.value)} aria-label="Squad" className="w-full sm:w-auto px-3 py-2.5 rounded-lg bg-zinc-900 border border-white/15 text-sm text-white">
                {squads.map(entry => <option key={entry.id} value={entry.id}>{entry.name}</option>)}
              </select>
            )}
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {squad.members.map((member, index) => (
                <li key={member} className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white/[0.04] border border-white/10">
                  <span className="min-w-0 truncate text-sm font-bold text-white">{member}{member === cloudCallsign() ? (de ? ' (du)' : ' (you)') : ''}</span>
                  <select
                    value={roleOf(member, index)}
                    onChange={event => setChosen(previous => ({ ...previous, [`${squad.id}/${member}`]: event.target.value as LoadoutRole }))}
                    aria-label={de ? `Aufgabe von ${member}` : `Role of ${member}`}
                    className="px-2 py-2 rounded-lg bg-zinc-900 border border-white/15 text-xs text-white"
                  >
                    {ROLE_ORDER.map(role => <option key={role} value={role}>{roleName(role)}</option>)}
                  </select>
                </li>
              ))}
            </ul>
            <button type="button" data-send-loadouts disabled={isSending} onClick={send} className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-sm font-black cursor-pointer">
              <Send size={16} /> {isSending ? (de ? 'Wird gesendet …' : 'Sending …') : (de ? `An „${squad.name}“ verteilen` : `Hand out to "${squad.name}"`)}
            </button>
          </>
        ) : (
          <p className="text-sm text-white/65">
            {isReady
              ? (de ? 'Verteilen kann nur der Squad Leader. Gründe im Dossier einen eigenen Squad.' : 'Only the squad leader can hand out equipment. Found your own squad in the dossier.')
              : (de ? 'Verbinde dich dafür im Dossier unter „Squads“ mit Google.' : 'Connect with Google in the dossier under "Squads" first.')}
          </p>
        )}
      </div>
    </section>
  );
}
