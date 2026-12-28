import { Img } from './Img';
import React, { useState } from 'react';
import { X, ArrowRightLeft, ShieldAlert, Zap, Target, Gauge, Crosshair, ChevronDown, Check, Sparkles } from 'lucide-react';
import { getWeaponStats } from '../lib/weaponStats';

interface PubgWeaponComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
  allWeapons: any[];
  initialWeaponA: any;
  initialWeaponB?: any;
}

export const PubgWeaponComparisonModal: React.FC<PubgWeaponComparisonModalProps> = ({
  isOpen,
  onClose,
  allWeapons,
  initialWeaponA,
  initialWeaponB,
}) => {
  if (!isOpen || !initialWeaponA) return null;

  // Find a smart default for weapon B if not provided
  const defaultWeaponB = initialWeaponB || allWeapons.find(w => w.id !== initialWeaponA.id) || initialWeaponA;

  const [weaponAId, setWeaponAId] = useState<string>(initialWeaponA.id);
  const [weaponBId, setWeaponBId] = useState<string>(defaultWeaponB.id);

  const weaponA = allWeapons.find(w => w.id === weaponAId) || initialWeaponA;
  const weaponB = allWeapons.find(w => w.id === weaponBId) || defaultWeaponB;

  const statsA = getWeaponStats(weaponA);
  const statsB = getWeaponStats(weaponB);

  // DPS Calculations (Damage * RPM / 60)
  const dpsA = Math.round((statsA.damage * statsA.fireRate) / 60);
  const dpsB = Math.round((statsB.damage * statsB.fireRate) / 60);

  // Max thresholds for relative progress bars
  const maxDamage = 220;
  const maxFireRate = 1250;
  const maxVelocity = 1000;
  const maxDps = 750;

  // Swap weapons
  const handleSwap = () => {
    const temp = weaponAId;
    setWeaponAId(weaponBId);
    setWeaponBId(temp);
  };

  // Determine tactical advantage
  const damageDiff = statsA.damage - statsB.damage;
  const fireRateDiff = statsA.fireRate - statsB.fireRate;
  const velocityDiff = statsA.velocity - statsB.velocity;
  const dpsDiff = dpsA - dpsB;

  // Common maps
  const mapsA = weaponA.maps || ['Erangel'];
  const mapsB = weaponB.maps || ['Erangel'];
  const sharedMaps = mapsA.filter((m: string) => mapsB.includes(m));

  return (
    <div 
      className="fixed inset-0 z-[10000] bg-black/90 backdrop-blur-2xl flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-fadeIn select-none"
      onClick={onClose}
    >
      <div 
        className="w-full max-w-5xl bg-[#08090d] border border-yellow-500/30 rounded-3xl overflow-hidden shadow-[0_20px_70px_rgba(0,0,0,0.95)] relative text-left my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top gold accent line */}
        <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-yellow-500/20 via-yellow-500 to-yellow-500/20" />

        {/* Modal Header */}
        <div className="p-4 sm:p-6 border-b border-white/10 flex items-center justify-between bg-black/40">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-yellow-500/10 border border-yellow-500/30 rounded-xl text-yellow-400">
              <ArrowRightLeft size={18} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-black uppercase tracking-widest text-yellow-500 bg-yellow-500/10 px-2 py-0.5 rounded border border-yellow-500/20">
                  Tactical Comparison
                </span>
                <span className="text-[10px] text-white/40 uppercase font-mono tracking-wider hidden sm:inline">
                  Side-by-Side Ballistics & Telemetry
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black uppercase italic tracking-tight text-white mt-1">
                Weapon Comparison: {weaponA.name} <span className="text-yellow-500 font-mono text-sm not-italic">vs</span> {weaponB.name}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleSwap}
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 bg-white/5 hover:bg-white/10 active:scale-95 border border-white/10 rounded-xl text-xs font-bold uppercase tracking-wider text-white transition-all"
              title="Swap weapon positions"
            >
              <ArrowRightLeft size={14} className="text-yellow-400" />
              <span>Swap</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 bg-white/5 hover:bg-white/10 text-white/70 hover:text-white rounded-full transition-colors border border-white/10"
              title="Close"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Main Side-by-Side Comparison Container */}
        <div className="p-4 sm:p-6 space-y-6 max-h-[82vh] overflow-y-auto no-scrollbar">
          
          {/* Top Weapon Selectors & Showcase Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 relative">
            
            {/* Center VS Badge on Desktop */}
            <div className="hidden md:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-black/90 border-2 border-yellow-500/60 shadow-[0_0_25px_rgba(234,179,8,0.4)] flex items-center justify-center font-black italic text-xs text-yellow-400 tracking-wider">
                VS
              </div>
            </div>

            {/* Weapon Column A */}
            <div className="bg-gradient-to-b from-white/[0.04] to-black/40 border border-white/10 rounded-2xl p-4 sm:p-5 flex flex-col justify-between relative overflow-hidden group">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[9px] font-mono font-black uppercase tracking-widest text-yellow-500 border border-yellow-500/30 px-2 py-0.5 rounded bg-yellow-500/10">
                    Weapon A (Baseline)
                  </span>
                  
                  {/* Dropdown Selector A */}
                  <div className="relative">
                    <select
                      value={weaponAId}
                      onChange={(e) => setWeaponAId(e.target.value)}
                      className="bg-black/80 border border-white/20 rounded-xl px-3 py-1.5 text-xs font-bold text-white uppercase outline-none focus:border-yellow-500 transition-colors appearance-none pr-8 cursor-pointer"
                    >
                      {allWeapons.map(w => (
                        <option key={w.id} value={w.id} className="bg-[#0b0c10] text-white">
                          {w.name} ({w.pubgCategory || w.type || 'Weapon'})
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-white/50 pointer-events-none" />
                  </div>
                </div>

                <div className="h-36 sm:h-44 flex items-center justify-center p-3 relative bg-black/40 rounded-xl border border-white/5 overflow-hidden">
                  {weaponA.image ? (
                    <Img 
                      src={weaponA.image} 
                      className="max-h-full max-w-full object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)] transition-transform duration-300 group-hover:scale-105" 
                      alt={weaponA.name} 
                      referrerPolicy="no-referrer" 
                    />
                  ) : (
                    <div className="text-white/20 uppercase font-mono text-xs">No Image</div>
                  )}
                </div>

                <div>
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className="text-[10px] font-mono text-yellow-400 font-bold bg-yellow-500/10 px-2 py-0.5 rounded border border-yellow-500/20">
                      {weaponA.pubgCategory || weaponA.type}
                    </span>
                    <span className="text-[10px] font-mono text-white/60 bg-white/5 px-2 py-0.5 rounded border border-white/10">
                      {weaponA.caliber || 'Standard Caliber'}
                    </span>
                    <span className="text-[10px] font-mono text-white/60 bg-white/5 px-2 py-0.5 rounded border border-white/10">
                      {weaponA.capacity || 'Magazine N/A'}
                    </span>
                  </div>
                  <h3 className="text-2xl font-black italic uppercase text-white tracking-tight">{weaponA.name}</h3>
                  <p className="text-xs text-white/50 mt-1 line-clamp-2 leading-relaxed">{weaponA.desc || 'No description available.'}</p>
                </div>
              </div>
            </div>

            {/* Weapon Column B */}
            <div className="bg-gradient-to-b from-white/[0.04] to-black/40 border border-white/10 rounded-2xl p-4 sm:p-5 flex flex-col justify-between relative overflow-hidden group">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[9px] font-mono font-black uppercase tracking-widest text-cyan-400 border border-cyan-500/30 px-2 py-0.5 rounded bg-cyan-500/10">
                    Weapon B (Comparison)
                  </span>

                  {/* Dropdown Selector B */}
                  <div className="relative">
                    <select
                      value={weaponBId}
                      onChange={(e) => setWeaponBId(e.target.value)}
                      className="bg-black/80 border border-white/20 rounded-xl px-3 py-1.5 text-xs font-bold text-white uppercase outline-none focus:border-cyan-500 transition-colors appearance-none pr-8 cursor-pointer"
                    >
                      {allWeapons.map(w => (
                        <option key={w.id} value={w.id} className="bg-[#0b0c10] text-white">
                          {w.name} ({w.pubgCategory || w.type || 'Weapon'})
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-white/50 pointer-events-none" />
                  </div>
                </div>

                <div className="h-36 sm:h-44 flex items-center justify-center p-3 relative bg-black/40 rounded-xl border border-white/5 overflow-hidden">
                  {weaponB.image ? (
                    <Img 
                      src={weaponB.image} 
                      className="max-h-full max-w-full object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)] transition-transform duration-300 group-hover:scale-105" 
                      alt={weaponB.name} 
                      referrerPolicy="no-referrer" 
                    />
                  ) : (
                    <div className="text-white/20 uppercase font-mono text-xs">No Image</div>
                  )}
                </div>

                <div>
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className="text-[10px] font-mono text-cyan-400 font-bold bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                      {weaponB.pubgCategory || weaponB.type}
                    </span>
                    <span className="text-[10px] font-mono text-white/60 bg-white/5 px-2 py-0.5 rounded border border-white/10">
                      {weaponB.caliber || 'Standard Caliber'}
                    </span>
                    <span className="text-[10px] font-mono text-white/60 bg-white/5 px-2 py-0.5 rounded border border-white/10">
                      {weaponB.capacity || 'Magazine N/A'}
                    </span>
                  </div>
                  <h3 className="text-2xl font-black italic uppercase text-white tracking-tight">{weaponB.name}</h3>
                  <p className="text-xs text-white/50 mt-1 line-clamp-2 leading-relaxed">{weaponB.desc || 'No description available.'}</p>
                </div>
              </div>
            </div>

          </div>

          {/* SIDE-BY-SIDE METRICS & STATS COMPARISON */}
          <div className="bg-black/60 border border-white/10 rounded-2xl p-4 sm:p-6 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h4 className="text-xs font-mono font-black uppercase tracking-widest text-white/70 flex items-center gap-2">
                <Target size={14} className="text-yellow-400" /> Ballistic Metrics & Tactical Performance Comparison
              </h4>
              <span className="text-[10px] font-mono text-white/40">Green = Tactical Advantage</span>
            </div>

            {/* 1. DAMAGE */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white">{weaponA.name}:</span>
                  <span className={`text-base font-black ${damageDiff > 0 ? 'text-emerald-400' : damageDiff < 0 ? 'text-white/60' : 'text-white'}`}>
                    {statsA.damage} DMG
                  </span>
                  {damageDiff > 0 && <span className="text-[10px] font-black text-emerald-400 bg-emerald-500/10 px-1.5 py-0.2 rounded">+{damageDiff}</span>}
                </div>

                <span className="text-white/40 font-bold uppercase tracking-wider text-[11px] font-sans">
                  Damage per Hit
                </span>

                <div className="flex items-center gap-2">
                  {damageDiff < 0 && <span className="text-[10px] font-black text-emerald-400 bg-emerald-500/10 px-1.5 py-0.2 rounded">+{Math.abs(damageDiff)}</span>}
                  <span className={`text-base font-black ${damageDiff < 0 ? 'text-emerald-400' : damageDiff > 0 ? 'text-white/60' : 'text-white'}`}>
                    {statsB.damage} DMG
                  </span>
                  <span className="font-bold text-white">{weaponB.name}</span>
                </div>
              </div>

              {/* Progress Comparison Bars */}
              <div className="grid grid-cols-2 gap-2 h-2.5">
                <div className="bg-white/5 rounded-full overflow-hidden flex justify-end">
                  <div 
                    className={`h-full rounded-full transition-all duration-500 ${damageDiff >= 0 ? 'bg-yellow-500' : 'bg-white/30'}`}
                    style={{ width: `${Math.min(100, (statsA.damage / maxDamage) * 100)}%` }}
                  />
                </div>
                <div className="bg-white/5 rounded-full overflow-hidden flex justify-start">
                  <div 
                    className={`h-full rounded-full transition-all duration-500 ${damageDiff <= 0 ? 'bg-cyan-400' : 'bg-white/30'}`}
                    style={{ width: `${Math.min(100, (statsB.damage / maxDamage) * 100)}%` }}
                  />
                </div>
              </div>
            </div>

            {/* 2. FIRE RATE (RPM) */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white">{weaponA.name}:</span>
                  <span className={`text-base font-black ${fireRateDiff > 0 ? 'text-emerald-400' : fireRateDiff < 0 ? 'text-white/60' : 'text-white'}`}>
                    {statsA.fireRate} RPM
                  </span>
                  {fireRateDiff > 0 && <span className="text-[10px] font-black text-emerald-400 bg-emerald-500/10 px-1.5 py-0.2 rounded">+{fireRateDiff}</span>}
                </div>

                <span className="text-white/40 font-bold uppercase tracking-wider text-[11px] font-sans">
                  Fire Rate (RPM)
                </span>

                <div className="flex items-center gap-2">
                  {fireRateDiff < 0 && <span className="text-[10px] font-black text-emerald-400 bg-emerald-500/10 px-1.5 py-0.2 rounded">+{Math.abs(fireRateDiff)}</span>}
                  <span className={`text-base font-black ${fireRateDiff < 0 ? 'text-emerald-400' : fireRateDiff > 0 ? 'text-white/60' : 'text-white'}`}>
                    {statsB.fireRate} RPM
                  </span>
                  <span className="font-bold text-white">{weaponB.name}</span>
                </div>
              </div>

              {/* Progress Comparison Bars */}
              <div className="grid grid-cols-2 gap-2 h-2.5">
                <div className="bg-white/5 rounded-full overflow-hidden flex justify-end">
                  <div 
                    className={`h-full rounded-full transition-all duration-500 ${fireRateDiff >= 0 ? 'bg-yellow-500' : 'bg-white/30'}`}
                    style={{ width: `${Math.min(100, (statsA.fireRate / maxFireRate) * 100)}%` }}
                  />
                </div>
                <div className="bg-white/5 rounded-full overflow-hidden flex justify-start">
                  <div 
                    className={`h-full rounded-full transition-all duration-500 ${fireRateDiff <= 0 ? 'bg-cyan-400' : 'bg-white/30'}`}
                    style={{ width: `${Math.min(100, (statsB.fireRate / maxFireRate) * 100)}%` }}
                  />
                </div>
              </div>
            </div>

            {/* 3. MUZZLE VELOCITY */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white">{weaponA.name}:</span>
                  <span className={`text-base font-black ${velocityDiff > 0 ? 'text-emerald-400' : velocityDiff < 0 ? 'text-white/60' : 'text-white'}`}>
                    {statsA.velocity} m/s
                  </span>
                  {velocityDiff > 0 && <span className="text-[10px] font-black text-emerald-400 bg-emerald-500/10 px-1.5 py-0.2 rounded">+{velocityDiff} m/s</span>}
                </div>

                <div className="text-center">
                  <span className="text-white/40 font-bold uppercase tracking-wider text-[11px] font-sans block">
                    Muzzle Velocity
                  </span>
                  <span className="text-[9px] text-white/30 font-mono">
                    Lower lead compensation & minimal bullet drop
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {velocityDiff < 0 && <span className="text-[10px] font-black text-emerald-400 bg-emerald-500/10 px-1.5 py-0.2 rounded">+{Math.abs(velocityDiff)} m/s</span>}
                  <span className={`text-base font-black ${velocityDiff < 0 ? 'text-emerald-400' : velocityDiff > 0 ? 'text-white/60' : 'text-white'}`}>
                    {statsB.velocity} m/s
                  </span>
                  <span className="font-bold text-white">{weaponB.name}</span>
                </div>
              </div>

              {/* Progress Comparison Bars */}
              <div className="grid grid-cols-2 gap-2 h-2.5">
                <div className="bg-white/5 rounded-full overflow-hidden flex justify-end">
                  <div 
                    className={`h-full rounded-full transition-all duration-500 ${velocityDiff >= 0 ? 'bg-yellow-500' : 'bg-white/30'}`}
                    style={{ width: `${Math.min(100, (statsA.velocity / maxVelocity) * 100)}%` }}
                  />
                </div>
                <div className="bg-white/5 rounded-full overflow-hidden flex justify-start">
                  <div 
                    className={`h-full rounded-full transition-all duration-500 ${velocityDiff <= 0 ? 'bg-cyan-400' : 'bg-white/30'}`}
                    style={{ width: `${Math.min(100, (statsB.velocity / maxVelocity) * 100)}%` }}
                  />
                </div>
              </div>
            </div>

            {/* 4. DPS (DAMAGE PER SECOND - REINE FEUERKRAFT) */}
            <div className="space-y-1.5 pt-2 border-t border-white/5">
              <div className="flex items-center justify-between text-xs font-mono">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white">{weaponA.name}:</span>
                  <span className={`text-base font-black ${dpsDiff > 0 ? 'text-emerald-400' : dpsDiff < 0 ? 'text-white/60' : 'text-white'}`}>
                    {dpsA} DPS
                  </span>
                  {dpsDiff > 0 && <span className="text-[10px] font-black text-emerald-400 bg-emerald-500/10 px-1.5 py-0.2 rounded">+{dpsDiff}</span>}
                </div>

                <span className="text-white/40 font-bold uppercase tracking-wider text-[11px] font-sans">
                  Theoretical Damage Output (DPS)
                </span>

                <div className="flex items-center gap-2">
                  {dpsDiff < 0 && <span className="text-[10px] font-black text-emerald-400 bg-emerald-500/10 px-1.5 py-0.2 rounded">+{Math.abs(dpsDiff)}</span>}
                  <span className={`text-base font-black ${dpsDiff < 0 ? 'text-emerald-400' : dpsDiff > 0 ? 'text-white/60' : 'text-white'}`}>
                    {dpsB} DPS
                  </span>
                  <span className="font-bold text-white">{weaponB.name}</span>
                </div>
              </div>

              {/* Progress Comparison Bars */}
              <div className="grid grid-cols-2 gap-2 h-2.5">
                <div className="bg-white/5 rounded-full overflow-hidden flex justify-end">
                  <div 
                    className={`h-full rounded-full transition-all duration-500 ${dpsDiff >= 0 ? 'bg-yellow-500' : 'bg-white/30'}`}
                    style={{ width: `${Math.min(100, (dpsA / maxDps) * 100)}%` }}
                  />
                </div>
                <div className="bg-white/5 rounded-full overflow-hidden flex justify-start">
                  <div 
                    className={`h-full rounded-full transition-all duration-500 ${dpsDiff <= 0 ? 'bg-cyan-400' : 'bg-white/30'}`}
                    style={{ width: `${Math.min(100, (dpsB / maxDps) * 100)}%` }}
                  />
                </div>
              </div>
            </div>

          </div>

          {/* TACTICAL DECISION-MAKING VERDICT */}
          <div className="p-4 sm:p-5 rounded-2xl bg-yellow-500/5 border border-yellow-500/20 text-left space-y-2">
            <div className="flex items-center gap-2 text-yellow-400 text-xs font-mono font-black uppercase tracking-wider">
              <Sparkles size={14} /> Tactical Deployment Profile & Decision Intel
            </div>

            <p className="text-xs text-white/80 leading-relaxed font-sans">
              {(() => {
                if (weaponA.id === weaponB.id) {
                  return 'Select two distinct weapons from the dropdowns above to view a tactical comparison of damage output, fire rate, and muzzle velocity.';
                }

                const bulletSpeedAdvantage = Math.abs(velocityDiff) > 80;
                const fasterBulletWep = velocityDiff > 0 ? weaponA.name : weaponB.name;
                const dpsAdvantage = Math.abs(dpsDiff) > 30;
                const higherDpsWep = dpsDiff > 0 ? weaponA.name : weaponB.name;

                let text = '';
                if (dpsAdvantage) {
                  text += `${higherDpsWep} dominates direct duels and CQB engagements due to higher DPS output (+${Math.abs(dpsDiff)} DMG/sec). `;
                } else {
                  text += `Both weapons feature closely matched damage output in close-quarters combat. `;
                }

                if (bulletSpeedAdvantage) {
                  text += `${fasterBulletWep} offers substantial advantages at mid-to-long ranges with ${Math.max(statsA.velocity, statsB.velocity)} m/s muzzle velocity (+${Math.abs(velocityDiff)} m/s), allowing targets to be engaged with less lead and minimal bullet drop.`;
                } else {
                  text += `Ballistic bullet velocities are closely matched (${statsA.velocity} vs ${statsB.velocity} m/s).`;
                }

                return text;
              })()}
            </p>

            {/* Tactical Notes from Weapon Config */}
            {(weaponA.tactical || weaponB.tactical) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-[11px] text-white/60">
                {weaponA.tactical && (
                  <div className="bg-black/30 p-2.5 rounded-xl border border-white/5">
                    <span className="font-bold text-yellow-400 block mb-0.5">{weaponA.name} Tip:</span>
                    {weaponA.tactical}
                  </div>
                )}
                {weaponB.tactical && (
                  <div className="bg-black/30 p-2.5 rounded-xl border border-white/5">
                    <span className="font-bold text-cyan-400 block mb-0.5">{weaponB.name} Tip:</span>
                    {weaponB.tactical}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Shared Map Spawn Info */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-white/[0.02] border border-white/5 rounded-xl text-xs">
            <span className="text-white/40 font-mono text-[10px] uppercase font-bold">
              Jointly Available on Maps:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {sharedMaps.length > 0 ? (
                sharedMaps.map((m: string, mIdx: number) => (
                  <span key={`${m}-${mIdx}`} className="px-2 py-0.5 bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 rounded text-[10px] font-semibold">
                    {m}
                  </span>
                ))
              ) : (
                <span className="text-white/30 italic text-[10px]">No shared map spawns</span>
              )}
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-5 border-t border-white/10 bg-black/40 flex items-center justify-between">
          <span className="text-[10px] font-mono text-white/40 uppercase hidden sm:inline">
            Intactics Ballistics Engine // PUBG Tactics Repository
          </span>
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2.5 bg-yellow-500 hover:bg-yellow-400 text-black font-black uppercase text-xs rounded-xl tracking-wider transition-all ml-auto shadow-[0_0_15px_rgba(234,179,8,0.3)]"
          >
            Close Comparison
          </button>
        </div>

      </div>
    </div>
  );
};
