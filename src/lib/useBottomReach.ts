import { useCallback, useRef, useState } from 'react';

/** Distance from the bottom of the screen to the upper edge of an element that is fixed there. */
export function useBottomReach(initial: number): [(element: HTMLElement | null) => void, number] {
  const [reach, setReach] = useState(initial);
  const observer = useRef<ResizeObserver | null>(null);
  const measure = useCallback((element: HTMLElement | null) => {
    observer.current?.disconnect();
    if (!element) return;
    // Not the position on screen, because that still changes while the menu slides in.
    const update = () => {
      const bottom = parseFloat(getComputedStyle(element).bottom);
      if (element.offsetHeight && Number.isFinite(bottom)) setReach(Math.round(element.offsetHeight + bottom));
    };
    update();
    observer.current = new ResizeObserver(update);
    observer.current.observe(element);
  }, []);
  return [measure, reach];
}
