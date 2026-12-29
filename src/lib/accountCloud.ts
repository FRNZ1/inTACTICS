import { doc, onSnapshot, setDoc } from 'firebase/firestore';
import { auth, db } from './firebase';
import { cloudCallsign, explainCloudError, isSquadCloudReady } from './squadCloud';
import { showTacticalToast } from '../components/TacticalGlobalToast';

/** Equipment of the player that follows the Google account to every device. */
export type GearPart = 'gunsmith' | 'presets' | 'standard';

const APP_ID = 'dae68421-3d9f-4f25-a8f6-f1c6897131dc';
let hasWarned = false;

const gearRef = (part: GearPart) => doc(db as any, 'artifacts', APP_ID, 'users', auth!.currentUser!.uid, 'gear', part);

/** Only while the Google account of exactly this operator is connected. */
export const canUseGearCloud = (username?: string | null) =>
  Boolean(db && auth?.currentUser?.emailVerified && isSquadCloudReady() && username && cloudCallsign() === username);

export function pushGear(username: string | null | undefined, part: GearPart, value: any) {
  if (!canUseGearCloud(username)) return;
  const data = { value: JSON.parse(JSON.stringify(value)), updatedAt: Date.now() };
  // Weapons and loadouts are merged one by one, so that two devices do not erase each other's changes.
  setDoc(gearRef(part), data, { merge: part !== 'standard' }).catch(error => {
    console.error('Saving equipment failed:', error);
    if (!hasWarned) showTacticalToast(explainCloudError(error), 'error');
    hasWarned = true;
  });
}

/** Calls back with the stored value, or null when the account has none yet. */
export function watchGear(username: string | null | undefined, onValue: (part: GearPart, value: any | null) => void): () => void {
  if (!canUseGearCloud(username)) return () => {};
  const stops = (['gunsmith', 'presets', 'standard'] as GearPart[]).map(part =>
    onSnapshot(gearRef(part), { includeMetadataChanges: true }, snapshot => {
      const data = snapshot.data();
      if (data) onValue(part, data.value || {});
      else if (!snapshot.metadata.fromCache) onValue(part, null);
    }, error => console.error('Loading equipment failed:', error)));
  return () => stops.forEach(stop => stop());
}
