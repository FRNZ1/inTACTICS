import { EyeOff, ZoomIn } from 'lucide-react';
import { useLanguage } from '../lib/i18n';
import { showSpoiler, useIsCovered } from '../lib/spoilers';
import { Img } from './Img';

interface IntelPhotoProps {
  src: string;
  label?: { en: string; de: string };
  /** Number of photos that did not fit. The tile then leads to them. */
  more?: number;
  className?: string;
  onOpen: () => void;
}

/** One photo of the Intel Footage. A photo that gives something away is covered until the first click. */
export function IntelPhoto({ src, label, more = 0, className = '', onOpen }: IntelPhotoProps) {
  const { language } = useLanguage();
  const de = language === 'de';
  const isCovered = useIsCovered(src) && !more;
  const text = label?.[de ? 'de' : 'en'];
  return (
    <button
      type="button"
      onClick={() => (isCovered ? showSpoiler(src) : onOpen())}
      aria-label={isCovered ? (de ? 'Spoiler zeigen' : 'Show spoiler') : more ? (de ? `${more} weitere Fotos` : `${more} more photos`) : text || (de ? 'Foto öffnen' : 'Open photo')}
      className={`relative block overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 group cursor-pointer ${className}`}
    >
      <Img src={src} alt="" loading="lazy" referrerPolicy="no-referrer" className={`absolute inset-0 w-full h-full object-cover ${isCovered || more ? 'blur-xl scale-125 opacity-60' : 'transition-transform duration-700 group-hover:scale-105'}`} />
      {isCovered ? (
        <span className="absolute inset-0 flex flex-col items-center justify-center gap-1 text-white">
          <EyeOff size={20} />
          <span className="text-xs font-black uppercase tracking-wider">Spoiler</span>
          <span className="text-[10px] text-white/70">{de ? 'Klicken zum Zeigen' : 'Click to show'}</span>
        </span>
      ) : more ? (
        <span className="absolute inset-0 flex items-center justify-center text-2xl font-black text-white">+{more}</span>
      ) : (
        <>
          {text && <span className="absolute bottom-0 inset-x-0 px-3 pt-6 pb-2 bg-gradient-to-t from-black/90 to-transparent text-left text-[10px] font-bold text-white">{text}</span>}
          <span className="absolute inset-0 flex items-center justify-center group-hover:bg-black/25 transition-colors">
            <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transition-opacity" size={24} />
          </span>
        </>
      )}
    </button>
  );
}
