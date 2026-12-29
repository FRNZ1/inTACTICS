import {
  collection, deleteDoc, doc, documentId, getDoc, getDocs, limit, onSnapshot, orderBy, query, runTransaction,
  serverTimestamp, setDoc, updateDoc, where, writeBatch, type Unsubscribe,
} from 'firebase/firestore';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth, db, signInWithGooglePopup } from './firebase';
import { appStorage } from './appStorage';
import { showTacticalToast } from '../components/TacticalGlobalToast';
import { compactPlan, isEmptyPlan, type Markers } from './plan';
import type { InboxItem, Squad, UserRecord } from './squadDb';
import { LOADOUT_ROLES, type LoadoutRole } from './mapLoadouts';

/**
 * Squads that reach other devices. Everything lives in Firestore and is mirrored here in memory,
 * so the screens can read it without waiting. `squadDb.ts` uses this as soon as the player is connected.
 */

export type SquadCloudState = 'off' | 'checking' | 'needs-callsign' | 'ready' | 'error';
export interface Result { success: boolean; message: string; }

interface CloudSquad extends Squad {
  leaderUid: string;
  memberUids: string[];
}
interface CloudInboxItem extends InboxItem {
  fromUid: string;
}
interface Plan { squadId: string; mapId: string; uid: string; callsign: string; markers: Markers; }
interface Revision { id: string; squadId: string; mapId: string; from: string; to: string; fromUid: string; toUid: string; status: string; markers: Markers; }

export const MAX_SQUAD_SIZE = 5;
const CHANGE_EVENT = 'intactics-squads';
const SAVE_DELAY = 700;
const ANSWER_TIME = 10_000;

const isGerman = () => (appStorage.getItem('INTACTICS_LANGUAGE') || 'en') === 'de';
export const say = (de: string, en: string) => (isGerman() ? de : en);
const ok = (de: string, en: string): Result => ({ success: true, message: say(de, en) });
const fail = (de: string, en: string): Result => ({ success: false, message: say(de, en) });

let state: SquadCloudState = 'off';
let uid = '';
let callsign = '';
let squads: CloudSquad[] = [];
let directory: CloudSquad[] = [];
let inbox: CloudInboxItem[] = [];
let friends: { uid: string; callsign: string }[] = [];
/** Operators seen so far: callsign → public record. */
const operators = new Map<string, UserRecord & { uid: string }>();
const plansBySquad = new Map<string, Plan[]>();
const revisionsBySquad = new Map<string, Revision[]>();
const squadListeners = new Map<string, Unsubscribe[]>();
let listeners: Unsubscribe[] = [];
/** Own plans that are on their way to the cloud: "squad/map" → timer and markers. */
const unsavedPlans = new Map<string, { timer: ReturnType<typeof setTimeout>; markers: Markers }>();

const changed = () => window.dispatchEvent(new Event(CHANGE_EVENT));
export function onSquadsChange(listener: () => void) {
  window.addEventListener(CHANGE_EVENT, listener);
  return () => window.removeEventListener(CHANGE_EVENT, listener);
}
export const notifySquadsChanged = changed;

export const squadCloudState = () => state;
export const isSquadCloudReady = () => state === 'ready';
export const cloudCallsign = () => callsign;

// --- Errors ---

/** Firestore keeps writes waiting while offline, which would leave a button without an answer. */
const answered = <T,>(work: Promise<T>): Promise<T> =>
  Promise.race([work, new Promise<never>((_, reject) => setTimeout(() => reject({ code: 'unavailable' }), ANSWER_TIME))]);

export function explainCloudError(error: any): string {
  switch (error?.code) {
    case 'permission-denied':
      return say('Firebase hat das abgelehnt. Prüfe, ob die neue firestore.rules eingespielt ist.', 'Firebase refused this. Check that the new firestore.rules are deployed.');
    case 'unavailable':
      return say('Keine Verbindung zur Cloud. Versuch es gleich noch einmal.', 'No connection to the cloud. Try again in a moment.');
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return say('Das Anmeldefenster wurde geschlossen.', 'The sign-in window was closed.');
    case 'auth/popup-blocked':
      return say('Der Browser hat das Anmeldefenster blockiert. Erlaube Pop-ups für diese Seite.', 'The browser blocked the sign-in window. Allow pop-ups for this page.');
    case 'auth/unauthorized-domain':
      return say('Diese Adresse ist in Firebase noch nicht freigegeben (Authentication > Settings > Authorized domains).', 'This address is not allowed in Firebase yet (Authentication > Settings > Authorized domains).');
    case 'auth/operation-not-supported-in-this-environment':
      return say('Die Google-Anmeldung klappt nur auf der Website, nicht in der heruntergeladenen Datei.', 'Google sign-in only works on the website, not in the downloaded file.');
    default:
      return say('Das hat nicht geklappt. Versuch es noch einmal.', 'That did not work. Try again.');
  }
}

async function attempt(work: () => Promise<Result>): Promise<Result> {
  try {
    return await answered(work());
  } catch (error) {
    console.error('Squad cloud:', error);
    return { success: false, message: explainCloudError(error) };
  }
}

// --- Connection ---

const linkRef = (id: string) => doc(db, 'operatorLinks', id);
const operatorRef = (name: string) => doc(db, 'operators', name);
const squadRef = (id: string) => doc(db, 'squads', id);
const planRef = (squadId: string, mapId: string, owner: string) => doc(db, 'squads', squadId, 'plans', `${mapId}__${owner}`);
const revisionRef = (squadId: string, id: string) => doc(db, 'squads', squadId, 'revisions', id);
const inboxRef = (owner: string, id: string) => doc(db, 'operatorInbox', owner, 'items', id);
const friendRef = (owner: string, other: string) => doc(db, 'operatorFriends', owner, 'list', other);

function setState(next: SquadCloudState) {
  state = next;
  changed();
}

function disconnect() {
  listeners.forEach(stop => stop());
  listeners = [];
  squadListeners.forEach(stops => stops.forEach(stop => stop()));
  squadListeners.clear();
  unsavedPlans.forEach(({ timer }) => clearTimeout(timer));
  unsavedPlans.clear();
  plansBySquad.clear();
  revisionsBySquad.clear();
  operators.clear();
  squads = [];
  directory = [];
  inbox = [];
  friends = [];
  uid = '';
  callsign = '';
}

const parse = (text: unknown, fallback: any = {}) => {
  try {
    return JSON.parse(String(text));
  } catch {
    return fallback;
  }
};

const toOperator = (name: string, data: any) => ({
  username: name,
  uid: data.uid,
  mapProgress: parse(data.progress),
  globalStandardLoadout: data.loadout ? parse(data.loadout, null) : null,
});

const toSquad = (id: string, data: any): CloudSquad => ({
  id,
  name: data.name,
  leader: data.leader,
  leaderUid: data.leaderUid,
  members: data.members,
  memberUids: data.memberUids,
  nextMissionMapId: data.nextMissionMapId ?? null,
  routes: {},
});

async function loadOperators(names: string[]) {
  const missing = [...new Set(names)].filter(name => !operators.has(name));
  if (!missing.length) return;
  const found = await Promise.all(missing.map(name => getDoc(operatorRef(name)).catch(() => null)));
  found.forEach(entry => entry?.exists() && operators.set(entry.id, toOperator(entry.id, entry.data())));
  changed();
}

function followSquad(id: string) {
  const report = (error: any) => {
    // Expected when the squad was closed or left. A new squad snapshot starts it again if needed.
    if (error.code !== 'permission-denied') console.error('Squad cloud:', error);
    squadListeners.get(id)?.forEach(stop => stop());
    squadListeners.delete(id);
  };
  squadListeners.set(id, [
    onSnapshot(collection(db, 'squads', id, 'plans'), snap => {
      const own = plansBySquad.get(id)?.filter(plan => plan.uid === uid && unsavedPlans.has(`${id}/${plan.mapId}`)) || [];
      const isNewerHere = (plan: Plan) => own.some(o => o.mapId === plan.mapId && plan.uid === uid);
      const received = snap.docs.map(entry => {
        const data = entry.data();
        return { squadId: id, mapId: data.mapId, uid: data.uid, callsign: data.callsign, markers: parse(data.markers) };
      });
      plansBySquad.set(id, [...received.filter(plan => !isNewerHere(plan)), ...own]);
      changed();
    }, report),
    onSnapshot(collection(db, 'squads', id, 'revisions'), snap => {
      revisionsBySquad.set(id, snap.docs.map(entry => ({ ...(entry.data() as Revision), id: entry.id, squadId: id, markers: parse(entry.data().markers) })));
      changed();
    }, report),
  ]);
}

/** Resolves once the own squads have arrived. */
function connect(user: User, name: string) {
  disconnect();
  uid = user.uid;
  callsign = name;
  const stopOnError = (error: any) => {
    console.error('Squad cloud:', error);
    setState('error');
  };
  return new Promise<void>((resolve, reject) => {
    listeners = [
      onSnapshot(query(collection(db, 'squads'), where('memberUids', 'array-contains', uid)), { includeMetadataChanges: true }, snap => {
        const before = new Map(squads.map(squad => [squad.id, squad.name]));
        squads = snap.docs.map(entry => toSquad(entry.id, entry.data())).sort((a, b) => a.name.localeCompare(b.name));
        const present = new Set(squads.map(squad => squad.id));
        squadListeners.forEach((stops, id) => {
          if (present.has(id)) return;
          stops.forEach(stop => stop());
          squadListeners.delete(id);
          plansBySquad.delete(id);
          revisionsBySquad.delete(id);
          before.delete(id);
        });
        // The rules only know a new squad once the server has it.
        snap.docs.filter(entry => !entry.metadata.hasPendingWrites && !squadListeners.has(entry.id)).forEach(entry => followSquad(entry.id));
        loadOperators(squads.flatMap(squad => squad.members));
        if (state !== 'ready') state = 'ready';
        changed();
        resolve();
      }, error => { stopOnError(error); reject(error); }),
      onSnapshot(collection(db, 'operatorInbox', uid, 'items'), snap => {
        const known = new Set(inbox.map(item => item.id));
        const next = snap.docs.map(entry => ({ ...(entry.data() as CloudInboxItem), id: entry.id }));
        if (isInboxLoaded) next.filter(item => !known.has(item.id)).forEach(item => showTacticalToast(describeInboxItem(item), 'info'));
        isInboxLoaded = true;
        inbox = next;
        changed();
      }, stopOnError),
      onSnapshot(collection(db, 'operatorFriends', uid, 'list'), snap => {
        friends = snap.docs.map(entry => ({ uid: entry.id, callsign: entry.data().callsign }));
        loadOperators(friends.map(friend => friend.callsign));
        changed();
      }, stopOnError),
    ];
  });
}
let isInboxLoaded = false;

const describeInboxItem = (item: InboxItem) => {
  if (item.type === 'friend_request') return say(`${item.from} möchte dich als Kontakt hinzufügen.`, `${item.from} wants to add you as a contact.`);
  if (item.type === 'squad_request') return say(`${item.from} möchte in deinen Squad „${item.squadName}“.`, `${item.from} wants to join your squad "${item.squadName}".`);
  return say(`${item.from} lädt dich in den Squad „${item.squadName}“ ein.`, `${item.from} invited you to the squad "${item.squadName}".`);
};

let currentCheck: Promise<void> = Promise.resolve();
async function check(user: User | null) {
  isInboxLoaded = false;
  disconnect();
  if (!user?.emailVerified) return setState('off');
  setState('checking');
  try {
    const link = await getDoc(linkRef(user.uid));
    if (auth.currentUser?.uid !== user.uid) return;
    if (link.exists()) await connect(user, link.data().callsign);
    else setState('needs-callsign');
  } catch (error) {
    console.error('Squad cloud:', error);
    setState('error');
  }
}
onAuthStateChanged(auth, user => { currentCheck = check(user); });

/** Signs in with Google if needed, then reports whether the account already has a callsign. */
export async function connectSquadCloud(): Promise<Result & { callsign?: string }> {
  try {
    if (!auth.currentUser?.emailVerified) await signInWithGooglePopup();
    else if (state === 'error') currentCheck = check(auth.currentUser);
    // The sign-in listener starts the check shortly after the popup resolves.
    for (let i = 0; i < 30 && state === 'off'; i++) await new Promise(resolve => setTimeout(resolve, 100));
    await answered(currentCheck);
  } catch (error) {
    console.error('Squad cloud:', error);
    return { success: false, message: explainCloudError(error) };
  }
  if (state === 'ready') return { ...ok(`Verbunden als ${callsign}.`, `Connected as ${callsign}.`), callsign };
  if (state === 'needs-callsign') return ok('Wähle jetzt deinen Rufnamen.', 'Now choose your callsign.');
  return { success: false, message: explainCloudError({ code: 'permission-denied' }) };
}

export const toCallsign = (text: string) => text.trim().toLowerCase().replace(/[^a-z0-9_]/g, '').slice(0, 24);

/** Reserves the callsign for this Google account. It cannot be changed or taken by anyone else afterwards. */
export async function claimCallsign(wanted: string): Promise<Result> {
  const name = toCallsign(wanted);
  const user = auth.currentUser;
  if (!user) return fail('Melde dich zuerst mit Google an.', 'Sign in with Google first.');
  if (name.length < 3) return fail('Der Rufname braucht mindestens 3 Zeichen (a-z, 0-9, _).', 'The callsign needs at least 3 characters (a-z, 0-9, _).');
  const taken = fail('Dieser Rufname ist schon vergeben.', 'This callsign is already taken.');
  if (['admin', 'superadmin', 'superadminfortac', 'franzmichaelb'].includes(name)) return taken;
  return attempt(async () => {
    if ((await getDoc(operatorRef(name))).exists()) return taken;
    const batch = writeBatch(db);
    batch.set(operatorRef(name), { uid: user.uid, progress: '{}', updatedAt: serverTimestamp() });
    batch.set(linkRef(user.uid), { callsign: name, updatedAt: serverTimestamp() });
    await batch.commit();
    await connect(user, name);
    return ok(`Verbunden als ${name}.`, `Connected as ${name}.`);
  });
}

/** What other operators see in the dossier: mission ranks and standard loadout. No e-mail, no real name. */
export function publishOperator(progress: any, loadout: any) {
  if (!isSquadCloudReady()) return;
  const short = (value: any, max: number) => {
    const text = JSON.stringify(value || {});
    return text.length <= max ? text : '{}';
  };
  const data = { uid, progress: short(progress, 60_000), loadout: short(loadout, 30_000) };
  const known = operators.get(callsign);
  if (known && JSON.stringify(known.mapProgress) === data.progress && JSON.stringify(known.globalStandardLoadout) === data.loadout) return;
  operators.set(callsign, toOperator(callsign, data));
  setDoc(operatorRef(callsign), { ...data, updatedAt: serverTimestamp() }).catch(error => console.error('Squad cloud:', error));
}

// --- Suggested equipment ---

/** Kept next to the plans of the leader under a map id of its own, so the Firestore rules need no change. */
const LOADOUT_PREFIX = 'loadout_';
interface SuggestedLoadout { role: LoadoutRole; loadout: any; }

export const ledCloudSquads = (): Squad[] => squads.filter(squad => squad.leaderUid === uid);

export const sendCloudLoadouts = (squadId: string, mapId: string, byMember: Record<string, SuggestedLoadout>) => attempt(async () => {
  const id = LOADOUT_PREFIX + mapId;
  await setDoc(planRef(squadId, id, uid), { mapId: id, uid, callsign, markers: JSON.stringify({ byMember }), updatedAt: serverTimestamp() });
  return ok('Ausrüstung an den Squad verteilt.', 'Equipment handed out to the squad.');
});

/** What the leaders of the own squads suggest for this map. */
export const receivedLoadouts = (mapId: string): (SuggestedLoadout & { squadId: string; from: string })[] =>
  squads.flatMap(squad => {
    const plan = (plansBySquad.get(squad.id) || []).find(entry => entry.mapId === LOADOUT_PREFIX + mapId && entry.uid === squad.leaderUid);
    const mine = (plan?.markers as any)?.byMember?.[callsign] as SuggestedLoadout | undefined;
    return plan && mine?.loadout && mine.role in LOADOUT_ROLES ? [{ ...mine, squadId: squad.id, from: plan.callsign }] : [];
  });

// --- Reading ---

const withRoutes = (squad: CloudSquad): CloudSquad => {
  const routes: Record<string, any> = {};
  const at = (mapId: string) => (routes[mapId] ??= { leaderMarkers: null, proposals: {}, revisions: [] });
  for (const plan of plansBySquad.get(squad.id) || []) {
    if (plan.mapId.startsWith(LOADOUT_PREFIX)) continue;
    if (plan.uid === squad.leaderUid) at(plan.mapId).leaderMarkers = plan.markers;
    // Plans of people who left stay hidden.
    else if (squad.memberUids.includes(plan.uid)) at(plan.mapId).proposals[plan.callsign] = plan.markers;
  }
  for (const revision of revisionsBySquad.get(squad.id) || []) at(revision.mapId).revisions.push(revision);
  return { ...squad, routes };
};

export const cloudSquads = (): Squad[] => squads.map(withRoutes);
export const cloudSquad = (id: string): Squad | null => {
  const squad = squads.find(s => s.id === id);
  return squad ? withRoutes(squad) : null;
};
export const cloudDirectory = (): Squad[] => [...squads, ...directory.filter(other => !squads.some(squad => squad.id === other.id))];

export function cloudOperator(name: string): UserRecord | null {
  const key = name.toLowerCase();
  if (key !== callsign) return operators.get(key) || null;
  return {
    ...(operators.get(callsign) || { username: callsign }),
    friends: friends.map(friend => friend.callsign),
    inbox,
    joinedSquads: squads.map(squad => squad.id),
  };
}

export async function refreshDirectory() {
  if (!isSquadCloudReady()) return;
  try {
    const snap = await getDocs(query(collection(db, 'squads'), orderBy('updatedAt', 'desc'), limit(50)));
    directory = snap.docs.map(entry => toSquad(entry.id, entry.data()));
    changed();
  } catch (error) {
    console.error('Squad cloud:', error);
  }
}

/** Finds operators whose callsign starts with the text. */
export async function searchCloudOperators(text: string): Promise<UserRecord[]> {
  const start = toCallsign(text);
  if (!start) return [];
  try {
    const snap = await getDocs(query(collection(db, 'operators'), where(documentId(), '>=', start), where(documentId(), '<=', `${start}\uf8ff`), limit(20)));
    snap.docs.forEach(entry => operators.set(entry.id, toOperator(entry.id, entry.data())));
    return snap.docs.filter(entry => entry.id !== callsign).map(entry => operators.get(entry.id)!);
  } catch (error) {
    showTacticalToast(explainCloudError(error), 'error');
    return [];
  }
}

// --- Contacts, invitations, members ---

async function findOperator(name: string) {
  const key = toCallsign(name);
  if (!operators.has(key)) await loadOperators([key]);
  return operators.get(key) || null;
}

/** A message that is already waiting cannot be sent twice: the rules refuse to overwrite it. */
async function send(to: string, id: string, item: Omit<CloudInboxItem, 'id' | 'from' | 'fromUid'>, sent: Result): Promise<Result> {
  try {
    await setDoc(inboxRef(to, id), { ...item, from: callsign, fromUid: uid, createdAt: serverTimestamp() });
    return sent;
  } catch (error: any) {
    if (error.code !== 'permission-denied') throw error;
    const waiting = await getDoc(inboxRef(to, id)).then(entry => entry.exists(), () => false);
    if (waiting) return fail('Das hast du schon geschickt. Die Antwort steht noch aus.', 'You already sent this. The answer is still pending.');
    throw error;
  }
}

export const sendCloudFriendRequest = (name: string) => attempt(async () => {
  const target = await findOperator(name);
  if (!target) return fail('Diesen Operator gibt es nicht.', 'Operator not found.');
  if (target.uid === uid) return fail('Das bist du selbst.', 'That is you.');
  if (friends.some(friend => friend.uid === target.uid)) return fail(`${target.username} ist schon dein Kontakt.`, `${target.username} is already a contact.`);
  return send(target.uid, `friend_${uid}`, { type: 'friend_request' }, ok(`Anfrage an ${target.username} gesendet.`, `Request sent to ${target.username}.`));
});

export const createCloudSquad = (rawName: string): Promise<Result & { squad?: Squad }> => attempt(async () => {
  const name = rawName.trim().slice(0, 40);
  if (name.length < 3) return fail('Der Squad-Name braucht mindestens 3 Zeichen.', 'The squad name needs at least 3 characters.');
  const same = await getDocs(query(collection(db, 'squads'), where('name', '==', name), limit(1)));
  if (!same.empty) return fail('Diesen Squad-Namen gibt es schon.', 'This squad name is already taken.');
  const ref = doc(collection(db, 'squads'));
  const data = { name, leader: callsign, leaderUid: uid, members: [callsign], memberUids: [uid], nextMissionMapId: null };
  await setDoc(ref, { ...data, updatedAt: serverTimestamp() });
  return { ...ok(`Squad „${name}“ gegründet.`, `Squad "${name}" founded.`), squad: toSquad(ref.id, data) };
});

export const inviteToCloudSquad = (name: string, squadId: string) => attempt(async () => {
  const squad = squads.find(s => s.id === squadId);
  if (!squad) return fail('Diesen Squad gibt es nicht mehr.', 'This squad no longer exists.');
  if (squad.leaderUid !== uid) return fail('Nur der Squad Leader kann einladen.', 'Only the squad leader can invite.');
  if (squad.members.length >= MAX_SQUAD_SIZE) return fail('Der Squad ist voll (höchstens 5).', 'The squad is full (5 at most).');
  const target = await findOperator(name);
  if (!target) return fail('Diesen Operator gibt es nicht.', 'Operator not found.');
  if (squad.memberUids.includes(target.uid)) return fail(`${target.username} ist schon im Squad.`, `${target.username} is already in the squad.`);
  return send(target.uid, `invite_${squadId}`, { type: 'squad_invite', squadId, squadName: squad.name }, ok(`Einladung an ${target.username} gesendet.`, `Invitation sent to ${target.username}.`));
});

/** Nobody walks into a squad unasked, because members see all plans. The leader has to accept. */
export const requestToJoinCloudSquad = (squadId: string) => attempt(async () => {
  const squad = cloudDirectory().find(s => s.id === squadId) as CloudSquad | undefined;
  if (!squad) return fail('Diesen Squad gibt es nicht mehr.', 'This squad no longer exists.');
  return send(squad.leaderUid, `request_${squadId}_${uid}`, { type: 'squad_request', squadId, squadName: squad.name }, ok(`Anfrage an ${squad.leader} gesendet.`, `Request sent to ${squad.leader}.`));
});

export const acceptCloudInboxItem = (id: string) => attempt(async () => {
  const item = inbox.find(entry => entry.id === id);
  if (!item) return fail('Diese Nachricht gibt es nicht mehr.', 'This message no longer exists.');

  if (item.type === 'friend_request') {
    const batch = writeBatch(db);
    batch.set(friendRef(uid, item.fromUid), { callsign: item.from });
    batch.set(friendRef(item.fromUid, uid), { callsign });
    batch.delete(inboxRef(uid, id));
    await batch.commit();
    return ok(`${item.from} ist jetzt dein Kontakt.`, `${item.from} is now a contact.`);
  }

  const joining = item.type === 'squad_invite' ? { uid, callsign } : { uid: item.fromUid, callsign: item.from };
  const outcome = await runTransaction(db, async transaction => {
    const entry = await transaction.get(squadRef(item.squadId!));
    const data = entry.data();
    const isOutdated = !data || data.memberUids.includes(joining.uid);
    if (!isOutdated && data.memberUids.length >= MAX_SQUAD_SIZE) return 'full';
    if (!isOutdated) {
      transaction.update(entry.ref, { memberUids: [...data.memberUids, joining.uid], members: [...data.members, joining.callsign], updatedAt: serverTimestamp() });
    }
    transaction.delete(inboxRef(uid, id));
    return data ? 'joined' : 'gone';
  });
  if (outcome === 'full') return fail('Der Squad ist voll (höchstens 5).', 'The squad is full (5 at most).');
  if (outcome === 'gone') return fail('Diesen Squad gibt es nicht mehr.', 'This squad no longer exists.');
  return item.type === 'squad_invite'
    ? ok(`Du bist jetzt im Squad „${item.squadName}“.`, `You are now in the squad "${item.squadName}".`)
    : ok(`${item.from} ist jetzt im Squad „${item.squadName}“.`, `${item.from} is now in the squad "${item.squadName}".`);
});

export const declineCloudInboxItem = (id: string) => attempt(async () => {
  await deleteDoc(inboxRef(uid, id));
  return ok('Abgelehnt.', 'Declined.');
});

export const setCloudNextMission = (squadId: string, mapId: string | null) => attempt(async () => {
  await updateDoc(squadRef(squadId), { nextMissionMapId: mapId, updatedAt: serverTimestamp() });
  return ok('Nächste Mission gesetzt.', 'Next mission set.');
});

const withoutMember = (squadId: string, memberUid: string) => runTransaction(db, async transaction => {
  const entry = await transaction.get(squadRef(squadId));
  const data = entry.data();
  const index = data?.memberUids.indexOf(memberUid) ?? -1;
  if (index < 0) return;
  transaction.update(entry.ref, {
    memberUids: data!.memberUids.filter((_: string, i: number) => i !== index),
    members: data!.members.filter((_: string, i: number) => i !== index),
    updatedAt: serverTimestamp(),
  });
});

export const removeCloudMember = (squadId: string, name: string) => attempt(async () => {
  const squad = squads.find(s => s.id === squadId);
  const index = squad?.members.indexOf(name) ?? -1;
  if (index < 0) return fail('Dieser Operator ist nicht im Squad.', 'This operator is not in the squad.');
  await withoutMember(squadId, squad!.memberUids[index]);
  return ok(`${name} ist nicht mehr im Squad.`, `${name} was removed from the squad.`);
});

export const leaveCloudSquad = (squadId: string) => attempt(async () => {
  const squad = squads.find(s => s.id === squadId);
  if (!squad) return fail('Diesen Squad gibt es nicht mehr.', 'This squad no longer exists.');
  unsavedPlans.forEach(({ timer }, key) => {
    if (!key.startsWith(`${squadId}/`)) return;
    clearTimeout(timer);
    unsavedPlans.delete(key);
  });
  if (squad.leaderUid !== uid) {
    await withoutMember(squadId, uid);
    return ok(`Du hast den Squad „${squad.name}“ verlassen.`, `You left the squad "${squad.name}".`);
  }
  // Without its leader the squad ends, plans included.
  const [plans, revisions] = await Promise.all(['plans', 'revisions'].map(part => getDocs(collection(db, 'squads', squadId, part))));
  const entries = [...plans.docs, ...revisions.docs];
  for (let i = 0; i < entries.length; i += 400) {
    const batch = writeBatch(db);
    entries.slice(i, i + 400).forEach(entry => batch.delete(entry.ref));
    await batch.commit();
  }
  await deleteDoc(squadRef(squadId));
  directory = directory.filter(entry => entry.id !== squadId);
  return ok(`Squad „${squad.name}“ aufgelöst.`, `Squad "${squad.name}" was disbanded.`);
});

// --- Plans ---

async function writePlan(squadId: string, mapId: string) {
  const key = `${squadId}/${mapId}`;
  const waiting = unsavedPlans.get(key);
  if (!waiting) return;
  try {
    await setDoc(planRef(squadId, mapId, uid), { mapId, uid, callsign, markers: JSON.stringify(waiting.markers), updatedAt: serverTimestamp() });
  } catch (error) {
    console.error('Squad cloud:', error);
    showTacticalToast(say('Dein Plan kam nicht beim Squad an. ', 'Your plan did not reach the squad. ') + explainCloudError(error), 'error');
  } finally {
    // Newer markers that arrived meanwhile keep their own timer.
    if (unsavedPlans.get(key) === waiting) unsavedPlans.delete(key);
  }
}

/** Shows the own plan at once and sends it when the player pauses. */
export function saveCloudPlan(squadId: string, mapId: string, markers: Markers) {
  // Until the stored plans have arrived, saving would replace the own one with a nearly empty plan.
  if (!plansBySquad.has(squadId)) return;
  const plan = compactPlan(markers);
  const others = (plansBySquad.get(squadId) || []).filter(entry => !(entry.mapId === mapId && entry.uid === uid));
  plansBySquad.set(squadId, [...others, { squadId, mapId, uid, callsign, markers: plan }]);
  const key = `${squadId}/${mapId}`;
  clearTimeout(unsavedPlans.get(key)?.timer);
  unsavedPlans.set(key, { markers: plan, timer: setTimeout(() => writePlan(squadId, mapId), SAVE_DELAY) });
  changed();
}

window.addEventListener('pagehide', () => {
  unsavedPlans.forEach(({ timer }, key) => {
    clearTimeout(timer);
    const cut = key.indexOf('/');
    writePlan(key.slice(0, cut), key.slice(cut + 1));
  });
});

export const deleteCloudPlan = (squadId: string, mapId: string, name: string) => attempt(async () => {
  const plan = plansBySquad.get(squadId)?.find(entry => entry.mapId === mapId && entry.callsign === name);
  if (plan) await deleteDoc(planRef(squadId, mapId, plan.uid));
  return ok(`Plan von ${name} gelöscht.`, `Plan by ${name} deleted.`);
});

export const proposeCloudRevision = (squadId: string, mapId: string, to: string, markers: Markers) => attempt(async () => {
  const squad = squads.find(s => s.id === squadId);
  const toUid = squad?.memberUids[squad.members.indexOf(to)];
  if (!toUid) return fail('Dieser Operator ist nicht mehr im Squad.', 'This operator is no longer in the squad.');
  // One open proposal per map and pair: a new one replaces the old one.
  await setDoc(revisionRef(squadId, `${mapId}__${uid}__${toUid}`), {
    mapId, from: callsign, fromUid: uid, to, toUid, status: 'pending', markers: JSON.stringify(compactPlan(markers)), updatedAt: serverTimestamp(),
  });
  return ok(`Vorschlag an ${to} gesendet.`, `Proposal sent to ${to}.`);
});

export const answerCloudRevision = (squadId: string, id: string, isApproved: boolean) => attempt(async () => {
  const revision = revisionsBySquad.get(squadId)?.find(entry => entry.id === id);
  if (!revision) return fail('Diesen Vorschlag gibt es nicht mehr.', 'This proposal no longer exists.');
  const batch = writeBatch(db);
  batch.update(revisionRef(squadId, id), { status: isApproved ? 'approved' : 'rejected', updatedAt: serverTimestamp() });
  if (isApproved) {
    const key = `${squadId}/${revision.mapId}`;
    clearTimeout(unsavedPlans.get(key)?.timer);
    unsavedPlans.delete(key);
    batch.set(planRef(squadId, revision.mapId, uid), { mapId: revision.mapId, uid, callsign, markers: JSON.stringify(revision.markers), updatedAt: serverTimestamp() });
  }
  await batch.commit();
  return isApproved
    ? ok(`Vorschlag von ${revision.from} übernommen.`, `Proposal by ${revision.from} applied.`)
    : ok(`Vorschlag von ${revision.from} abgelehnt.`, `Proposal by ${revision.from} declined.`);
});

/** Takes over squads the player had led in this browser before connecting, with the own plans. */
export async function uploadLocalSquads(localSquads: Squad[], localName: string) {
  for (const squad of localSquads.filter(s => s.leader === localName)) {
    const created = await createCloudSquad(squad.name);
    if (!created.success || !created.squad) continue;
    if (squad.nextMissionMapId) await setCloudNextMission(created.squad.id, squad.nextMissionMapId);
    for (const [mapId, route] of Object.entries(squad.routes || {})) {
      if (isEmptyPlan(route.leaderMarkers)) continue;
      await setDoc(planRef(created.squad.id, mapId, uid), { mapId, uid, callsign, markers: JSON.stringify(compactPlan(route.leaderMarkers)), updatedAt: serverTimestamp() })
        .catch(error => console.error('Squad cloud:', error));
    }
  }
}
