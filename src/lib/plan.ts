/**
 * Route markers of one map as the planner keeps them:
 * { "Plan A_0": { blue: { past, present, future }, red: { ... } } }
 */
export type Markers = Record<string, any>;

const TEAMS = ['blue', 'red'] as const;

const presentOf = (floor: any, team: 'blue' | 'red'): any[] => {
  // Older plans kept one team only.
  if (Array.isArray(floor?.present)) return team === 'blue' ? floor.present : [];
  return floor?.[team]?.present || [];
};

/** The plan without its undo history and without empty floors. This is what gets saved and sent. */
export function compactPlan(markers: Markers | null | undefined): Markers {
  const plan: Markers = {};
  for (const [key, floor] of Object.entries(markers || {})) {
    const [blue, red] = TEAMS.map(team => presentOf(floor, team).map(({ id, x, y, type }) => ({ id, x, y, type })));
    if (blue.length || red.length) {
      plan[key] = { blue: { past: [], present: blue, future: [] }, red: { past: [], present: red, future: [] } };
    }
  }
  return plan;
}

export const isEmptyPlan = (markers: Markers | null | undefined) => Object.keys(compactPlan(markers)).length === 0;

const sorted = (plan: Markers) => JSON.stringify(Object.entries(plan).sort(([a], [b]) => (a < b ? -1 : 1)));
export const isSamePlan = (a: Markers | null | undefined, b: Markers | null | undefined) => sorted(compactPlan(a)) === sorted(compactPlan(b));

/** Short text form for a link: only what is drawn, as [type, x, y]. */
export function encodePlan(markers: Markers): string {
  const short = Object.entries(compactPlan(markers)).map(([key, floor]) => [key, ...TEAMS.map(team => presentOf(floor, team).map(m => [m.type, m.x, m.y]))]);
  const bytes = new TextEncoder().encode(JSON.stringify(short));
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

const isPoint = (m: any) => Array.isArray(m) && typeof m[0] === 'string' && m[0].length <= 30 && Number.isFinite(m[1]) && Number.isFinite(m[2]);

export function decodePlan(text: string): Markers | null {
  try {
    const bytes = Uint8Array.from(atob(text.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
    const plan: Markers = {};
    for (const [key, blue, red] of JSON.parse(new TextDecoder().decode(bytes))) {
      const toTeam = (points: any[]) => ({ past: [], present: points.filter(isPoint).map(([type, x, y], i) => ({ id: `shared_${i}`, type, x, y })), future: [] });
      plan[String(key)] = { blue: toTeam(blue), red: toTeam(red) };
    }
    return isEmptyPlan(plan) ? null : plan;
  } catch {
    return null;
  }
}
