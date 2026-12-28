import React, { useState, useRef, useEffect } from 'react';
import { ArrowUpDown, Flame, Zap, AlignLeft, ChevronDown, Check } from 'lucide-react';
import { WeaponSortOption } from '../lib/weaponStats';

interface WeaponSortDropdownProps {
  currentSort: WeaponSortOption;
  onSortChange: (option: WeaponSortOption) => void;
  theme?: 'ron' | 'pubg';
  className?: string;
}

interface SortOptionDef {
  id: WeaponSortOption;
  label: string;
  shortLabel: string;
  description: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

export const WeaponSortDropdown: React.FC<WeaponSortDropdownProps> = ({
  currentSort,
  onSortChange,
  theme = 'ron',
  className = ''
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const isPubg = theme === 'pubg';

  const sortOptions: SortOptionDef[] = [
    {
      id: 'alphabetical',
      label: 'Alphabetical (A-Z)',
      shortLabel: 'A to Z',
      description: 'Alphabetical order (Default)',
      icon: AlignLeft
    },
    {
      id: 'damage',
      label: 'Damage (Highest)',
      shortLabel: 'Damage',
      description: 'Highest stopping power first',
      icon: Flame
    },
    {
      id: 'fireRate',
      label: 'Fire Rate (RPM)',
      shortLabel: 'Fire Rate',
      description: 'Fastest cyclic rate first',
      icon: Zap
    }
  ];

  const currentOption = sortOptions.find(o => o.id === currentSort) || sortOptions[0];
  const CurrentIcon = currentOption.icon;

  // Click outside listener
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleSelect = (optionId: WeaponSortOption) => {
    onSortChange(optionId);
    setIsOpen(false);
  };

  const themeStyles = isPubg
    ? {
        triggerBorder: isOpen ? 'border-yellow-400' : 'border-yellow-500/30 hover:border-yellow-500/60',
        triggerBg: 'bg-black/85 hover:bg-black/95',
        accentColor: 'text-yellow-400',
        accentBg: 'bg-yellow-500',
        badge: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30',
        menuBorder: 'border-yellow-500/30',
        menuShadow: 'shadow-[0_10px_30px_rgba(234,179,8,0.2)]',
        activeItemBg: 'bg-yellow-500/15 border-yellow-500/40 text-yellow-300',
        hoverItemBg: 'hover:bg-yellow-500/10 hover:text-white',
        activeCheck: 'text-yellow-400'
      }
    : {
        triggerBorder: isOpen ? 'border-red-500' : 'border-red-500/30 hover:border-red-500/60',
        triggerBg: 'bg-black/85 hover:bg-black/95',
        accentColor: 'text-red-400',
        accentBg: 'bg-red-600',
        badge: 'bg-red-950/40 text-red-400 border-red-500/30',
        menuBorder: 'border-red-500/30',
        menuShadow: 'shadow-[0_10px_30px_rgba(227,30,36,0.25)]',
        activeItemBg: 'bg-red-950/60 border-red-500/40 text-red-200',
        hoverItemBg: 'hover:bg-red-500/10 hover:text-white',
        activeCheck: 'text-red-400'
      };

  return (
    <div ref={dropdownRef} className={`relative inline-block text-left ${className}`}>
      {/* Dropdown Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className={`flex items-center gap-2.5 px-3.5 py-2 rounded-xl border backdrop-blur-xl transition-all duration-200 select-none shadow-lg ${themeStyles.triggerBg} ${themeStyles.triggerBorder}`}
      >
        <span className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-white/50">
          <ArrowUpDown size={12} className={themeStyles.accentColor} />
          <span className="hidden sm:inline">Sort:</span>
        </span>

        <span className="flex items-center gap-1.5 text-xs font-mono font-bold text-white uppercase tracking-wide">
          <CurrentIcon size={13} className={themeStyles.accentColor} />
          <span>{currentOption.label}</span>
        </span>

        <ChevronDown
          size={14}
          className={`text-white/40 transition-transform duration-200 ${isOpen ? 'rotate-180 text-white' : ''}`}
        />
      </button>

      {/* Dropdown Popover Menu */}
      {isOpen && (
        <div
          role="listbox"
          aria-label="Weapon Sorting"
          className={`absolute right-0 mt-2 w-64 rounded-2xl bg-[#090a0f]/95 backdrop-blur-2xl border p-1.5 z-50 transition-all duration-150 animate-fadeIn ${themeStyles.menuBorder} ${themeStyles.menuShadow}`}
        >
          {/* Header indicator */}
          <div className="px-3 py-2 border-b border-white/5 mb-1 flex items-center justify-between">
            <span className="text-[9px] font-mono uppercase tracking-widest text-white/40 font-bold">
              Sort Armory
            </span>
            <span className={`text-[8px] font-mono px-1.5 py-0.5 rounded border uppercase font-bold ${themeStyles.badge}`}>
              {isPubg ? 'PUBG Ballistics' : 'RoN SWAT'}
            </span>
          </div>

          <div className="space-y-1">
            {sortOptions.map((opt) => {
              const Icon = opt.icon;
              const isSelected = currentSort === opt.id;

              return (
                <button
                  key={opt.id}
                  role="option"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => handleSelect(opt.id)}
                  className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl border text-left transition-all duration-150 group ${
                    isSelected
                      ? `${themeStyles.activeItemBg} shadow-sm`
                      : `border-transparent text-white/70 ${themeStyles.hoverItemBg}`
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`p-1.5 rounded-lg border transition-colors ${
                        isSelected
                          ? `bg-black/50 ${themeStyles.menuBorder} ${themeStyles.accentColor}`
                          : 'bg-white/5 border-white/5 text-white/50 group-hover:text-white'
                      }`}
                    >
                      <Icon size={14} />
                    </div>
                    <div>
                      <div className="text-xs font-mono font-bold tracking-tight uppercase">
                        {opt.label}
                      </div>
                      <div className="text-[10px] text-white/40 leading-tight">
                        {opt.description}
                      </div>
                    </div>
                  </div>

                  {isSelected && (
                    <Check size={14} className={`${themeStyles.activeCheck} shrink-0`} />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
