import type { ComponentPropsWithRef } from 'react';
import { localImage } from '../lib/localImage';

/** Plain <img> that prefers the picture copy shipped with the app. Without a picture, a plain dark area. */
export function Img({ src, ...props }: ComponentPropsWithRef<'img'>) {
  if (!src) return <span className={`${props.className || ''} block bg-gradient-to-br from-white/10 to-transparent`} />;
  return <img decoding="async" {...props} src={localImage(typeof src === 'string' ? src : undefined)} />;
}
