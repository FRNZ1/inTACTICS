# inTACTICS

Taktik-Briefings, Grundrisse, Loadouts und Squad-Planung für Ready or Not und PUBG.

## Starten

```
npm install
npm run dev                 # http://localhost:3000
npm run build               # Ergebnis in dist/
npm run build:standalone    # eine einzelne HTML-Datei in dist-standalone/
npm run lint                # TypeScript-Prüfung
```

`firebase-applet-config.json` zeigt auf das bestehende Firebase-Projekt. Anmeldung mit Google klappt nur auf Adressen, die dort unter Authentication > Settings > Authorized domains stehen.

## GitHub Pages

`.github/workflows/deploy.yml` baut die Seite bei jedem Push auf `main` und stellt sie online. Einmal nötig: im Repository unter Settings > Pages als Source „GitHub Actions" wählen. Die Adressen im Build sind relativ, der Name des Repositorys ist deshalb egal.

## Superadmin-Passwort ändern

Das Passwort steht nicht mehr im Code, nur sein SHA-256-Wert in `src/lib/secrets.ts`. Neuen Wert erzeugen:

```
# macOS-Terminal, die Eingabe bleibt unsichtbar
read -rs "p?Neues Passwort: " && printf 'intactics:%s' "$p" | shasum -a 256; unset p

# überall mit Node
node -e "console.log(require('crypto').createHash('sha256').update('intactics:'+process.argv[1]).digest('hex'))" 'NEUES-PASSWORT'
```

Gibt es in Firebase unter Authentication > Users ein Konto `superadminfortac@intactics.user`, dort dasselbe neue Passwort setzen oder das Konto löschen.

Die Anmeldung schaltet nur die Oberfläche frei. Wer in die Cloud schreiben darf, entscheiden allein die Regeln in `firestore.rules`.

## Bearbeiten als Superadmin

Nach der Anmeldung erscheint in Ready or Not und PUBG ein Stift (PC unten rechts, Handy oben rechts). Erst ein Klick darauf blendet die Werkzeuge ein, „Fertig" blendet sie wieder aus. Alles wird im selben Seitenfenster bearbeitet: Karten in `src/components/MapEditorDrawer.tsx`, Waffen, Fahrzeuge, Ausrüstung, Aufsätze und Spind-Items in `src/components/ItemEditorDrawer.tsx`.

### Wo Änderungen gespeichert werden

- **Ohne Google-Anmeldung** nur in diesem Browser auf diesem Gerät (IndexedDB, `src/lib/appStorage.ts`). Sie bleiben nach dem Schließen erhalten, sind aber weg, wenn du die Browserdaten löschst.
- **Mit Google-Anmeldung** zusätzlich in Firestore und damit für alle Besucher sichtbar. Noch nicht hochgeladene Änderungen werden nicht mehr vom Stand der Cloud überschrieben.
- **Sicherung** (neben „Fertig"): lädt alle Änderungen als Datei herunter und spielt sie in jedem anderen Browser wieder ein. Dort lassen sich auch gelöschte Einträge zurückholen.

Die Datei `firestore.rules` erlaubt jetzt zusätzlich `tactical_de` und `description_de`. Spiele sie in Firebase neu ein, sonst lehnt die Cloud Waffen, Fahrzeuge und PUBG-Items mit deutschen Zusatztexten ab.

## Squads mit anderen Spielern

Squads, Einladungen, Einsatzpläne und Vorschläge laufen über Firestore (`src/lib/squadCloud.ts`) und kommen bei allen Mitgliedern live an. Ohne Google-Anmeldung bleiben sie wie bisher nur im eigenen Browser (`src/lib/squadDb.ts`).

**Einmal einrichten (Firebase Console):**

1. Authentication > Sign-in method: Google aktivieren.
2. Authentication > Settings > Authorized domains: Adresse der Website eintragen.
3. Firestore > die in `firebase-applet-config.json` genannte Datenbank > Rules: Inhalt von `firestore.rules` einfügen und veröffentlichen.

**So läuft es:** Jeder Spieler meldet sich auf der Website mit Google an und wählt einmal einen Rufnamen (später nicht änderbar). Der Leader lädt ein, oder jemand fragt an und der Leader nimmt an. Höchstens 5 Mitglieder. Jeder zeichnet nur den eigenen Plan. „Copy" legt eine Kopie an, die als Vorschlag zurückgeht. Andere angemeldete Operatoren sehen Rufname, Missionsränge und Standard-Loadout, nicht die E-Mail-Adresse.

In der heruntergeladenen Einzeldatei und in der Online-Vorschau klappt die Google-Anmeldung nicht. Skizzen im Sketchpad bleiben persönlich.

**Testen ohne echtes Projekt:** `firebase emulators:start --only auth,firestore --project demo-intactics` (Auth auf Port 9099, Firestore auf 8099) und `npx vite build --mode emulator`. In diesem Modus geht nichts an das echte Projekt.

## Impressum und Datenschutz

Name, Anschrift und E-Mail-Adresse in `src/data/legal.ts` eintragen. Solange etwas fehlt, zeigt die Seite einen Hinweis. Die Texte stehen in `src/components/LegalDialog.tsx`, erreichbar über den Footer oder `#impressum`, `#datenschutz` und `#quellen`. Kommt Werbung, Tracking oder ein anderer Hoster dazu, muss die Datenschutzerklärung angepasst werden. Die Schrift Inter liegt auf der eigenen Seite, nicht bei Google Fonts.

## Daten

- `src/data/Maps/ron_maps.js`: Karten. `ron_intel.js` ergänzt Grundrisse, Marker, Ziele und Personen (Quellen: readyormaps.com, readyornot.wiki.gg).
- `src/data/Maps/ron_dossiers.js`: Fallakten, Fotos, Personen und Hinweise zu 29 Missionen (Quellen: readyornot.wiki.gg, für All Gods Burn ready-or-not.fandom.com, beide CC BY-SA). Eigene Superadmin-Änderungen haben Vorrang. Das Wiki begrenzt viele gleichzeitige Bildabrufe, deshalb laden Bilder erst beim Scrollen.
- `public/media/` und `src/data/image_manifest.json`: verkleinerte Kopien der Bilder und die Zuordnung Originaladresse → Datei. `src/components/Img.tsx` nimmt zuerst die Kopie, sonst die Originaladresse. Die Bilder stammen aus den Wikis (Quelle = Adresse im Manifest) und gehören den jeweiligen Rechteinhabern.
- `src/components/MediaLightbox.tsx`: Bildergalerie (Wischen, Pfeile, Pfeiltasten). Sie zeigt zuerst die Kopie und lädt dann das Original in voller Auflösung aus dem Wiki, sofern Internet da ist.
- Tonaufnahmen: `audioLogs` in `ron_dossiers.js`, 76 Dateien, werden vom Wiki gestreamt (zusammen über 100 MB, deshalb nicht eingebaut). Die Texte sind eigene Zusammenfassungen, das vollständige Transkript ist im Wiki verlinkt.
- `src/data/image_fallbacks.ts`: zweite Bildquelle pro Name, falls ein Bild nicht lädt.
- Änderungen aus der Cloud und vom Superadmin überschreiben diese Grunddaten.

## PUBG-Daten (Dezember 2026)

- Karten: `src/data/Maps/pubg_maps.ts`, Fahrzeuge: `src/data/Armory/pubg_vehicles.ts`, ergänzte Items und Waffen-Skins: `src/data/Armory/pubg_extra_items.ts`, Spind: `src/data/Armory/pubg_wiki_items.json`.
- Quellen: pubg.com (Listen, Kartenfotos, neue Fahrzeuge), pubg.wiki.gg (Bilder, Werte), github.com/pubg/api-assets (Inselkarten, Waffenbilder), pubgitems.info (Seltenheit, Lobbys, Sprays, Namensschilder, Posen).
- Ausgeblendet sind Skins und Spind-Einträge, die keine der Quellen kennt: `UNVERIFIED_PUBG_SKINS` in `pubg_extra_items.ts` und `VERIFIED_STARTER_IDS` in `pubg_customization.ts`. Die Daten sind noch da.
- `noStats: true` blendet Schaden und Feuerrate aus, wenn keine Quelle einen Wert nennt.
- Bilder der Startseite beim Darüberfahren: `public/media/home-ready-or-not.webp` und `home-pubg.webp`.
