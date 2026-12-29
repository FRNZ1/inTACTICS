import { X } from 'lucide-react';
import { say } from '../lib/squadCloud';

const isMac = /Mac|iPhone|iPad/.test(navigator.platform);
export const undoKeys = () => isMac ? '⌘ Z' : say('Strg Z', 'Ctrl Z');
export const redoKeys = () => isMac ? '⌘ ⇧ Z' : say('Strg Y', 'Ctrl Y');

interface Props {
  tools: { label: string; key: string }[];
  onClose: () => void;
}

/** List of all keys of the planner. Opens with "?" or the button on the right. */
export function PlannerShortcuts({ tools, onClose }: Props) {
  const general = [
    [undoKeys(), say('Rückgängig', 'Undo')],
    [redoKeys(), say('Wiederholen', 'Redo')],
    ['B / R / G', say('Team Blue / Red / Gold', 'Team blue / red / gold')],
    ['↑ / ↓', say('Etage wechseln', 'Change floor')],
    ['← / →', say('Plan wechseln', 'Change plan')],
    ['+ / −', 'Zoom'],
    ['F', say('Ganze Karte zeigen', 'Fit map')],
    ['H', say('Pläne der anderen aus/ein', 'Plans of others off/on')],
    ['Esc', say('Werkzeug ablegen, dann schließen', 'Drop tool, then close')],
    ['?', say('Diese Liste', 'This list')],
  ];
  const row = ([keys, label]: string[]) => (
    <li key={keys} className="flex items-center gap-3 py-1">
      <kbd className="min-w-[4.5rem] shrink-0 text-center px-2 py-0.5 rounded-md bg-white/10 border border-white/15 font-mono text-[11px] text-white">{keys}</kbd>
      <span className="text-white/80">{label}</span>
    </li>
  );
  return (
    <section
      aria-label={say('Tastenkürzel', 'Keyboard shortcuts')}
      className="absolute right-24 bottom-24 z-[130] w-[34rem] max-w-[calc(100vw-7rem)] max-h-[70vh] overflow-y-auto p-5 bg-[#0b0c12] border border-white/15 rounded-2xl shadow-2xl text-xs pointer-events-auto"
    >
      <header className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
        <h3 className="text-sm font-black uppercase italic text-white">{say('Tastenkürzel', 'Keyboard shortcuts')}</h3>
        <button type="button" onClick={onClose} className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10 cursor-pointer" aria-label={say('Schließen', 'Close')}><X size={14} /></button>
      </header>
      <div className="grid grid-cols-2 gap-x-6">
        <ul>{general.map(row)}</ul>
        <ul>{tools.map(tool => row([tool.key, tool.label]))}</ul>
      </div>
    </section>
  );
}
