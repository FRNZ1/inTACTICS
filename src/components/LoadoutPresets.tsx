import { useState } from 'react';
import { Check, Save, Trash2, Wand2 } from 'lucide-react';
import { RON_WEAPONS } from '../data/Armory/ron_weapons.js';
import { RON_ARMOR_OPTIONS } from '../data/Armory/loadout_constants.js';
import { describeSetup } from '../lib/gunsmith';
import { useLanguage } from '../lib/i18n';
import { buildRoleLoadout, LOADOUT_ROLES, ROLE_ORDER, type LoadoutRole } from '../lib/mapLoadouts';
import { requestTacticalConfirm, showTacticalToast } from './TacticalGlobalToast';

export interface LoadoutPreset {
  id: string;
  name: string;
  loadout: any;
  /** Attachments of the two weapons at the time of saving. */
  attachments: Record<string, any>;
  updatedAt: number;
  /** Stays as a mark, so that other devices remove it too. */
  isDeleted?: boolean;
}

interface LoadoutPresetsProps {
  presets: Record<string, LoadoutPreset>;
  loadout: any;
  attachments: Record<string, any>;
  weapons: any[];
  maps: { id: string; name: string }[];
  savedNote: string;
  onChange: (presets: Record<string, LoadoutPreset>) => void;
  onTake: (loadout: any, attachments?: Record<string, any>) => void;
}

const FIELD = 'w-full min-w-0 h-11 px-3 rounded-xl bg-black/60 border border-white/15 text-sm text-white outline-none focus:border-red-500';
const nameOf = (list: any[], id: string) => list.find(entry => entry.id === id)?.name || '–';

/** Own loadouts to save and take again, and suggestions per mission and role. */
export function LoadoutPresets({ presets, loadout, attachments, weapons, maps, savedNote, onChange, onTake }: LoadoutPresetsProps) {
  const { language } = useLanguage();
  const de = language === 'de';
  const [name, setName] = useState('');
  const [mapId, setMapId] = useState(maps[0]?.id || '');
  const [role, setRole] = useState<LoadoutRole>('point');
  const armory = weapons.length ? weapons : (RON_WEAPONS as any[]);
  const own = Object.values(presets).filter(preset => !preset.isDeleted).sort((a, b) => b.updatedAt - a.updatedAt);

  const save = async () => {
    const title = name.trim().slice(0, 40);
    if (!title) {
      showTacticalToast(de ? 'Gib dem Loadout zuerst einen Namen.' : 'Give the loadout a name first.', 'info');
      return;
    }
    const existing = own.find(preset => preset.name.toLowerCase() === title.toLowerCase());
    if (existing && !(await requestTacticalConfirm({
      title: de ? 'Loadout ersetzen' : 'Replace loadout',
      message: de ? `„${existing.name}“ gibt es schon. Durch die aktuelle Ausrüstung ersetzen?` : `"${existing.name}" already exists. Replace it with the current equipment?`,
      confirmLabel: de ? 'Ersetzen' : 'Replace',
    }))) return;
    const id = existing?.id || `preset_${Date.now()}`;
    const mounted = Object.fromEntries([loadout.primary, loadout.secondary].filter(Boolean).map((weapon: string) => [weapon, attachments[weapon] || null]));
    onChange({ ...presets, [id]: { id, name: title, loadout: JSON.parse(JSON.stringify(loadout)), attachments: mounted, updatedAt: Date.now() } });
    setName('');
    showTacticalToast(de ? `„${title}“ gespeichert.` : `"${title}" saved.`, 'success');
  };

  const remove = async (preset: LoadoutPreset) => {
    const isSure = await requestTacticalConfirm({
      title: de ? 'Loadout löschen' : 'Delete loadout',
      message: de ? `„${preset.name}“ wirklich löschen?` : `Really delete "${preset.name}"?`,
      confirmLabel: de ? 'Löschen' : 'Delete',
      variant: 'danger',
    });
    if (isSure) onChange({ ...presets, [preset.id]: { id: preset.id, name: preset.name, loadout: null, attachments: {}, updatedAt: Date.now(), isDeleted: true } });
  };

  const take = (preset: LoadoutPreset) => {
    onTake(preset.loadout, preset.attachments);
    showTacticalToast(de ? `„${preset.name}“ ist jetzt dein Standard-Loadout.` : `"${preset.name}" is now your standard loadout.`, 'success');
  };

  const suggest = () => {
    onTake({ ...buildRoleLoadout(mapId, role), preferredSkins: loadout.preferredSkins || {} });
    showTacticalToast(de ? 'Vorschlag übernommen.' : 'Suggestion taken.', 'success');
  };

  const line = (preset: LoadoutPreset) => {
    const gun = (id: string) => {
      const mounted = describeSetup(id, preset.attachments?.[id], language);
      return nameOf(armory, id) + (mounted ? ` (${mounted})` : '');
    };
    return [gun(preset.loadout.primary), gun(preset.loadout.secondary), nameOf(RON_ARMOR_OPTIONS, preset.loadout.armor)].join(' · ');
  };

  return (
    <section data-loadout-presets className="mb-6 p-4 sm:p-6 md:p-8 rounded-3xl bg-black/50 border border-white/10 space-y-6">
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="space-y-3 min-w-0">
          <h3 className="text-lg font-black text-white">{de ? 'Aktuelle Ausrüstung speichern' : 'Save the current equipment'}</h3>
          <form className="flex gap-2" onSubmit={event => { event.preventDefault(); void save(); }}>
            <input value={name} onChange={event => setName(event.target.value)} maxLength={40} aria-label={de ? 'Name des Loadouts' : 'Name of the loadout'} placeholder={de ? 'z. B. Leise und nah' : 'e.g. Quiet and close'} className={FIELD} />
            <button type="submit" className="shrink-0 h-11 px-4 inline-flex items-center gap-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-sm font-bold cursor-pointer"><Save size={16} /> {de ? 'Speichern' : 'Save'}</button>
          </form>
          <p className="text-xs leading-relaxed text-white/60">{savedNote}</p>
        </div>
        <div className="space-y-3 min-w-0">
          <h3 className="text-lg font-black text-white">{de ? 'Vorschlag für eine Mission' : 'Suggestion for a mission'}</h3>
          <div className="flex flex-col sm:flex-row gap-2">
            <select value={mapId} onChange={event => setMapId(event.target.value)} aria-label="Mission" className={FIELD}>
              {maps.map(map => <option key={map.id} value={map.id} className="bg-[#0b0c10]">{map.name}</option>)}
            </select>
            <select value={role} onChange={event => setRole(event.target.value as LoadoutRole)} aria-label={de ? 'Aufgabe' : 'Role'} className={FIELD}>
              {ROLE_ORDER.map(id => <option key={id} value={id} className="bg-[#0b0c10]">{LOADOUT_ROLES[id][de ? 'de' : 'en']}</option>)}
            </select>
            <button type="button" onClick={suggest} className="shrink-0 h-11 px-4 inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-bold cursor-pointer"><Wand2 size={16} /> {de ? 'Übernehmen' : 'Take it'}</button>
          </div>
        </div>
      </div>

      {own.length > 0 && (
        <ul className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">
          {own.map(preset => (
            <li key={preset.id} data-preset={preset.name} className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col gap-3">
              <div className="flex-1 min-w-0 space-y-1">
                <p className="text-base font-bold text-white break-words">{preset.name}</p>
                <p className="text-xs leading-relaxed text-white/70">{line(preset)}</p>
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => take(preset)} className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-bold cursor-pointer"><Check size={15} /> {de ? 'Ausrüsten' : 'Equip'}</button>
                <button type="button" onClick={() => remove(preset)} aria-label={de ? `${preset.name} löschen` : `Delete ${preset.name}`} className="px-3 py-2.5 rounded-xl bg-white/5 hover:bg-red-600/40 text-white/70 hover:text-white cursor-pointer"><Trash2 size={15} /></button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
