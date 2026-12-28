import { IMAGE_FALLBACKS } from '../data/image_fallbacks';
import { localImage } from './localImage';
import { placeholderImage } from './placeholder.js';

const keyOf = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, '');

/**
 * Catches every picture on the page that fails to load. Order: same address without referrer
 * (some wikis refuse foreign sites), second source by item name, then a drawn placeholder.
 */
export function installImageFallback(): void {
  const steps = new WeakMap<HTMLImageElement, { src: string; tried: Set<string> }>();
  window.addEventListener('error', (event) => {
    const img = event.target;
    if (!(img instanceof HTMLImageElement) || img.src.startsWith('data:')) return;
    let state = steps.get(img);
    if (!state || !state.tried.has(img.src)) {
      state = { src: img.src, tried: new Set([img.src]) };
      steps.set(img, state);
    }
    if (img.referrerPolicy !== 'no-referrer') {
      img.referrerPolicy = 'no-referrer';
      img.src = state.src;
      return;
    }
    const second = IMAGE_FALLBACKS[keyOf(img.alt)];
    if (second && !state.tried.has(second)) {
      state.tried.add(second);
      img.src = localImage(second)!;
      return;
    }
    // Cover pictures already carry their title in the layout above them.
    img.src = placeholderImage(img.classList.contains('object-cover') ? '' : img.alt);
  }, true);
}
