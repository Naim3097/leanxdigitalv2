// A page's photo, cut to the three shapes Google asks for (16:9, 4:3 and 1:1), as JPEG. For the structured data
// only: it is what a search result may show beside the page, and Google advises against pictures of text there. The
// white text cards (og/[slug].png.ts) stay as the share image for WhatsApp and Facebook. Crops from the centre.
import { getImage } from 'astro:assets';
import { visuals, type VisualKey } from '../data/visuals';
import { visualImage } from './visual-images';

const shapes = [
  [1200, 675],
  [1200, 900],
  [1200, 1200],
] as const;

export const searchImages = (name: VisualKey) => {
  const src = visualImage(visuals[name].file);
  return Promise.all(
    shapes.map(async ([w, h]) => {
      // Never more pixels than the photo has: the image service won't enlarge, so the shape would come out wrong
      // (a 1200 x 934 "square"). A smaller photo gives a smaller crop of the right shape instead.
      const width = Math.min(w, src.width, Math.floor((src.height * w) / h));
      const height = Math.round((width * h) / w);
      return (await getImage({ src, width, height, fit: 'cover', format: 'jpg', quality: 72 })).src;
    }),
  );
};
