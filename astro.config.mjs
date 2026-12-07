// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://raegar7zzz.github.io',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  image: {
    // Photos are already 2560px JPEGs (see scripts/prepare-photos.mjs); Astro makes WebP sizes from them.
    responsiveStyles: false,
  },
});
