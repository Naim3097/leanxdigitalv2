// Astro integration: after a build, removes the images in _astro that no built file refers to.
//
// Client work and the stand-in photos are imported in bulk (src/lib/client-images.ts, src/lib/visual-images.ts), so
// the build writes every source file to _astro even when no page shows it. On the live build that would publish
// client posts, logos and screenshots before each client agrees (they would be unlinked, but still on the server).
// This deletes every image no page, stylesheet or script names. Previews keep the client work their pages show.
import { readdir, readFile, unlink } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const TEXT = /\.(html|css|js|mjs|json|xml|txt|webmanifest|svg)$/i;
const IMAGE = /\.(jpe?g|png|webp|avif|gif)$/i;

export default function pruneUnusedImages() {
  return {
    name: 'prune-unused-images',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const texts = [];
        const walk = async (folder) => {
          for (const entry of await readdir(folder, { withFileTypes: true })) {
            const file = path.join(folder, entry.name);
            if (entry.isDirectory()) await walk(file);
            else if (TEXT.test(entry.name)) texts.push(file);
          }
        };
        await walk(root);
        const text = (await Promise.all(texts.map((file) => readFile(file, 'utf8')))).join('\n');
        const assets = path.join(root, '_astro');
        const images = (await readdir(assets).catch(() => [])).filter((name) => IMAGE.test(name));
        const unused = images.filter((name) => !text.includes(name) && !text.includes(encodeURI(name)));
        await Promise.all(unused.map((name) => unlink(path.join(assets, name))));
        logger.info(`Removed ${unused.length} of ${images.length} images in _astro that no page uses`);
      },
    },
  };
}
