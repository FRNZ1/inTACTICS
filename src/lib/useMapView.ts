import { useEffect, useLayoutEffect, useMemo, useRef, useState, type RefObject } from 'react';

interface View {
  x: number;
  y: number;
  scale: number;
}

const MIN_SCALE = 0.6;
const MAX_SCALE = 5;
const EASE_MS = 90;
const WHEEL_PAUSE_MS = 250;
/** This much of the map always stays inside the frame. */
const KEEP_VISIBLE = 120;
const EDGE = 12;
const MARKER_GAP = 26;

const limit = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

/**
 * Pan and zoom of the blueprint. The view is written straight to the DOM on every frame, because re-rendering the
 * whole planner per wheel event is what made zooming stutter. React only learns whether the map is zoomed at all.
 *
 * Expected inside the frame: [data-map-pan] around [data-blueprint-canvas], and optionally a [data-map-popup] with
 * data-x/data-y (percent on the map). Markers scale with var(--marker-scale) and so keep about the same size.
 */
export function useMapView(fullRef: RefObject<HTMLElement | null>, previewRef: RefObject<HTMLElement | null>, isFullscreen: boolean) {
  const [isZoomed, setIsZoomed] = useState(false);
  const labelRef = useRef<HTMLSpanElement | null>(null);
  const isFullscreenRef = useRef(isFullscreen);
  isFullscreenRef.current = isFullscreen;

  const view = useMemo(() => {
    const now: View = { x: 0, y: 0, scale: 1 };
    const goal: View = { ...now };
    let frame = 0;
    let lastTime = 0;
    /** Point to look at. The size of a new floor plan is only known once its picture has loaded. */
    let focus: (View & { until: number }) | null = null;

    const getFrame = () => (isFullscreenRef.current ? fullRef.current : previewRef.current);
    const getCanvas = (box: HTMLElement) => box.querySelector<HTMLElement>('[data-blueprint-canvas]');

    const placePopup = (box: HTMLElement, canvas: HTMLElement) => {
      const popup = box.querySelector<HTMLElement>('[data-map-popup]');
      if (!popup) return;
      const width = box.clientWidth;
      const height = box.clientHeight;
      const x = width / 2 + now.x + (Number(popup.dataset.x) / 100 - 0.5) * canvas.offsetWidth * now.scale;
      const y = height / 2 + now.y + (Number(popup.dataset.y) / 100 - 0.5) * canvas.offsetHeight * now.scale;
      const top = isFullscreenRef.current ? 84 : 56;
      popup.style.maxHeight = `${height - top - EDGE}px`;
      const w = popup.offsetWidth;
      const h = popup.offsetHeight;
      const fitsRight = x + MARKER_GAP + w <= width - EDGE;
      const left = fitsRight ? x + MARKER_GAP : x - MARKER_GAP - w;
      // In the planner the objective list lies on the left and the buttons lie on the right.
      const full = isFullscreenRef.current;
      const panel = full ? box.parentElement?.querySelector<HTMLElement>('[data-map-panel]')?.getBoundingClientRect() : undefined;
      const minLeft = panel?.width ? panel.right - box.getBoundingClientRect().left + EDGE : EDGE;
      const maxLeft = width - w - (full ? 84 : EDGE);
      popup.style.left = `${Math.round(limit(left, Math.min(minLeft, maxLeft), maxLeft))}px`;
      popup.style.top = `${Math.round(limit(y - h / 2, top, height - EDGE - h))}px`;
      // Without its marker in sight the window would point nowhere.
      popup.style.visibility = x < 0 || x > width || y < 0 || y > height ? 'hidden' : 'visible';
    };

    const apply = () => {
      const box = getFrame();
      const canvas = box && getCanvas(box);
      if (!box || !canvas) return;
      const panLayer = box.querySelector<HTMLElement>('[data-map-pan]');
      if (panLayer) panLayer.style.transform = `translate(${now.x}px, ${now.y}px)`;
      canvas.style.transform = `scale(${now.scale})`;
      box.style.setProperty('--marker-scale', String(now.scale ** -0.8));
      placePopup(box, canvas);
      if (labelRef.current) labelRef.current.textContent = `${Math.round(now.scale * 100)}%`;
    };

    const keepInFrame = () => {
      const box = getFrame();
      const canvas = box && getCanvas(box);
      if (!box || !canvas) return;
      const maxX = Math.max(0, (canvas.offsetWidth * goal.scale + box.clientWidth) / 2 - KEEP_VISIBLE);
      const maxY = Math.max(0, (canvas.offsetHeight * goal.scale + box.clientHeight) / 2 - KEEP_VISIBLE);
      goal.x = limit(goal.x, -maxX, maxX);
      goal.y = limit(goal.y, -maxY, maxY);
    };

    const lookAtFocus = () => {
      const box = getFrame();
      const canvas = box && getCanvas(box);
      if (!focus || !box || !canvas) return;
      goal.scale = focus.scale;
      goal.x = -(focus.x / 100 - 0.5) * canvas.offsetWidth * goal.scale;
      goal.y = -(focus.y / 100 - 0.5) * canvas.offsetHeight * goal.scale;
      glide();
    };

    const step = (time: number) => {
      // The first frame can carry a timestamp from before the wheel event.
      const part = 1 - Math.exp(-limit(time - lastTime, 0, 100) / EASE_MS);
      lastTime = time;
      now.x += (goal.x - now.x) * part;
      now.y += (goal.y - now.y) * part;
      now.scale += (goal.scale - now.scale) * part;
      const isDone = Math.abs(goal.scale - now.scale) < 0.001 && Math.hypot(goal.x - now.x, goal.y - now.y) < 0.3;
      if (isDone) Object.assign(now, goal);
      apply();
      frame = isDone ? 0 : requestAnimationFrame(step);
    };

    const glide = () => {
      keepInFrame();
      setIsZoomed(Math.abs(goal.scale - 1) > 0.005);
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        Object.assign(now, goal);
        apply();
        return;
      }
      if (!frame) {
        lastTime = performance.now();
        frame = requestAnimationFrame(step);
      }
    };

    /** Keeps the point under the mouse or between the fingers in place. */
    const zoomTo = (scale: number, clientX?: number, clientY?: number) => {
      focus = null;
      const box = getFrame();
      if (!box) return;
      const rect = box.getBoundingClientRect();
      const px = clientX === undefined ? 0 : clientX - rect.left - rect.width / 2;
      const py = clientY === undefined ? 0 : clientY - rect.top - rect.height / 2;
      const next = limit(scale, MIN_SCALE, MAX_SCALE);
      const ratio = next / goal.scale;
      goal.x = px - (px - goal.x) * ratio;
      goal.y = py - (py - goal.y) * ratio;
      const canvas = getCanvas(box);
      if (ratio < 1 && canvas) {
        // Zoomed out far enough to see all of it, the map returns to the middle.
        if (canvas.offsetWidth * next <= rect.width) goal.x = 0;
        if (canvas.offsetHeight * next <= rect.height) goal.y = 0;
      }
      goal.scale = next;
      glide();
    };

    return {
      apply,
      /** Moves a point of the map (in percent) to the middle. */
      lookAt: (x: number, y: number, scale: number) => {
        focus = { x, y, scale: limit(scale, MIN_SCALE, MAX_SCALE), until: performance.now() + 4000 };
        lookAtFocus();
      },
      onPictureLoad: () => {
        if (focus && performance.now() < focus.until) lookAtFocus();
        apply();
      },
      zoomTo,
      zoomBy: (factor: number, clientX?: number, clientY?: number) => zoomTo(goal.scale * factor, clientX, clientY),
      getScale: () => goal.scale,
      reset: () => {
        focus = null;
        Object.assign(goal, { x: 0, y: 0, scale: 1 });
        glide();
      },
      /** Follows the hand without easing. */
      panBy: (dx: number, dy: number) => {
        focus = null;
        const before = { ...goal };
        goal.x += dx;
        goal.y += dy;
        keepInFrame();
        now.x += goal.x - before.x;
        now.y += goal.y - before.y;
        apply();
      },
      /** Brings a point of the map (in percent) into view if it is outside. */
      reveal: (xPercent: number, yPercent: number) => {
        const box = getFrame();
        const canvas = box && getCanvas(box);
        if (!box || !canvas) return;
        const x = (xPercent / 100 - 0.5) * canvas.offsetWidth * goal.scale;
        const y = (yPercent / 100 - 0.5) * canvas.offsetHeight * goal.scale;
        const isInside = Math.abs(goal.x + x) < box.clientWidth / 2 - 30 && Math.abs(goal.y + y) < box.clientHeight / 2 - 30;
        if (isInside) return;
        goal.x = -x;
        goal.y = -y;
        glide();
      },
      stop: () => {
        cancelAnimationFrame(frame);
        frame = 0;
      },
    };
  }, [fullRef, previewRef]);

  // React may have replaced the elements or the popup, so write the view again after every render.
  useLayoutEffect(() => view.apply());

  useEffect(() => view.stop, [view]);

  useEffect(() => {
    const box = isFullscreen ? fullRef.current : previewRef.current;
    if (!box) return;

    const isOverMap = (e: WheelEvent) => {
      const rect = box.querySelector('[data-blueprint-canvas]')?.getBoundingClientRect();
      return Boolean(rect && box.contains(e.target as Node)
        && e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom);
    };

    // One turn of the wheel or swipe on the trackpad does one thing: if it began beside the map, it scrolls the page
    // until it pauses, even when the map slides under the mouse meanwhile.
    let lastWheel = -Infinity;
    let isZooming = false;
    const onAnyWheel = (e: WheelEvent) => {
      if (e.timeStamp - lastWheel > WHEEL_PAUSE_MS) isZooming = isOverMap(e);
      lastWheel = e.timeStamp;
    };

    const onWheel = (e: WheelEvent) => {
      if ((e.target as Element).closest?.('[data-map-popup]')) {
        e.stopPropagation();
        return;
      }
      if (!isFullscreen && !(isZooming && isOverMap(e))) return;
      e.preventDefault();
      e.stopPropagation();
      const pixels = e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 300 : 1);
      // Browsers report a trackpad pinch as wheel with ctrlKey and much smaller steps.
      view.zoomBy(Math.exp(-limit(pixels, -150, 150) * (e.ctrlKey ? 0.012 : 0.0022)), e.clientX, e.clientY);
    };

    // Safari on the Mac has its own events for the trackpad pinch. Fingers on a touchscreen arrive as pointers instead.
    let startScale = 1;
    const isTouch = navigator.maxTouchPoints > 0;
    const onGestureStart = (e: Event) => {
      e.preventDefault();
      startScale = view.getScale();
    };
    const onGestureChange = (e: Event) => {
      e.preventDefault();
      const { scale, clientX, clientY } = e as unknown as { scale: number; clientX: number; clientY: number };
      if (!isTouch) view.zoomTo(startScale * scale, clientX, clientY);
    };

    window.addEventListener('wheel', onAnyWheel, { passive: true, capture: true });
    box.addEventListener('wheel', onWheel, { passive: false });
    box.addEventListener('gesturestart', onGestureStart, { passive: false });
    box.addEventListener('gesturechange', onGestureChange, { passive: false });
    // The size of the map is only known once its picture has loaded.
    box.addEventListener('load', view.onPictureLoad, true);
    window.addEventListener('resize', view.apply);
    return () => {
      window.removeEventListener('wheel', onAnyWheel, true);
      box.removeEventListener('wheel', onWheel);
      box.removeEventListener('gesturestart', onGestureStart);
      box.removeEventListener('gesturechange', onGestureChange);
      box.removeEventListener('load', view.onPictureLoad, true);
      window.removeEventListener('resize', view.apply);
    };
  }, [isFullscreen, view, fullRef, previewRef]);

  return { ...view, isZoomed, labelRef };
}
