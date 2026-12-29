import { onPersonalChange } from './personalData';
import { appStorage } from './appStorage';
import React, { createContext, useContext, useState, useEffect } from 'react';
import { RON_OBJECTIVE_TRANSLATIONS } from '../data/Maps/ron_intel.js';

export type Language = 'en' | 'de';

export interface Translations {
  [key: string]: {
    en: string;
    de: string;
  };
}

export const TRANSLATIONS: Translations = {
  // Navigation & General
  nav_home: { en: 'Home', de: 'Start' },
  nav_ron: { en: 'RoN', de: 'RoN' },
  nav_pubg: { en: 'PUBG', de: 'PUBG' },
  nav_dossier: { en: 'Dossier', de: 'Dossier' },
  nav_settings: { en: 'Settings', de: 'Einstellungen' },
  status_ready: { en: 'READY', de: 'DIENSTBEREIT' },
  status_secure: { en: 'SECURE', de: 'GESICHERT' },
  status_active: { en: 'ACTIVE', de: 'AKTIV' },

  // Home Hub
  hub_subtitle: { en: 'TACTICAL NETWORK // GLOBAL INTEL', de: 'TACTICAL NETWORK // GLOBAL INTEL' },
  hub_title: { en: 'Central Tactical Hub', de: 'Zentraler Taktik-Hub' },
  hub_desc: { en: 'Real-time mission planning, blueprints & armory recon for SWAT & Battlegrounds operators.', de: 'Echte taktische Aufklärung & Einsatzplanung für SWAT & Battlegrounds Operatoren.' },
  hub_search_placeholder: { en: 'Search entire database (maps, weapons, intel)...', de: 'Gesamte Datenbank durchsuchen (Maps, Waffen, Intel)...' },
  hub_apply_duty: { en: 'Service Application // Login / Register', de: 'Dienstbeantragung // Login / Registrieren' },
  hub_live_intel: { en: 'Live Intel Feed', de: 'Live Intel Feed' },
  hub_latest_news: { en: 'Latest Field Reports', de: 'Neueste Einsatzberichte' },
  hub_map_performance: { en: 'Map Deployment & Completion', de: 'Einsatz-Statistiken & Abschluss' },
  hub_no_results: { en: 'No matching records found', de: 'Keine passenden Einträge gefunden' },
  hub_mission_control: { en: 'SPECIAL UNITS MISSION CONTROL', de: 'EINSATZLEITSTELLE SPEZIALEINHEIT' },
  hub_mission_control_sub: { en: 'Tactical Control Hub // Operator', de: 'Einsatzleitstelle // Operator' },
  hub_connection_active: { en: 'CONNECTION ACTIVE', de: 'VERBINDUNG AKTIV' },
  hub_squad_status: { en: 'Squad Team Status', de: 'Squad-Teamstatus' },
  hub_hq: { en: 'HEADQUARTERS', de: 'ZENTRALE' },
  hub_tactical_unit: { en: 'Tactical Fireteam', de: 'Einsatzgruppe' },
  hub_operators_count: { en: 'operators', de: 'Operatoren' },
  hub_hide: { en: 'Hide ▲', de: 'Ausblenden ▲' },
  hub_members: { en: 'Members ▼', de: 'Mitglieder ▼' },
  hub_squad_composition: { en: 'Operator Roster:', de: 'Operator-Zusammensetzung:' },
  hub_current_squad_goal: { en: 'Current Squad Objective', de: 'Aktuelles Gruppenziel' },
  hub_go_to_briefing: { en: 'GO TO BRIEFING', de: 'ZUM BRIEFING' },
  hub_no_mission_set: { en: 'No mission assigned.', de: 'Keine Mission festgelegt.' },
  hub_no_squad_yet: { en: 'You are not currently assigned to an active fireteam.', de: 'Du bist derzeit Mitglied in keiner aktiven Einsatzgruppe.' },
  hub_join_create_squad: { en: 'Join / Create Squad', de: 'Squad beitreten / gründen' },
  hub_manage_squads: { en: 'Manage Squads', de: 'Squads verwalten' },
  hub_inbox_title: { en: 'Inbox & Dispatch', de: 'Postfach & Mails' },
  hub_inbox_new: { en: 'new', de: 'neu' },
  hub_inbox_empty: { en: 'No pending tactical messages or dispatch notifications.', de: 'Keine ausstehenden Nachrichten oder Meldungen vorhanden.' },
  hub_decline: { en: 'Decline', de: 'Ablehnen' },
  hub_accept: { en: 'Accept', de: 'Annehmen' },
  hub_open_inbox: { en: 'Open Inbox', de: 'Postfach öffnen' },
  hub_stats_title: { en: 'Stats & Classification', de: 'Stats & Einstufung' },
  hub_file: { en: 'DOSSIER', de: 'AKTE' },
  hub_successful: { en: 'Successful', de: 'Erfolgreich' },
  hub_avg_rank: { en: 'Avg. Rank', de: 'Ø Rang' },
  hub_completed_missions: { en: 'Completed Missions', de: 'Erledigte Missionen' },
  hub_no_missions_yet: { en: 'No deployments logged yet.', de: 'Noch keine Einsätze abgeschlossen.' },
  hub_pubg_recon_status: { en: 'PUBG Recon Status', de: 'PUBG Aufklärungs-Status' },
  hub_service_weapon: { en: 'Duty Weapon:', de: 'Dienstwaffe:' },
  hub_vehicle: { en: 'Vehicle:', de: 'Fahrzeug:' },
  hub_home_region: { en: 'Primary Sector:', de: 'Heimatgebiet:' },
  hub_survival_rank: { en: 'Survival Rank:', de: 'Überlebens-Rang:' },
  hub_extractions: { en: 'Extractions:', de: 'Evakuierungen:' },
  hub_view_all_stats: { en: 'View All Statistics', de: 'Alle Statistiken ansehen' },

  // RoN
  ron_search_placeholder: { en: 'Search Ready or Not (maps, weapons, tools)...', de: 'Ready or Not (Maps, Waffen, Tools) durchsuchen...' },
  ron_mobile_search_maps: { en: 'Search Operations...', de: 'Operations durchsuchen...' },
  ron_mobile_search_loadout: { en: 'Search Weapons & Tools...', de: 'Waffen & Tools durchsuchen...' },
  ron_subtab_operations: { en: 'Operations', de: 'Operations' },
  ron_subtab_loadout: { en: 'Loadout', de: 'Loadout' },
  ron_back_to_selection: { en: 'Back to Selection', de: 'Zurück zur Auswahl' },
  ron_back_to_overview: { en: 'Back to Overview', de: 'Zurück zur Übersicht' },
  ron_overview: { en: 'Overview', de: 'Übersicht' },
  ron_secrets: { en: 'Secrets & Key Locations', de: 'Secrets & Schlüsselorte' },
  ron_blueprint: { en: 'Mission Blueprint', de: 'Einsatz-Bauplan' },
  ron_floorplans: { en: 'Floor Plans', de: 'Etagen-Pläne' },
  ron_recommended_loadout: { en: 'Recommended Loadout', de: 'Empfohlenes Loadout' },
  ron_apply_loadout: { en: 'Apply Loadout', de: 'Loadout übernehmen' },
  ron_edit_map: { en: 'Edit Map', de: 'Karte bearbeiten' },
  ron_delete_map: { en: 'Delete Map', de: 'Karte löschen' },
  ron_tap_for_details: { en: 'Tap for Details & Intel', de: 'Tippe für Details & Intel' },
  ron_screenshots: { en: 'SCREENSHOTS', de: 'SCREENSHOTS' },
  ron_completed: { en: 'Completed', de: 'Abgeschlossen' },
  ron_armory_assault: { en: 'Assault Rifles', de: 'Sturmgewehre' },
  ron_armory_smg: { en: 'SMGs', de: 'MP' },
  ron_armory_shotgun: { en: 'Shotguns', de: 'Schrot' },
  ron_armory_pistol: { en: 'Pistols', de: 'Pistolen' },
  ron_armory_less_lethal: { en: 'Less Lethal', de: 'Less Lethal' },
  ron_sort_by: { en: 'Sort by', de: 'Sortieren nach' },
  ron_sort_name: { en: 'Name (A-Z)', de: 'Name (A-Z)' },
  ron_sort_damage: { en: 'Damage / Caliber', de: 'Schaden / Kaliber' },
  ron_sort_fire_rate: { en: 'Fire Rate (RPM)', de: 'Feuerrate (RPM)' },
  ron_sort_recoil: { en: 'Lowest Recoil', de: 'Niedrigster Rückstoß' },
  ron_log_mission: { en: 'Log Mission Outcome', de: 'Einsatz Protokollieren' },
  ron_log_mission_sub: { en: 'Record mission outcome and operational rating', de: 'Einsatzbewertung und AAR erfassen' },
  ron_rank: { en: 'Rank', de: 'Rang' },
  ron_difficulty: { en: 'Difficulty', de: 'Schwierigkeitsgrad' },
  ron_save_mission: { en: 'Save Mission Outcome', de: 'Einsatz abschließen & Speichern' },

  // PUBG
  pubg_recon_title: { en: 'Combat Zone Recon', de: 'Combat Zone Recon' },
  pubg_recon_desc: { en: 'Real tactical recon & gear for PUBG Battlegrounds', de: 'Echte taktische Aufklärung & Ausrüstung für PUBG Battlegrounds' },
  pubg_search_maps: { en: 'Search Operations Maps...', de: 'Operations-Karten durchsuchen...' },
  pubg_search_weapons: { en: 'Search Weapons...', de: 'Waffen durchsuchen...' },
  pubg_search_vehicles: { en: 'Search Vehicles...', de: 'Vehikel durchsuchen...' },
  pubg_subtab_operations: { en: 'Operations', de: 'Operations' },
  pubg_subtab_loadout: { en: 'Loadout', de: 'Loadout' },
  pubg_subtab_vehicles: { en: 'Vehicles', de: 'Vehikel' },
  pubg_filter_all_sizes: { en: 'ALL SIZES', de: 'ALLE GRÖSSEN' },
  pubg_filter_all: { en: 'ALL', de: 'ALLE' },
  pubg_filter_land: { en: 'LAND', de: 'LAND' },
  pubg_filter_water: { en: 'WATER', de: 'WASSER' },
  pubg_filter_air: { en: 'AIR', de: 'LUFT' },
  pubg_compare: { en: 'Compare', de: 'Vergleichen' },
  pubg_compare_weapons: { en: 'Compare Weapons', de: 'Waffen vergleichen' },
  pubg_tactical_advice: { en: 'Tactical Advice', de: 'Einsatzberatung' },
  pubg_tactical_handling: { en: 'Tactical Handling', de: 'Taktische Handhabung' },
  pubg_vehicle_type: { en: 'Vehicle Type', de: 'Fahrzeugtyp' },
  pubg_max_speed: { en: 'Max Speed', de: 'Höchstgeschwindigkeit' },
  pubg_capacity: { en: 'Capacity', de: 'Sitzplätze' },
  pubg_seats: { en: 'Seats', de: 'Sitze' },
  pubg_durability: { en: 'Durability', de: 'Haltbarkeit' },
  pubg_handling: { en: 'Handling', de: 'Handhabung' },
  pubg_map_availability: { en: 'Map Availability', de: 'Kartenverfügbarkeit' },
  pubg_back_to_weapons: { en: 'Back to Weapons', de: 'Zurück zur Auswahl' },
  pubg_back_to_vehicles: { en: 'Back to Vehicles', de: 'Zurück zu den Fahrzeugen' },
  pubg_specs: { en: 'Specifications', de: 'Spezifikationen' },
  pubg_ammo: { en: 'Ammunition', de: 'Munition' },
  pubg_fire_modes: { en: 'Fire Modes', de: 'Feuermodi' },
  pubg_damage: { en: 'Base Damage', de: 'Basisschaden' },
  pubg_fire_rate: { en: 'Fire Rate', de: 'Feuerrate' },
  pubg_bullet_speed: { en: 'Bullet Velocity', de: 'Geschossgeschwindigkeit' },

  // Operator Dossier & Profile
  dossier_title: { en: 'OPERATOR DOSSIER', de: 'OPERATOR DOSSIER' },
  dossier_auth_title: { en: 'AUTHENTICATION', de: 'AUTHENTIFIZIERUNG' },
  dossier_status_ready: { en: 'Status: Ready for Duty', de: 'Status: Dienstbereit' },
  dossier_tab_dossier: { en: 'Dossier', de: 'Dossier' },
  dossier_tab_squads: { en: 'Squads', de: 'Squads' },
  dossier_tab_operators: { en: 'Operators', de: 'Operatoren' },
  dossier_tab_inbox: { en: 'Inbox', de: 'Postfach' },
  dossier_tab_settings: { en: 'Settings', de: 'Einstellungen' },
  dossier_tab_admin: { en: 'Admin', de: 'Admin' },
  
  // Settings Tab
  settings_header: { en: 'SYSTEM SETTINGS', de: 'SYSTEM-EINSTELLUNGEN' },
  settings_desc: { en: 'Configure language, appearance and interface preferences.', de: 'Sprache, Erscheinungsbild und Oberflächen-Einstellungen anpassen.' },
  settings_language_title: { en: 'Display Language', de: 'Sprache / Language' },
  settings_language_desc: { en: 'Select your preferred interface language across the tactical terminal.', de: 'Wähle deine bevorzugte Sprache für die gesamte Benutzeroberfläche.' },
  settings_lang_en: { en: 'English (Default)', de: 'Englisch (Standard)' },
  settings_lang_de: { en: 'German (Deutsch)', de: 'Deutsch (German)' },
  settings_lang_active: { en: 'Active Language', de: 'Aktive Sprache' },
  settings_saved_toast: { en: 'Language set to English', de: 'Sprache auf Deutsch umgestellt' },
  settings_theme_title: { en: 'Interface Theme', de: 'Terminal-Design' },
  settings_theme_desc: { en: 'High-contrast tactical dark mode active.', de: 'Taktischer High-Contrast Dark-Mode aktiv.' },
  settings_version: { en: 'Terminal Version', de: 'Terminal-Version' },

  // Auth form
  auth_callsign: { en: 'Operator Callsign (Username)', de: 'Operator-Rufname (Nutzername)' },
  auth_password: { en: 'Access Encryption (Password)', de: 'Dienst-Verschlüsselung (Passwort)' },
  auth_btn_login: { en: 'Authenticate', de: 'Authentifizieren' },
  auth_btn_register: { en: 'Register Operator', de: 'Operator Registrieren' },
  auth_switch_to_reg: { en: 'New to territory? Request service number', de: 'Neu im Revier? Dienstnummer beantragen' },
  auth_switch_to_login: { en: 'Already registered? Report for duty', de: 'Bereits registriert? Dienstantritt' },
  auth_logout: { en: 'Sign Out / End Duty', de: 'Abmelden / Dienst beenden' },

  // Career Stats
  stats_rank: { en: 'Rank', de: 'Rang' },
  stats_missions_completed: { en: 'Completed Missions', de: 'Abgeschlossene Einsätze' },
  stats_squad: { en: 'Assigned Squad', de: 'Einsatzteam' },
  stats_preferred_weapon: { en: 'Primary Weapon Preference', de: 'Bevorzugte Primärwaffe' },
  stats_no_squad: { en: 'Independent Operator', de: 'Unabhängiger Operator' },
  stats_recent_missions: { en: 'Mission Log', de: 'Einsatz-Historie' },

  // Footer
  footer_title: { en: 'inTACTICS v5.2.0', de: 'inTACTICS v5.2.0' },
  footer_sub: { en: 'TACTICAL SYSTEM OVERVIEW', de: 'TACTICAL SYSTEM OVERVIEW' },
  footer_op_status: { en: 'OPERATIONAL STATUS: READY', de: 'BETRIEBSSTATUS: BEREIT' },
  footer_intel_node: { en: 'INTELLIGENCE NODE: SECURE', de: 'INTEL-KNOTEN: GESICHERT' },
  footer_c1_status: { en: 'C1 STATUS: ACTIVE', de: 'C1 STATUS: AKTIV' },
  footer_disclaimer: {
    en: 'Ready or Not is a trademark of VOID Interactive. PUBG is a trademark of KRAFTON Inc. This is a secure fan-made tactical resource and reconnaissance terminal.',
    de: 'Ready or Not ist eine Marke von VOID Interactive. PUBG ist eine Marke von KRAFTON Inc. Dies ist ein sicheres taktisches Fan-Projekt und Aufklärungs-Terminal.'
  },

  // Urgent Operations & Mission Profile
  hub_urgent_ops: { en: 'URGENT OPERATIONS', de: 'DRINGENDE OPERATIONEN' },
  hub_pending_badge: { en: 'PENDING', de: 'OFFEN' },
  hub_securing_rate: { en: 'Mission Completion Rate', de: 'Missions-Sicherungsrate' },
  hub_urgent_ops_desc: {
    en: 'The following tactical operations require your immediate attention. Analyze layouts, determine your team loadout, and initiate briefing:',
    de: 'Folgende taktische Operationen erfordern deine sofortige Aufmerksamkeit. Analysiere Layouts, lege dein Team-Loadout fest und starte das Briefing:'
  },
  ron_mission_profile: { en: 'Mission Profile', de: 'Missionsprofil' },
  ron_enemy_threat: { en: 'Enemy Threat / Suspects', de: 'Feindlage' },
  ron_entry_active: { en: 'ENTRY ACTIVE', de: 'EINSTIEG AKTIV' },
  ron_hide_transcript: { en: 'Hide Transcript', de: 'Protokoll verbergen' },
  ron_view_transcript: { en: 'View Transcript', de: 'Protokoll einsehen' },
  ron_911_call: { en: '911 Call', de: 'Notruf' },
  ron_comms_brief: { en: 'Mission Planning / Comms', de: 'Einsatzplanung / Comms' },
  desc_en_label: { en: 'Description (English)', de: 'Beschreibung (Englisch)' },
  desc_de_label: { en: 'Description (German)', de: 'Beschreibung (Deutsch)' },
  status_en_label: { en: 'Armament / Status (English)', de: 'Bewaffnung / Status (Englisch)' },
  status_de_label: { en: 'Armament / Status (German)', de: 'Bewaffnung / Status (Deutsch)' },
  map_situation_en_label: { en: 'Mission Profile (English)', de: 'Missionsprofil (Englisch)' },
  map_situation_de_label: { en: 'Mission Profile (German)', de: 'Missionsprofil (Deutsch)' },
  map_suspects_en_label: { en: 'Hostile Threat Briefing (English)', de: 'Feindlage / Verdächtige Briefing (Englisch)' },
  map_suspects_de_label: { en: 'Hostile Threat Briefing (German)', de: 'Feindlage / Verdächtige Briefing (Deutsch)' },

  // Modals & General
  btn_close: { en: 'Close', de: 'Schließen' },
  btn_save: { en: 'Save', de: 'Speichern' },
  btn_delete: { en: 'Delete', de: 'Löschen' },
  btn_edit: { en: 'Edit', de: 'Bearbeiten' },
  squad_join_btn: { en: 'Join', de: 'Beitreten' },
  squad_request_btn: { en: 'Request', de: 'Anfragen' },
  squad_disband_title: { en: 'Disband squad?', de: 'Squad auflösen?' },
  squad_leave_title: { en: 'Leave squad?', de: 'Squad verlassen?' },
  squad_disband_text: { en: 'You are the leader. If you leave, the squad and all its plans are deleted for everyone.', de: 'Du bist der Leader. Wenn du gehst, werden der Squad und alle Pläne für alle gelöscht.' },
  squad_leave_text: { en: 'You will no longer see the plans of this squad.', de: 'Du siehst die Pläne dieses Squads dann nicht mehr.' },
  squad_disband_btn: { en: 'Disband', de: 'Auflösen' },
  squad_remove_title: { en: 'Remove operator?', de: 'Operator entfernen?' },
  squad_remove_text: { en: 'This operator will no longer see the plans of this squad.', de: 'Sieht die Pläne dieses Squads dann nicht mehr.' },
  squad_remove_btn: { en: 'Remove', de: 'Entfernen' },
  inbox_type_request: { en: 'REQUEST TO JOIN', de: 'BEITRITTSANFRAGE' },
  inbox_request_msg: { en: 'wants to join your squad', de: 'möchte in deinen Squad' },
  auth_google: { en: 'Sign in with Google', de: 'Mit Google anmelden' },
  auth_privacy: { en: 'Privacy', de: 'Datenschutz' },
  auth_google_hint: { en: 'Needed for squads with other players.', de: 'Nötig für Squads mit anderen Spielern.' },
  squad_leave: { en: 'Leave', de: 'Verlassen' },
  btn_cancel: { en: 'Cancel', de: 'Abbrechen' },
  btn_confirm: { en: 'Confirm', de: 'Bestätigen' },
  btn_create: { en: 'Create', de: 'Erstellen' },
  search_results_title: { en: 'Search Results', de: 'Suchergebnisse' },
  search_no_results: { en: 'No matching intelligence found.', de: 'Keine passenden Aufklärungsdaten gefunden.' }
};

// Bi-directional translation dictionary for known map briefings and descriptions
export const KNOWN_BRIEFING_TRANSLATIONS: Record<string, { en: string; de: string }> = {
  // 4U Gas Station
  'a local armed group holds up a 4u gas station and takes civilians hostage.': {
    en: 'A local armed group holds up a 4U gas station and takes civilians hostage.',
    de: 'Ein lokaler Drogenring überfällt eine Tankstelle und nimmt Zivilisten als Geiseln.'
  },
  'ein lokaler drogenring überfällt eine tankstelle und nimmt zivilisten als geiseln.': {
    en: 'A local armed group holds up a 4U gas station and takes civilians hostage.',
    de: 'Ein lokaler Drogenring überfällt eine Tankstelle und nimmt Zivilisten als Geiseln.'
  },
  'disorganized criminals, mostly armed with pistols and shotguns. low body armor.': {
    en: 'Disorganized criminals, mostly armed with pistols and shotguns. Low body armor.',
    de: 'Desorganisierte Kriminelle, meist bewaffnet mit Pistolen und Schrotflinten. Geringe Panzerung.'
  },
  'desorganisierte kriminelle, meist bewaffnet mit pistolen und schrotflinten. geringe panzerung.': {
    en: 'Disorganized criminals, mostly armed with pistols and shotguns. Low body armor.',
    de: 'Desorganisierte Kriminelle, meist bewaffnet mit Pistolen und Schrotflinten. Geringe Panzerung.'
  },
  'frontal entry through the main front doors of the gas station.': {
    en: 'Frontal entry through the main front doors of the gas station.',
    de: 'Frontaler Zugang über den Haupteingang der Tankstelle.'
  },
  'frontaler zugang über den haupteingang der tankstelle.': {
    en: 'Frontal entry through the main front doors of the gas station.',
    de: 'Frontaler Zugang über den Haupteingang der Tankstelle.'
  },
  'access via rear service doors adjacent to the storage bays.': {
    en: 'Access via rear service doors adjacent to the storage bays.',
    de: 'Zugang über hintere Servicetüren neben den Lagerbuchten.'
  },
  'zugang über hintere servicetüren neben den lagerbuchten.': {
    en: 'Access via rear service doors adjacent to the storage bays.',
    de: 'Zugang über hintere Servicetüren neben den Lagerbuchten.'
  },
  'lobby level entry straight from the elevators.': {
    en: 'Lobby level entry straight from the elevators.',
    de: 'Lobby-Einstieg direkt von den Fahrstühlen.'
  },
  'lobby-einstieg direkt von den fahrstühlen.': {
    en: 'Lobby level entry straight from the elevators.',
    de: 'Lobby-Einstieg direkt von den Fahrstühlen.'
  },
  'rear service stairs entrance bypasses the lobby sensors.': {
    en: 'Rear service stairs entrance bypasses the lobby sensors.',
    de: 'Hintere Servicetreppe umgeht die Lobby-Sensoren.'
  },
  'hintere servicetreppe umgeht die lobby-sensoren.': {
    en: 'Rear service stairs entrance bypasses the lobby sensors.',
    de: 'Hintere Servicetreppe umgeht die Lobby-Sensoren.'
  },
  'an alleged streamer swatting call turns out to be an illegal server farm operation.': {
    en: 'An alleged streamer swatting call turns out to be an illegal server farm operation.',
    de: 'Ein vermeintlicher Streamer-Swatting-Notruf entpuppt sich als illegale Serverfarm.'
  },
  'ein vermeintlicher streamer-swatting-notruf entpuppt sich als illegale serverfarm.': {
    en: 'An alleged streamer swatting call turns out to be an illegal server farm operation.',
    de: 'Ein vermeintlicher Streamer-Swatting-Notruf entpuppt sich als illegale Serverfarm.'
  },
  'private security contractors and heavily armed occupants. unexpectedly stiff resistance.': {
    en: 'Private security contractors and heavily armed occupants. Unexpectedly stiff resistance.',
    de: 'Private Sicherheitskräfte und schwer bewaffnete Insassen. Unerwartet harter Widerstand.'
  },
  'private sicherheitskräfte und schwer bewaffnete insassen. unerwartet harter widerstand.': {
    en: 'Private security contractors and heavily armed occupants. Unexpectedly stiff resistance.',
    de: 'Private Sicherheitskräfte und schwer bewaffnete Insassen. Unerwartet harter Widerstand.'
  }
};

export const getLocalizedText = (text: string | undefined | null, lang: Language): string => {
  if (!text) return '';
  const clean = text.trim().toLowerCase();
  const found = KNOWN_BRIEFING_TRANSLATIONS[clean] || (RON_OBJECTIVE_TRANSLATIONS as Record<string, { en: string; de: string }>)[clean];
  if (found) {
    return found[lang] || text;
  }
  return text;
};

export const getLocalizedMapField = (map: any, field: 'situation' | 'suspects', lang: Language): string => {
  if (!map) return '';
  if (field === 'situation') {
    if (lang === 'de' && map.situation_de) return map.situation_de;
    if (lang === 'en' && map.situation_en) return map.situation_en;
    return getLocalizedText(map.situation, lang);
  }
  if (field === 'suspects') {
    if (lang === 'de' && map.suspects_de) return map.suspects_de;
    if (lang === 'en' && map.suspects_en) return map.suspects_en;
    return getLocalizedText(map.suspects, lang);
  }
  return '';
};

export const getLocalizedEntryPointDesc = (ep: any, lang: Language): string => {
  if (!ep) return '';
  if (lang === 'de' && ep.desc_de) return ep.desc_de;
  if (lang === 'en' && ep.desc_en) return ep.desc_en;
  return getLocalizedText(ep.desc, lang);
};

export const getLocalizedPoiDesc = (poi: any, lang: Language): string => {
  if (!poi) return '';
  if (lang === 'de') {
    return poi.desc_de || poi.descDe || poi.desc || poi.desc_en || poi.descEn || '';
  }
  return poi.desc_en || poi.descEn || poi.desc || poi.desc_de || poi.descDe || '';
};

export const getLocalizedPoiState = (poi: any, lang: Language): string => {
  if (!poi) return '';
  if (lang === 'de') {
    return poi.groupState_de || poi.status_de || poi.groupState || poi.status || '';
  }
  return poi.groupState_en || poi.status_en || poi.groupState || poi.status || '';
};

export const getLocalizedWeaponDesc = (wep: any, lang: Language): string => {
  if (!wep) return '';
  if (lang === 'de') {
    return wep.desc_de || wep.descDe || wep.desc || wep.desc_en || wep.descEn || '';
  }
  return wep.desc_en || wep.descEn || wep.desc || wep.desc_de || wep.descDe || '';
};

export const getLocalizedPubgMapField = (map: any, field: 'info' | 'secrets' | 'locations', lang: Language): string => {
  if (!map) return '';
  if (lang === 'de') {
    return map[`${field}_de`] || map[field] || map[`${field}_en`] || '';
  }
  return map[`${field}_en`] || map[field] || map[`${field}_de`] || '';
};

export const getLocalizedVehicleDesc = (veh: any, lang: Language): string => {
  if (!veh) return '';
  if (lang === 'de') {
    return veh.desc_de || veh.descDe || veh.desc || veh.desc_en || veh.descEn || '';
  }
  return veh.desc_en || veh.descEn || veh.desc || veh.desc_de || veh.descDe || '';
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, defaultText?: string) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  setLanguage: () => {},
  t: (key: string, defaultText?: string) => defaultText || key,
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const stored = appStorage.getItem('INTACTICS_LANGUAGE');
      if (stored === 'de' || stored === 'en') return stored;
    } catch (_) {}
    return 'en'; // Default is English
  });

  useEffect(() => onPersonalChange(() => {
    const stored = appStorage.getItem('INTACTICS_LANGUAGE');
    if (stored === 'de' || stored === 'en') setLanguageState(stored);
  }), []);

  const setLanguage = (newLang: Language) => {
    setLanguageState(newLang);
    try {
      appStorage.setItem('INTACTICS_LANGUAGE', newLang);
      document.documentElement.lang = newLang;
    } catch (_) {}
  };

  useEffect(() => {
    try {
      document.documentElement.lang = language;
    } catch (_) {}
  }, [language]);

  const t = (key: string, defaultText?: string): string => {
    const entry = TRANSLATIONS[key];
    if (entry && entry[language]) {
      return entry[language];
    }
    return defaultText || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
