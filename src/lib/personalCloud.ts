import { collection, doc, onSnapshot, writeBatch } from 'firebase/firestore';
import { auth, db } from './firebase';
import { accountSpace, APP_ID } from './accountCloud';
import { explainCloudError, say } from './squadCloud';
import { showTacticalToast } from '../components/TacticalGlobalToast';
import { appStorage } from './appStorage';
import {
  announcePersonal, isPersonal, joinPersonal, personalKeys, personalOwner, personalTime, putPersonal, setCloudKnown,
  setLocalChangeHandler, setPersonalTime, UNCLAIMED,
} from './personalData';

const SAVE_DELAY = 800;
/** Firestore takes 1 MiB per document and 10 MiB per request. */
const MAX_LENGTH = 300_000;
const MAX_BATCH_LENGTH = 2_500_000;
const MAX_BATCH_SIZE = 200;

const waiting = new Set<string>();
let timer: ReturnType<typeof setTimeout> | undefined;
let account = '';
let hasWarned = false;

const warnOnce = (message: string) => {
  if (!hasWarned) showTacticalToast(message, 'error');
  hasWarned = true;
};

const space = (username: string) => collection(db as any, 'artifacts', APP_ID, 'users', auth!.currentUser!.uid, `personal${accountSpace(username)}`);
const docId = (key: string) => key.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 128);

/** Sends what is still waiting. */
export async function flushPersonal(): Promise<void> {
  clearTimeout(timer);
  timer = undefined;
  if (!account || personalOwner() !== account || accountSpace(account) === null) return;
  const target = space(account);
  const work: Promise<void>[] = [];
  let batch = writeBatch(db as any);
  let size = 0;
  let length = 0;
  const send = () => {
    if (size) work.push(batch.commit());
    batch = writeBatch(db as any);
    size = 0;
    length = 0;
  };
  for (const key of waiting) {
    const value = appStorage.getItem(key);
    if ((value?.length || 0) > MAX_LENGTH) {
      warnOnce(say('Ein Eintrag ist zu groß für dein Konto und bleibt nur in diesem Browser.', 'One entry is too large for your account and stays in this browser.'));
      continue;
    }
    if (personalTime(key) <= UNCLAIMED) setPersonalTime(key, UNCLAIMED + 1);
    if (size >= MAX_BATCH_SIZE || length + (value?.length || 0) > MAX_BATCH_LENGTH) send();
    batch.set(doc(target, docId(key)), { key, value, updatedAt: personalTime(key) });
    size++;
    length += value?.length || 0;
  }
  waiting.clear();
  send();
  try {
    await Promise.all(work);
  } catch (error) {
    // Nothing is lost: the next connection compares the times and sends it again.
    console.error('Saving to the account failed:', error);
    warnOnce(explainCloudError(error));
  }
}

function plan(key: string) {
  if (!account) return;
  waiting.add(key);
  timer ??= setTimeout(flushPersonal, SAVE_DELAY);
}
setLocalChangeHandler(plan);
window.addEventListener('pagehide', () => { if (waiting.size) flushPersonal(); });

/** Keeps this browser and the Google account equal. For every entry the latest change counts. */
export function followPersonal(username: string): () => void {
  if (accountSpace(username) === null || personalOwner() !== username) return () => {};
  account = username;
  setCloudKnown(false);
  const stop = onSnapshot(space(username), { includeMetadataChanges: true }, snapshot => {
    if (personalOwner() !== username) return;
    const cloudTimes = new Map<string, number>();
    let isChanged = false;
    snapshot.docs.forEach(entry => {
      const { key, value, updatedAt } = entry.data() as { key: string; value: string | null; updatedAt: number };
      if (typeof key !== 'string' || !isPersonal(key) || (value !== null && typeof value !== 'string')) return;
      cloudTimes.set(key, updatedAt);
      const mine = appStorage.getItem(key);
      const time = personalTime(key);
      if (updatedAt === time || mine === value) {
        if (updatedAt > time) setPersonalTime(key, updatedAt);
        return;
      }
      const joined = joinPersonal(key, mine, value, time <= UNCLAIMED);
      if (joined !== null && joined !== value) {
        putPersonal(key, joined, Math.max(Date.now(), updatedAt + 1, time + 1));
        isChanged = true;
      } else if (updatedAt > time) {
        putPersonal(key, value, updatedAt);
        isChanged = true;
      }
    });
    if (!snapshot.metadata.fromCache) {
      setCloudKnown(true);
      personalKeys().filter(key => personalTime(key) > (cloudTimes.get(key) || 0)).forEach(plan);
    }
    if (isChanged) announcePersonal();
  }, error => {
    console.error('Loading the account failed:', error);
    warnOnce(explainCloudError(error));
  });
  return () => {
    stop();
    account = '';
    waiting.clear();
    clearTimeout(timer);
    timer = undefined;
    setCloudKnown(false);
  };
}
