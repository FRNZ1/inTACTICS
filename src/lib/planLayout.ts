import { TEAMS } from './plan';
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
export function arrangePlans<T extends Record<string, any>>(map: T): T {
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
  /** Name under which positions made for this picture only are kept in planPos of an object. */
  positionKey: string;
  /**
   * Plan A and Plan B carry the position of an object for all plans. Other plans often show more of the area, so an
   * object moved there is moved there only and otherwise keeps following Plan A.
   */
  isSeparate: boolean;
}

/** Where an object stands on the plan shown, or null when it has no place there. */
export function getShownPosition(item: any, view: PlanView): { x: number; y: number } | null {
  const own = item?.planPos?.[view.positionKey];
  if (own && (view.isSeparate || !view.hasPositions)) return { x: own.x, y: own.y };
  return view.hasPositions ? view.toPlan(Number(item?.x), Number(item?.y)) : null;
}

/** What to store when an object is put at a position of the plan shown. */
export function placeOnPlan(item: any, view: PlanView, x: number, y: number) {
  if (!view.isSeparate && view.hasPositions) return view.toStored(x, y);
  return { planPos: { ...(item?.planPos || {}), [view.positionKey]: { x, y } } };
}

const clamp = (value: number) => Math.max(2, Math.min(98, value));
const same = (x: number, y: number) => ({ x, y });

export function getPlanView(map: any, floor: any, planName: string, shownUrl: string): PlanView {
  const plan = map?.id ? plansOf(map.id)?.[floor?.name] : undefined;
  const key = KEYS[planName];
  const isBlue = key === 'blue1' || key === 'blue2';
  // Without a picture of its own, Blue2 shows Blue1 and shares its positions.
  const blue1Url = plan?.blue1.url || floor?.planUrls?.['Plan Blue1'];
  const positionKey = key === 'blue2' && blue1Url && shownUrl === (floor?.planUrls?.['Plan Blue1'] || blue1Url) ? 'Plan Blue1' : planName;
  const base = { positionKey, isSeparate: key !== 'a' && key !== 'b' };
  // The shown picture decides, because Blue2 falls back to Blue1 on floors without a blueprint.
  const entry = plan && [key && plan[key], plan.blue1].find((candidate) => candidate && candidate.url === shownUrl);
  if (!plan || !entry) return { ...base, hasPositions: true, toPlan: same, toStored: same, note: null };

  const note = isBlue ? null : plan.noOriginal ? 'noOriginal' : plan.missing ? 'missing' : null;
  if (!entry.fit) return { ...base, hasPositions: false, toPlan: same, toStored: same, note };
  const [sx, tx, sy, ty] = entry.fit;
  const round = (value: number) => Math.round(clamp(value) * 100) / 100;
  return {
    ...base,
    hasPositions: true,
    toPlan: (x, y) => ({ x: round(x * sx + tx), y: round(y * sy + ty) }),
    toStored: (x, y) => ({ x: round((x - tx) / sx), y: round((y - ty) / sy) }),
    note,
  };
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
