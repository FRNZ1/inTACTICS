import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';

const GAP = 12;
const MIN_ROW = 112;

interface MapPageTopProps {
  /** Cover picture and texts, sets the height. */
  children: ReactNode;
  /** Card above the photos, for example the mission outcome. */
  sidebarTop?: ReactNode;
  heading?: ReactNode;
  photos: string[];
  /** With `more`, the tile stands for the photos that did not fit. */
  renderPhoto: (photo: string, index: number, className: string, more: number) => ReactNode;
}

/**
 * Top of a map page on a PC. All photos stand together beside the texts and end at the same height.
 * What does not fit is one click away in the gallery, so no photo ends up alone further down.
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

  const rowsThatFit = Math.max(1, Math.floor((room.height + GAP) / (MIN_ROW + GAP)));
  // One column as long as the photos keep a good shape, otherwise two.
  const isSingle = photos.length <= Math.max(1, Math.round(room.height / ((room.width * 9) / 16 + GAP)));
  const columns = isSingle ? 1 : 2;
  const shown = Math.min(photos.length, rowsThatFit * columns);
  // An odd number: the first photo takes the whole width.
  const isFirstWide = columns === 2 && shown % 2 === 1;
  const visible = isFirstWide && shown < photos.length ? shown - 1 : shown;
  const rows = Math.ceil(visible / columns);

  return (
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
          {room.width > 0 && visible > 0 && (
            <div
              className="flex-1 min-h-0 grid"
              style={{
                gap: GAP,
                gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
                gridTemplateRows: `repeat(${rows}, minmax(0, ${Math.round((room.width / columns) * 1.1)}px))`,
              }}
            >
              {photos.slice(0, visible).map((photo, i) => (
                <div key={photo} className={`min-h-0 ${i === 0 && isFirstWide && visible === shown ? 'col-span-2' : ''}`}>
                  {renderPhoto(photo, i, 'w-full h-full', i === visible - 1 && visible < photos.length ? photos.length - visible + 1 : 0)}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
