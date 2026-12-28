import { appStorage } from './appStorage';
// --- SUPERADMIN ACTIVITY & AUDIT LOG UTILITY ---

export interface ActivityLogEntry {
  id: string;
  timestamp: string;
  formattedTime: string;
  action: string;
  target: string;
  details: string;
  performer: string;
  category: 'user_management' | 'poi_management' | 'database_edit' | 'map_management' | 'system';
}

const STORAGE_KEY = 'INTACTICS_SUPERADMIN_ACTIVITY_LOG';

export const getActivityLogs = (): ActivityLogEntry[] => {
  try {
    const raw = appStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : getInitialLogs();
  } catch (e) {
    console.error('Failed to load activity logs', e);
    return getInitialLogs();
  }
};

export const logSuperadminAction = (
  action: string,
  target: string,
  details: string = '',
  category: ActivityLogEntry['category'] = 'system',
  performer: string = 'superadminfortac'
): ActivityLogEntry => {
  const now = new Date();
  const newEntry: ActivityLogEntry = {
    id: `log-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    timestamp: now.toISOString(),
    formattedTime: now.toLocaleString('en-US', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    }),
    action,
    target,
    details,
    performer,
    category
  };

  const current = getActivityLogs();
  const updated = [newEntry, ...current].slice(0, 200); // Keep last 200 logs
  try {
    appStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error('Failed to save activity log', e);
  }

  return newEntry;
};

export const clearActivityLogs = () => {
  try {
    appStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.error('Failed to clear activity logs', e);
  }
};

const getInitialLogs = (): ActivityLogEntry[] => {
  const now = new Date();
  return [
    {
      id: 'log-init-1',
      timestamp: now.toISOString(),
      formattedTime: now.toLocaleString('en-US'),
      action: 'SYSTEM_INITIALIZATION',
      target: 'Tactical Database',
      details: 'Superadmin audit logging system initialized successfully.',
      performer: 'SYSTEM',
      category: 'system'
    }
  ];
};
