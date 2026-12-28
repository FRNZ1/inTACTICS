import { useMemo, useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight, FileText, Image as ImageIcon, Images, Palette, Plus, RotateCcw, SlidersHorizontal, Star, Trash2 } from 'lucide-react';
import { CUSTOMIZATION_CATEGORIES } from '../data/Armory/ron_customization';
import { PUBG_CATEGORY_GROUPS } from '../data/Armory/pubg_customization';
import { RON_ARMOR_SKIN_PRESETS, RON_HEADWEAR_SKIN_PRESETS } from '../data/Armory/loadout_constants.js';
import {
  PUBG_GEAR_TEMPLATES, PUBG_VEHICLE_TEMPLATES, PUBG_WEAPON_SKIN_TEMPLATES, PUBG_WEAPON_TEMPLATES,
  RON_ARMOR_TEMPLATES, RON_HEADWEAR_TEMPLATES, RON_LOCKER_TEMPLATES,
} from '../data/Armory/editor_templates';
import { PUBG_MAP_NAMES, PUBG_WEAPON_CATEGORIES } from '../lib/pubgMenu';
import type { Language } from '../lib/i18n';
import { EditorDrawer, Field, IconButton, PictureInput, TextFields, accentOf, addPictures, completeTexts, inputClass, selectClass, type TextNames, type Translate } from './EditorDrawer';
import { Img } from './Img';
import { showTacticalToast } from './TacticalGlobalToast';

export type ItemKind = 'ron-weapon' | 'pubg-weapon' | 'vehicle' | 'armor' | 'headwear' | 'utility' | 'attachment' | 'ron-locker' | 'pubg-locker';
export type ItemEditorTab = 'picture' | 'data' | 'text' | 'gallery' | 'skins';

export interface ItemEditorDrawerProps {
  key?: string;
  kind: ItemKind;
  item: any;
  isNew?: boolean;
  /** Entry as shipped with the app, used to go back to the original. */
  baseItem?: any;
  initialTab?: ItemEditorTab;
  game: 'ron' | 'pubg';
  language: Language;
  onSave: (item: any) => void;
  onDelete?: () => void;
  onClose: () => void;
}

interface Option {
  value: string;
  label: string;
  group?: string;
}

interface DataField {
  key: string;
  label: string;
  options?: Option[];
  isNumber?: boolean;
  placeholder?: string;
  /** Values that change together with this field. */
  also?: (value: string) => any;
}

interface KindConfig {
  noun: string;
  fields: DataField[];
  texts: (TextNames & { label: string })[];
  templates?: any[];
  hasMaps?: boolean;
  hasGallery?: boolean;
  /** Name of the skins tab, if the entry has skins. */
  skins?: { label: string; presets: any[]; hasRarity?: boolean };
  hasLobbyImage?: boolean;
  /** Longest data URL per picture. Armor, headwear and utilities share one cloud document, so theirs are smaller. */
  pictureLength: number;
}

const RARITIES = ['Common', 'Classic', 'Special', 'Rare', 'Elite', 'Epic', 'Legendary', 'Progressive', 'Contraband', 'Event'];
/** A cloud document may hold 900 KB. */
const MAX_ITEM_BYTES = 860_000;

const plain = (values: string[]): Option[] => values.map(value => ({ value, label: value }));

const SLOT_TYPES: Record<string, string> = { Throwable: 'throwable', Breaching: 'device', 'Tactical Device': 'device', 'Long Tactical': 'long_tactical' };

function getConfig(kind: ItemKind, tr: Translate): KindConfig {
  const caliber = { key: 'caliber', label: tr('Kaliber', 'Caliber'), placeholder: '5.56x45mm NATO' };
  const slot: DataField = {
    key: 'category',
    label: tr('Platz im Loadout', 'Loadout slot'),
    options: [
      { value: 'primary', label: tr('Primärwaffe', 'Primary') },
      { value: 'secondary', label: tr('Sekundärwaffe', 'Secondary') },
      ...(kind === 'pubg-weapon' ? [{ value: 'melee', label: tr('Nahkampf', 'Melee') }] : []),
    ],
  };
  const description = { base: 'desc', de: 'desc_de', en: 'desc_en', label: tr('Beschreibung', 'Description') };
  const tactical = { base: 'tactical', de: 'tactical_de', label: tr('Taktische Hinweise', 'Tactical notes') };

  switch (kind) {
    case 'ron-weapon':
      return {
        noun: tr('Waffe', 'Weapon'),
        fields: [
          { key: 'type', label: tr('Waffenart', 'Weapon type'), options: plain(['Assault Rifle', 'Battle Rifle', 'PDW', 'Submachine Gun', 'Shotgun', 'Less-Lethal', 'Launcher', 'Pistol', 'Pistol-Less-Lethal']) },
          slot,
          caliber,
          { key: 'capacity', label: tr('Magazin', 'Magazine'), placeholder: '30' },
        ],
        texts: [description, tactical],
        pictureLength: 260_000,
      };
    case 'pubg-weapon':
      return {
        noun: tr('Waffe', 'Weapon'),
        fields: [
          { key: 'pubgCategory', label: tr('Kategorie', 'Category'), options: plain(PUBG_WEAPON_CATEGORIES) },
          { key: 'type', label: tr('Waffenart', 'Weapon type'), placeholder: 'Assault Rifle' },
          slot,
          caliber,
          { key: 'capacity', label: tr('Magazin', 'Magazine'), placeholder: '30 / 40' },
        ],
        texts: [description, tactical],
        templates: PUBG_WEAPON_TEMPLATES,
        hasMaps: true,
        skins: { label: 'Skins', presets: PUBG_WEAPON_SKIN_TEMPLATES, hasRarity: true },
        pictureLength: 160_000,
      };
    case 'vehicle':
      return {
        noun: tr('Fahrzeug', 'Vehicle'),
        fields: [
          { key: 'type', label: tr('Art', 'Type'), options: [
            { value: 'Land Vehicle', label: tr('Land', 'Land') },
            { value: 'Water Vehicle', label: tr('Wasser', 'Water') },
            { value: 'Air Vehicle', label: tr('Luft', 'Air') },
          ] },
          { key: 'speed', label: tr('Höchsttempo', 'Top speed'), placeholder: '115 km/h' },
          { key: 'capacity', label: tr('Sitze', 'Seats'), placeholder: '4' },
        ],
        texts: [description, tactical],
        templates: PUBG_VEHICLE_TEMPLATES,
        hasMaps: true,
        hasGallery: true,
        pictureLength: 160_000,
      };
    case 'armor':
      return {
        noun: tr('Weste', 'Armor'),
        fields: [{ key: 'slots', label: tr('Ausrüstungsplätze', 'Gear slots'), isNumber: true }],
        texts: [description],
        templates: RON_ARMOR_TEMPLATES,
        hasGallery: true,
        skins: { label: 'Skins', presets: RON_ARMOR_SKIN_PRESETS },
        pictureLength: 60_000,
      };
    case 'headwear':
      return {
        noun: tr('Kopfschutz', 'Headwear'),
        fields: [{ key: 'type', label: tr('Art', 'Type'), options: [
          { value: 'helmet', label: tr('Helm', 'Helmet') },
          { value: 'nvg', label: tr('Nachtsicht', 'Night vision') },
          { value: 'gasmask', label: tr('Gasmaske', 'Gas mask') },
          { value: 'flashgoggles', label: tr('Schutzbrille', 'Flash goggles') },
          { value: 'ballistic_mask', label: tr('Ballistische Maske', 'Ballistic mask') },
        ] }],
        texts: [description],
        templates: RON_HEADWEAR_TEMPLATES,
        hasGallery: true,
        skins: { label: 'Skins', presets: RON_HEADWEAR_SKIN_PRESETS },
        pictureLength: 60_000,
      };
    case 'utility':
      return {
        noun: tr('Ausrüstung', 'Utility'),
        fields: [{
          key: 'category',
          label: tr('Kategorie', 'Category'),
          options: [
            { value: 'Throwable', label: tr('Wurfgegenstand', 'Throwable') },
            { value: 'Breaching', label: tr('Türöffnung', 'Breaching') },
            { value: 'Long Tactical', label: 'Long Tactical' },
            { value: 'Tactical Device', label: tr('Taktisches Gerät', 'Tactical device') },
          ],
          also: value => ({ slotType: SLOT_TYPES[value] }),
        }, {
          key: 'slotType',
          label: tr('Platz im Loadout', 'Loadout slot'),
          options: [
            { value: 'throwable', label: tr('Wurfgegenstände', 'Throwables') },
            { value: 'device', label: tr('Geräte', 'Devices') },
            { value: 'long_tactical', label: 'Long Tactical' },
          ],
        }],
        texts: [description],
        pictureLength: 60_000,
      };
    case 'attachment':
      return { noun: tr('Aufsatz', 'Attachment'), fields: [], texts: [], pictureLength: 160_000 };
    case 'ron-locker':
      return {
        noun: tr('Spind-Item', 'Locker item'),
        fields: [
          {
            key: 'categoryKey',
            label: tr('Kategorie', 'Category'),
            options: CUSTOMIZATION_CATEGORIES.filter(cat => cat.id !== 'all').map(cat => ({ value: cat.id, label: tr(cat.labelDe, cat.label) })),
            also: value => ({ category: CUSTOMIZATION_CATEGORIES.find(cat => cat.id === value)?.label ?? value }),
          },
          { key: 'unlockType', label: tr('Freischaltung', 'Unlock type'), options: [
            { value: 'default', label: tr('Von Anfang an', 'Default') },
            { value: 'rank', label: tr('Missionsrang', 'Mission rank') },
            { value: 'dlc', label: 'DLC' },
            { value: 'challenge', label: tr('Herausforderung', 'Challenge') },
          ] },
          { key: 'unlockedBy', label: tr('Freigeschaltet durch', 'Unlocked by'), placeholder: 'Rank S on Elephant' },
          { key: 'mission', label: 'Mission', placeholder: 'Elephant' },
        ],
        texts: [{ base: 'description', label: tr('Beschreibung', 'Description') }],
        templates: RON_LOCKER_TEMPLATES,
        skins: { label: tr('Varianten', 'Variants'), presets: [] },
        pictureLength: 120_000,
      };
    case 'pubg-locker': {
      const categories = PUBG_CATEGORY_GROUPS.flatMap(group => group.subcategories.map(cat => ({ group, cat })));
      return {
        noun: tr('Item oder Skin', 'Item or skin'),
        fields: [
          {
            key: 'categoryKey',
            label: tr('Kategorie', 'Category'),
            options: categories.map(({ group, cat }) => ({ value: cat.id, label: tr(cat.labelDe, cat.label), group: tr(group.labelDe, group.label) })),
            also: value => {
              const found = categories.find(({ cat }) => cat.id === value);
              return found ? { categoryGroup: found.group.id, category: found.cat.label } : {};
            },
          },
          { key: 'level', label: tr('Stufe', 'Level'), isNumber: true, options: [{ value: '', label: tr('Keine', 'None') }, ...plain(['1', '2', '3'])] },
          { key: 'rarity', label: tr('Seltenheit', 'Rarity'), options: plain(RARITIES) },
          { key: 'unlockType', label: tr('Herkunft', 'Source'), options: [
            { value: 'default', label: tr('Von Anfang an', 'Default') },
            { value: 'crate', label: tr('Kiste', 'Crate') },
            { value: 'pass', label: 'Pass' },
            { value: 'esports', label: 'Esports' },
            { value: 'rare', label: tr('Selten', 'Rare') },
          ] },
          { key: 'crate', label: tr('Kiste oder Set', 'Crate or set') },
          { key: 'releaseYear', label: tr('Erscheinungsjahr', 'Release year'), placeholder: '2024' },
          { key: 'unlockedBy', label: tr('Freigeschaltet durch', 'Unlocked by') },
        ],
        texts: [{ base: 'description', de: 'description_de', label: tr('Beschreibung', 'Description') }],
        templates: PUBG_GEAR_TEMPLATES,
        hasGallery: true,
        hasLobbyImage: true,
        pictureLength: 120_000,
      };
    }
  }
}

interface SkinRow {
  id: string;
  name: string;
  image: string;
  rarity?: string;
  [field: string]: any;
}

/** Locker variants are two parallel lists, names and pictures. The editor shows them as one list. */
const toVariantRows = (item: any): SkinRow[] =>
  Array.from({ length: Math.max(item.variants?.length || 0, item.images?.length || 0) }, (_, i) => ({
    id: `variant_${i}`,
    name: item.variants?.[i] || '',
    image: item.images?.[i] || '',
  }));

const fromVariantRows = (rows: SkinRow[], mainImage: string) => {
  const lastPicture = rows.reduce((last, row, i) => (row.image ? i : last), -1);
  return {
    variants: rows.map((row, i) => row.name.trim() || `Variant ${i + 1}`),
    images: rows.slice(0, lastPicture + 1).map(row => row.image || mainImage),
  };
};

const move = <T,>(list: T[], index: number, step: number) => {
  const next = [...list];
  [next[index], next[index + step]] = [next[index + step], next[index]];
  return next;
};

export function ItemEditorDrawer({ kind, item, isNew = false, baseItem, initialTab = 'picture', game, language, onSave, onDelete, onClose }: ItemEditorDrawerProps) {
  const tr: Translate = (de, en) => (language === 'de' ? de : en);
  const accent = accentOf(game);
  const config = useMemo(() => getConfig(kind, tr), [kind, language]);
  const isLocker = kind === 'ron-locker';

  const [draft, setDraft] = useState<any>(item);
  const [rows, setRows] = useState<SkinRow[]>(() => (isLocker ? toVariantRows(item) : item.skins || []));
  const [startRows, setStartRows] = useState(rows);
  const [tab, setTab] = useState<ItemEditorTab>(initialTab);

  const set = (fields: any) => setDraft((prev: any) => ({ ...prev, ...fields }));
  const areRowsTouched = JSON.stringify(rows) !== JSON.stringify(startRows);
  const isDirty = useMemo(() => JSON.stringify(draft) !== JSON.stringify(item), [draft, item]) || areRowsTouched;
  const gallery: string[] = draft.images || [];

  const setPicture = (image: string) => set({ image });
  const addToGallery = (added: string[]) =>
    setDraft((prev: any) => ({ ...prev, images: [...(prev.images || []), ...added.filter(a => !(prev.images || []).includes(a))] }));
  const addSkins = (pictures: string[]) =>
    setRows(prev => [
      ...prev,
      ...pictures.map((image, i) => ({
        id: `skin_custom_${Date.now()}_${i}`,
        name: `${isLocker ? tr('Variante', 'Variant') : 'Skin'} ${prev.length + i + 1}`,
        image,
        ...(config.skins?.hasRarity ? { rarity: 'Rare' } : {}),
      })),
    ]);
  const updateRow = (index: number, fields: Partial<SkinRow>) => setRows(prev => prev.map((row, i) => (i === index ? { ...row, ...fields } : row)));

  const load = (files: File[], use: (pictures: string[]) => void) => addPictures(files, use, config.pictureLength, tr);

  const applyTemplate = (template: any) => {
    const { id: _id, variants, ...fields } = template;
    set({ ...fields, ...(fields.desc && !fields.desc_en ? { desc_en: fields.desc } : {}) });
    if (Array.isArray(variants)) setRows(variants.map((name: string, i: number) => ({ id: `variant_${i}`, name, image: '' })));
  };

  const save = () => {
    if (!draft.name?.trim()) {
      setTab(config.fields.length ? 'data' : 'picture');
      showTacticalToast(tr('Bitte gib einen Namen ein.', 'Please enter a name.'), 'warning');
      return;
    }
    let result: any = completeTexts({ ...draft, name: draft.name.trim() }, config.texts);
    if (kind === 'armor') result.slots ||= 11;
    if (config.skins) {
      if (isLocker) {
        if (areRowsTouched) Object.assign(result, fromVariantRows(rows, result.image));
      } else {
        // The standard skin shows the main picture, so it follows when that one changes.
        const skins = rows.map(skin => (skin.id === `skin_${draft.id}` && skin.image === item.image ? { ...skin, image: result.image } : skin));
        result.skins = skins.length || kind === 'pubg-weapon' ? skins : [{ id: `skin_${draft.id}`, name: 'Standard Skin', image: result.image }];
      }
    }
    // The first gallery or variant picture is usually the main one and is what the cards show, so it follows as well.
    if (result.image !== item.image && result.images?.[0] && result.images[0] === item.image) {
      result.images = [result.image, ...result.images.slice(1)];
    }
    if (new Blob([JSON.stringify(result)]).size > MAX_ITEM_BYTES) {
      showTacticalToast(tr('Zu viele hochgeladene Bilder für einen Eintrag. Entferne eins oder nutze Bild-Links.', 'Too many uploaded pictures for one entry. Remove one or use image links.'), 'error');
      return;
    }
    onSave(result);
  };

  const tabs = [
    { id: 'picture' as const, label: tr('Bild', 'Picture'), icon: ImageIcon },
    ...(config.fields.length ? [{ id: 'data' as const, label: tr('Daten', 'Data'), icon: SlidersHorizontal }] : []),
    ...(config.texts.length ? [{ id: 'text' as const, label: tr('Texte', 'Text'), icon: FileText }] : []),
    ...(config.hasGallery ? [{ id: 'gallery' as const, label: tr('Galerie', 'Gallery'), icon: Images, count: gallery.length }] : []),
    ...(config.skins ? [{ id: 'skins' as const, label: config.skins.label, icon: Palette, count: rows.length }] : []),
  ];
  const takesPictures: Partial<Record<ItemEditorTab, (pictures: string[]) => void>> = {
    picture: ([first]) => setPicture(first),
    gallery: addToGallery,
    skins: addSkins,
  };
  const usePictures = takesPictures[tab];

  const nameField = (
    <Field label="Name">
      <input className={inputClass} value={draft.name || ''} onChange={e => set({ name: e.target.value })} />
    </Field>
  );
  const maps: string[] = draft.maps || [];
  const mapNames = [...new Set([...PUBG_MAP_NAMES, ...(item.maps || [])])];
  const canReset = baseItem && !isNew && JSON.stringify({ ...draft, updatedAt: 0 }) !== JSON.stringify({ ...baseItem, updatedAt: 0 });

  return (
    <EditorDrawer
      label={isNew ? tr(`Neu: ${config.noun}`, `New: ${config.noun}`) : tr(`${config.noun} bearbeiten`, `Edit ${config.noun.toLowerCase()}`)}
      title={draft.name || tr('Ohne Namen', 'Untitled')}
      accent={accent}
      tr={tr}
      tabs={tabs}
      tab={tab}
      onTabChange={id => setTab(id as ItemEditorTab)}
      isDirty={isDirty}
      saveLabel={isNew ? tr('Anlegen', 'Create') : tr('Speichern', 'Save')}
      deleteLabel={tr('Löschen', 'Delete')}
      onPictures={usePictures && (files => load(files, usePictures))}
      dropLabel={tab === 'picture' ? tr('Loslassen, um das Bild zu ersetzen', 'Drop to replace the picture') : tr('Loslassen zum Hinzufügen', 'Drop to add')}
      onSave={save}
      onDelete={isNew ? undefined : onDelete}
      onClose={onClose}
    >
      {tab === 'picture' && (
        <>
          {!config.fields.length && nameField}
          <PictureBox src={draft.image} empty={tr('Noch kein Bild', 'No picture yet')} />
          <PictureInput tr={tr} accent={accent} onFiles={files => load(files, ([first]) => setPicture(first))} onUrl={setPicture} />
          <p className="text-xs text-white/50">{tr('Du kannst ein Bild auch hineinziehen oder mit Strg+V einfügen.', 'You can also drop a picture here or paste it with Ctrl+V.')}</p>
          {baseItem?.image && baseItem.image !== draft.image && (
            <TextButton icon={<RotateCcw size={14} />} onClick={() => setPicture(baseItem.image)}>{tr('Originales Bild zurückholen', 'Bring back the original picture')}</TextButton>
          )}
          {config.hasLobbyImage && (
            <div className="space-y-4 pt-6 border-t border-white/10">
              <h3 className="text-xs font-bold text-white/80">{tr('Hintergrund in der Lobby (optional)', 'Lobby background (optional)')}</h3>
              {draft.lobbyImage && <PictureBox src={draft.lobbyImage} empty="" />}
              <PictureInput tr={tr} accent="bg-white/10 hover:bg-white/20 text-white" onFiles={files => load(files, ([first]) => set({ lobbyImage: first }))} onUrl={lobbyImage => set({ lobbyImage })} />
              {draft.lobbyImage && <TextButton icon={<Trash2 size={14} />} onClick={() => set({ lobbyImage: undefined })}>{tr('Lobby-Bild entfernen', 'Remove lobby picture')}</TextButton>}
            </div>
          )}
        </>
      )}

      {tab === 'data' && (
        <>
          {config.templates && (
            <Field label={tr('Vorlage übernehmen (optional)', 'Start from a template (optional)')}>
              <select className={selectClass} value="" onChange={e => applyTemplate(config.templates![Number(e.target.value)])}>
                <option value="" disabled>{tr('Vorlage wählen', 'Choose a template')}</option>
                {config.templates.map((template, i) => <option key={template.name} value={i}>{template.name}</option>)}
              </select>
            </Field>
          )}
          {nameField}
          <div className="grid sm:grid-cols-2 gap-4">
            {config.fields.map(field => <DataInput key={field.key} field={field} value={draft[field.key]} onChange={set} />)}
          </div>
          {config.hasMaps && (
            <fieldset className="space-y-3 pt-6 border-t border-white/10">
              <legend className="sr-only">{tr('Karten', 'Maps')}</legend>
              <p className="text-xs font-bold text-white/70">{tr('Zu finden auf', 'Found on')}</p>
              <div className="flex flex-wrap gap-2">
                {mapNames.map(name => {
                  const isOn = maps.includes(name);
                  return (
                    <button key={name} type="button" aria-pressed={isOn} onClick={() => set({ maps: isOn ? maps.filter(m => m !== name) : [...maps, name] })} className={`px-3.5 py-2 rounded-full text-xs font-bold border cursor-pointer ${isOn ? `${accent} border-transparent` : 'bg-white/5 border-white/10 text-white/60 hover:text-white'}`}>
                      {name}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          )}
          {canReset && (
            <div className="pt-6 border-t border-white/10">
              <TextButton icon={<RotateCcw size={14} />} onClick={() => {
                // Fields missing in the original are cleared, otherwise the merge with it would keep the edited value.
                const cleared = Object.fromEntries(Object.keys(draft).filter(key => !(key in baseItem)).map(key => [key, undefined]));
                setDraft({ ...cleared, ...baseItem });
                const originalRows = isLocker ? toVariantRows(baseItem) : baseItem.skins || [];
                setRows(originalRows);
                if (isLocker) setStartRows(originalRows);
              }}>{tr('Alles auf das Original zurücksetzen', 'Reset everything to the original')}</TextButton>
            </div>
          )}
        </>
      )}

      {tab === 'text' && <TextFields item={draft} texts={config.texts} language={language} accent={accent} tr={tr} onChange={set} />}

      {tab === 'gallery' && (
        <>
          <PictureInput multiple tr={tr} accent={accent} onFiles={files => load(files, addToGallery)} onUrl={url => addToGallery([url])} />
          {gallery.length === 0 && <p className="text-sm text-white/50">{tr('Noch keine weiteren Bilder. Zieh sie einfach hier hinein.', 'No further pictures yet. Just drop them here.')}</p>}
          <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-4">
            {gallery.map((picture, index) => (
              <div key={picture} className="rounded-2xl overflow-hidden border border-white/10 bg-white/[0.03]">
                <PictureBox src={picture} empty="" isPlain />
                <div className="p-2 flex items-center justify-between">
                  <div className="flex gap-1">
                    <IconButton label={tr('Nach vorne', 'Move forward')} disabled={index === 0} onClick={() => set({ images: move(gallery, index, -1) })}><ChevronLeft size={15} /></IconButton>
                    <IconButton label={tr('Nach hinten', 'Move back')} disabled={index === gallery.length - 1} onClick={() => set({ images: move(gallery, index, 1) })}><ChevronRight size={15} /></IconButton>
                  </div>
                  <div className="flex gap-1">
                    <IconButton label={tr('Als Hauptbild nehmen', 'Use as main picture')} disabled={picture === draft.image} onClick={() => setPicture(picture)}><Star size={15} /></IconButton>
                    <IconButton label={tr('Bild entfernen', 'Remove picture')} onClick={() => set({ images: gallery.filter(p => p !== picture) })}><Trash2 size={15} /></IconButton>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {tab === 'skins' && config.skins && (
        <>
          <PictureInput multiple tr={tr} accent={accent} onFiles={files => load(files, addSkins)} onUrl={url => addSkins([url])} />
          {config.skins.presets.length > 0 && (
            <Field label={tr('Oder aus dem Katalog hinzufügen', 'Or add one from the catalog')}>
              <select className={selectClass} value="" onChange={e => {
                const preset = config.skins!.presets[Number(e.target.value)];
                if (rows.some(row => row.name.toLowerCase() === preset.name.toLowerCase())) {
                  showTacticalToast(tr(`„${preset.name}“ ist schon dabei.`, `"${preset.name}" is already there.`), 'warning');
                  return;
                }
                setRows([...rows, { id: `${preset.id}_${Date.now()}`, name: preset.name, image: preset.image, ...(config.skins!.hasRarity ? { rarity: 'Rare' } : {}) }]);
              }}>
                <option value="" disabled>{tr('Skin wählen', 'Choose a skin')}</option>
                {config.skins.presets.map((preset, i) => <option key={preset.id} value={i}>{preset.name} ({preset.category})</option>)}
              </select>
            </Field>
          )}
          {rows.length === 0 && <p className="text-sm text-white/50">{isLocker ? tr('Noch keine Varianten.', 'No variants yet.') : tr('Noch keine Skins.', 'No skins yet.')}</p>}
          <ul className="space-y-3">
            {rows.map((row, index) => (
              <SkinCard
                key={row.id}
                row={row}
                fallback={draft.image}
                isFirst={index === 0}
                isLast={index === rows.length - 1}
                canRemove={rows.length > 1 || isLocker || kind === 'pubg-weapon'}
                hasRarity={config.skins!.hasRarity}
                tr={tr}
                onChange={fields => updateRow(index, fields)}
                onFiles={files => load(files, ([first]) => updateRow(index, { image: first }))}
                onMove={step => setRows(move(rows, index, step))}
                onRemove={() => setRows(rows.filter((_, i) => i !== index))}
              />
            ))}
          </ul>
        </>
      )}
    </EditorDrawer>
  );
}

function PictureBox({ src, empty, isPlain = false }: { src?: string; empty: string; isPlain?: boolean }) {
  return (
    <div className={`aspect-video bg-white/[0.03] flex items-center justify-center text-sm text-white/40 overflow-hidden ${isPlain ? '' : `rounded-2xl border ${src ? 'border-white/15' : 'border-dashed border-white/20'}`}`}>
      {src ? <Img src={src} alt="" className="w-full h-full object-contain p-3" loading="lazy" referrerPolicy="no-referrer" /> : empty}
    </div>
  );
}

function TextButton({ icon, children, onClick }: { icon: ReactNode; children: ReactNode; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="flex items-center gap-2 text-xs text-white/60 hover:text-white cursor-pointer">
      {icon} {children}
    </button>
  );
}

function DataInput({ field, value, onChange }: { key?: string; field: DataField; value: any; onChange: (fields: any) => void }) {
  const text = value === undefined || value === null ? '' : String(value);
  const change = (next: string) => onChange({ [field.key]: field.isNumber ? (next === '' ? undefined : Number(next)) : next, ...field.also?.(next) });
  if (!field.options) {
    return (
      <Field label={field.label}>
        <input className={inputClass} type={field.isNumber ? 'number' : 'text'} min={field.isNumber ? 0 : undefined} placeholder={field.placeholder} value={text} onChange={e => change(e.target.value)} />
      </Field>
    );
  }
  // A value that is not on the list stays selectable, so opening the editor never changes it.
  const options = field.options.some(option => option.value === text) ? field.options : [{ value: text, label: text || '–' }, ...field.options];
  const groups = [...new Set(options.map(option => option.group))];
  const render = (option: Option) => <option key={option.value} value={option.value}>{option.label}</option>;
  return (
    <Field label={field.label}>
      <select className={selectClass} value={text} onChange={e => change(e.target.value)}>
        {groups.map(group => (group ? <optgroup key={group} label={group}>{options.filter(option => option.group === group).map(render)}</optgroup> : options.filter(option => !option.group).map(render)))}
      </select>
    </Field>
  );
}

interface SkinCardProps {
  key?: string;
  row: SkinRow;
  /** Picture shown while the skin has none of its own. */
  fallback?: string;
  isFirst: boolean;
  isLast: boolean;
  canRemove: boolean;
  hasRarity?: boolean;
  tr: Translate;
  onChange: (fields: Partial<SkinRow>) => void;
  onFiles: (files: File[]) => void;
  onMove: (step: number) => void;
  onRemove: () => void;
}

function SkinCard({ row, fallback, isFirst, isLast, canRemove, hasRarity, tr, onChange, onFiles, onMove, onRemove }: SkinCardProps) {
  const [isPictureOpen, setIsPictureOpen] = useState(false);
  const small = 'w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-white/30 outline-none focus:border-white/40';
  return (
    <li className="rounded-2xl border border-white/10 bg-white/[0.03] p-3 space-y-3">
      <div className="flex gap-3">
        <button type="button" onClick={() => setIsPictureOpen(open => !open)} aria-expanded={isPictureOpen} aria-label={tr('Bild ändern', 'Change picture')} title={tr('Bild ändern', 'Change picture')} className="w-24 h-20 shrink-0 rounded-xl bg-black/50 border border-white/10 hover:border-white/50 overflow-hidden cursor-pointer">
          {row.image || fallback ? <Img src={row.image || fallback} alt="" className={`w-full h-full object-contain p-1.5 ${row.image ? '' : 'opacity-30'}`} loading="lazy" referrerPolicy="no-referrer" /> : <Plus size={16} className="mx-auto text-white/40" />}
        </button>
        <div className="flex-1 min-w-0 space-y-2">
          <input className={small} aria-label="Name" placeholder="Name" value={row.name || ''} onChange={e => onChange({ name: e.target.value })} />
          <div className="flex items-center gap-2">
            {hasRarity && (
              <select className={`${small} [&>option]:bg-[#111]`} aria-label={tr('Seltenheit', 'Rarity')} value={row.rarity || ''} onChange={e => onChange({ rarity: e.target.value })}>
                {!RARITIES.includes(row.rarity || '') && <option value={row.rarity || ''}>{row.rarity || '–'}</option>}
                {RARITIES.map(rarity => <option key={rarity} value={rarity}>{rarity}</option>)}
              </select>
            )}
            <div className="flex ml-auto shrink-0">
              <IconButton label={tr('Nach vorne', 'Move forward')} disabled={isFirst} onClick={() => onMove(-1)}><ChevronLeft size={15} /></IconButton>
              <IconButton label={tr('Nach hinten', 'Move back')} disabled={isLast} onClick={() => onMove(1)}><ChevronRight size={15} /></IconButton>
              <IconButton label={tr('Entfernen', 'Remove')} disabled={!canRemove} onClick={onRemove}><Trash2 size={15} /></IconButton>
            </div>
          </div>
        </div>
      </div>
      {isPictureOpen && <PictureInput tr={tr} accent="bg-white/10 hover:bg-white/20 text-white" onFiles={files => { onFiles(files); setIsPictureOpen(false); }} onUrl={image => { onChange({ image }); setIsPictureOpen(false); }} />}
    </li>
  );
}
