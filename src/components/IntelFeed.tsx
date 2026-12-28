import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Activity, ArrowRight, CalendarDays, ChevronLeft, Lightbulb, MapPin } from 'lucide-react';
import { Img } from './Img';
import { INTEL_NEWS, type NewsType } from '../data/intel_news';
import { getLocalizedMapField, getLocalizedPubgMapField, type Language } from '../lib/i18n';

export interface FeedEntry {
  id: string;
  mapId: string;
  type: NewsType;
  headline: string;
  text: string;
  /** Second paragraph of the article. */
  details: string;
  tip: string;
  image: string;
  /** Place and time inside the game world, or when the squad finished the mission. */
  when: string;
  place: string;
  map: any;
}

const TYPE_STYLE: Record<NewsType, string> = {
  CRITICAL: 'text-red-300 bg-red-600/25 border-red-500/40',
  FLASH: 'text-orange-300 bg-orange-600/25 border-orange-500/40',
  UPDATE: 'text-yellow-200 bg-yellow-600/25 border-yellow-500/40',
  INTEL: 'text-blue-200 bg-blue-600/25 border-blue-500/40',
};
const TYPE_LABEL: Record<NewsType, { de: string; en: string }> = {
  CRITICAL: { de: 'Eilmeldung', en: 'Breaking' },
  FLASH: { de: 'Einsatz', en: 'Operation' },
  UPDATE: { de: 'Ermittlung', en: 'Investigation' },
  INTEL: { de: 'Aufklärung', en: 'Recon' },
};
const ROTATE_MS = 9000;

const formatDay = (iso: string, language: Language) =>
  new Intl.DateTimeFormat(language === 'de' ? 'de-DE' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`));

/** Joins the news list with the maps, so text and pictures follow Superadmin edits. */
export function buildFeed(maps: any[], language: Language): FeedEntry[] {
  return INTEL_NEWS.flatMap(news => {
    const map = maps.find(m => m.id === news.mapId);
    if (!map) return [];
    const isPubg = map.game === 'pubg';
    const photo = (map.screenshots || []).find((url: string) => map.screenshotLabels?.[url]?.de === news.shot);
    const caseFile = map.caseFile || {};
    return [{
      id: news.id,
      mapId: news.mapId,
      type: news.type,
      headline: news.headline[language],
      text: isPubg ? getLocalizedPubgMapField(map, 'info', language) : getLocalizedMapField(map, 'situation', language),
      details: isPubg ? getLocalizedPubgMapField(map, 'secrets', language) : getLocalizedMapField(map, 'suspects', language),
      tip: (language === 'de' ? caseFile.tip_de || caseFile.tip : caseFile.tip) || '',
      image: photo || map.image,
      when: caseFile.date ? [formatDay(caseFile.date, language), caseFile.time].filter(Boolean).join(', ') : '',
      place: caseFile.location || map.name,
      map,
    }];
  });
}

const Badge = ({ type, language }: { type: NewsType; language: Language }) => (
  <span className={`inline-block px-2.5 py-1 rounded-md border text-[10px] font-bold ${TYPE_STYLE[type]}`}>{TYPE_LABEL[type][language]}</span>
);

export function IntelFeed({ entries, language, onOpen, onHover }: { entries: FeedEntry[]; language: Language; onOpen: (entry: FeedEntry) => void; onHover: (image: string | null) => void }) {
  const de = language === 'de';
  const [filter, setFilter] = useState<'all' | 'ron' | 'pubg'>('all');
  const [lead, setLead] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const list = useMemo(() => entries.filter(e => filter === 'all' || e.map.game === filter), [entries, filter]);
  const top = list.length ? list[lead % list.length] : undefined;

  useEffect(() => setLead(0), [filter]);
  useEffect(() => {
    if (isPaused || list.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setTimeout(() => setLead(current => (current + 1) % list.length), ROTATE_MS);
    return () => clearTimeout(timer);
  }, [lead, isPaused, list.length]);

  if (!top) return null;
  return (
    <div className="space-y-5" onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => { setIsPaused(false); onHover(null); }}>
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/10">
        <h3 className="flex items-center gap-2 text-lg md:text-xl font-black italic uppercase text-white tracking-tight">
          <Activity size={18} className="text-red-500 animate-pulse shrink-0" /> Live Intel Feed
        </h3>
        <div className="flex gap-1 p-1 rounded-full bg-white/5 border border-white/10">
          {([['all', de ? 'Alle' : 'All'], ['ron', 'Ready or Not'], ['pubg', 'PUBG']] as const).map(([id, label]) => (
            <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)} className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${filter === id ? 'bg-white text-black' : 'text-white/60 hover:text-white'}`}>{label}</button>
          ))}
        </div>
      </div>

      <button type="button" data-testid="intel-lead" onClick={() => onOpen(top)} onMouseEnter={() => onHover(top.image)} className="group relative block w-full h-[250px] md:h-[300px] rounded-2xl overflow-hidden border border-white/10 hover:border-white/30 transition-colors text-left cursor-pointer bg-black">
        <AnimatePresence initial={false}>
          <motion.div key={top.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }} className="absolute inset-0">
            <Img src={top.image} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 md:p-6 space-y-2.5">
              <Badge type={top.type} language={language} />
              <h4 className="text-xl md:text-2xl font-black text-white leading-tight tracking-tight text-balance">{top.headline}</h4>
              <p className="text-sm text-white/75 leading-relaxed line-clamp-2 max-w-2xl">{top.text}</p>
              <p className="text-xs text-white/55 truncate">{[top.place, top.when].filter(Boolean).join(' · ')}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </button>

      <div className="h-[390px] overflow-y-auto overscroll-contain pr-2 custom-scrollbar divide-y divide-white/5">
        {list.filter(entry => entry !== top).map(entry => (
          <button key={entry.id} type="button" onClick={() => onOpen(entry)} onMouseEnter={() => onHover(entry.image)} className="group w-full flex gap-4 py-3.5 text-left cursor-pointer">
            <span className="w-28 sm:w-36 aspect-video shrink-0 rounded-xl overflow-hidden border border-white/10 bg-black">
              <Img src={entry.image} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" referrerPolicy="no-referrer" />
            </span>
            <span className="min-w-0 flex-1 flex flex-col justify-center gap-1.5">
              <span className="text-sm font-bold text-white leading-snug group-hover:text-blue-300 transition-colors line-clamp-2">{entry.headline}</span>
              <span className="hidden sm:[display:-webkit-box] text-xs text-white/55 leading-relaxed line-clamp-1">{entry.text}</span>
              <span className="text-[11px] text-white/45 truncate">{[TYPE_LABEL[entry.type][language], entry.map.name, entry.when].filter(Boolean).join(' · ')}</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function IntelArticle({ entry, language, onBack, onOpenMap, onPhoto }: { entry: FeedEntry; language: Language; onBack: () => void; onOpenMap: () => void; onPhoto: (index: number) => void }) {
  const de = language === 'de';
  const photos: string[] = entry.map.screenshots || [];
  return (
    <motion.article initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="pb-32 md:pb-20 space-y-6 md:space-y-8 max-w-4xl mx-auto text-left">
      <button type="button" onClick={onBack} className="flex items-center gap-2 text-white/70 hover:text-white bg-white/10 px-4 md:px-6 py-3 rounded-full border border-white/10 transition-all text-xs md:text-sm cursor-pointer"><ChevronLeft size={18} /> {de ? 'Zurück' : 'Back'}</button>
      <div className="rounded-3xl overflow-hidden border border-white/10 bg-[#0a0a0c]/80">
        <Img src={entry.image} alt="" className="w-full aspect-video object-cover" referrerPolicy="no-referrer" />
        <div className="p-6 md:p-12 space-y-6">
          <Badge type={entry.type} language={language} />
          <h1 className="text-3xl md:text-5xl font-black text-white leading-[1.1] tracking-tight text-balance">{entry.headline}</h1>
          <p className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/60">
            <span className="flex items-center gap-2"><MapPin size={14} /> {entry.place}</span>
            {entry.when && <span className="flex items-center gap-2"><CalendarDays size={14} /> {entry.when}</span>}
          </p>
          <div className="space-y-4 text-gray-200 text-base md:text-lg leading-relaxed max-w-[65ch]">
            <p>{entry.text}</p>
            {entry.details && <p>{entry.details}</p>}
          </div>
          {entry.tip && (
            <p className="flex gap-3 p-5 rounded-2xl bg-white/5 border border-white/10 text-sm text-white/80 leading-relaxed"><Lightbulb size={18} className="text-yellow-400 shrink-0 mt-0.5" /> {entry.tip}</p>
          )}
          {photos.length > 1 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {photos.slice(0, 8).map((photo, index) => (
                <button key={photo} type="button" onClick={() => onPhoto(index)} aria-label={entry.map.screenshotLabels?.[photo]?.[language] || (de ? 'Foto öffnen' : 'Open photo')} className="aspect-video rounded-xl overflow-hidden border border-white/10 hover:border-white/40 cursor-pointer">
                  <Img src={photo} alt="" loading="lazy" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          )}
          <button type="button" onClick={onOpenMap} className={`w-full flex items-center justify-center gap-2 py-4 rounded-xl font-black text-sm cursor-pointer ${entry.map.game === 'pubg' ? 'bg-yellow-500 hover:bg-yellow-400 text-black' : 'bg-red-600 hover:bg-red-500 text-white'}`}>
            {entry.map.name} {de ? 'öffnen' : ''} <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
