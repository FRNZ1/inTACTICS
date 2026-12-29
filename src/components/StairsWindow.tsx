import { X } from 'lucide-react';
import { useLanguage } from '../lib/i18n';
import { Img } from './Img';

export interface StairsExit {
  floor: number;
  floorName: string;
  /** Plan that shows the exit, and its picture. */
  plan: string;
  image: string;
  points: { x: number; y: number }[];
  ids: string[];
}

/** Part of the floor plan around one or more points. */
export function PlanCrop({ image, points, isInverted, className = 'w-full h-36 rounded-md' }: Pick<StairsExit, 'image' | 'points'> & { isInverted: boolean; className?: string }) {
  const x = points.reduce((sum, point) => sum + point.x, 0) / points.length;
  const y = points.reduce((sum, point) => sum + point.y, 0) / points.length;
  return (
    <span className={`relative block overflow-hidden bg-[#1b1d26] ${className}`}>
      <span className="absolute left-1/2 top-1/2 block w-[640px]" style={{ transform: `translate(-${x}%, -${y}%)` }}>
        <Img src={image} alt="" className="block w-full h-auto max-w-none" style={isInverted ? { filter: 'invert(1)' } : undefined} />
        {points.map((point) => (
          <span key={`${point.x}-${point.y}`} className="absolute w-5 h-5 -ml-2.5 -mt-2.5 rounded-md border-[3px] border-yellow-300 shadow-[0_0_0_2px_#000]" style={{ left: `${point.x}%`, top: `${point.y}%` }} />
        ))}
      </span>
    </span>
  );
}

/** Shows where stairs lead. With onTake the floors can be chosen, otherwise it is only a preview next to the mouse. */
export function StairsWindow({ x, y, exits, isInverted, onTake, onClose }: {
  x: number;
  y: number;
  exits: StairsExit[];
  isInverted: boolean;
  onTake?: (exit: StairsExit) => void;
  onClose: () => void;
}) {
  const { language } = useLanguage();
  const isGerman = language === 'de';
  if (exits.length === 0) return null;
  return (
    <div
      data-map-popup="true"
      data-stairs-window
      data-x={x}
      data-y={y}
      onPointerDown={(e) => e.stopPropagation()}
      onClick={(e) => e.stopPropagation()}
      onDoubleClick={(e) => e.stopPropagation()}
      className={`absolute z-[60] w-56 p-2.5 space-y-2.5 bg-[#0c0d12] border border-white/20 rounded-xl shadow-2xl overflow-y-auto overscroll-contain ${onTake ? 'pointer-events-auto cursor-default' : 'pointer-events-none'}`}
    >
      {onTake && (
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-bold text-white">{isGerman ? 'Wohin willst du?' : 'Where to?'}</p>
          <button type="button" onClick={onClose} aria-label={isGerman ? 'Schließen' : 'Close'} className="p-1 text-white/60 hover:text-white cursor-pointer"><X size={14} /></button>
        </div>
      )}
      {exits.map((exit) => {
        const content = (
          <>
            <span className="block mb-1.5 text-xs font-bold text-white">{isGerman ? 'Nach' : 'To'}: {exit.floorName}</span>
            <PlanCrop image={exit.image} points={exit.points} isInverted={isInverted} />
          </>
        );
        return onTake
          ? <button key={exit.floor} type="button" onClick={() => onTake(exit)} className="block w-full p-1.5 text-left rounded-lg bg-white/5 hover:bg-sky-700/60 border border-white/10 hover:border-sky-300 cursor-pointer">{content}</button>
          : <div key={exit.floor}>{content}</div>;
      })}
      {!onTake && <p className="text-[11px] text-white/70">{exits.length > 1 ? (isGerman ? 'Klick, um die Etage zu wählen.' : 'Click to choose the floor.') : (isGerman ? 'Klick, um dorthin zu wechseln.' : 'Click to go there.')}</p>}
    </div>
  );
}
