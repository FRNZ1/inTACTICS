import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, type PanInfo } from 'motion/react';
import { ChevronLeft, ChevronRight, EyeOff, X } from 'lucide-react';
import { fullSizeImage, localImage } from '../lib/localImage';
import { useLanguage } from '../lib/i18n';
import { showSpoiler, useIsCovered } from '../lib/spoilers';

export interface LightboxState {
  isOpen: boolean;
  images: string[];
  currentIndex: number;
  labels?: Record<string, { en: string; de: string }>;
}

interface Props {
  state: LightboxState;
  onChange: (state: LightboxState) => void;
}

const SWIPE_DISTANCE = 60;
const SWIPE_SPEED = 400;

/** Shows the shipped copy at once and swaps in the original file as soon as it has loaded. */
function SharpImage({ src, alt }: { src: string; alt: string }) {
  const [loaded, setLoaded] = useState<string | null>(null);
  const copy = localImage(src);
  const full = fullSizeImage(src);

  useEffect(() => {
    if (copy === full) return;
    const image = new Image();
    image.referrerPolicy = 'no-referrer';
    image.onload = () => setLoaded(full);
    image.src = full;
    return () => {
      image.onload = null;
    };
  }, [copy, full]);

  return (
    <img
      src={loaded === full ? full : copy}
      alt={alt}
      draggable={false}
      referrerPolicy="no-referrer"
      className="max-w-full max-h-full w-[1920px] object-contain select-none"
    />
  );
}

/** Full screen gallery: swipe on touch screens, arrow buttons and arrow keys on a computer. */
export function MediaLightbox({ state, onChange }: Props) {
  const { language } = useLanguage();
  const de = language === 'de';
  const { isOpen, images, currentIndex, labels } = state;
  const count = images.length;
  const visible = isOpen && count > 0;
  const isCovered = useIsCovered(images[currentIndex]);
  const [direction, setDirection] = useState(1);
  const dragged = useRef(false);

  const close = useCallback(() => onChange({ isOpen: false, images: [], currentIndex: 0 }), [onChange]);
  const go = useCallback(
    (step: 1 | -1) => {
      if (count < 2) return;
      setDirection(step);
      onChange({ ...state, currentIndex: (currentIndex + step + count) % count });
    },
    [count, currentIndex, onChange, state],
  );

  useEffect(() => {
    if (!visible) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') go(1);
      else if (event.key === 'ArrowLeft') go(-1);
      else if (event.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [visible, go, close]);

  useEffect(() => {
    if (!visible) return;
    const { overflow } = document.documentElement.style;
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = overflow;
    };
  }, [visible]);

  const onDragEnd = (_: unknown, { offset, velocity }: PanInfo) => {
    if (offset.x < -SWIPE_DISTANCE || velocity.x < -SWIPE_SPEED) go(1);
    else if (offset.x > SWIPE_DISTANCE || velocity.x > SWIPE_SPEED) go(-1);
    // The click that ends a drag must not close the gallery.
    setTimeout(() => {
      dragged.current = false;
    }, 0);
  };

  const src = images[currentIndex];
  const label = src ? labels?.[src]?.[de ? 'de' : 'en'] : undefined;
  const arrow =
    'hidden md:flex absolute top-1/2 -translate-y-1/2 z-20 p-4 rounded-full bg-black/60 border border-white/15 text-white hover:bg-white/20 transition-colors cursor-pointer';

  return createPortal(
    <AnimatePresence>
      {visible && (
        <motion.div
          key="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={de ? 'Bildergalerie' : 'Picture gallery'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[1300] flex flex-col bg-black/95 backdrop-blur-md overflow-hidden"
        >
          <button
            aria-label={de ? 'Schließen' : 'Close'}
            className="absolute top-6 right-6 p-3 bg-black/60 border border-white/15 text-white rounded-full hover:bg-red-500 z-30 cursor-pointer"
            onClick={close}
          >
            <X size={24} />
          </button>

          <div className="relative flex-1 min-h-0">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={{
                  enter: (d: number) => ({ x: d * 240, opacity: 0 }),
                  center: { x: 0, opacity: 1 },
                  leave: (d: number) => ({ x: d * -240, opacity: 0 }),
                }}
                initial="enter"
                animate="center"
                exit="leave"
                transition={{ type: 'spring', stiffness: 380, damping: 36 }}
                drag={count > 1 ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.7}
                onDragStart={() => {
                  dragged.current = true;
                }}
                onDragEnd={onDragEnd}
                onClick={(event) => {
                  if (event.target === event.currentTarget && !dragged.current) close();
                }}
                className="absolute inset-0 flex items-center justify-center p-4 pt-20 md:px-24 md:py-8 touch-pan-y"
              >
                {isCovered ? (
                  <button
                    type="button"
                    onClick={() => !dragged.current && showSpoiler(src)}
                    className="flex flex-col items-center justify-center gap-2 w-full max-w-2xl aspect-video rounded-3xl bg-zinc-900 border border-white/15 text-white cursor-pointer"
                  >
                    <EyeOff size={32} />
                    <span className="text-lg font-black uppercase">Spoiler</span>
                    <span className="text-sm text-white/70">{de ? 'Klicken zum Zeigen' : 'Click to show'}</span>
                  </button>
                ) : <SharpImage src={src} alt={label ?? ''} />}
              </motion.div>
            </AnimatePresence>

            {count > 1 && (
              <>
                <button aria-label={de ? 'Vorheriges Bild' : 'Previous picture'} className={`${arrow} left-5`} onClick={() => go(-1)}>
                  <ChevronLeft size={28} />
                </button>
                <button aria-label={de ? 'Nächstes Bild' : 'Next picture'} className={`${arrow} right-5`} onClick={() => go(1)}>
                  <ChevronRight size={28} />
                </button>
              </>
            )}
          </div>

          <div className="shrink-0 flex items-center justify-center gap-4 px-5 pt-3 pb-8 text-sm text-white">
            {label && !isCovered && <span className="font-bold">{label}</span>}
            {count > 1 && <span className="font-mono text-white/60">{currentIndex + 1} / {count}</span>}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
