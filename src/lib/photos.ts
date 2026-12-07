// Joins src/data/photography.ts with the image files in src/assets/photography/.
// The build fails with a clear message if a listed file or cover is missing.

import type { ImageMetadata } from 'astro';
import { collections, type PhotoEntry } from '../data/photography';

const modules = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/photography/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true },
);

const byFolder = new Map<string, Map<string, ImageMetadata>>();
for (const [path, mod] of Object.entries(modules)) {
  const [, folder, file] = path.match(/\/photography\/([^/]+)\/([^/]+)$/)!;
  if (!byFolder.has(folder)) byFolder.set(folder, new Map());
  byFolder.get(folder)!.set(file, mod.default);
}

export interface ResolvedPhoto extends PhotoEntry {
  image: ImageMetadata;
  collection: string;
  collectionTitle: string;
  alt: string;
}

export interface ResolvedCollection {
  slug: string;
  title: string;
  description: string;
  cover: ImageMetadata;
  photos: ResolvedPhoto[];
}

export function getCollections(): ResolvedCollection[] {
  return collections.map((col) => {
    const folder = byFolder.get(col.slug) ?? new Map<string, ImageMetadata>();
    const listed = new Set(col.photos.map((p) => p.file));
    const extras: PhotoEntry[] = [...folder.keys()]
      .filter((f) => !listed.has(f))
      .sort()
      .map((file) => ({ file }));

    const visible = [...col.photos, ...extras].filter((p) => !p.hidden);
    const photos = visible.map((p, i) => {
      const image = folder.get(p.file);
      if (!image) {
        throw new Error(
          `[photography] "${col.slug}/${p.file}" is listed in src/data/photography.ts but not found in src/assets/photography/${col.slug}/`,
        );
      }
      return {
        ...p,
        image,
        collection: col.slug,
        collectionTitle: col.title,
        alt: p.alt ?? `${col.title} photograph ${i + 1}`,
      };
    });

    const cover = folder.get(col.cover);
    if (!cover) {
      throw new Error(`[photography] cover "${col.slug}/${col.cover}" not found`);
    }
    return { slug: col.slug, title: col.title, description: col.description, cover, photos };
  });
}
