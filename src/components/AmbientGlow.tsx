import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

/**
 * Soft light as a gradient. A CSS blur of this size would be recalculated for every frame of the
 * animation and slow down the whole page, a gradient only gets moved.
 */
const SOFT = [[0, 0.96], [20, 0.92], [35, 0.82], [50, 0.62], [62, 0.42], [74, 0.23], [86, 0.09], [100, 0]];
const glow = (rgb: string, strength: number) => ({
  background: `radial-gradient(closest-side, ${SOFT.map(([at, share]) => `rgba(${rgb}, ${(strength * share).toFixed(4)}) ${at}%`).join(', ')})`,
  willChange: 'transform, opacity',
});

type Side = 'blue' | 'red';
const BLUE_POSITIONS = ['top-[-25%] left-[-25%]', 'top-[20%] left-[-30%]', 'bottom-[-25%] left-[-25%]'];
const RED_POSITIONS = ['top-[20%] right-[-25%]', 'bottom-[-25%] right-[-25%]'];
const oneOf = (list: string[]) => list[Math.floor(Math.random() * list.length)];

/** Blue and red police lights that take turns at changing places. */
function PoliceLights() {
  const [light, setLight] = useState<{ side: Side; position: string }>({ side: 'blue', position: BLUE_POSITIONS[0] });

  useEffect(() => {
    const interval = setInterval(() => {
      setLight(prev => prev.side === 'blue'
        ? { side: 'red', position: oneOf(RED_POSITIONS) }
        : { side: 'blue', position: oneOf(BLUE_POSITIONS) });
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  const isBlue = light.side === 'blue';
  const peak = isBlue ? 0.7 : 0.65;
  return (
    <motion.div
      key={`${light.side}-${light.position}`}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: [0, peak, peak, 0], scale: [0.95, 1.1, 1.1, 0.95] }}
      transition={{ duration: 2.0, times: [0, 0.3, 0.7, 1], ease: 'easeInOut' }}
      className={`absolute ${isBlue ? 'w-[85%] h-[85%]' : 'w-[80%] h-[80%]'} ${light.position}`}
    >
      <div className="absolute -inset-[280px]" style={isBlue ? glow('37, 99, 235', 0.35) : glow('220, 38, 38', 0.3)} />
    </motion.div>
  );
}

/** Moving light behind the pages: police lights, or the golden radar for PUBG. */
export function AmbientGlow({ tab }: { tab: string }) {
  return (
    <>
      <AnimatePresence>
        {tab !== 'pubg' && (
          <motion.div
            key="police-lights"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.0, ease: 'easeInOut' }}
            className="absolute inset-0 pointer-events-none"
          >
            <PoliceLights />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {tab === 'pubg' && (
          <motion.div
            key="pubg-ambient-glow"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            className="absolute inset-0 pointer-events-none overflow-hidden"
          >
            {/* Pulsing hazard airdrop orange-yellow light */}
            <motion.div
              animate={{ scale: [1, 1.18, 1], opacity: [0.15, 0.35, 0.15] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-[-10%] right-[-10%] w-[85%] h-[85%]"
            >
              <div className="absolute -inset-[280px]" style={glow('234, 179, 8', 0.15)} />
            </motion.div>
            <motion.div
              animate={{ scale: [1.1, 0.9, 1.1], opacity: [0.1, 0.28, 0.1] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-[-15%] left-[-15%] w-[80%] h-[80%]"
            >
              <div className="absolute -inset-[280px]" style={glow('217, 119, 6', 0.1)} />
            </motion.div>

            {/* Tactical golden scan line */}
            <motion.div
              animate={{ y: ['-20vh', '120vh'], opacity: [0, 0.6, 0.6, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', times: [0, 0.1, 0.9, 1] }}
              className="absolute inset-x-0 h-[3px] bg-gradient-to-r from-transparent via-yellow-500/20 to-transparent"
            />

            {/* Slow-rotating radar circles */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-yellow-500/[0.03] border-dashed"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full border border-amber-500/[0.02]"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
