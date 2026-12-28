import React from 'react';
import { splitCardLayout } from '../lib/cardLayout';
import { User, HardHat, Target, ShieldCheck, Layers, Sparkles } from 'lucide-react';
import { useLanguage } from '../lib/i18n';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

const GlassCard: React.FC<GlassCardProps> = ({ children, className = '', onClick }) => (
  <div
    onClick={onClick}
    className={`relative group bg-[#0a0a0a]/50 backdrop-blur-md border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.7)] rounded-2xl md:rounded-[2rem] transition-all duration-300 overflow-hidden flex flex-col items-center justify-center ${onClick ? 'cursor-pointer hover:bg-white/[0.07] hover:border-white/20' : ''} ${splitCardLayout(className).outer}`}
  >
    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-20 pointer-events-none group-hover:opacity-40 transition-opacity duration-500" />
    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none opacity-30 group-hover:opacity-70 transition-opacity duration-500" />
    <div className={`relative z-10 w-full flex flex-col items-center justify-center p-3 sm:p-4 gap-1.5 sm:gap-2 text-center flex-grow ${splitCardLayout(className).inner}`}>{children}</div>
  </div>
);

export const SwatOperatorUI = ({ onSelectCategory }: { onSelectCategory: (cat: string) => void }) => {
  const { language } = useLanguage();

  return (
    <div className="flex flex-col items-center justify-center w-full py-4 sm:py-6 md:py-10 px-2 sm:px-4">
      <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white italic uppercase tracking-tighter mb-2 text-center">
        {language === 'de' ? 'TAKTIK-AUSRÜSTUNG' : 'TACTICAL LOADOUT'}
      </h2>
      <p className="text-white/40 font-mono text-[10px] sm:text-xs uppercase tracking-widest mb-6 sm:mb-10 text-center font-bold">
        {language === 'de' ? 'Operator Ausrüstungskonfiguration // RoN System' : 'Operator Equipment Configuration // RoN System'}
      </p>

      <div className="relative w-full max-w-4xl mx-auto min-h-[380px] sm:min-h-[440px] md:min-h-[480px] flex items-center justify-center mb-6 sm:mb-10">
        <div className="absolute inset-0 flex flex-col items-center justify-center opacity-[0.06] pointer-events-none z-0">
          <User className="w-56 h-56 sm:w-72 sm:h-72 md:w-96 md:h-96 text-white stroke-[1]" />
        </div>

        <div className="relative z-10 w-full h-full flex flex-col items-center justify-between py-2 sm:py-4 gap-4 sm:gap-6">
          {/* Top: Headwear */}
          <div className="w-full flex justify-center">
            <GlassCard 
              onClick={() => onSelectCategory('headwear')} 
              className="w-40 sm:w-44 md:w-48 h-24 sm:h-28 md:h-32 bg-black/70 hover:border-blue-500/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.25)]"
            >
              <HardHat size={28} className="text-white/70 group-hover:text-blue-400 transition-colors shrink-0" />
              <div className="text-center">
                <p className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] text-white/40">
                  {language === 'de' ? 'Slot' : 'Slot'}
                </p>
                <p className="text-xs sm:text-sm font-bold uppercase text-white font-black leading-tight">
                  {language === 'de' ? 'Kopfbedeckung' : 'Headwear'}
                </p>
              </div>
            </GlassCard>
          </div>

          {/* Middle: Armory & Armor */}
          <div className="w-full flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-8 md:gap-16 lg:gap-24 xl:gap-32 px-2">
            <GlassCard 
              onClick={() => onSelectCategory('armory')} 
              className="w-40 sm:w-44 md:w-48 h-24 sm:h-28 md:h-32 bg-black/70 hover:border-red-500/50 hover:shadow-[0_0_30px_rgba(239,68,68,0.25)]"
            >
              <Target size={28} className="text-white/70 group-hover:text-red-500 transition-colors shrink-0" />
              <div className="text-center">
                <p className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] text-white/40">
                  {language === 'de' ? 'Arsenal' : 'Arsenal'}
                </p>
                <p className="text-xs sm:text-sm font-bold uppercase text-white font-black leading-tight">
                  {language === 'de' ? 'Waffenkammer' : 'Armory'}
                </p>
              </div>
            </GlassCard>

            <GlassCard 
              onClick={() => onSelectCategory('armor')} 
              className="w-40 sm:w-44 md:w-48 h-24 sm:h-28 md:h-32 bg-black/70 hover:border-green-500/50 hover:shadow-[0_0_30px_rgba(34,197,94,0.25)]"
            >
              <ShieldCheck size={28} className="text-white/70 group-hover:text-green-500 transition-colors shrink-0" />
              <div className="text-center">
                <p className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] text-white/40">
                  {language === 'de' ? 'Schutz' : 'Protection'}
                </p>
                <p className="text-xs sm:text-sm font-bold uppercase text-white font-black leading-tight">
                  {language === 'de' ? 'Weste / Armor' : 'Plate / Armor'}
                </p>
              </div>
            </GlassCard>
          </div>

          {/* Bottom: Utilities & Customization */}
          <div className="w-full flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-8 md:gap-16 lg:gap-24 xl:gap-32 px-2">
            <GlassCard 
              onClick={() => onSelectCategory('utilities')} 
              className="w-40 sm:w-44 md:w-48 h-24 sm:h-28 md:h-32 bg-black/70 hover:border-orange-500/50 hover:shadow-[0_0_30px_rgba(249,115,22,0.25)]"
            >
              <Layers size={28} className="text-white/70 group-hover:text-orange-500 transition-colors shrink-0" />
              <div className="text-center">
                <p className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] text-white/40">
                  {language === 'de' ? 'Taktik' : 'Tactics'}
                </p>
                <p className="text-xs sm:text-sm font-bold uppercase text-white font-black leading-tight">
                  {language === 'de' ? 'Ausrüstung' : 'Utilities'}
                </p>
              </div>
            </GlassCard>

            <GlassCard 
              onClick={() => onSelectCategory('customization')} 
              className="w-40 sm:w-44 md:w-48 h-24 sm:h-28 md:h-32 bg-black/70 hover:border-purple-500/50 hover:shadow-[0_0_30px_rgba(168,85,247,0.25)]"
            >
              <Sparkles size={28} className="text-white/70 group-hover:text-purple-400 transition-colors shrink-0" />
              <div className="text-center">
                <p className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] text-white/40">
                  {language === 'de' ? 'Spind' : 'Locker'}
                </p>
                <p className="text-xs sm:text-sm font-bold uppercase text-white font-black leading-tight">
                  {language === 'de' ? 'Uniform & Skins' : 'Customization'}
                </p>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
};
