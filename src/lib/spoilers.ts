import { useSyncExternalStore } from 'react';

/** Photos that show where someone or something is found. Part of the file name. */
const SPOILERS = [
  '23mbs_server_room', '/Undercover_Photo.png', 'Club_BombVest', 'Port_HiddenWorker', 'Port_Spider',
  '20240724192600_1', '20240724200851_1', 'TowerBrief_bomb', 'BriefingMedia_Rig_Livestream', 'ron-rig15', 'ron-rig25',
  'ron-island-23', 'ron-lawmaker-32',
];
/** Uncovered photos stay uncovered until the page is loaded again. */
let shown: ReadonlySet<string> = new Set();
const listeners = new Set<() => void>();

export const isSpoiler = (url: string | undefined) => Boolean(url && SPOILERS.some(name => url.includes(name)));

export function showSpoiler(url: string) {
  shown = new Set(shown).add(url);
  listeners.forEach(listener => listener());
}

/** True while the photo has to stay covered. */
export function useIsCovered(url: string | undefined): boolean {
  const uncovered = useSyncExternalStore(listener => {
    listeners.add(listener);
    return () => { listeners.delete(listener); };
  }, () => shown);
  return isSpoiler(url) && !uncovered.has(url as string);
}
