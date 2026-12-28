import type { ReactNode } from 'react';
import { CalendarDays, Clock, FileText, Lightbulb, MapPin, Users } from 'lucide-react';

interface CaseFile {
  caseName?: string;
  date?: string;
  time?: string;
  location?: string;
  groups?: string;
  tip?: string;
  tip_de?: string;
}

const formatDate = (iso: string, language: string) => {
  const [year, month, day] = iso.split('-').map(Number);
  return new Intl.DateTimeFormat(language === 'de' ? 'de-DE' : 'en-GB', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
  }).format(new Date(Date.UTC(year, month - 1, day)));
};

/** Case facts and a short tactical note for a Ready or Not mission. Renders nothing without data. */
export function MissionCaseFile({ caseFile, language, compact = false }: { caseFile?: CaseFile; language: string; compact?: boolean }) {
  if (!caseFile) return null;
  const de = language === 'de';
  const tip = de ? caseFile.tip_de || caseFile.tip : caseFile.tip;
  const facts: [string, ReactNode, string | undefined][] = [
    [de ? 'Fallname' : 'Case', <FileText size={13} />, caseFile.caseName],
    [de ? 'Datum' : 'Date', <CalendarDays size={13} />, caseFile.date && formatDate(caseFile.date, language)],
    [de ? 'Uhrzeit' : 'Time', <Clock size={13} />, caseFile.time],
    [de ? 'Gruppen' : 'Groups', <Users size={13} />, caseFile.groups],
    [de ? 'Einsatzort' : 'Location', <MapPin size={13} />, caseFile.location]
  ];
  const card = `rounded-[1.5rem] border border-white/5 bg-black/20 backdrop-blur-[45px] ${compact ? 'p-5' : 'p-6 md:p-10'}`;
  const heading = 'text-red-500 font-black uppercase text-[10px] tracking-widest';
  const text = `text-gray-200 leading-relaxed ${compact ? 'text-xs' : 'text-sm md:text-[15px]'}`;

  return (
    <div className={`grid grid-cols-1 ${compact ? 'gap-4' : 'gap-6 md:gap-8'}`} data-testid="case-file">
      <section className={card}>
        <h3 className={`${heading} mb-4`}>{de ? 'Fallakte' : 'Case File'}</h3>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-5">
          {facts.filter(([, , value]) => value).map(([label, icon, value]) => (
            <div key={label} className={label === facts[4][0] ? 'col-span-2' : ''}>
              <dt className="flex items-center gap-2 text-[10px] uppercase tracking-wider font-bold text-white/50 mb-1.5">{icon}{label}</dt>
              <dd className={`${text} break-words`}>{value}</dd>
            </div>
          ))}
        </dl>
      </section>
      {tip && (
        <section className={card}>
          <h3 className={`${heading} mb-3 flex items-center gap-2`}><Lightbulb size={13} />{de ? 'Taktischer Hinweis' : 'Tactical Note'}</h3>
          <p className={text}>{tip}</p>
        </section>
      )}
    </div>
  );
}
