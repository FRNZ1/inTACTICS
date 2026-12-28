import type { ReactNode } from 'react';
import { Check, Pencil } from 'lucide-react';

interface EditAction {
  key?: string;
  label: string;
  icon: ReactNode;
  /** Saves space in the phone's top row. */
  isIconOnPhone?: boolean;
  onClick: () => void;
}

/** Small button that opens an editor right where the content is. Only shown in edit mode. */
export function EditPill({ label, icon, isIconOnPhone, onClick }: EditAction) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={e => { e.stopPropagation(); onClick(); }}
      className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-black/80 hover:bg-white hover:text-black border border-white/25 text-white text-[11px] font-bold normal-case not-italic tracking-normal transition-colors cursor-pointer"
    >
      {icon} <span className={isIconOnPhone ? 'hidden md:inline' : ''}>{label}</span>
    </button>
  );
}

/** Pencil that turns the Superadmin tools on and off. */
export function EditModeToggle({ isOn, language, actions, onToggle }: { isOn: boolean; language: string; actions: EditAction[]; onToggle: () => void }) {
  const de = language === 'de';
  return (
    <div className="fixed z-[995] right-4 top-4 md:top-auto md:bottom-6 md:right-6 flex flex-wrap-reverse justify-end items-center gap-2 max-w-[calc(100vw-2rem)] font-sans" data-testid="edit-toggle">
      {isOn && actions.map(action => <EditPill key={action.label} {...action} />)}
      <button
        type="button"
        aria-pressed={isOn}
        aria-label={isOn ? (de ? 'Bearbeiten beenden' : 'Stop editing') : (de ? 'Bearbeiten' : 'Edit')}
        title={isOn ? (de ? 'Bearbeiten beenden' : 'Stop editing') : (de ? 'Bearbeiten' : 'Edit')}
        onClick={onToggle}
        className={`flex items-center justify-center gap-2 h-12 rounded-full border shadow-2xl transition-colors cursor-pointer order-last ${isOn ? 'px-5 bg-emerald-500 hover:bg-emerald-400 border-transparent text-black text-xs font-black' : 'w-12 bg-[#0b0c10]/90 hover:bg-white hover:text-black border-white/25 text-white'}`}
      >
        {isOn ? <><Check size={16} /> {de ? 'Fertig' : 'Done'}</> : <Pencil size={18} />}
      </button>
    </div>
  );
}
