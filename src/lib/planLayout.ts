import { presentOf, TEAMS, type Markers } from './plan';
import { correctMarkers } from './markerPositions';
import { RON_PLANS } from '../data/Maps/ron_plans.js';

type Fit = [number, number, number, number];
type PlanKey = 'a' | 'b' | 'blue1' | 'blue2';
interface FloorPlans {
  a: { url: string; fit: Fit | null };
  b: { url: string; fit: Fit | null };
  blue1: { url: string; fit: Fit | null };
  blue2?: { url: string; fit: Fit | null };
  missing?: boolean;
  noOriginal?: boolean;
}

/** Floors that carry this number already follow the order A/B = game, Blue1/Blue2 = readyormaps and blueprint. */
const PLAN_SET = 2;
const KEYS: Record<string, PlanKey> = { 'Plan A': 'a', 'Plan B': 'b', 'Plan Blue1': 'blue1', 'Plan Blue2': 'blue2' };
const FROM_THE_SOURCES = /readyormaps\.com|wiki\.gg|static\.wikia\.nocookie\.net|images\.steamusercontent\.com/;

const plansOf = (mapId: string): Record<string, FloorPlans> | undefined => (RON_PLANS as any)[mapId];

/** Built-in pictures move to their new place, pictures the Superadmin uploaded stay where they are. */
const pick = (current: string | undefined, next: string | undefined) =>
  current && !FROM_THE_SOURCES.test(current) ? current : next;

/** Puts the plans of a Ready or Not map in order. Also used for maps that were saved before the plans moved. */
export function arrangePlans<T extends Record<string, any>>(saved: T): T {
  const map = correctMarkers(saved);
  const plans = map?.id && plansOf(map.id);
  if (!plans || !Array.isArray(map.blueprints)) return map;
  if (map.blueprints.every((floor: any) => floor?.planSet === PLAN_SET || !plans[floor?.name])) return map;

  const blueprints = map.blueprints.map((floor: any) => {
    const plan = plans[floor?.name];
    if (!plan || floor.planSet === PLAN_SET) return floor;
    const blue2 = pick(floor.planUrls?.['Plan Blue2'], plan.blue2?.url);
    const planUrls = { ...(floor.planUrls || {}), 'Plan Blue1': pick(floor.planUrls?.['Plan Blue1'], plan.blue1.url) };
    if (blue2) planUrls['Plan Blue2'] = blue2;
    else delete planUrls['Plan Blue2'];
    return {
      ...floor,
      url: pick(floor.url, plan.a.url),
      planAUrl: pick(floor.planAUrl, plan.a.url),
      planBUrl: pick(floor.planBUrl, plan.b.url),
      planUrls,
      planSet: PLAN_SET,
    };
  });
  const arranged: Record<string, any> = { ...map, blueprints };
  for (const field of ['planAImage', 'planBImage', 'blue1Image', 'blue2Image']) {
    if (typeof arranged[field] === 'string') arranged[field] = pick(arranged[field], '');
  }
  return arranged as T;
}

export interface PlanView {
  /** False when the objects have no known position in this picture. */
  hasPositions: boolean;
  /** Stored position to position in the picture shown. */
  toPlan: (x: number, y: number) => { x: number; y: number };
  /** Position in the picture shown to stored position. */
  toStored: (x: number, y: number) => { x: number; y: number };
  note: 'missing' | 'noOriginal' | null;
  /** Name under which positions and drawings of this plan are kept. Blue1 and Blue2 share those of Blue1. */
  positionKey: string;
  /** Shared Blue position to the picture shown and back. Blue2 shows the same building in a smaller scale. */
  fromShared: (x: number, y: number) => Point;
  toShared: (x: number, y: number) => Point;
  /** From the time when Blue2 kept positions of its own. */
  oldBlue2ToShared: (x: number, y: number) => Point;
  /**
   * Plan A and Plan B carry the position of an object for all plans. The Blue plans often show more of the area, so
   * an object moved there is moved there only and otherwise keeps following Plan A.
   */
  isSeparate: boolean;
}

interface Point { x: number; y: number }

const BLUE1 = 'Plan Blue1';
const BLUE2 = 'Plan Blue2';
const round = (value: number) => Math.round(value * 100) / 100;
const inside = ({ x, y }: Point) => ({ x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) });
const same = (x: number, y: number) => ({ x, y });
const apply = ([sx, tx, sy, ty]: Fit) => (x: number, y: number) => ({ x: round(x * sx + tx), y: round(y * sy + ty) });
const invert = ([sx, tx, sy, ty]: Fit): Fit => [1 / sx, -tx / sx, 1 / sy, -ty / sy];
/** First a, then b. */
const chain = (a: Fit, b: Fit): Fit => [a[0] * b[0], a[1] * b[0] + b[1], a[2] * b[2], a[3] * b[2] + b[3]];

/** How the picture of Blue2 lies compared to Blue1. Null: it shows something else, so nothing can be shared. */
function getBlueFit(map: any, floor: any): Fit | null {
  const plan = map?.id ? plansOf(map.id)?.[floor?.name] : undefined;
  const shown = floor?.planUrls?.[BLUE2];
  if (!plan?.blue2 || shown !== plan.blue2.url || !plan.blue1.fit) return [1, 0, 1, 0];
  return plan.blue2.fit && chain(invert(plan.blue1.fit), plan.blue2.fit);
}

/** Where an object stands on the plan shown, or null when it has no place there. */
export function getShownPosition(item: any, view: PlanView): Point | null {
  if (view.isSeparate || !view.hasPositions) {
    const old = view.positionKey === BLUE1 && item?.planPos?.[BLUE2];
    const own = item?.planPos?.[view.positionKey] || (old && view.oldBlue2ToShared(old.x, old.y));
    if (own) return inside(view.fromShared(own.x, own.y));
  }
  if (item?.x === undefined || item?.y === undefined || !Number.isFinite(Number(item.x))) return null;
  return view.hasPositions ? inside(view.toPlan(Number(item?.x), Number(item?.y))) : null;
}

/** What to store when an object is put at a position of the plan shown. */
export function placeOnPlan(item: any, view: PlanView, x: number, y: number) {
  if (!view.isSeparate && view.hasPositions) return view.toStored(x, y);
  return { planPos: { ...forgetPosition(item, view), [view.positionKey]: view.toShared(x, y) } };
}

/** planPos of an object without the position on the plan shown. */
export function forgetPosition(item: any, view: PlanView): Record<string, Point> {
  const planPos = { ...(item?.planPos || {}) };
  delete planPos[view.positionKey];
  if (view.positionKey === BLUE1) delete planPos[BLUE2];
  return planPos;
}

/** Name under which the drawings of a plan are kept. */
export const getPlanKey = (map: any, floor: any, planName: string) =>
  planName === BLUE2 && getBlueFit(map, floor) ? BLUE1 : planName;

export function getPlanView(map: any, floor: any, planName: string, shownUrl: string): PlanView {
  const plan = map?.id ? plansOf(map.id)?.[floor?.name] : undefined;
  const key = KEYS[planName];
  const isBlue = key === 'blue1' || key === 'blue2';
  const blue2Fit = getBlueFit(map, floor);
  const blueFit = key === 'blue2' ? blue2Fit : ([1, 0, 1, 0] as Fit);
  const base = {
    positionKey: getPlanKey(map, floor, planName),
    isSeparate: key !== 'a' && key !== 'b',
    fromShared: blueFit ? apply(blueFit) : same,
    toShared: blueFit ? apply(invert(blueFit)) : same,
    oldBlue2ToShared: blue2Fit ? apply(invert(blue2Fit)) : same,
  };
  // The shown picture decides, because Blue2 falls back to Blue1 on floors without a blueprint.
  const entry = plan && [key && plan[key], plan.blue1].find((candidate) => candidate && candidate.url === shownUrl);
  if (!plan || !entry) return { ...base, hasPositions: true, toPlan: same, toStored: same, note: null };

  const note = isBlue ? null : plan.noOriginal ? 'noOriginal' : plan.missing ? 'missing' : null;
  if (!entry.fit) return { ...base, hasPositions: false, toPlan: same, toStored: same, note };
  // Stored positions may lie outside of 0 to 100: Plan A can show a place that other plans do not reach.
  return { ...base, hasPositions: true, toPlan: apply(entry.fit), toStored: apply(invert(entry.fit)), note };
}

/** Blue1 and Blue2 were drawn on separately before. Puts drawings and object positions of Blue2 to those of Blue1. */
export function joinBluePlans(map: any, drawings: Markers): Markers;
export function joinBluePlans(map: any, drawings: Markers | null | undefined): Markers | null | undefined;
export function joinBluePlans(map: any, drawings: Markers | null | undefined) {
  if (!drawings || !Object.keys(drawings).some((key) => key.startsWith(`${BLUE2}_`))) return drawings;
  const joined: Markers = {};
  const later: [string, any, Fit][] = [];
  for (const [key, floorData] of Object.entries(drawings)) {
    const index = key.startsWith(`${BLUE2}_`) ? key.slice(BLUE2.length + 1) : null;
    const fit = index === null ? null : getBlueFit(map, map?.blueprints?.[Number(index)]);
    if (fit) later.push([`${BLUE1}_${index}`, floorData, invert(fit)]);
    else joined[key] = floorData;
  }
  for (const [key, floorData, fit] of later) {
    const there = joined[key];
    joined[key] = Object.fromEntries(TEAMS.map((team) => {
      const moved = presentOf(floorData, team).map((point) => ({ ...point, ...apply(fit)(point.x, point.y) }));
      return [team, { past: [], present: [...presentOf(there, team), ...moved], future: [] }];
    }));
  }
  return joined;
}

/** Own drawings belong to the picture they were made on, so they move along with it. Runs once per map. */
export function moveOldDrawings(map: any, drawings: Record<string, any>): Record<string, any> {
  const plans = map?.id && plansOf(map.id);
  if (!plans || !drawings || !Object.keys(drawings).length) return drawings;
  const isGas = map.id === 'ron_gas';
  const moved: Record<string, any> = {};
  for (const [key, floorData] of Object.entries(drawings)) {
    const match = key.match(/^(Plan A|Plan B|Plan Blue1|Plan Blue2)_(\d+)$/);
    const target = !match
      ? key
      : `${{ 'Plan A': isGas ? 'Plan A' : 'Plan Blue1', 'Plan B': isGas ? 'Plan Blue1' : 'Plan B', 'Plan Blue1': 'Plan Blue2', 'Plan Blue2': isGas ? 'Plan Blue2' : 'Plan Blue1' }[match[1]]}_${match[2]}`;
    const there = moved[target];
    if (!there) moved[target] = floorData;
    else {
      for (const team of TEAMS) {
        const both = [...(there[team]?.present || []), ...((floorData as any)?.[team]?.present || [])];
        moved[target] = { ...moved[target], [team]: { past: [], present: both, future: [] } };
      }
    }
  }
  return moved;
}
