// The photos in src/assets/visuals/, by file name. Kept apart from data/visuals.ts so that only the components that
// draw a photo (components/Visual.astro) bring the images into the build.
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/visuals/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
});

/** A photo by its file name in src/assets/visuals/, for example 'ways-team.jpg'. */
export const visualImage = (file: string) => {
  const f = files[`../assets/visuals/${file}`];
  if (!f) throw new Error(`Visual missing: src/assets/visuals/${file}`);
  return f.default;
};
