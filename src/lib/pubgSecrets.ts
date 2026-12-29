import { Bomb, DoorOpen, FlaskConical, KeyRound, PawPrint, ShieldCheck, type LucideIcon } from 'lucide-react';
import positions from '../data/Maps/pubg_secrets.json';

export type SecretKind = 'secret' | 'security' | 'bear' | 'lab' | 'bunker' | 'key';

export const SECRET_KINDS: Record<SecretKind, { de: string; en: string; icon: LucideIcon; color: string }> = {
  secret: { de: 'Geheimräume', en: 'Secret rooms', icon: DoorOpen, color: '#facc15' },
  security: { de: 'Sicherheitsräume', en: 'Security rooms', icon: ShieldCheck, color: '#38bdf8' },
  bear: { de: 'Bärenhöhlen', en: 'Bear caves', icon: PawPrint, color: '#fb923c' },
  lab: { de: 'Labore', en: 'Labs', icon: FlaskConical, color: '#4ade80' },
  bunker: { de: 'Versteckte Bunker', en: 'Hidden bunkers', icon: Bomb, color: '#f87171' },
  key: { de: 'Frühere Schlüsselorte', en: 'Former key spots', icon: KeyRound, color: '#e879f9' },
};

/** Positions in percent of the map picture, read from community maps. */
export const getSecrets = (mapId: string | undefined): { kind: SecretKind; x: number; y: number }[] =>
  Object.entries((positions as unknown as Record<string, Partial<Record<SecretKind, number[][]>>>)[mapId || ''] || {})
    .flatMap(([kind, points]) => (points || []).map(([x, y]) => ({ kind: kind as SecretKind, x, y })));

/** How to get in. Keys have no fixed place, so there is nothing to mark for them. */
export const getSecretHint = (mapId: string | undefined): { de: string; en: string } | null => {
  switch (mapId) {
    case 'pubg_karakin': return { de: 'Hier brauchst du keinen Schlüssel: Den Zugang sprengst du frei.', en: 'No key needed here: blast the entrance open.' };
    case 'pubg_vikendi': return { de: 'Geheimräume brauchen eine Schlüsselkarte, die zufällig als Beute auftaucht. Höhlen und Labore sind offen, in Laboren geht ein Alarm los.', en: 'Secret rooms need a keycard that spawns as random loot. Caves and labs are open, labs trigger an alarm.' };
    case 'pubg_deston': return { de: 'Schlüsselkarten tauchen zufällig als Beute auf. Die früheren Orte stammen aus der Zeit mit Drohnen und können überholt sein.', en: 'Keycards spawn as random loot. The former spots date from the time of drones and may be outdated.' };
    default: return getSecrets(mapId).length ? { de: 'Der Schlüssel taucht zufällig als Beute auf, feste Orte gibt es nicht.', en: 'The key spawns as random loot, there are no fixed places.' } : null;
  }
};
