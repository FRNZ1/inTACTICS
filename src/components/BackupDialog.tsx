import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Cloud, Download, HardDrive, RotateCcw, Upload, X } from 'lucide-react';
import { getStorageInfo, keepStorage } from '../lib/appStorage';
import { downloadBackup, lastBackupAt, readBackup, restoreBackup } from '../lib/backup';
import { isQuickAdminWriteReady } from '../lib/firebase';
import type { Language } from '../lib/i18n';
import { requestTacticalConfirm, showTacticalToast } from './TacticalGlobalToast';

interface BackupDialogProps {
  language: Language;
  /** Built-in entries that were deleted and can be brought back. */
  hiddenItems: { id: string; name: string }[];
  onRestoreItem: (item: any) => void;
  onClose: () => void;
}

export function BackupDialog({ language, hiddenItems, onRestoreItem, onClose }: BackupDialogProps) {
  const tr = (de: string, en: string) => (language === 'de' ? de : en);
  const fileRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [lastBackup, setLastBackup] = useState(lastBackupAt());
  const isCloudReady = isQuickAdminWriteReady();
  const { mode } = getStorageInfo();

  useEffect(() => {
    keepStorage();
    const before = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panelRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && document.querySelectorAll('[role="dialog"]').length < 2) onClose();
    };
    window.addEventListener('keydown', onKey, true);
    return () => {
      document.body.style.overflow = before;
      window.removeEventListener('keydown', onKey, true);
    };
  }, []);

  const restore = async (file: File) => {
    let backup;
    try {
      backup = await readBackup(file);
    } catch {
      showTacticalToast(tr('Das ist keine inTACTICS-Sicherung.', 'This is not an inTACTICS backup.'), 'error');
      return;
    }
    const date = new Date(backup.createdAt).toLocaleString(language);
    const isConfirmed = await requestTacticalConfirm({
      title: tr('Sicherung einspielen?', 'Restore this backup?'),
      message: tr(`Stand vom ${date}. Alle Änderungen, die du danach gemacht hast, werden ersetzt.`, `From ${date}. All changes you made after that will be replaced.`),
      variant: 'warning',
      confirmLabel: tr('Einspielen', 'Restore'),
      cancelLabel: tr('Abbrechen', 'Cancel'),
    });
    if (!isConfirmed) return;
    if (await restoreBackup(backup)) window.location.reload();
    else showTacticalToast(tr('Der Browser konnte die Sicherung nicht vollständig speichern.', 'The browser could not store the whole backup.'), 'error');
  };

  const place = mode === 'memory'
    ? tr('nur im Arbeitsspeicher, weil dieser Browser hier nichts speichert. Nach dem Schließen sind sie weg.', 'in memory only, because this browser stores nothing here. They are gone once you close the page.')
    : tr('in diesem Browser auf diesem Gerät. Sie bleiben nach dem Schließen erhalten, gehen aber verloren, wenn du die Browserdaten löschst.', 'in this browser on this device. They stay after closing, but are lost if you clear the browser data.');

  return createPortal(
    <div className="fixed inset-0 z-[1100] flex items-center justify-center p-4 font-sans" role="dialog" aria-modal="true" aria-label={tr('Sicherung', 'Backup')}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div ref={panelRef} tabIndex={-1} className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0a0a0c] border border-white/10 shadow-2xl p-6 space-y-6 text-left outline-none">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-black italic uppercase tracking-tight text-white">{tr('Sicherung', 'Backup')}</h2>
          <button type="button" onClick={onClose} aria-label={tr('Schließen', 'Close')} className="p-2.5 rounded-full bg-white/5 hover:bg-white/15 text-white/70 hover:text-white cursor-pointer"><X size={18} /></button>
        </div>

        <div className="space-y-4 text-sm text-white/70 leading-relaxed">
          <p className="flex gap-3"><HardDrive size={18} className="shrink-0 mt-0.5 text-white/50" /><span><strong className="text-white">{tr('Deine Änderungen liegen', 'Your changes are stored')}</strong> {place}</span></p>
          <p className="flex gap-3"><Cloud size={18} className="shrink-0 mt-0.5 text-white/50" /><span>{isCloudReady
            ? tr('Du bist mit Google angemeldet. Änderungen gehen zusätzlich in die Cloud und sind für alle sichtbar.', 'You are signed in with Google. Changes also go to the cloud and are visible to everyone.')
            : tr('Du bist nicht mit Google angemeldet. Andere sehen deine Änderungen nicht.', 'You are not signed in with Google. Others do not see your changes.')}</span></p>
        </div>

        <div className="space-y-3">
          <button type="button" onClick={() => { downloadBackup(); setLastBackup(lastBackupAt()); }} className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-black bg-emerald-500 hover:bg-emerald-400 text-black cursor-pointer">
            <Download size={16} /> {tr('Sicherung herunterladen', 'Download backup')}
          </button>
          <button type="button" onClick={() => fileRef.current?.click()} className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-bold bg-white/5 hover:bg-white/10 border border-white/10 text-white cursor-pointer">
            <Upload size={16} /> {tr('Sicherung einspielen', 'Restore a backup')}
          </button>
          <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" onChange={e => { const file = e.target.files?.[0]; e.target.value = ''; if (file) restore(file); }} />
          <p className="text-xs text-white/50">
            {lastBackup ? tr(`Letzte Sicherung: ${new Date(lastBackup).toLocaleString('de')}`, `Last backup: ${new Date(lastBackup).toLocaleString('en')}`) : tr('Noch keine Sicherung heruntergeladen.', 'No backup downloaded yet.')}
          </p>
        </div>

        {hiddenItems.length > 0 && (
          <div className="space-y-3 pt-6 border-t border-white/10">
            <h3 className="text-xs font-bold text-white/80">{tr('Gelöschte Einträge zurückholen', 'Bring back deleted entries')}</h3>
            <ul className="space-y-2">
              {hiddenItems.map(item => (
                <li key={item.id} className="flex items-center justify-between gap-4 rounded-xl bg-white/[0.03] border border-white/10 pl-4 pr-2 py-2 text-sm text-white">
                  <span className="truncate">{item.name}</span>
                  <button type="button" onClick={() => onRestoreItem(item)} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-white/70 hover:text-white hover:bg-white/10 cursor-pointer"><RotateCcw size={13} /> {tr('Zurückholen', 'Restore')}</button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
