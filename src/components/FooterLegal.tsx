import type { ReactNode } from 'react';

const Site = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 decoration-white/30 hover:text-white hover:decoration-white transition-colors">{children}</a>
);

/** Trademark notice of the footer, with links to both publishers. */
export function TrademarkNotice({ language }: { language: string }) {
  const studio = <Site href="https://voidinteractive.net/">VOID Interactive</Site>;
  const publisher = <Site href="https://www.krafton.com/en/">KRAFTON, Inc.</Site>;
  return language === 'de'
    ? <>Ready or Not ist eine Marke von {studio}. PUBG ist eine Marke von {publisher} inTACTICS ist ein inoffizielles Fanprojekt.</>
    : <>Ready or Not is a trademark of {studio}. PUBG is a trademark of {publisher} inTACTICS is an unofficial fan project.</>;
}

/** The addresses open the dialog in LegalDialog.tsx and can also be shared. */
export function LegalLinks({ language }: { language: string }) {
  const links = language === 'de'
    ? [['#impressum', 'Impressum'], ['#datenschutz', 'Datenschutz'], ['#quellen', 'Quellen']]
    : [['#impressum', 'Legal notice'], ['#datenschutz', 'Privacy'], ['#quellen', 'Sources']];
  return (
    <nav className="flex flex-wrap justify-center gap-x-5 gap-y-1 text-[11px] font-bold text-white/60">
      {links.map(([href, label]) => <a key={href} href={href} className="py-1.5 hover:text-white transition-colors">{label}</a>)}
    </nav>
  );
}
