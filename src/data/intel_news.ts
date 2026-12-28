export type NewsType = 'CRITICAL' | 'FLASH' | 'UPDATE' | 'INTEL';

export interface NewsItem {
  id: string;
  mapId: string;
  type: NewsType;
  headline: { de: string; en: string };
  /** German caption of the map photo to show. Without a match, the cover of the map is used. */
  shot: string;
}

const item = (id: string, mapId: string, type: NewsType, shot: string, de: string, en: string): NewsItem =>
  ({ id, mapId, type, shot, headline: { de, en } });

/**
 * Reports for the Live Intel Feed. They play inside the game world and only use facts from the mission
 * dossiers and map descriptions of this app. The feed takes text, date and place from the linked map.
 */
export const INTEL_NEWS: NewsItem[] = [
  item('n1', 'ron_elephant', 'CRITICAL', 'Einsatzort', 'Schüsse am Watt College, Chemietrakt abgeriegelt', 'Shots at Watt College, chemistry wing sealed off'),
  item('erangel', 'pubg_erangel', 'INTEL', 'Georgopol', 'Erangel: Geheime Bunker unter der Insel', 'Erangel: secret bunkers below the island'),
  item('gas', 'ron_gas', 'CRITICAL', 'Überwachungskamera', 'Überfall auf 4U-Tankstelle, Personal sitzt fest', 'Robbery at 4U gas station, staff trapped inside'),
  item('new_america', 'ron_new_america', 'CRITICAL', 'Menschenmenge, Hubschrauberbild', 'Rathaus umstellt, Turm mit Sprengstoff verdrahtet', 'City hall surrounded, tower wired with explosives'),
  item('n2', 'ron_neon', 'CRITICAL', 'Team im Club', 'Angriff auf Nachtclub: Team geht während der Tat hinein', 'Nightclub attacked: team enters while it is still going on'),
  item('rondo', 'pubg_rondo', 'INTEL', 'Skyline mit Parkplatz', 'Rondo: Gesicherte Tresore in den Märkten', 'Rondo: secured safes in the markets'),
  item('mirage', 'ron_mirage', 'FLASH', 'Einsatzort', 'Yacht legt nicht an: ein Toter, Geiseln an Bord', 'Yacht refuses to dock: one dead, hostages on board'),
  item('leviathan', 'ron_leviathan', 'CRITICAL', 'Bild aus dem Livestream', 'Ölplattform besetzt, Täter streamen live', 'Oil rig seized, attackers stream it live'),
  item('valley', 'ron_valley', 'FLASH', 'Party im Garten', 'Haftbefehl mitten in der Party: Zugriff in der Voll-Villa', 'Warrant served mid-party: raid on the Voll estate'),
  item('miramar', 'pubg_miramar', 'INTEL', 'Pecado', 'Miramar: Gute Beute in Minen und Oasen', 'Miramar: good loot in mines and oases'),
  item('n3', 'ron_ides', 'CRITICAL', 'Verdächtige durchsuchen Räume', 'Brisa Cove: Militante halten den 12. Stock', 'Brisa Cove: militants hold the 12th floor'),
  item('sins', 'ron_sins', 'FLASH', 'Agenten im Aufzug', 'Abtrünnige Agenten besetzen Hotel-Etage', 'Rogue agents take over a hotel floor'),
  item('23mb', 'ron_23mb', 'UPDATE', 'Serverraum', 'Anrufer gesteht Mord, dann bricht der Kontakt ab', 'Caller confesses to a killing, then the line goes dead'),
  item('spider', 'ron_spider', 'UPDATE', 'Überwachungskamera', 'Talentagentur unter Verdacht, Inhaber verschanzt', 'Talent agency under suspicion, owner barricaded'),
  item('triad', 'ron_triad', 'FLASH', 'Treffen am Pool, Luftbild', 'Treffen am Pool: Chemiewaffe gegen Wissenschaftler', 'Poolside meeting: chemical weapon for a scientist'),
  item('sanhok', 'pubg_sanhok', 'INTEL', 'Paradise Resort', 'Sanhok: Loot Trucks fahren feste Routen', 'Sanhok: loot trucks follow fixed routes'),
  item('hide', 'ron_hide', 'FLASH', 'Einsatzort', 'Razzia in Port Hokan: Spinnenzeichen führt zu den Containern', 'Port Hokan raid: spider mark leads to the containers'),
  item('narcos', 'ron_narcos', 'CRITICAL', 'Haus von der Straße', 'Ermittler Esperanza aufgeflogen, Los Locos im Haus', 'Agent Esperanza exposed, Los Locos inside his home'),
  item('relapse', 'ron_relapse', 'CRITICAL', 'Hubschrauberbild', 'The Hand stürmt Krankenhaus, um Anführer zu befreien', 'The Hand storms a hospital to free its leader'),
  item('taego', 'pubg_taego', 'INTEL', 'Werft', 'Taego: Geheime Räume, nur mit Schlüssel', 'Taego: secret rooms, key required'),
  item('all_gods', 'ron_all_gods', 'CRITICAL', 'Bankgebäude', 'Belagerung der Unity Trust Bank', 'Unity Trust Bank under siege'),
  item('no_good', 'ron_no_good', 'FLASH', 'Einsatzort', 'Spendengala am Pier wird zum Tatort', 'Charity gala at the pier turns into a crime scene'),
  item('stolen_valor', 'ron_stolen_valor', 'UPDATE', '213 Hillside Rollers', 'Officer vermisst, Handy führt nach Hillside', 'Officer missing, phone leads to Hillside'),
  item('hunger', 'ron_hunger', 'FLASH', 'Drive-in-Kamera', 'Drogendeal am Drive-in endet in Schießerei', 'Drug deal at a drive-in ends in a shootout'),
  item('vikendi', 'pubg_vikendi', 'INTEL', 'Dino Land', 'Vikendi: Versteckte Eishöhle lässt sich aufsprengen', 'Vikendi: hidden ice cave can be blown open'),
  item('lawmaker', 'ron_lawmaker', 'FLASH', 'Grundstück', 'Villa eines Lobbyisten besetzt, Familie im Schutzraum', 'Lobbyist mansion seized, family in the panic room'),
  item('carriers', 'ron_carriers', 'CRITICAL', 'Auseinandersetzung auf der Farm', 'Sekte kontrolliert Weingut, Officer García sitzt fest', 'Cult controls a vineyard, Officer García pinned down'),
  item('greased', 'ron_greased', 'UPDATE', 'Überwachungskamera', 'Waffenschmuggel im Postzentrum: Beamter schwer verletzt', 'Arms smuggling at the postal center: officer badly hurt'),
  item('rust', 'ron_rust', 'INTEL', 'Wärmebild der Drohne', 'Drohne findet Tunnel hinter Ranch an der Grenze', 'Drone finds a tunnel behind a border ranch'),
  item('deston', 'pubg_deston', 'INTEL', 'Schulbus im Sumpf', 'Deston: Seilaufzüge führen auf die Hochhäuser', 'Deston: ascenders lead up the high-rises'),
  item('sinuous', 'ron_sinuous', 'UPDATE', 'Lobby', 'Mindjot-Server tauchen im Darknet auf', 'Mindjot servers turn up on the dark web'),
  item('ends', 'ron_ends', 'INTEL', 'Einsatzort', 'Strandhaus als Waffenwerkstatt: Brüder im Visier', 'Beach house used as gun workshop: brothers targeted'),
  item('buy', 'ron_buy', 'UPDATE', 'Einsatzort', 'Zugriff im Autohaus gescheitert, Ermittler vermisst', 'Dealership raid fails, undercover agent missing'),
  item('lethal', 'ron_lethal', 'FLASH', 'Zeitungsartikel', 'Nach Hinterhalt auf Beamte: Täter in Waldhütte', 'After ambush on officers: suspect in a hillside cabin'),
  item('dorms', 'ron_dorms', 'UPDATE', 'Überwachungskamera', 'Räumung im Wohnheim eskaliert', 'Dormitory eviction escalates'),
  item('twisted', 'ron_twisted', 'INTEL', 'Einsatzort', 'Meth-Küche in zwei Häusern, verbunden durch Tunnel', 'Meth lab in two houses linked by tunnels'),
  item('karakin', 'pubg_karakin', 'INTEL', 'Bunkerkuppel', 'Karakin: Black Zone zerstört Gebäude', 'Karakin: Black Zone destroys buildings'),
  item('paramo', 'pubg_paramo', 'INTEL', 'Lavafeld', 'Paramo: Lava macht Schaden, Orte wechseln', 'Paramo: lava deals damage, places move'),
  item('haven', 'pubg_haven', 'INTEL', '-', 'Haven: Pillar-Wachen kämpfen mit', 'Haven: Pillar guards join the fight'),
];
