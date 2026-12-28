import React, { useEffect, useRef } from 'react';
import { ChevronLeft } from 'lucide-react';
import type { MenuEntry } from '../lib/loadoutMenu';

const ACTIVE_CHIP = {
  red: 'bg-[#cc2e2e] text-white border-transparent shadow-[0_0_10px_rgba(204,46,46,0.3)]',
  yellow: 'bg-yellow-500 text-black border-transparent shadow-[0_0_10px_rgba(234,179,8,0.2)]',
  light: 'bg-white/90 text-black border-white',
};

interface MenuChipsProps {
  entries: MenuEntry[];
  activeId: string;
  onSelect: (id: string) => void;
  /** Shows a leading chip that leaves the current area. */
  onBack?: () => void;
  backLabel?: string;
  /** Red for Ready or Not, yellow for PUBG, light for a second filter row. */
  tone?: keyof typeof ACTIVE_CHIP;
}

/** Scrollable chip row of the floating bottom menu. Keeps the active chip in view. */
export const MenuChips: React.FC<MenuChipsProps> = ({ entries, activeId, onSelect, onBack, backLabel, tone = 'red' }) => {
  const rowRef = useRef<HTMLDivElement>(null);
  const entryKey = entries.map(e => e.id).join('|');

  useEffect(() => {
    const row = rowRef.current;
    const chip = row?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!row) return;
    const left = chip ? chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2 : 0;
    row.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
  }, [activeId, entryKey]);

  const base = 'shrink-0 px-3 py-1.5 border rounded-full text-[8px] font-black uppercase whitespace-nowrap transition-all';

  return (
    <div className="flex items-center gap-2 max-w-full" data-testid="loadout-menu">
      {onBack && (
        <button
          onClick={(e) => { e.stopPropagation(); onBack(); }}
          className={`${base} flex items-center gap-1 pl-2 bg-white/10 text-white/80 border-white/20`}
        >
          <ChevronLeft size={10} />
          {backLabel}
        </button>
      )}
      <div ref={rowRef} className="relative flex-1 min-w-0 flex gap-2 overflow-x-auto no-scrollbar py-0.5 justify-start">
        {entries.map(entry => (
          <button
            key={entry.id}
            aria-pressed={entry.id === activeId}
            onClick={(e) => { e.stopPropagation(); onSelect(entry.id); }}
            className={`${base} ${
              entry.id === activeId
                ? ACTIVE_CHIP[tone]
                : 'bg-white/5 text-white/40 border-white/10'
            }`}
          >
            {entry.label}
          </button>
        ))}
      </div>
    </div>
  );
};
