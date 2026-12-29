import { useEffect } from 'react';

const PERSPECTIVE = 1400;
const SCALE = 1.02;
const MAX_ANGLE = 6;

/**
 * Leans the card under the mouse towards it. One listener serves the whole page and only that one
 * card moves, so long lists stay as fast as without the effect. Touch screens and people who
 * prefer less motion do not get it.
 */
export function useCardTilt() {
  useEffect(() => {
    const allowed = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let card: HTMLElement | null = null;
    /** Place of the card at rest: measuring it while it leans would make it tremble. */
    let rest: DOMRect | null = null;
    let frame = 0;
    let mouse = { x: 0, y: 0 };

    const release = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      if (card) {
        card.style.transform = '';
        delete card.dataset.tilting;
      }
      card = null;
      rest = null;
    };

    const lean = () => {
      frame = 0;
      if (!card || !rest) return;
      const x = Math.max(-0.5, Math.min(0.5, (mouse.x - rest.left) / rest.width - 0.5));
      const y = Math.max(-0.5, Math.min(0.5, (mouse.y - rest.top) / rest.height - 0.5));
      // The enlargement has to hide what perspective takes away, otherwise the edge slips from under the mouse.
      const angle = (side: number) => Math.min(MAX_ANGLE, (Math.asin(Math.min(1, ((SCALE - 1) * 0.7 * PERSPECTIVE) / (side / 2))) * 180) / Math.PI);
      card.style.transform = `perspective(${PERSPECTIVE}px) rotateX(${(-2 * y * angle(rest.height)).toFixed(2)}deg) rotateY(${(2 * x * angle(rest.width)).toFixed(2)}deg) scale(${SCALE})`;
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || !allowed.matches) return release();
      const next = (event.target as Element | null)?.closest?.<HTMLElement>('[data-tilt]') ?? null;
      if (next !== card) {
        release();
        card = next;
        if (card) {
          rest = card.getBoundingClientRect();
          card.dataset.tilting = 'true';
        }
      }
      if (!card) return;
      mouse = { x: event.clientX, y: event.clientY };
      if (!frame) frame = requestAnimationFrame(lean);
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', release);
    window.addEventListener('scroll', release, { passive: true, capture: true });
    return () => {
      release();
      document.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', release);
      window.removeEventListener('scroll', release, { capture: true });
    };
  }, []);
}
