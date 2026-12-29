import { autoAdjustSlots, getArmorSlots, getUsedSlots } from '../components/UnifiedLoadoutEditor';

/** Tasks in the team, in the order in which a squad fills them. */
export const LOADOUT_ROLES = {
  point: { de: 'Vorne', en: 'Point', descDe: 'Geht zuerst hinein und prüft Türen.', descEn: 'Goes in first and checks doors.' },
  breach: { de: 'Türöffner', en: 'Breacher', descDe: 'Öffnet Türen und wirft Granaten.', descEn: 'Opens doors and throws grenades.' },
  arrest: { de: 'Festnahme', en: 'Arrest', descDe: 'Überwältigt ohne tödliche Waffen.', descEn: 'Subdues without lethal weapons.' },
  rear: { de: 'Rückendeckung', en: 'Rear guard', descDe: 'Sichert hinten und verkeilt Türen.', descEn: 'Covers the rear and wedges doors.' },
  support: { de: 'Unterstützung', en: 'Support', descDe: 'Viel Munition, hält lange Gänge.', descEn: 'Lots of ammunition, holds long corridors.' },
} as const;
export type LoadoutRole = keyof typeof LOADOUT_ROLES;
export const ROLE_ORDER = Object.keys(LOADOUT_ROLES) as LoadoutRole[];

interface MissionNeeds {
  /** Long lines of sight need a rifle, narrow rooms a submachine gun. */
  range: 'long' | 'short';
  /** Suspects wear body armor: armor-piercing rounds and a heavy vest. */
  armored: boolean;
  face?: 'nvg' | 'gasmask';
  /** Doors are rigged or locked. */
  traps?: boolean;
  locks?: boolean;
  grenade?: 'util_flash' | 'util_9bang' | 'util_cs';
  de: string;
  en: string;
}

const MISSIONS: Record<string, MissionNeeds> = {
  ron_gas: { range: 'short', armored: false, de: 'Kurze Wege, Personal und Kunden im Laden. Deshalb MPs und Hohlspitzmunition.', en: 'Short distances with staff and customers inside, so submachine guns and hollow points.' },
  ron_23mb: { range: 'short', armored: false, de: 'Enge Wohnungen. Im Innenhof kann von oben geschossen werden, der Schild hilft.', en: 'Narrow apartments. The atrium can be shot at from above, so the shield helps.' },
  ron_twisted: { range: 'short', armored: false, face: 'nvg', de: 'Zwei Häuser und ein sehr dunkler Tunnel, deshalb Nachtsicht.', en: 'Two houses and a very dark tunnel, so night vision.' },
  ron_spider: { range: 'short', armored: false, de: 'Kleine Büros mit einigen Wachleuten, teils getarnt. Blendgranaten vor jedem Raum.', en: 'Small offices with a few guards, some disguised. Flash every room.' },
  ron_lethal: { range: 'long', armored: true, traps: true, grenade: 'util_cs', de: 'Fast jede Tür kann vermint sein, erst mit der Spiegelwaffe prüfen. CS-Gas wirkt trotz der Masken.', en: 'Nearly every door can be rigged, check with the mirror gun first. CS gas works despite their masks.' },
  ron_ides: { range: 'long', armored: true, traps: true, de: 'Gegner mit Westen und Maschinengewehren, einige Türen vermint. Panzerbrechende Munition, kein CS-Gas.', en: 'Suspects with vests and machine guns, some doors rigged. Armor-piercing rounds, no CS gas.' },
  ron_sinuous: { range: 'long', armored: true, locks: true, de: 'Schwer bewaffneter Sicherheitsdienst und verschlossene Räume.', en: 'Heavily armed security and locked rooms.' },
  ron_ends: { range: 'short', armored: false, de: 'Drei enge Etagen, mehrere dunkle Räume. Kurze Waffen sind im Vorteil.', en: 'Three tight floors and several dark rooms. Short weapons work best.' },
  ron_greased: { range: 'long', armored: true, de: 'Lange Sichtlinien in der Sortierhalle und viele Bewaffnete.', en: 'Long lines of sight in the sorting hall and many gunmen.' },
  ron_valley: { range: 'long', armored: true, locks: true, de: 'Bewaffneter Sicherheitsdienst auf einem großen Anwesen, dazu Partygäste.', en: 'Armed security in a large mansion, with party guests around.' },
  ron_elephant: { range: 'long', armored: true, grenade: 'util_9bang', de: 'Vier Täter mit Westen und Sturmgewehren, lange Flure. Tempo zählt wegen der Bomben.', en: 'Four attackers with vests and automatic rifles, long corridors. Speed matters because of the bombs.' },
  ron_rust: { range: 'long', armored: false, face: 'nvg', de: 'Offenes Gelände, danach dunkle Tunnel.', en: 'Open ground, then dark tunnels.' },
  ron_sins: { range: 'long', armored: true, locks: true, de: 'Ausgebildete Agenten mit Schutzausrüstung auf einer Hoteletage.', en: 'Trained agents with tactical gear on a hotel floor.' },
  ron_neon: { range: 'long', armored: true, grenade: 'util_9bang', de: 'Einige Täter tragen vielleicht Sprengwesten. Gewehre halten sie auf Abstand.', en: 'Some attackers may wear explosive vests. Rifles keep them at a distance.' },
  ron_buy: { range: 'short', armored: false, locks: true, de: 'Werkstatt, Büros und Wohnräume dicht beieinander.', en: 'Garage, offices and living quarters close together.' },
  ron_carriers: { range: 'long', armored: false, de: 'Vier Gebäude mit offenen Höfen dazwischen.', en: 'Four buildings with open yards in between.' },
  ron_relapse: { range: 'long', armored: true, de: 'Sehr große Karte mit vielen Türen. Türkeile und Rückendeckung sind wichtig.', en: 'Very large map with many doors. Wedges and a rear guard matter.' },
  ron_hide: { range: 'long', armored: true, face: 'nvg', de: 'Nachts im Hafen, viele gut ausgerüstete Schmuggler zwischen Containern.', en: 'A port at night with many well equipped smugglers between containers.' },
  ron_dorms: { range: 'short', armored: false, de: 'Viele Schutzsuchende im Gebäude. Nichttödliche Mittel zuerst.', en: 'Many people seeking shelter inside. Less-lethal tools first.' },
  ron_narcos: { range: 'long', armored: true, de: 'Acht bis zehn Angreifer mit Westen und Automatikwaffen in offenen Gärten.', en: 'Eight to ten attackers with vests and automatic weapons in open backyards.' },
  ron_lawmaker: { range: 'long', armored: true, locks: true, de: 'Großes Haus mit drei Etagen und Geiseln.', en: 'Large house with three floors and hostages.' },
  ron_mirage: { range: 'short', armored: true, locks: true, de: 'Enge Decks und ausgebildete Leibwächter.', en: 'Narrow decks and trained bodyguards.' },
  ron_leviathan: { range: 'long', armored: true, traps: true, de: 'Gegner mit Gewehren und Sprengstoff, dazu offene Plattformen.', en: 'Suspects with rifles and explosives, plus open platforms.' },
  ron_triad: { range: 'long', armored: true, face: 'gasmask', de: 'Eine Chemiewaffe ist vor Ort, deshalb Gasmaske. Söldner mit guter Ausrüstung.', en: 'A chemical weapon is on site, so gas masks. Well equipped mercenaries.' },
  ron_hunger: { range: 'short', armored: false, de: 'Kleines Restaurant voller Gäste zwischen zwei Gangs.', en: 'Small restaurant full of guests between two gangs.' },
  ron_stolen_valor: { range: 'short', armored: false, locks: true, de: 'Enge Wohnungen und ein Keller.', en: 'Narrow apartments and a basement.' },
  ron_no_good: { range: 'long', armored: true, face: 'gasmask', de: 'Täter sehen aus wie Gäste oder Polizisten, also nichttödliche Mittel bereithalten. Chemische Fracht vor Ort.', en: 'Attackers look like guests or officers, so keep less-lethal tools ready. Chemical cargo on site.' },
  ron_all_gods: { range: 'long', armored: true, face: 'gasmask', de: 'Söldner, Bomben und möglicherweise Giftgas.', en: 'Mercenaries, bombs and possibly poison gas.' },
  ron_new_america: { range: 'long', armored: true, face: 'gasmask', traps: true, locks: true, de: 'Sprengfallen und Gasfallen an Türen, 18 bis 25 Gegner. Genug Munition mitnehmen, keine Stinger.', en: 'Explosive and gas traps on doors, 18 to 25 suspects. Bring plenty of ammunition, no stingers.' },
};
const GENERAL: MissionNeeds = { range: 'long', armored: true, de: 'Zu dieser Mission ist noch wenig bekannt. Das ist ein allgemeiner Vorschlag.', en: 'Little is known about this mission yet. This is a general suggestion.' };

export const getMissionNeeds = (mapId: string): MissionNeeds => MISSIONS[mapId] || GENERAL;

/** Suggested equipment of one role on one map. All slots of the vest are used. */
export function buildRoleLoadout(mapId: string, role: LoadoutRole, preferredSkins?: Record<string, string>) {
  const needs = getMissionNeeds(mapId);
  const armor = needs.armored && role !== 'arrest' ? 'heavy' : 'light';
  const rounds = needs.armored ? 'AP' : 'JHP';
  const grenade = needs.grenade || 'util_flash';
  const face = needs.grenade === 'util_cs' ? 'gasmask' : needs.face;
  const gun = {
    point: needs.range === 'long' ? 'w_m4a1' : 'w_mp5a3',
    breach: needs.range === 'long' ? 'w_mk18' : 'm1014',
    arrest: 'w_beanbag',
    rear: needs.range === 'long' ? 'sr16' : 'w_ump45',
    support: needs.range === 'long' ? 'mk17' : 'w_mpx',
  }[role];
  const longTactical = {
    point: needs.traps ? 'util_mirror' : mapId === 'ron_23mb' ? 'util_shield' : 'util_mirror',
    breach: 'util_ram',
    arrest: needs.traps ? 'util_mirror' : 'util_pepperball',
    rear: 'util_mirror',
    support: grenade === 'util_cs' ? 'util_launcher_gas' : 'util_launcher_flash',
  }[role];
  const isShotgun = gun === 'm1014' || gun === 'w_beanbag';

  const loadout: any = {
    primary: gun,
    primaryAttachments: { Optics: 'opt_holo', Muzzle: null, Underbarrel: isShotgun ? null : 'ub_vert', Overbarrel: ['ob_flash'] },
    primaryMagsAP: 0,
    primaryMagsJHP: 0,
    secondary: 'w_g19',
    secondaryMagsAP: 0,
    secondaryMagsJHP: 0,
    armor,
    headwear: ['helmet_opcr_fast_le_high_cut_helmet', ...(face ? [face] : [])],
    longTactical,
    throwables: { util_flash: 0, util_cs: 0, util_stinger: 0, util_9bang: 0 },
    devices: { util_c2: 0, util_taser: 0, util_lockpick: 0, util_spray: 0, util_wedge: 0 },
    preferredSkins: { ...(preferredSkins || {}) },
  };
  // The beanbag gun only knows one kind of round.
  loadout[`primaryMags${role === 'arrest' ? 'JHP' : rounds}`] = 4;
  loadout[`secondaryMags${rounds}`] = 1;
  if (role === 'point') loadout.throwables[grenade] = 2;
  if (role === 'breach') { loadout.throwables[grenade] = 2; loadout.devices.util_c2 = needs.traps ? 1 : 2; }
  if (role === 'arrest') { loadout.devices.util_taser = 1; loadout.devices.util_spray = 1; loadout.throwables.util_flash = 2; }
  if (role === 'rear') { loadout.devices.util_wedge = 3; loadout.throwables[grenade] = 1; }
  if (role === 'support') loadout.throwables[grenade] = 1;
  if ((needs.locks || needs.traps) && (role === 'point' || role === 'rear')) loadout.devices.util_lockpick = 1;

  const slots = getArmorSlots(armor);
  const fill: (() => void)[] = [
    () => { loadout[`primaryMags${role === 'arrest' ? 'JHP' : rounds}`]++; },
    () => { if (role === 'support') loadout[`primaryMags${rounds}`]++; else loadout.throwables[role === 'arrest' ? 'util_flash' : grenade]++; },
    () => { loadout[`secondaryMags${rounds}`]++; },
  ];
  for (let i = 0; getUsedSlots(loadout) < slots; i++) fill[i % fill.length]();
  return autoAdjustSlots(loadout, slots);
}
