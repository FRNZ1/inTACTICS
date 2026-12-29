import { useLayoutEffect, useRef } from 'react';

/**
 * Background of the chosen button in a row. It slides to the new choice instead of jumping.
 * Place it inside a `relative` row and give the chosen button `data-chosen="true"`.
 */
export function SlidingHighlight({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  const place = () => {
    const box = ref.current;
    const chosen = box?.parentElement?.querySelector<HTMLElement>(':scope > [data-chosen="true"]');
    if (!box) return;
    box.style.opacity = chosen ? '1' : '0';
    if (!chosen) return;
    box.style.width = `${chosen.offsetWidth}px`;
    box.style.height = `${chosen.offsetHeight}px`;
    box.style.transform = `translate(${chosen.offsetLeft}px, ${chosen.offsetTop}px)`;
  };

  useLayoutEffect(place);
  useLayoutEffect(() => {
    const observer = new ResizeObserver(place);
    for (const element of ref.current?.parentElement?.children || []) observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <span ref={ref} aria-hidden="true" className={`absolute left-0 top-0 pointer-events-none transition-[transform,width,opacity] duration-200 ease-out motion-reduce:transition-none ${className}`} />;
}
