import { appStorage } from './appStorage';
// --- SQUAD & OPERATOR SYSTEM DATABASE PERSISTENCE UTILITY ---

import { logSuperadminAction } from './activityLog';
import { getStoredAccountsSync, saveStoredAccountsSync } from './accountPersistence';
import * as cloud from './squadCloud';
import { compactPlan, type Markers } from './plan';

// Once the player is connected with Google, every function here works on the shared squads in the cloud.
// Without a connection, squads stay in this browser.
type Answer = { success: boolean; message: string };

/** The name that stands in squads: the callsign in the cloud, otherwise the local account. */
export const squadIdentity = (username: string | null): string | null =>
  username && (cloud.isSquadCloudReady() ? cloud.cloudCallsign() : username.trim().toLowerCase());

export interface InboxItem {
  id: string;
  type: 'friend_request' | 'squad_invite' | 'squad_request';
  from: string; // Sender username
  squadId?: string; // Optional squad id
  squadName?: string; // Optional squad name
}

export interface Squad {
  id: string;
  name: string;
  leader: string; // leader username
  members: string[]; // member usernames (max 5)
  nextMissionMapId: string | null; // Next task selected by leader
  routes: {
    [mapId: string]: {
      leaderMarkers?: any;
      proposals?: {
        [memberUsername: string]: any;
      };
      revisions?: SquadRevision[];
    };
  };
}

/** A changed copy of someone's plan, sent to them for approval. */
export interface SquadRevision {
  id: string;
  from: string;
  to: string;
  markers: Markers;
  status: string;
}

export interface UserProgressDetails {
  difficulty?: string;
  rank?: string;
}

export interface UserRecord {
  username: string;
  password?: string;
  mapProgress?: Record<string, UserProgressDetails>;
  globalStandardLoadout?: any;
  friends?: string[];
  inbox?: InboxItem[];
  joinedSquads?: string[]; // IDs of squads joined
}

const getSignedInName = (): string => {
  try {
    return JSON.parse(appStorage.getItem('INTACTICS_LOGGED_IN_USER') || '{}').username || '';
  } catch {
    return '';
  }
};

// Low-level Storage Helpers
export const getLocalUsersRaw = (): Record<string, UserRecord> => {
  return getStoredAccountsSync() as Record<string, UserRecord>;
};

export const saveLocalUsersRaw = (users: Record<string, UserRecord>) => {
  saveStoredAccountsSync(users as any);
};

export const getLocalSquadsRaw = (): Record<string, Squad> => {
  try {
    const raw = appStorage.getItem('INTACTICS_SQUADS_V2');
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    console.error('Error loading squads DB', e);
    return {};
  }
};

export const saveLocalSquadsRaw = (squads: Record<string, Squad>) => {
  try {
    appStorage.setItem('INTACTICS_SQUADS_V2', JSON.stringify(squads));
    cloud.notifySquadsChanged();
  } catch (e) {
    console.error('Error saving squads DB', e);
  }
};

// Initialize default social arrays on a user record if they don't exist
export const ensureUserSocialFields = (user: UserRecord): UserRecord => {
  return {
    ...user,
    friends: user.friends || [],
    inbox: user.inbox || [],
    joinedSquads: user.joinedSquads || [],
  };
};

// API Methods
export const getOperatorByUsername = (username: string): UserRecord | null => {
  const users = getLocalUsersRaw();
  const clean = username.trim().toLowerCase();
  const user = users[clean];
  if (cloud.isSquadCloudReady()) {
    const shared = cloud.cloudOperator(clean);
    if (!shared) return null;
    // Preferences of the own account stay in this browser.
    const own = clean === cloud.cloudCallsign() ? users[getSignedInName()] : null;
    return ensureUserSocialFields({ ...own, ...shared, globalStandardLoadout: own?.globalStandardLoadout ?? shared.globalStandardLoadout });
  }
  if (!user) return null;
  return ensureUserSocialFields(user);
};

export const searchOperators = async (query: string, excludeUsername: string = ''): Promise<UserRecord[]> => {
  if (cloud.isSquadCloudReady()) return (await cloud.searchCloudOperators(query)).map(ensureUserSocialFields);
  const users = getLocalUsersRaw();
  const cleanQuery = query.trim().toLowerCase();
  const cleanExclude = excludeUsername.trim().toLowerCase();

  return Object.values(users)
    .map(ensureUserSocialFields)
    .filter(u => {
      const usernameLower = u.username.toLowerCase();
      const matchQuery = usernameLower.includes(cleanQuery);
      const isNotSelf = usernameLower !== cleanExclude;
      const isNotSuperadmin = usernameLower !== 'superadminfortac';
      return matchQuery && isNotSelf && isNotSuperadmin;
    });
};

// Friendship Requests & Management
export const sendFriendRequest = async (fromUser: string, toUser: string): Promise<Answer> => {
  if (cloud.isSquadCloudReady()) return cloud.sendCloudFriendRequest(toUser);
  const users = getLocalUsersRaw();
  const fromClean = fromUser.trim().toLowerCase();
  const toClean = toUser.trim().toLowerCase();

  if (fromClean === toClean) return { success: false, message: 'You cannot send a friend request to yourself.' };

  const target = users[toClean];
  if (!target) return { success: false, message: 'Operator not found.' };

  const targetSec = ensureUserSocialFields(target);
  const fromSec = ensureUserSocialFields(users[fromClean]);

  if (fromSec.friends?.includes(toClean)) {
    return { success: false, message: `Already friends with ${toClean}.` };
  }

  // Check if request is already in target's inbox
  const alreadyRequested = targetSec.inbox?.some(item => item.type === 'friend_request' && item.from === fromClean);
  if (alreadyRequested) {
    return { success: false, message: 'Friend request was already sent.' };
  }

  const newRequest: InboxItem = {
    id: `frnd-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    type: 'friend_request',
    from: fromClean,
  };

  targetSec.inbox = [...(targetSec.inbox || []), newRequest];
  users[toClean] = targetSec;
  saveLocalUsersRaw(users);

  return { success: true, message: 'Friend request sent successfully.' };
};

// Squad Leader & Creation ("Als Squadleader bewerben")
export const createSquad = async (squadName: string, leaderUsername: string): Promise<Answer & { squad?: Squad }> => {
  if (cloud.isSquadCloudReady()) return cloud.createCloudSquad(squadName);
  const nameTrimmed = squadName.trim();
  if (nameTrimmed.length < 3) return { success: false, message: 'Squad name must be at least 3 characters long.' };

  const squads = getLocalSquadsRaw();
  const users = getLocalUsersRaw();
  const leaderClean = leaderUsername.trim().toLowerCase();

  // Check unique squad name
  const nameExists = Object.values(squads).some(s => s.name.toLowerCase() === nameTrimmed.toLowerCase());
  if (nameExists) return { success: false, message: 'This squad name is already registered or too close to an active callsign.' };

  const squadId = `sqd-${Date.now()}-${Math.floor(Math.random() * 900 + 100)}`;
  const newSquad: Squad = {
    id: squadId,
    name: nameTrimmed,
    leader: leaderClean,
    members: [leaderClean],
    nextMissionMapId: null,
    routes: {},
  };

  squads[squadId] = newSquad;
  saveLocalSquadsRaw(squads);

  // Link to leader's joined squads
  if (users[leaderClean]) {
    const usr = ensureUserSocialFields(users[leaderClean]);
    usr.joinedSquads = Array.from(new Set([...(usr.joinedSquads || []), squadId]));
    users[leaderClean] = usr;
    saveLocalUsersRaw(users);
  }

  return { success: true, squad: newSquad, message: `Squad "${nameTrimmed}" founded successfully.` };
};

// Invite operator to Squad
export const inviteToSquad = async (fromLeader: string, toUser: string, squadId: string): Promise<Answer> => {
  if (cloud.isSquadCloudReady()) return cloud.inviteToCloudSquad(toUser, squadId);
  const squads = getLocalSquadsRaw();
  const squad = squads[squadId];
  if (!squad) return { success: false, message: 'Squad not found.' };

  if (squad.leader !== fromLeader.trim().toLowerCase()) {
    return { success: false, message: 'Only the squad leader can recruit operators.' };
  }

  if (squad.members.length >= 5) {
    return { success: false, message: 'The squad is at full capacity (Max. 5 operators).' };
  }

  const toClean = toUser.trim().toLowerCase();
  if (squad.members.includes(toClean)) {
    return { success: false, message: 'Operator is already a member of this squad.' };
  }

  const users = getLocalUsersRaw();
  const targetUser = users[toClean];
  if (!targetUser) return { success: false, message: 'Target operator does not exist.' };

  const targetSec = ensureUserSocialFields(targetUser);

  // Check duplicate invites in inbox
  const alreadyInvited = targetSec.inbox?.some(
    item => item.type === 'squad_invite' && item.squadId === squadId
  );
  if (alreadyInvited) {
    return { success: false, message: 'An invite to this operator is already pending.' };
  }

  const newInvite: InboxItem = {
    id: `sqdiv-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    type: 'squad_invite',
    from: fromLeader.trim().toLowerCase(),
    squadId: squadId,
    squadName: squad.name,
  };

  targetSec.inbox = [...(targetSec.inbox || []), newInvite];
  users[toClean] = targetSec;
  saveLocalUsersRaw(users);

  return { success: true, message: `Invite sent to ${toClean}.` };
};

// Accept Inbox Item
export const acceptInboxItem = async (username: string, itemId: string): Promise<Answer> => {
  if (cloud.isSquadCloudReady()) return cloud.acceptCloudInboxItem(itemId);
  const users = getLocalUsersRaw();
  const userClean = username.trim().toLowerCase();
  const user = users[userClean];
  if (!user) return { success: false, message: 'User not found.' };

  const userSec = ensureUserSocialFields(user);
  const inboxItemIndex = userSec.inbox?.findIndex(item => item.id === itemId);

  if (inboxItemIndex === undefined || inboxItemIndex === -1) {
    return { success: false, message: 'Message not found.' };
  }

  const item = userSec.inbox![inboxItemIndex];
  let msg = 'Request accepted.';

  if (item.type === 'friend_request') {
    // Add friend
    const friendClean = item.from.trim().toLowerCase();
    userSec.friends = Array.from(new Set([...(userSec.friends || []), friendClean]));

    // Also add to sender's friends list
    const sender = users[friendClean];
    if (sender) {
      const senderSec = ensureUserSocialFields(sender);
      senderSec.friends = Array.from(new Set([...(senderSec.friends || []), userClean]));
      users[friendClean] = senderSec;
    }
    msg = `Friend request from ${item.from} accepted.`;
  } else if (item.type === 'squad_invite') {
    const squadId = item.squadId!;
    const squads = getLocalSquadsRaw();
    const squad = squads[squadId];

    if (!squad) {
      // Remove stale invite
      userSec.inbox = userSec.inbox!.filter(i => i.id !== itemId);
      users[userClean] = userSec;
      saveLocalUsersRaw(users);
      return { success: false, message: 'This squad no longer exists.' };
    }

    if (squad.members.length >= 5) {
      return { success: false, message: 'Fireteam is already at max capacity (max. 5 operators).' };
    }

    // Join
    squad.members = Array.from(new Set([...squad.members, userClean]));
    squads[squadId] = squad;
    saveLocalSquadsRaw(squads);

    userSec.joinedSquads = Array.from(new Set([...(userSec.joinedSquads || []), squadId]));
    msg = `Successfully joined fireteam "${item.squadName}".`;
  }

  // Remove item from inbox
  userSec.inbox = userSec.inbox!.filter(i => i.id !== itemId);
  users[userClean] = userSec;
  saveLocalUsersRaw(users);

  return { success: true, message: msg };
};

// Decline/Remove Inbox Item
export const declineInboxItem = async (username: string, itemId: string): Promise<Answer> => {
  if (cloud.isSquadCloudReady()) return cloud.declineCloudInboxItem(itemId);
  const users = getLocalUsersRaw();
  const userClean = username.trim().toLowerCase();
  const user = users[userClean];
  if (!user) return { success: false, message: 'User not found.' };

  const userSec = ensureUserSocialFields(user);
  userSec.inbox = userSec.inbox?.filter(i => i.id !== itemId) || [];
  users[userClean] = userSec;
  saveLocalUsersRaw(users);

  return { success: true, message: 'Request declined.' };
};

// Get all squads a user is involved in
export const getUserSquads = (username: string): Squad[] => {
  if (cloud.isSquadCloudReady()) return cloud.cloudSquads();
  const squads = getLocalSquadsRaw();
  const userClean = username.trim().toLowerCase();
  return Object.values(squads).filter(s => s.leader === userClean || s.members.includes(userClean));
};

// Get all squads on the system
export const getAllSquadsOnSystem = (): Squad[] => {
  if (cloud.isSquadCloudReady()) return cloud.cloudDirectory();
  try {
    return Object.values(getLocalSquadsRaw());
  } catch (e) {
    return [];
  }
};

// Join a squad directly
export const joinSquadDirectly = async (username: string, squadId: string): Promise<Answer> => {
  if (cloud.isSquadCloudReady()) return cloud.requestToJoinCloudSquad(squadId);
  const squads = getLocalSquadsRaw();
  const squad = squads[squadId];
  if (!squad) return { success: false, message: 'Squad not found.' };

  const userClean = username.trim().toLowerCase();
  if (squad.members.includes(userClean)) {
    return { success: false, message: 'You are already a member of this squad.' };
  }

  if (squad.members.length >= 5) {
    return { success: false, message: 'This squad is already at full capacity (max. 5 operators).' };
  }

  squad.members = Array.from(new Set([...squad.members, userClean]));
  squads[squadId] = squad;
  saveLocalSquadsRaw(squads);

  const users = getLocalUsersRaw();
  if (users[userClean]) {
    const uSec = ensureUserSocialFields(users[userClean]);
    uSec.joinedSquads = Array.from(new Set([...(uSec.joinedSquads || []), squadId]));
    users[userClean] = uSec;
    saveLocalUsersRaw(users);
  }

  return { success: true, message: `Successfully joined squad "${squad.name}"!` };
};

// Set next mission for squad
export const setSquadNextMission = async (squadId: string, mapId: string | null): Promise<Answer> => {
  if (cloud.isSquadCloudReady()) return cloud.setCloudNextMission(squadId, mapId);
  const squads = getLocalSquadsRaw();
  const squad = squads[squadId];
  if (!squad) return { success: false, message: 'Squad not found.' };

  squad.nextMissionMapId = mapId;
  saveLocalSquadsRaw(squads);
  return { success: true, message: cloud.say('Nächste Mission gesetzt.', 'Next mission set.') };
};

/** Leader only: takes someone out of the squad. */
export const removeSquadMember = async (squadId: string, member: string): Promise<Answer> => {
  if (cloud.isSquadCloudReady()) return cloud.removeCloudMember(squadId, member);
  return leaveSquad(member, squadId);
};

// Leave Squad
export const leaveSquad = async (username: string, squadId: string): Promise<Answer> => {
  if (cloud.isSquadCloudReady()) return cloud.leaveCloudSquad(squadId);
  const squads = getLocalSquadsRaw();
  const squad = squads[squadId];
  if (!squad) return { success: false, message: 'Squad not found.' };

  const userClean = username.trim().toLowerCase();
  const users = getLocalUsersRaw();

  if (squad.leader === userClean) {
    // Leader leaving deletes the squad
    // Unlink for all members
    squad.members.forEach(member => {
      if (users[member]) {
        const mSec = ensureUserSocialFields(users[member]);
        mSec.joinedSquads = mSec.joinedSquads?.filter(id => id !== squadId) || [];
        users[member] = mSec;
      }
    });
    delete squads[squadId];
    saveLocalSquadsRaw(squads);
    saveLocalUsersRaw(users);
    return { success: true, message: `Squad "${squad.name}" was disbanded because the squad leader left.` };
  } else {
    // Just a member leaving
    squad.members = squad.members.filter(m => m !== userClean);
    squads[squadId] = squad;
    saveLocalSquadsRaw(squads);

    if (users[userClean]) {
      const uSec = ensureUserSocialFields(users[userClean]);
      uSec.joinedSquads = uSec.joinedSquads?.filter(id => id !== squadId) || [];
      users[userClean] = uSec;
      saveLocalUsersRaw(users);
    }
    return { success: true, message: `Successfully left fireteam "${squad.name}".` };
  }
};

export interface TacticalSketch {
  id: string;
  name: string;
  mapId: string;
  author: string;
  timestamp: number;
  paths: Array<{
    points: Array<{ x: number; y: number }>;
    color: string;
    width: number;
    type?: 'freehand' | 'line' | 'arrow';
  }>;
  markers: Array<{
    id: string;
    x: number;
    y: number;
    label: string;
    type: string;
    color: string;
  }>;
}

// SAVE BLUEPRINT ROUTES & SKETCHES
export const saveSquadSketch = (squadId: string, mapId: string, author: string, sketchName: string, pathsData: any[], markersData: any[]): TacticalSketch => {
  const squads = getLocalSquadsRaw();
  const squad = squads[squadId];
  const sketchId = `sketch-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  const newSketch: TacticalSketch = {
    id: sketchId,
    name: sketchName || `Tactical Plan ${new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`,
    mapId,
    author: author.trim().toLowerCase(),
    timestamp: Date.now(),
    paths: pathsData || [],
    markers: markersData || []
  };

  if (squad) {
    if (!squad.routes) squad.routes = {};
    if (!squad.routes[mapId]) squad.routes[mapId] = {};
    const existing = (squad.routes[mapId] as any).sketches || [];
    (squad.routes[mapId] as any).sketches = [newSketch, ...existing.filter((s: any) => s.id !== sketchId)];
    squads[squadId] = squad;
    saveLocalSquadsRaw(squads);
  }

  // Also store in general sketches backup key for non-squad or offline backup
  try {
    const rawSketches = appStorage.getItem('INTACTICS_SKETCHES_DB_V1');
    const sketchDb = rawSketches ? JSON.parse(rawSketches) : {};
    const key = `${squadId || 'personal'}_${mapId}`;
    sketchDb[key] = [newSketch, ...(sketchDb[key] || []).filter((s: any) => s.id !== sketchId)];
    appStorage.setItem('INTACTICS_SKETCHES_DB_V1', JSON.stringify(sketchDb));
  } catch (e) {
    console.error('Error saving local sketch backup', e);
  }

  return newSketch;
};

export const getSquadSketches = (squadId: string | null, mapId: string): TacticalSketch[] => {
  const squadSketches: TacticalSketch[] = [];

  if (squadId) {
    const squads = getLocalSquadsRaw();
    const squad = squads[squadId];
    if (squad && squad.routes && squad.routes[mapId] && (squad.routes[mapId] as any).sketches) {
      squadSketches.push(...(squad.routes[mapId] as any).sketches);
    }
  }

  // Also check local sketches backup
  try {
    const rawSketches = appStorage.getItem('INTACTICS_SKETCHES_DB_V1');
    if (rawSketches) {
      const sketchDb = JSON.parse(rawSketches);
      const key = `${squadId || 'personal'}_${mapId}`;
      const backup = sketchDb[key] || [];
      backup.forEach((s: TacticalSketch) => {
        if (!squadSketches.some(existing => existing.id === s.id)) {
          squadSketches.push(s);
        }
      });
    }
  } catch (e) {
    console.error('Error loading local sketch backup', e);
  }

  return squadSketches.sort((a, b) => b.timestamp - a.timestamp);
};

export const deleteSquadSketch = (squadId: string | null, mapId: string, sketchId: string) => {
  if (squadId) {
    const squads = getLocalSquadsRaw();
    const squad = squads[squadId];
    if (squad && squad.routes && squad.routes[mapId] && (squad.routes[mapId] as any).sketches) {
      (squad.routes[mapId] as any).sketches = ((squad.routes[mapId] as any).sketches || []).filter((s: any) => s.id !== sketchId);
      squads[squadId] = squad;
      saveLocalSquadsRaw(squads);
    }
  }

  try {
    const rawSketches = appStorage.getItem('INTACTICS_SKETCHES_DB_V1');
    if (rawSketches) {
      const sketchDb = JSON.parse(rawSketches);
      const key = `${squadId || 'personal'}_${mapId}`;
      if (sketchDb[key]) {
        sketchDb[key] = sketchDb[key].filter((s: any) => s.id !== sketchId);
        appStorage.setItem('INTACTICS_SKETCHES_DB_V1', JSON.stringify(sketchDb));
      }
    }
  } catch (e) {
    console.error('Error deleting local sketch', e);
  }
};

export const saveSquadRoute = (squadId: string, mapId: string, username: string, markers: Markers) => {
  if (cloud.isSquadCloudReady()) return cloud.saveCloudPlan(squadId, mapId, markers);
  const squads = getLocalSquadsRaw();
  const squad = squads[squadId];
  if (!squad) return;

  const userClean = username.trim().toLowerCase();
  const route = ((squad.routes ||= {})[mapId] ||= {});
  if (squad.leader === userClean) route.leaderMarkers = compactPlan(markers);
  else (route.proposals ||= {})[userClean] = compactPlan(markers);
  saveLocalSquadsRaw(squads);
};

const EMPTY_ROUTES = { leaderMarkers: null, proposals: {}, revisions: [] as SquadRevision[] };

export const getSquadRoutes = (squadId: string, mapId: string) => {
  const squad = cloud.isSquadCloudReady() ? cloud.cloudSquad(squadId) : getLocalSquadsRaw()[squadId];
  return { ...EMPTY_ROUTES, ...squad?.routes?.[mapId] };
};

/** Leader only: removes a member's plan from the map. */
export const deleteSquadRoute = async (squadId: string, mapId: string, member: string): Promise<Answer> => {
  if (cloud.isSquadCloudReady()) return cloud.deleteCloudPlan(squadId, mapId, member);
  const squads = getLocalSquadsRaw();
  delete squads[squadId]?.routes?.[mapId]?.proposals?.[member];
  saveLocalSquadsRaw(squads);
  return { success: true, message: cloud.say(`Plan von ${member} gelöscht.`, `Plan by ${member} deleted.`) };
};

/** Sends a changed copy of someone's plan to them. A newer proposal replaces the open one. */
export const proposeRevision = async (squadId: string, mapId: string, from: string, to: string, markers: Markers): Promise<Answer> => {
  if (cloud.isSquadCloudReady()) return cloud.proposeCloudRevision(squadId, mapId, to, markers);
  const squads = getLocalSquadsRaw();
  const squad = squads[squadId];
  if (!squad) return { success: false, message: 'Squad not found.' };
  const route = ((squad.routes ||= {})[mapId] ||= {});
  const others = (route.revisions || []).filter(r => !(r.from === from && r.to === to && r.status === 'pending'));
  route.revisions = [...others, { id: `rev_${Date.now()}`, from, to, markers: compactPlan(markers), status: 'pending' }];
  saveLocalSquadsRaw(squads);
  return { success: true, message: cloud.say(`Vorschlag an ${to} gesendet.`, `Proposal sent to ${to}.`) };
};

/** Approving replaces the receiver's own plan with the proposal. */
export const answerRevision = async (squadId: string, mapId: string, revisionId: string, isApproved: boolean): Promise<Answer> => {
  if (cloud.isSquadCloudReady()) return cloud.answerCloudRevision(squadId, revisionId, isApproved);
  const squads = getLocalSquadsRaw();
  const squad = squads[squadId];
  const route = squad?.routes?.[mapId];
  const revision = route?.revisions?.find(r => r.id === revisionId);
  if (!route || !revision) return { success: false, message: cloud.say('Diesen Vorschlag gibt es nicht mehr.', 'This proposal no longer exists.') };
  revision.status = isApproved ? 'approved' : 'rejected';
  if (isApproved && revision.to === squad.leader) route.leaderMarkers = revision.markers;
  else if (isApproved) (route.proposals ||= {})[revision.to] = revision.markers;
  saveLocalSquadsRaw(squads);
  return {
    success: true,
    message: isApproved
      ? cloud.say(`Vorschlag von ${revision.from} übernommen.`, `Proposal by ${revision.from} applied.`)
      : cloud.say(`Vorschlag von ${revision.from} abgelehnt.`, `Proposal by ${revision.from} declined.`),
  };
};

// GET ALL REGISTERED OPERATOR USERS
export const getAllRegisteredUsers = (): UserRecord[] => {
  try {
    const users = getLocalUsersRaw();
    return Object.values(users).map(ensureUserSocialFields);
  } catch (e) {
    return [];
  }
};

// DELETE OPERATOR USER (SUPERADMIN ACTION)
export const deleteOperatorUser = (usernameToDelete: string): { success: boolean; message: string } => {
  const clean = usernameToDelete.trim().toLowerCase();
  if (clean === 'superadminfortac') {
    return { success: false, message: 'The superadmin account cannot be deleted.' };
  }

  const users = getLocalUsersRaw();
  if (!users[clean]) {
    return { success: false, message: 'Operator account does not exist.' };
  }

  delete users[clean];

  // Remove from all other users' friends lists and inbox
  Object.keys(users).forEach(u => {
    if (users[u].friends) {
      users[u].friends = users[u].friends!.filter(f => f.toLowerCase() !== clean);
    }
    if (users[u].inbox) {
      users[u].inbox = users[u].inbox!.filter(i => i.from.toLowerCase() !== clean);
    }
  });
  saveLocalUsersRaw(users);

  // Remove from squads
  const squads = getLocalSquadsRaw();
  Object.keys(squads).forEach(sqId => {
    const squad = squads[sqId];
    if (squad.leader.toLowerCase() === clean) {
      delete squads[sqId];
    } else {
      squad.members = squad.members.filter(m => m.toLowerCase() !== clean);
      squads[sqId] = squad;
    }
  });
  saveLocalSquadsRaw(squads);

  // Log to Superadmin Audit Log
  logSuperadminAction(
    'OPERATOR_USER_DELETED',
    usernameToDelete,
    `Operator account '${usernameToDelete}' was permanently removed from user database.`,
    'user_management'
  );

  return { success: true, message: `Operator "${usernameToDelete}" deleted successfully.` };
};

