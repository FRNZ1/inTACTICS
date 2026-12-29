import { useState, type FormEvent } from 'react';
import { Cloud, Loader2 } from 'lucide-react';
import { claimCallsign, connectSquadCloud, toCallsign, uploadLocalSquads } from '../lib/squadCloud';
import { getLocalSquadsRaw } from '../lib/squadDb';
import { useSquads } from '../lib/useSquads';
import { showTacticalToast } from './TacticalGlobalToast';

interface SquadConnectProps {
  key?: string;
  /** Name of the account in this browser. Suggested as callsign. */
  localName: string;
  language: string;
}

/** Links squads to a Google account, so invitations and plans reach other devices. */
export function SquadConnect({ localName, language }: SquadConnectProps) {
  const de = language === 'de';
  const { cloudState } = useSquads();
  const [name, setName] = useState(localName === 'superadminfortac' ? '' : toCallsign(localName));
  const [isBusy, setIsBusy] = useState(false);

  const run = async (work: () => Promise<{ success: boolean; message: string }>) => {
    setIsBusy(true);
    const result = await work();
    setIsBusy(false);
    showTacticalToast(result.message, result.success ? 'success' : 'error');
    return result.success;
  };

  const handleClaim = async (e: FormEvent) => {
    e.preventDefault();
    if (await run(() => claimCallsign(name))) await uploadLocalSquads(Object.values(getLocalSquadsRaw()), localName.toLowerCase());
  };

  if (cloudState === 'ready') {
    return (
      <p className="flex items-center gap-2 text-xs text-emerald-400">
        <Cloud size={14} /> {de ? 'Live verbunden. Dein Squad sieht deine Pläne sofort.' : 'Connected live. Your squad sees your plans at once.'}
      </p>
    );
  }

  return (
    <div className="p-4 rounded-2xl border border-blue-500/30 bg-blue-950/20 space-y-4 text-left">
      <div className="flex gap-3">
        <Cloud size={18} className="shrink-0 mt-0.5 text-blue-400" />
        <p className="text-xs text-white/70 leading-relaxed">
          {cloudState === 'needs-callsign'
            ? (de ? 'Wähle deinen Rufnamen. Andere Operatoren sehen ihn, deine E-Mail-Adresse nicht. Er lässt sich später nicht ändern.' : 'Choose your callsign. Other operators see it, but not your e-mail address. It cannot be changed later.')
            : (de ? 'Deine Daten und Squads gibt es gerade nur in diesem Browser. Verbinde dich mit Google, damit alles in deinem Konto gespeichert wird und Einladungen und Pläne bei deinen Mitspielern ankommen.' : 'Your data and squads only exist in this browser right now. Connect with Google so everything is saved in your account and invitations and plans reach your teammates.')}
        </p>
      </div>
      {cloudState === 'needs-callsign' ? (
        <form onSubmit={handleClaim} className="flex gap-2">
          <input value={name} onChange={e => setName(toCallsign(e.target.value))} aria-label={de ? 'Rufname' : 'Callsign'} placeholder="striker_01" required minLength={3} className="min-w-0 flex-1 bg-white/5 border border-white/15 rounded-xl px-3 py-2.5 text-xs text-white font-mono outline-none focus:border-blue-500" />
          <button type="submit" disabled={isBusy} className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-xs font-bold cursor-pointer">{de ? 'Speichern' : 'Save'}</button>
        </form>
      ) : (
        <button type="button" disabled={isBusy || cloudState === 'checking'} onClick={() => run(connectSquadCloud)} className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white hover:bg-white/90 disabled:opacity-50 text-black text-xs font-bold cursor-pointer">
          {(isBusy || cloudState === 'checking') && <Loader2 size={14} className="animate-spin" />}
          {de ? 'Mit Google verbinden' : 'Connect with Google'}
        </button>
      )}
    </div>
  );
}
