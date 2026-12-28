import manifest from '../data/image_manifest.json';

declare global {
  interface Window {
    __PICTURES__?: Record<string, string>;
  }
}

const files = manifest as Record<string, string>;
let embedded: Record<string, string> | null | undefined;

/**
 * Returns the copy that ships with the app for a picture address from the wikis, or the address
 * itself when there is none (own uploads, blocked sources). The data keeps the original address,
 * so sources stay visible and Superadmin edits work as before.
 */
export function localImage(src: string | undefined): string | undefined {
  const file = src && files[src];
  if (!file) return src;
  if (embedded === undefined) {
    // Only the single-file build carries the pictures inside the page. The online preview loads them from script files.
    const node = document.getElementById('embedded-images');
    embedded = window.__PICTURES__ || (node ? JSON.parse(node.textContent || '{}') : null);
  }
  if (embedded) return embedded[file] ? `data:image/webp;base64,${embedded[file]}` : src;
  return `${import.meta.env.BASE_URL}media/${file}`;
}

/** Address of the original file for the big view: wiki thumbnails point to a scaled copy. */
export function fullSizeImage(src: string): string {
  return src
    .replace(/(\/\/[^/]*wiki\.gg\/images)\/thumb\/((?:\w\/\w\w\/)?[^/]+)\/\d+px-[^/]+$/, '$1/$2')
    .replace(/(static\.wikia\.nocookie\.net\/.+?)\/revision\/.*$/, '$1');
}
