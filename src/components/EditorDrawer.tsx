import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link2, Save, Trash2, Upload, X } from 'lucide-react';
import { readPicture } from '../lib/pictures';
import { requestTacticalConfirm, showTacticalToast } from './TacticalGlobalToast';
import type { Language } from '../lib/i18n';

export type Translate = (de: string, en: string) => string;

export const inputClass = 'w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 outline-none focus:border-white/40 transition-colors';
export const selectClass = `${inputClass} [&>option]:bg-[#111] [&>optgroup]:bg-[#111]`;

export const accentOf = (game: 'ron' | 'pubg') => (game === 'ron' ? 'bg-[#e31e24] text-white' : 'bg-yellow-500 text-black');

export interface EditorTab {
  id: string;
  label: string;
  icon: React.ComponentType<{ size?: number }>;
  count?: number;
}

/** Turns dropped, pasted or picked files into pictures and reports anything that is not one. */
export async function addPictures(files: Iterable<File> | ArrayLike<File>, use: (pictures: string[]) => void, maxLength: number, tr: Translate) {
  const pictures = Array.from(files as ArrayLike<File>).filter(file => file.type.startsWith('image/'));
  if (!pictures.length) {
    showTacticalToast(tr('Bitte wähle eine Bilddatei aus.', 'Please choose an image file.'), 'warning');
    return;
  }
  try {
    use(await Promise.all(pictures.map(file => readPicture(file, maxLength))));
  } catch {
    showTacticalToast(tr('Das Bild konnte nicht gelesen werden.', 'The image could not be read.'), 'error');
  }
}

interface EditorDrawerProps {
  label: string;
  title: string;
  accent: string;
  tr: Translate;
  tabs: EditorTab[];
  tab: string;
  onTabChange: (tab: string) => void;
  isDirty: boolean;
  saveLabel: string;
  deleteLabel?: string;
  /** Set when the open tab takes pictures by drag and drop or paste. */
  onPictures?: (files: File[]) => void;
  dropLabel?: string;
  onSave: () => void;
  onDelete?: () => void;
  onClose: () => void;
  children: React.ReactNode;
}

/** Side panel shared by all Superadmin editors. */
export function EditorDrawer({ label, title, accent, tr, tabs, tab, onTabChange, isDirty, saveLabel, deleteLabel, onPictures, dropLabel, onSave, onDelete, onClose, children }: EditorDrawerProps) {
  const [isDropping, setIsDropping] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = async () => {
    if (isDirty) {
      const discard = await requestTacticalConfirm({
        title: tr('Änderungen verwerfen?', 'Discard changes?'),
        message: tr('Du hast noch nicht gespeichert.', 'You have not saved yet.'),
        variant: 'warning',
        confirmLabel: tr('Verwerfen', 'Discard'),
        cancelLabel: tr('Weiter bearbeiten', 'Keep editing'),
      });
      if (!discard) return;
    }
    onClose();
  };
  const latest = useRef({ close, onPictures, isDirty });
  latest.current = { close, onPictures, isDirty };

  useEffect(() => {
    const before = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panelRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      // While the confirm dialog is open, Escape belongs to it.
      if (e.key === 'Escape' && document.querySelectorAll('[role="dialog"]').length < 2) latest.current.close();
    };
    const onPaste = (e: ClipboardEvent) => {
      const files = Array.from(e.clipboardData?.files || []).filter(file => file.type.startsWith('image/'));
      if (!files.length || !latest.current.onPictures) return;
      e.preventDefault();
      latest.current.onPictures(files);
    };
    const onLeave = (e: BeforeUnloadEvent) => {
      if (latest.current.isDirty) e.preventDefault();
    };
    // Capture runs before the confirm dialog closes itself on the same key press.
    window.addEventListener('keydown', onKey, true);
    window.addEventListener('paste', onPaste);
    window.addEventListener('beforeunload', onLeave);
    return () => {
      document.body.style.overflow = before;
      window.removeEventListener('keydown', onKey, true);
      window.removeEventListener('paste', onPaste);
      window.removeEventListener('beforeunload', onLeave);
    };
  }, []);

  return createPortal(
    <div className="fixed inset-0 z-[1100] font-sans" role="dialog" aria-modal="true" aria-label={label}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={close} />
      <div
        ref={panelRef}
        tabIndex={-1}
        className="absolute inset-y-0 right-0 w-full sm:max-w-[560px] bg-[#0a0a0c] border-l border-white/10 shadow-2xl flex flex-col text-left outline-none"
        onDragOver={e => { e.preventDefault(); if (onPictures) setIsDropping(true); }}
        onDragLeave={e => { if (e.currentTarget === e.target) setIsDropping(false); }}
        onDrop={e => {
          e.preventDefault();
          setIsDropping(false);
          if (e.dataTransfer.files.length) onPictures?.(Array.from(e.dataTransfer.files));
        }}
      >
        <div className="flex items-center justify-between gap-4 px-5 sm:px-6 pt-5 pb-4">
          <div className="min-w-0">
            <p className="text-[10px] font-mono uppercase tracking-widest text-white/50">{label}</p>
            <h2 className="text-xl font-black italic uppercase tracking-tight text-white truncate">{title}</h2>
          </div>
          <button type="button" onClick={close} aria-label={tr('Schließen', 'Close')} className="p-2.5 rounded-full bg-white/5 hover:bg-white/15 text-white/70 hover:text-white transition-colors cursor-pointer"><X size={18} /></button>
        </div>

        <div className="px-5 sm:px-6 pb-4 border-b border-white/10">
          <div className="flex gap-1 p-1 rounded-full bg-white/5 border border-white/10" role="tablist">
            {tabs.map(({ id, label: tabLabel, icon: Icon, count }) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={tab === id}
                onClick={() => onTabChange(id)}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-full text-[11px] font-bold cursor-pointer ${tab === id ? accent : 'text-white/60 hover:text-white'}`}
              >
                <Icon size={14} /> {tabLabel}{count ? <span className="opacity-60">{count}</span> : null}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain px-5 sm:px-6 py-6 space-y-6">{children}</div>

        <div className="px-5 sm:px-6 py-4 border-t border-white/10 bg-[#0a0a0c] flex items-center gap-3">
          {onDelete && (
            <button type="button" onClick={onDelete} aria-label={deleteLabel} title={deleteLabel} className="p-3 rounded-xl border border-white/10 text-white/50 hover:text-red-400 hover:border-red-500/50 transition-colors cursor-pointer"><Trash2 size={16} /></button>
          )}
          <button type="button" onClick={close} className="px-5 py-3 rounded-xl text-sm font-bold text-white/70 hover:text-white cursor-pointer">{tr('Abbrechen', 'Cancel')}</button>
          <button type="button" onClick={onSave} disabled={!isDirty} className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-black transition-opacity cursor-pointer disabled:opacity-35 disabled:cursor-default ${accent}`}>
            <Save size={16} /> {saveLabel}
          </button>
        </div>

        {isDropping && (
          <div className="absolute inset-3 rounded-3xl border-2 border-dashed border-white/60 bg-black/80 flex items-center justify-center text-white font-bold pointer-events-none">{dropLabel}</div>
        )}
      </div>
    </div>,
    document.body,
  );
}

/** Names of the fields that hold one text in both languages. `base` is what older parts of the app read. */
export interface TextNames {
  base: string;
  de?: string;
  en?: string;
}

const textOf = (item: any, { base, de, en }: TextNames, lang: Language): string => {
  if (!de) return item[base] ?? '';
  if (lang === 'de') return item[de] ?? '';
  // Entries written only in German keep a copy of that text in the base field.
  return (en ? item[en] : undefined) ?? (item[base] !== item[de] ? item[base] : undefined) ?? '';
};

/** Every reader finds a text afterwards, even if only one language was filled in. */
export function completeTexts(item: any, texts: TextNames[]) {
  const result = { ...item };
  for (const names of texts) {
    if (!names.de) continue;
    const english = textOf(result, names, 'en');
    result[names.base] = english || result[names.de] || '';
  }
  return result;
}

export function TextFields({ item, texts, language, accent, tr, onChange }: { item: any; texts: (TextNames & { label: string })[]; language: Language; accent: string; tr: Translate; onChange: (fields: any) => void }) {
  const [textLang, setTextLang] = useState<Language>(language);
  return (
    <>
      {texts.some(text => text.de) && (
        <div className="flex items-center justify-between gap-4">
          <span className="text-xs text-white/60">{tr('Sprache der Beschreibung', 'Language of the description')}</span>
          <div className="flex p-1 rounded-full bg-white/5 border border-white/10">
            {(['de', 'en'] as const).map(code => (
              <button key={code} type="button" aria-pressed={textLang === code} onClick={() => setTextLang(code)} className={`px-4 py-1.5 rounded-full text-xs font-bold cursor-pointer ${textLang === code ? accent : 'text-white/60 hover:text-white'}`}>
                {code === 'de' ? 'Deutsch' : 'English'}
              </button>
            ))}
          </div>
        </div>
      )}
      {texts.map(({ label, ...names }) => (
        <Field key={names.base + textLang} label={label}>
          <textarea
            rows={5}
            className={`${inputClass} resize-y leading-relaxed`}
            value={textOf(item, names, textLang)}
            onChange={e => {
              const value = e.target.value;
              if (names.de && textLang === 'de') onChange({ [names.de]: value });
              else onChange({ [names.base]: value, ...(names.en ? { [names.en]: value } : {}) });
            }}
          />
        </Field>
      ))}
    </>
  );
}

export function Field({ label, children }: { key?: string; label: string; children: React.ReactNode }) {
  return (
    <label className="block space-y-2">
      <span className="block text-xs font-bold text-white/70">{label}</span>
      {children}
    </label>
  );
}

export function IconButton({ label, children, ...props }: { label: string } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type="button" aria-label={label} title={label} className="p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10 disabled:opacity-25 disabled:pointer-events-none transition-colors cursor-pointer" {...props}>
      {children}
    </button>
  );
}

export function PictureInput({ tr, accent, multiple = false, onFiles, onUrl }: { tr: (de: string, en: string) => string; accent: string; multiple?: boolean; onFiles: (files: File[]) => void; onUrl: (url: string) => void }) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [isLinkOpen, setIsLinkOpen] = useState(false);
  const [url, setUrl] = useState('');
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-2">
        <button type="button" onClick={() => fileRef.current?.click()} className={`flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold cursor-pointer ${accent}`}>
          <Upload size={15} /> {multiple ? tr('Fotos hochladen', 'Upload photos') : tr('Bild hochladen', 'Upload picture')}
        </button>
        <button type="button" aria-expanded={isLinkOpen} onClick={() => setIsLinkOpen(open => !open)} className="flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold bg-white/5 hover:bg-white/10 border border-white/10 text-white cursor-pointer">
          <Link2 size={15} /> {tr('Link einfügen', 'Paste link')}
        </button>
      </div>
      <input ref={fileRef} type="file" accept="image/*" multiple={multiple} className="hidden" onChange={e => { const files = Array.from(e.target.files || []) as File[]; e.target.value = ''; if (files.length) onFiles(files); }} />
      {isLinkOpen && (
        <form
          className="flex gap-2"
          onSubmit={e => {
            e.preventDefault();
            if (!/^https:\/\/\S+$/.test(url.trim())) {
              showTacticalToast(tr('Der Link muss mit https:// beginnen.', 'The link has to start with https://.'), 'warning');
              return;
            }
            onUrl(url.trim());
            setUrl('');
            setIsLinkOpen(false);
          }}
        >
          <input autoFocus className={inputClass} placeholder="https://" aria-label={tr('Bild-Link', 'Image link')} value={url} onChange={e => setUrl(e.target.value)} />
          <button type="submit" className="px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold cursor-pointer">OK</button>
        </form>
      )}
    </div>
  );
}
