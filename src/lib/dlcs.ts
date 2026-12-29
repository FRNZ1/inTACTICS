type Dlc = { id: string; label: string };

const STATUS: Record<string, { de: string; en: string }> = {
  the_fifth_gate: { de: 'In Entwicklung', en: 'In development' },
  warrants: { de: 'Release 2027', en: 'Release 2027' },
};

/** Short note for content that is not out yet. */
export const dlcBadge = (id: string | undefined, language: string): string | undefined =>
  STATUS[id || '']?.[language === 'de' ? 'de' : 'en'];

/** Warrants came later. This entry remembers that the Superadmin removed it, or it would come back on every start. */
export const WARRANTS: Dlc = { id: 'warrants', label: 'WARRANTS' };
const REMOVED: Dlc = { id: 'warrants_removed', label: '-' };

export const dlcsToStore = (dlcs: Dlc[]): Dlc[] => (dlcs.some(dlc => dlc.id === WARRANTS.id) ? dlcs : [...dlcs, REMOVED]);
export const withWarrants = (dlcs: Dlc[]): Dlc[] => {
  if (dlcs.some(dlc => dlc.id === REMOVED.id)) return dlcs.filter(dlc => dlc.id !== REMOVED.id);
  return dlcs.some(dlc => dlc.id === WARRANTS.id) ? dlcs : [...dlcs, WARRANTS];
};
