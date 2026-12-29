import { ExternalLink, Hammer } from 'lucide-react';
import { dlcBadge } from '../lib/dlcs';
import { useLanguage } from '../lib/i18n';
import { WARRANTS_PHOTOS } from '../lib/steamPhotos';
import { Img } from './Img';

const WARRANTS_PAGE = 'https://store.steampowered.com/app/5669760/Warrants_A_Ready_or_Not_Story/';
const WARRANTS_PICTURE = 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/5669760/fa9f8ab02e40b48593df596f89bdf99f7561f9bd/capsule_616x353.jpg';

/** Tells what is not out yet, above the missions of a DLC. */
export function DlcNotice({ dlc, hasMaps }: { dlc: string; hasMaps: boolean }) {
  const { language } = useLanguage();
  const de = language === 'de';
  const badge = dlcBadge(dlc, language);
  if (!badge) return null;
  const label = <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider text-amber-300 bg-amber-500/15 border border-amber-400/40"><Hammer size={13} /> {badge}</span>;

  if (dlc !== 'warrants') {
    return (
      <div className="hidden md:flex max-w-6xl mx-auto w-full px-4 mb-6">
        <p className="w-full flex flex-wrap items-center gap-3 p-4 rounded-2xl bg-black/50 border border-white/10 text-sm text-white/80">
          {label} {de ? 'Dieses DLC ist noch nicht fertig. Angaben zu den Missionen können sich ändern.' : 'This DLC is not finished yet. Details of the missions may change.'}
        </p>
      </div>
    );
  }
  return (
    // On a phone the maps fill the whole screen, so the card has to lie above that layer.
    <div className={`relative z-10 max-w-4xl mx-auto w-full px-2 md:px-4 mb-6 ${hasMaps ? 'hidden md:block' : ''}`}>
      <article className="overflow-hidden rounded-3xl bg-black/70 border border-white/10 grid md:grid-cols-2">
        <Img src={WARRANTS_PICTURE} alt="Warrants: A Ready or Not Story" className="w-full h-full min-h-[180px] object-cover bg-zinc-900" />
        <div className="p-6 md:p-8 space-y-4">
          {label}
          <h2 className="text-2xl md:text-3xl font-black italic uppercase text-white leading-tight">Warrants: A Ready or Not Story</h2>
          <p className="text-sm text-white/80 leading-relaxed">
            {de
              ? 'Ein Einzelspieler-Thriller in Los Sueños. Du vollstreckst als Ermittler in Zivil allein Haftbefehle, ohne Verstärkung. Zum Start sind drei Level geplant, die du mehrmals besuchst.'
              : 'A single-player thriller in Los Sueños. As a plainclothes officer you serve warrants alone and without backup. Three levels are planned at launch, each with several visits.'}
          </p>
          <p className="text-xs text-white/60 leading-relaxed">
            {de ? 'Eigenständiges Spiel von Free Range Games, herausgegeben von VOID Publishing.' : 'A game of its own by Free Range Games, published by VOID Publishing.'}
          </p>
          <a href={WARRANTS_PAGE} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white text-sm font-black">
            {de ? 'Auf Steam ansehen' : 'View on Steam'} <ExternalLink size={15} />
          </a>
        </div>
        <div className="md:col-span-2 grid grid-cols-3 gap-1">
          {WARRANTS_PHOTOS.map(photo => <Img key={photo} src={photo} alt="" loading="lazy" className="w-full aspect-video object-cover" />)}
        </div>
      </article>
    </div>
  );
}
