import { type ReactNode, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { OPERATOR, isOperatorComplete } from '../data/legal';

const PAGES = ['impressum', 'datenschutz', 'quellen'] as const;
type Page = (typeof PAGES)[number];

const pageInAddress = (): Page | null => PAGES.find(page => window.location.hash === `#${page}`) ?? null;

const Part = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="space-y-2">
    <h3 className="text-sm font-bold text-white">{title}</h3>
    {children}
  </section>
);

const Out = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-white underline underline-offset-2 decoration-white/40 hover:decoration-white break-words">{children}</a>
);

const Address = ({ tr }: { tr: Translate }) => isOperatorComplete ? (
  <p>
    {OPERATOR.name}<br />{OPERATOR.street}<br />{OPERATOR.city}<br />
    {tr('E-Mail', 'E-mail')}: <a href={`mailto:${OPERATOR.email}`} className="text-white underline underline-offset-2">{OPERATOR.email}</a>
  </p>
) : (
  <p className="p-4 rounded-2xl border border-orange-500/40 bg-orange-500/10 text-orange-200">
    {tr('Name, Anschrift und E-Mail-Adresse des Betreibers fehlen noch.', 'Name, address and e-mail of the operator are still missing.')}
  </p>
);

type Translate = (de: string, en: string) => string;

const Imprint = ({ tr }: { tr: Translate }) => (
  <>
    <Part title={tr('Angaben nach § 5 DDG und § 18 MStV', 'Information under § 5 DDG and § 18 MStV (Germany)')}>
      <Address tr={tr} />
      <p>{tr('Diese Person ist auch für den Inhalt verantwortlich.', 'This person is also responsible for the content.')}</p>
    </Part>
    <Part title={tr('Was inTACTICS ist', 'What inTACTICS is')}>
      <p>{tr(
        'inTACTICS ist ein privates, nicht kommerzielles Fanprojekt für Familie und Freunde. Es sammelt wie ein Wiki Informationen zu Ready or Not und PUBG: Battlegrounds und ergänzt sie um Werkzeuge, mit denen Spieler Einsätze, Routen und Ausrüstung planen. Es geht ausschließlich um die Spiele.',
        'inTACTICS is a private, non-commercial fan project for family and friends. Like a wiki, it collects information about Ready or Not and PUBG: Battlegrounds and adds tools for planning missions, routes and gear. It is about the games only.',
      )}</p>
      <p>{tr(
        'Das Projekt ist inoffiziell. Es steht in keiner Verbindung zu VOID Interactive oder KRAFTON, Inc. und wird von ihnen weder unterstützt noch geprüft.',
        'The project is unofficial. It is not affiliated with, endorsed by or reviewed by VOID Interactive or KRAFTON, Inc.',
      )}</p>
    </Part>
    <Part title={tr('Marken und Bilder', 'Trademarks and pictures')}>
      <p>{tr(
        'Namen, Logos, Spielgrafiken und Tonaufnahmen gehören den jeweiligen Rechteinhabern. Woher die Inhalte stammen, steht unter „Quellen“.',
        'Names, logos, game art and audio belong to their respective owners. The origin of the content is listed under "Sources".',
      )}</p>
      <p>{tr(
        'Gehört dir ein Inhalt und du möchtest ihn hier nicht sehen? Schreib an die E-Mail-Adresse oben, dann wird er geprüft und entfernt.',
        'Do you own something shown here and want it removed? Write to the e-mail address above and it will be reviewed and taken down.',
      )}</p>
    </Part>
    <Part title={tr('Links', 'Links')}>
      <p>{tr(
        'Für die Inhalte verlinkter Seiten sind deren Betreiber verantwortlich. Wird ein Rechtsverstoß bekannt, wird der Link entfernt.',
        'The operators of linked sites are responsible for their content. Links are removed once a violation becomes known.',
      )}</p>
    </Part>
  </>
);

const Privacy = ({ tr }: { tr: Translate }) => (
  <>
    <Part title={tr('Verantwortlich', 'Controller')}><Address tr={tr} /></Part>
    <Part title={tr('Aufruf der Website', 'Visiting the website')}>
      <p>{tr(
        'Die Website liegt bei GitHub Pages (GitHub, Inc., USA). GitHub speichert beim Aufruf aus Sicherheitsgründen die IP-Adresse. Rechtsgrundlage ist das berechtigte Interesse an einer sicheren und erreichbaren Website (Art. 6 Abs. 1 lit. f DSGVO).',
        'The website is hosted on GitHub Pages (GitHub, Inc., USA). GitHub stores the IP address of visitors for security purposes. The legal basis is the legitimate interest in a secure and available website (Art. 6(1)(f) GDPR).',
      )} <Out href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">{tr('Datenschutz bei GitHub', 'GitHub privacy statement')}</Out></p>
    </Part>
    <Part title={tr('Datenbank', 'Database')}>
      <p>{tr(
        'Karten, Waffen und Texte lädt die Seite beim Öffnen aus Cloud Firestore (Firebase, ein Dienst von Google). Dabei erhält Google die IP-Adresse und technische Angaben zum Browser. Rechtsgrundlage ist das berechtigte Interesse an aktuellen Inhalten (Art. 6 Abs. 1 lit. f DSGVO).',
        'Maps, weapons and texts are loaded from Cloud Firestore (Firebase, a Google service) when the page opens. Google receives the IP address and technical details of the browser. The legal basis is the legitimate interest in current content (Art. 6(1)(f) GDPR).',
      )} <Out href="https://firebase.google.com/support/privacy">{tr('Datenschutz bei Firebase', 'Privacy in Firebase')}</Out></p>
    </Part>
    <Part title={tr('Anmeldung mit Google und Squads', 'Google sign-in and squads')}>
      <p>{tr(
        'Die Anmeldung ist freiwillig und nur für Squads mit anderen Spielern und zum Speichern über mehrere Geräte nötig. Firebase Authentication speichert dann deine E-Mail-Adresse, den Namen und das Profilbild deines Google-Kontos und eine Kennung. In der Datenbank liegen dein Rufname, Missionsränge, Standard-Loadout, Kontakte, Einladungen, Squads und Einsatzpläne. Dazu kommt, was du in der App einstellst oder speicherst: Einsatzergebnisse, abgehakte Ziele, Loadouts, Ausrüstung und Skins, eigene Routen und Skizzen, Ansicht und Sprache. Diese Angaben kann in der App nur dein eigenes Konto lesen.',
        'Signing in is optional and only needed for squads with other players and for saving across devices. Firebase Authentication then stores the e-mail address, name and picture of your Google account and an identifier. The database holds your callsign, mission ranks, standard loadout, contacts, invitations, squads and plans. It also holds what you set or save in the app: mission results, ticked objectives, loadouts, equipment and skins, own routes and sketches, view and language. In the app, only your own account can read these.',
      )}</p>
      <p>{tr(
        'Andere angemeldete Spieler sehen Rufname, Missionsränge, Standard-Loadout und die Squads mit ihren Mitgliedern. Einsatzpläne sehen nur Mitglieder desselben Squads. Deine E-Mail-Adresse sehen andere Spieler nicht. Rechtsgrundlage ist die Bereitstellung der gewünschten Funktion (Art. 6 Abs. 1 lit. b DSGVO).',
        'Other signed-in players see callsign, mission ranks, standard loadout and the squads with their members. Plans are visible to members of the same squad only. Other players do not see your e-mail address. The legal basis is providing the requested function (Art. 6(1)(b) GDPR).',
      )}</p>
      <p>{tr(
        'Die Daten bleiben gespeichert, bis du die Löschung verlangst. Schreib dafür an die E-Mail-Adresse oben.',
        'The data is kept until you ask for its deletion. Write to the e-mail address above.',
      )}</p>
    </Part>
    <Part title={tr('Speicher in deinem Browser', 'Storage in your browser')}>
      <p>{tr(
        'Sprache, Fortschritt, Loadouts, Pläne und die Anmeldung merkt sich die Seite im Speicher deines Browsers. Das ist für die Funktion nötig (§ 25 Abs. 2 Nr. 2 TDDDG). Du kannst diese Daten jederzeit in den Browsereinstellungen löschen. Es gibt keine Werbung und keine Auswertung deines Verhaltens.',
        'The page remembers language, progress, loadouts, plans and the sign-in in the storage of your browser. This is required for it to work (§ 25(2) no. 2 TDDDG). You can delete this data in the browser settings at any time. There are no ads and no tracking.',
      )}</p>
    </Part>
    <Part title={tr('Bilder und Ton von anderen Seiten', 'Pictures and audio from other sites')}>
      <p>{tr(
        'Die meisten Bilder liegen auf dieser Website. Große Originalbilder, einzelne weitere Bilder und alle Tonaufnahmen kommen direkt von den Quellseiten, vor allem wiki.gg, außerdem Fandom, Steam, PUBG, pubgitems.info, GitHub und Unsplash. Diese Seiten erhalten dabei deine IP-Adresse. Rechtsgrundlage ist das berechtigte Interesse an vollständigen Inhalten (Art. 6 Abs. 1 lit. f DSGVO).',
        'Most pictures are stored on this website. Large originals, a few other pictures and all audio come directly from the source sites, mainly wiki.gg, also Fandom, Steam, PUBG, pubgitems.info, GitHub and Unsplash. These sites receive your IP address. The legal basis is the legitimate interest in complete content (Art. 6(1)(f) GDPR).',
      )}</p>
    </Part>
    <Part title={tr('Übermittlung in die USA', 'Transfer to the USA')}>
      <p>{tr(
        'GitHub und Google verarbeiten Daten auch in den USA. Einzelheiten zu den Schutzmaßnahmen stehen in den verlinkten Erklärungen der Anbieter.',
        'GitHub and Google also process data in the USA. The linked statements describe their safeguards.',
      )}</p>
    </Part>
    <Part title={tr('Deine Rechte', 'Your rights')}>
      <p>{tr(
        'Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit. Einer Verarbeitung aus berechtigtem Interesse kannst du widersprechen. Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren.',
        'You have the right of access, rectification, erasure, restriction of processing and data portability. You may object to processing based on legitimate interest. You may also complain to a data protection authority.',
      )}</p>
    </Part>
  </>
);

const Sources = ({ tr }: { tr: Translate }) => (
  <>
    <Part title="Ready or Not">
      <ul className="space-y-2">
        <li><Out href="https://readyornot.wiki.gg">Ready or Not Wiki (wiki.gg)</Out>: {tr('Missionsdaten, Personen, Ausrüstung, Bilder und Ton', 'mission data, persons, gear, pictures and audio')}, <Out href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</Out></li>
        <li><Out href="https://ready-or-not.fandom.com">Ready or Not Wiki (Fandom)</Out>: {tr('Angaben und Bild zu All Gods Burn, einzelne Bilder', 'details and picture for All Gods Burn, some pictures')}, <Out href="https://www.fandom.com/licensing">CC BY-SA</Out></li>
        <li><Out href="https://readyormaps.com">Ready or Maps</Out>: {tr('Grundrisse', 'floor plans')}</li>
        <li>Steam Community: {tr('einzelne Grundrisse', 'some floor plans')}</li>
        <li><Out href="https://store.steampowered.com">Steam</Out>: {tr('Bilder der DLCs und von Warrants', 'pictures of the DLCs and of Warrants')}</li>
      </ul>
    </Part>
    <Part title="PUBG: Battlegrounds">
      <ul className="space-y-2">
        <li><Out href="https://pubg.wiki.gg">PUBG Wiki (wiki.gg)</Out>: {tr('Waffen, Items und Bilder', 'weapons, items and pictures')}, <Out href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</Out></li>
        <li><Out href="https://pubg.com/">PUBG</Out>: {tr('Kartenfotos, Waffen und Fahrzeuge', 'map photos, weapons and vehicles')}</li>
        <li><Out href="https://github.com/pubg/api-assets">pubg/api-assets</Out>: {tr('Karten und Symbole', 'maps and icons')}</li>
        <li><Out href="https://pubgitems.info">pubgitems.info</Out>: {tr('Skins und Outfits', 'skins and outfits')}</li>
      </ul>
    </Part>
    <Part title={tr('Bearbeitung', 'Changes')}>
      <p>{tr(
        'Bilder wurden verkleinert, Angaben übersetzt, gekürzt und neu formuliert. Inhalte aus den Wikis stehen weiter unter der jeweils genannten Lizenz. Die Lizenzen der Wikis gelten nicht für das Spielmaterial von VOID Interactive und KRAFTON, Inc. selbst.',
        'Pictures were scaled down, details translated, shortened and reworded. Content from the wikis stays under the licence named above. The wiki licences do not cover the game material of VOID Interactive and KRAFTON, Inc. itself.',
      )}</p>
    </Part>
  </>
);

/** Legal notice, privacy policy and sources. Opens for the addresses #impressum, #datenschutz and #quellen. */
export function LegalDialog({ language }: { language: string }) {
  const tr: Translate = (de, en) => (language === 'de' ? de : en);
  const [page, setPage] = useState(pageInAddress);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const follow = () => setPage(pageInAddress());
    window.addEventListener('hashchange', follow);
    return () => window.removeEventListener('hashchange', follow);
  }, []);

  const close = () => {
    window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search);
    setPage(null);
  };

  const isOpen = page !== null;
  useEffect(() => {
    if (!isOpen) return;
    const before = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panelRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.stopPropagation();
      close();
    };
    window.addEventListener('keydown', onKey, true);
    return () => {
      document.body.style.overflow = before;
      window.removeEventListener('keydown', onKey, true);
    };
  }, [isOpen]);

  if (!page) return null;
  const titles: Record<Page, string> = {
    impressum: tr('Impressum', 'Legal notice'),
    datenschutz: tr('Datenschutz', 'Privacy'),
    quellen: tr('Quellen', 'Sources'),
  };

  return createPortal(
    <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 font-sans" role="dialog" aria-modal="true" aria-label={titles[page]}>
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={close} />
      <div ref={panelRef} tabIndex={-1} className="relative w-full max-w-2xl max-h-[88dvh] flex flex-col rounded-3xl bg-[#0a0a0c] border border-white/10 shadow-2xl text-left outline-none">
        <div className="flex items-center justify-between gap-4 px-6 pt-6 pb-4">
          <h2 className="text-xl font-black italic uppercase tracking-tight text-white">{titles[page]}</h2>
          <button type="button" onClick={close} aria-label={tr('Schließen', 'Close')} className="p-2.5 rounded-full bg-white/5 hover:bg-white/15 text-white/70 hover:text-white cursor-pointer"><X size={18} /></button>
        </div>
        <nav className="flex gap-1 mx-6 mb-5 p-1 rounded-full bg-white/5 border border-white/10">
          {PAGES.map(id => (
            <a key={id} href={`#${id}`} aria-current={id === page ? 'page' : undefined} className={`flex-1 py-2 rounded-full text-center text-[11px] font-bold ${id === page ? 'bg-white text-black' : 'text-white/60 hover:text-white'}`}>{titles[id]}</a>
          ))}
        </nav>
        <div key={page} className="overflow-y-auto overscroll-contain px-6 pt-5 pb-8 border-t border-white/10 space-y-6 text-sm leading-relaxed text-white/70">
          {page === 'impressum' ? <Imprint tr={tr} /> : page === 'datenschutz' ? <Privacy tr={tr} /> : <Sources tr={tr} />}
        </div>
      </div>
    </div>,
    document.body,
  );
}
