import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';

const GAP = 16;

interface MapPageTopProps {
  /** Cover picture and texts, sets the height. */
  children: ReactNode;
  /** Card above the photos, for example the mission outcome. */
  sidebarTop?: ReactNode;
  heading?: ReactNode;
  photos: string[];
  renderPhoto: (photo: string, index: number, className: string) => ReactNode;
}

/**
 * Top of a map page on a PC. The photos beside the texts end at the same height as the texts,
 * the others follow below in rows over the whole width. So nothing stays empty beside the sections after it.
 */
export function MapPageTop({ children, sidebarTop, heading, photos, renderPhoto }: MapPageTopProps) {
  const texts = useRef<HTMLDivElement>(null);
  const above = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState({ height: 0, width: 0 });

  useLayoutEffect(() => {
    const measure = () => {
      if (!texts.current || !above.current) return;
      const height = Math.round(texts.current.offsetHeight - above.current.offsetHeight);
      const width = above.current.offsetWidth;
      setRoom(prev => (prev.height === height && prev.width === width ? prev : { height, width }));
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (texts.current) observer.observe(texts.current);
    if (above.current) observer.observe(above.current);
    return () => observer.disconnect();
  }, []);

  const photoHeight = (room.width * 9) / 16;
  let beside = photoHeight ? Math.min(photos.length, Math.max(1, Math.round(room.height / (photoHeight + GAP)))) : 0;
  // A single photo over the whole width would be far too large.
  if (photos.length - beside === 1 && beside > 1) beside -= 1;

  const below = photos.slice(beside);
  // Rows of about four, evenly filled: five photos become three and two, not four and one.
  const rowCount = Math.ceil(below.length / 4);
  const rows = Array.from({ length: rowCount }, (_, r) => {
    const start = Math.ceil((r * below.length) / rowCount);
    return { start, photos: below.slice(start, Math.ceil(((r + 1) * below.length) / rowCount)) };
  });

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-3 gap-6 md:gap-10">
        <div className="col-span-2">
          <div ref={texts} className="space-y-6 md:space-y-8">{children}</div>
        </div>
        <div className="relative">
          <div className="absolute inset-0 flex flex-col">
            <div ref={above} className="shrink-0">
              {sidebarTop}
              {heading && <div className={`${sidebarTop ? 'pt-8' : ''} pb-4`}>{heading}</div>}
            </div>
            <div className="flex-1 min-h-0 flex flex-col gap-4">
              {photos.slice(0, beside).map((photo, i) => (
                <div key={photo} className="flex-1 min-h-0" style={{ maxHeight: photoHeight * 1.4 }}>{renderPhoto(photo, i, 'h-full')}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {rows.length > 0 && photoHeight > 0 && (
        <div className="space-y-4">
          {rows.map(row => (
            <div key={row.start} className="flex gap-4">
              {row.photos.map((photo, i) => (
                <div key={photo} className="flex-1 min-w-0 h-[200px] xl:h-[230px]">{renderPhoto(photo, beside + row.start + i, 'h-full')}</div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
