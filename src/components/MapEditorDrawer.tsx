import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, FileText, Image as ImageIcon, Images, Layers, Lock, LockOpen, Plus, RotateCcw, Star, Trash2 } from 'lucide-react';
import { Img } from './Img';
import { Field, IconButton, PictureInput, EditorDrawer, TextFields, accentOf, addPictures, completeTexts, inputClass } from './EditorDrawer';
import { showTacticalToast } from './TacticalGlobalToast';
import type { Language } from '../lib/i18n';

export type MapEditorTab = 'cover' | 'text' | 'photos' | 'plans';

export interface MapEditorDrawerProps {
  key?: string;
  /** Map to edit. For a new one, a map without a name. */
  map: any;
  isNew?: boolean;
  /** Map as shipped with the app, used to bring back the original cover. */
  baseMap?: any;
  initialTab?: MapEditorTab;
  language: Language;
  dlcs: { id: string; label: string }[];
  plans: string[];
  onSave: (map: any) => void;
  onDelete?: () => void;
  onClose: () => void;
}

/** One cloud document holds a whole map and may not exceed 900 KB. */
const MAX_MAP_BYTES = 880_000;

const PLAN_FIELDS: Record<string, string> = {
  'Plan A': 'planAImage',
  'Plan B': 'planBImage',
  'Plan Blue1': 'blue1Image',
  'Plan Blue2': 'blue2Image',
};

/** Writes changed plan pictures into the floors, unchanged plans keep the picture of each floor. */
const applyPlanImages = (draft: any, original: any) => {
  const floors = draft.blueprints?.length ? draft.blueprints : [{ name: 'Ground Floor', url: draft.image || '' }];
  const changed = (field: string) => draft[field] && draft[field] !== original[field];
  return floors.map((floor: any) => ({
    ...floor,
    ...(changed('planAImage') ? { planAUrl: draft.planAImage } : {}),
    ...(changed('planBImage') ? { planBUrl: draft.planBImage } : {}),
    planUrls: {
      ...(floor.planUrls || {}),
      ...(changed('blue1Image') ? { 'Plan Blue1': draft.blue1Image } : {}),
      ...(changed('blue2Image') ? { 'Plan Blue2': draft.blue2Image } : {}),
      ...(draft.planImages || {}),
    },
  }));
};

export function MapEditorDrawer({ map, isNew = false, baseMap, initialTab = 'cover', language, dlcs, plans, onSave, onDelete, onClose }: MapEditorDrawerProps) {
  const tr = (de: string, en: string) => (language === 'de' ? de : en);
  const isRon = map.game === 'ron';
  const accent = accentOf(isRon ? 'ron' : 'pubg');

  const [draft, setDraft] = useState<any>(map);
  const [tab, setTab] = useState<MapEditorTab>(initialTab);
  const [planName, setPlanName] = useState('');
  const [planList, setPlanList] = useState<string[]>(plans);

  const isDirty = useMemo(() => JSON.stringify(draft) !== JSON.stringify(map) || planList.length !== plans.length, [draft, map, planList, plans]);
  // Photos in `media` stay hidden from players until they saved the outcome of the mission.
  const before: string[] = draft.screenshots || [];
  const after: string[] = draft.media || [];
  const photos = [...before, ...after];
  const [addsAfter, setAddsAfter] = useState(false);
  const set = (fields: any) => setDraft((prev: any) => ({ ...prev, ...fields }));

  const addFiles = (files: File[], use: (pictures: string[]) => void, maxLength: number) => addPictures(files, use, maxLength, tr);
  const setCover = (image: string) => set({ image, imagePosition: 'center' });
  const addPhotos = (added: string[]) =>
    setDraft((prev: any) => {
      const known = [...(prev.screenshots || []), ...(prev.media || [])];
      const list = addsAfter ? 'media' : 'screenshots';
      return { ...prev, [list]: [...(prev[list] || []), ...added.filter(a => !known.includes(a))] };
    });
  const removePhoto = (photo: string) => set({ screenshots: before.filter(p => p !== photo), media: after.filter(p => p !== photo) });
  const switchPhoto = (photo: string) => {
    const isAfter = after.includes(photo);
    set(isAfter
      ? { screenshots: [...before, photo], media: after.filter(p => p !== photo) }
      : { screenshots: before.filter(p => p !== photo), media: [...after, photo] });
  };

  const movePhoto = (index: number, step: number) => {
    const next = [...photos];
    [next[index], next[index + step]] = [next[index + step], next[index]];
    set({ screenshots: next.slice(0, before.length), media: next.slice(before.length) });
  };

  const localized = (base: string, label: string) => ({ base, de: `${base}_de`, en: `${base}_en`, label });
  const textFields = isRon
    ? [
        localized('situation', tr('Missionsprofil', 'Mission profile')),
        localized('suspects', tr('Feindlage', 'Hostile threat assessment')),
      ]
    : [
        localized('info', tr('Überblick', 'Overview')),
        localized('secrets', tr('Geheimnisse', 'Secrets')),
        localized('locations', tr('Wichtige Orte', 'Key locations')),
      ];

  const save = () => {
    if (!draft.name?.trim()) {
      setTab('text');
      showTacticalToast(tr('Bitte gib der Karte einen Namen.', 'Please give the map a name.'), 'warning');
      return;
    }
    const { planImages, ...fields } = draft;
    const plansTouched = Boolean(planImages) || planList.length !== plans.length || Object.values(PLAN_FIELDS).some(field => draft[field] !== map[field]);
    const result = completeTexts({
      ...fields,
      name: draft.name.trim(),
      ...(plansTouched || isNew ? { blueprints: applyPlanImages(draft, map), plans: planList } : {}),
    }, textFields);
    if (new Blob([JSON.stringify(result)]).size > MAX_MAP_BYTES) {
      showTacticalToast(tr('Zu viele hochgeladene Bilder für eine Karte. Entferne eins oder nutze Bild-Links.', 'Too many uploaded pictures for one map. Remove one or use image links.'), 'error');
      return;
    }
    onSave(result);
  };

  const tabs = [
    { id: 'cover' as const, label: tr('Titelbild', 'Cover'), icon: ImageIcon },
    { id: 'text' as const, label: tr('Texte', 'Text'), icon: FileText },
    { id: 'photos' as const, label: tr('Fotos', 'Photos'), icon: Images, count: photos.length },
    ...(isRon ? [{ id: 'plans' as const, label: tr('Pläne', 'Plans'), icon: Layers }] : []),
  ];

  const focusWords: Record<string, number> = { left: 0, top: 0, center: 50, right: 100, bottom: 100 };
  const [focusX, focusY] = [0, 1].map(axis => {
    const part = String(draft.imagePosition || '').split(' ')[axis];
    return focusWords[part] ?? (Number.isNaN(parseFloat(part)) ? 50 : parseFloat(part));
  });
  const coverChoices = before.filter(photo => photo !== draft.image).slice(0, 12);

  return (
    <EditorDrawer
      label={isNew ? tr('Neue Karte', 'New map') : tr('Karte bearbeiten', 'Edit map')}
      title={draft.name || tr('Ohne Namen', 'Untitled')}
      accent={accent}
      tr={tr}
      tabs={tabs}
      tab={tab}
      onTabChange={id => setTab(id as MapEditorTab)}
      isDirty={isDirty}
      saveLabel={isNew ? tr('Karte anlegen', 'Create map') : tr('Speichern', 'Save')}
      deleteLabel={tr('Karte löschen', 'Delete map')}
      onPictures={tab === 'photos' ? files => addFiles(files, addPhotos, 120_000) : tab === 'cover' ? files => addFiles(files, ([first]) => setCover(first), 260_000) : undefined}
      dropLabel={tab === 'cover' ? tr('Loslassen für das Titelbild', 'Drop to set the cover') : tr('Loslassen zum Hinzufügen', 'Drop to add')}
      onSave={save}
      onDelete={isNew ? undefined : onDelete}
      onClose={onClose}
    >
      {tab === 'cover' && (
        <>
          {draft.image ? (
            <div className="space-y-2">
              <button
                type="button"
                className="relative block w-full aspect-video rounded-2xl overflow-hidden border border-white/15 cursor-crosshair"
                aria-label={tr('Bildmitte festlegen', 'Set the focus point')}
                onClick={e => {
                  const box = e.currentTarget.getBoundingClientRect();
                  const x = Math.round(((e.clientX - box.left) / box.width) * 100);
                  const y = Math.round(((e.clientY - box.top) / box.height) * 100);
                  set({ imagePosition: `${x}% ${y}%` });
                }}
              >
                <Img src={draft.image} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <span className="absolute w-7 h-7 -ml-3.5 -mt-3.5 rounded-full border-2 border-white shadow-[0_0_0_2px_rgba(0,0,0,0.6)]" style={{ left: `${focusX}%`, top: `${focusY}%` }} />
              </button>
              <p className="text-xs text-white/50">{tr('Klick auf die Stelle, die auf Handy und PC immer sichtbar sein soll.', 'Click the spot that should always stay visible on phone and desktop.')}</p>
            </div>
          ) : (
            <div className="aspect-video rounded-2xl border border-dashed border-white/20 flex items-center justify-center text-sm text-white/40">{tr('Noch kein Titelbild', 'No cover yet')}</div>
          )}

          <PictureInput tr={tr} accent={accent} onFiles={files => addFiles(files, ([first]) => setCover(first), 260_000)} onUrl={setCover} />

          {baseMap?.image && baseMap.image !== draft.image && (
            <button type="button" onClick={() => set({ image: baseMap.image, imagePosition: baseMap.imagePosition })} className="flex items-center gap-2 text-xs text-white/60 hover:text-white cursor-pointer">
              <RotateCcw size={14} /> {tr('Originales Titelbild zurückholen', 'Bring back the original cover')}
            </button>
          )}

          {coverChoices.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-white/80">{tr('Oder ein Foto dieser Karte nehmen', 'Or use a photo of this map')}</h3>
              <div className="grid grid-cols-3 gap-2">
                {coverChoices.map(photo => (
                  <button key={photo} type="button" onClick={() => setCover(photo)} className="aspect-video rounded-lg overflow-hidden border border-white/10 hover:border-white/60 transition-colors cursor-pointer">
                    <Img src={photo} alt={draft.screenshotLabels?.[photo]?.[language] || ''} className="w-full h-full object-cover" loading="lazy" referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {tab === 'text' && (
        <>
          <Field label={tr('Name', 'Name')}>
            <input className={inputClass} value={draft.name || ''} onChange={e => set({ name: e.target.value })} />
          </Field>
          {isRon ? (
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label={tr('Codename', 'Codename')}>
                <input className={inputClass} value={draft.codename || ''} onChange={e => set({ codename: e.target.value })} />
              </Field>
              <Field label="DLC">
                <select className={`${inputClass} [&>option]:bg-[#111]`} value={draft.dlc || ''} onChange={e => set({ dlc: e.target.value })}>
                  {dlcs.map(dlc => <option key={dlc.id} value={dlc.id}>{dlc.label}</option>)}
                </select>
              </Field>
            </div>
          ) : (
            <Field label={tr('Größe', 'Size')}>
              <input className={inputClass} placeholder="8x8 km" value={draft.size || ''} onChange={e => set({ size: e.target.value })} />
            </Field>
          )}

          <div className="pt-6 border-t border-white/10 space-y-6">
            <TextFields item={draft} texts={textFields} language={language} accent={accent} tr={tr} onChange={set} />
          </div>
        </>
      )}

      {tab === 'photos' && (
        <>
          <PictureInput multiple tr={tr} accent={accent} onFiles={files => addFiles(files, addPhotos, 120_000)} onUrl={url => addPhotos([url])} />
          {isRon && (
            <label className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-white/80 cursor-pointer">
              <input type="checkbox" checked={addsAfter} onChange={e => setAddsAfter(e.target.checked)} className="w-4 h-4 accent-red-600" />
              {tr('Neue Fotos erst nach geschafftem Einsatz zeigen', 'Show new photos only after the mission is done')}
            </label>
          )}
          {photos.length === 0 && <p className="text-sm text-white/50">{tr('Noch keine Fotos. Zieh Bilder einfach hier hinein.', 'No photos yet. Just drop pictures here.')}</p>}
          <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-4">
            {photos.map((photo, index) => (
              <div key={photo} className="rounded-2xl overflow-hidden border border-white/10 bg-white/[0.03]">
                <div className="relative aspect-video">
                  <Img src={photo} alt="" className="w-full h-full object-cover" loading="lazy" referrerPolicy="no-referrer" />
                  {photo === draft.image && <span className={`absolute top-2 left-2 px-2 py-0.5 rounded-md text-[10px] font-bold ${accent}`}>{tr('Titelbild', 'Cover')}</span>}
                </div>
                <div className="p-3 space-y-2.5">
                  {isRon && (
                    <button
                      type="button"
                      aria-pressed={index >= before.length}
                      onClick={() => switchPhoto(photo)}
                      className={`w-full flex items-center justify-center gap-2 py-2 rounded-lg border text-[11px] font-bold cursor-pointer transition-colors ${index >= before.length ? 'bg-amber-500/20 border-amber-400/50 text-amber-200' : 'bg-white/5 hover:bg-white/10 border-white/10 text-white/70'}`}
                    >
                      {index >= before.length ? <><Lock size={13} /> {tr('Erst nach dem Einsatz', 'After the mission')}</> : <><LockOpen size={13} /> {tr('Immer sichtbar', 'Always visible')}</>}
                    </button>
                  )}
                  <input
                    className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-white/30 outline-none focus:border-white/40"
                    placeholder={tr('Bildtext', 'Caption')}
                    aria-label={tr('Bildtext', 'Caption')}
                    value={draft.screenshotLabels?.[photo]?.[language] || ''}
                    onChange={e => {
                      const old = draft.screenshotLabels?.[photo] || {};
                      const other = language === 'de' ? 'en' : 'de';
                      set({ screenshotLabels: { ...(draft.screenshotLabels || {}), [photo]: { ...old, [other]: old[other] || e.target.value, [language]: e.target.value } } });
                    }}
                  />
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1">
                      <IconButton label={tr('Nach vorne', 'Move forward')} disabled={index === 0 || index === before.length} onClick={() => movePhoto(index, -1)}><ChevronLeft size={15} /></IconButton>
                      <IconButton label={tr('Nach hinten', 'Move back')} disabled={index === photos.length - 1 || index === before.length - 1} onClick={() => movePhoto(index, 1)}><ChevronRight size={15} /></IconButton>
                    </div>
                    <div className="flex gap-1">
                      <IconButton label={tr('Als Titelbild nehmen', 'Use as cover')} disabled={photo === draft.image} onClick={() => setCover(photo)}><Star size={15} /></IconButton>
                      <IconButton label={tr('Foto entfernen', 'Remove photo')} onClick={() => removePhoto(photo)}><Trash2 size={15} /></IconButton>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {tab === 'plans' && (
        <>
          <p className="text-xs text-white/50 leading-relaxed">{tr('Ein neues Bild ersetzt den Plan auf allen Etagen. Einzelne Etagen und Marker bearbeitest du direkt auf dem Grundriss.', 'A new picture replaces the plan on all floors. Edit single floors and markers directly on the blueprint.')}</p>
          {planList.map(name => {
            const field = PLAN_FIELDS[name];
            const floor = draft.blueprints?.[0];
            const current = (field ? draft[field] : draft.planImages?.[name]) || (name === 'Plan A' ? floor?.planAUrl : name === 'Plan B' ? floor?.planBUrl : floor?.planUrls?.[name]) || (name === 'Plan A' ? floor?.url : '');
            const use = (url: string) => (field ? set({ [field]: url }) : set({ planImages: { ...(draft.planImages || {}), [name]: url } }));
            return (
              <div key={name} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 space-y-3">
                <div className="flex items-center gap-4">
                  <div className="w-24 aspect-video rounded-lg overflow-hidden bg-black border border-white/10 shrink-0">
                    {current && <Img src={current} alt="" className="w-full h-full object-cover" loading="lazy" referrerPolicy="no-referrer" />}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{name}</p>
                    {!current && <p className="text-xs text-white/40">{tr('Noch kein Bild', 'No picture yet')}</p>}
                  </div>
                </div>
                <PictureInput tr={tr} accent={accent} onFiles={files => addFiles(files, ([first]) => use(first), 260_000)} onUrl={use} />
              </div>
            );
          })}
          <form
            className="flex gap-2"
            onSubmit={e => {
              e.preventDefault();
              const name = planName.trim();
              if (!name) return;
              if (planList.includes(name)) {
                showTacticalToast(tr('Diesen Plan gibt es schon.', 'This plan already exists.'), 'warning');
                return;
              }
              setPlanList([...planList, name]);
              setPlanName('');
            }}
          >
            <input className={inputClass} placeholder={tr('Weiterer Plan, z. B. Plan C', 'Another plan, e.g. Plan C')} value={planName} onChange={e => setPlanName(e.target.value)} />
            <button type="submit" aria-label={tr('Plan hinzufügen', 'Add plan')} className="px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"><Plus size={16} /></button>
          </form>
        </>
      )}
    </EditorDrawer>
  );
}
