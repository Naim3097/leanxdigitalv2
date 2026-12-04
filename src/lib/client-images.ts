// The client work images (src/assets/work/): logos, white marks, real posts and live-site screenshots. Kept apart
// from data/clients.ts so that only the pages that show them (the work page, the home page's client band, the
// service pages' client work) bring them into the build.
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/work/**/*.{jpg,png}', { eager: true });

/** An image by its path inside src/assets/work/, for example 'logos/byki.png' or 'byki/1.jpg'. */
export const workImage = (path: string) => {
  const f = files[`../assets/work/${path}`];
  if (!f) throw new Error(`Client work image missing: src/assets/work/${path}`);
  return f.default;
};

/** Whether src/assets/work/ has this image, for example a client's white mark in 'marks/byki.png'. */
export const hasWorkImage = (path: string) => `../assets/work/${path}` in files;
