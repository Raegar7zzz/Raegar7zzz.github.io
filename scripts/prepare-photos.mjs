// One-off preparation of source photos before they enter the repository.
//
//   npm run photos                      -> process ../resource/Photography
//   npm run photos -- --src <dir>       -> process another source folder
//   npm run photos -- --force           -> overwrite files that already exist
//
// For every image it:
//   1. applies the camera's EXIF rotation (and any manual fix listed below),
//   2. shrinks the long edge to 2560 px (Astro later makes WebP/AVIF from it),
//   3. writes a JPEG with *no* metadata, so GPS, camera serials etc. stay private.
//
// Output goes to src/assets/photography/<collection>/<name>.jpg. Originals are never modified.

import { existsSync, mkdirSync, readdirSync } from 'node:fs';
import { basename, extname, join, resolve } from 'node:path';
import sharp from 'sharp';

const args = process.argv.slice(2);
const force = args.includes('--force');
const srcArg = args.indexOf('--src');
const SRC = resolve(srcArg >= 0 ? args[srcArg + 1] : '../resource/Photography');
const OUT = resolve('src/assets/photography');
const LONG_EDGE = 2560;

// Source folder name -> collection slug used on the site. Add a line for a new collection.
const FOLDERS = {
  NYC: 'nyc',
  Chicago: 'chicago',
  Boston: 'boston',
  Sakura: 'sakura',
};

// Film scans without an EXIF rotation flag: degrees clockwise (-90 = counter-clockwise).
const MANUAL_ROTATION = {
  '000653840002.jpg': -90,
  '000653840004.jpg': -90,
  '000653840006.jpg': -90,
};

// Files that must never be published (e.g. copies with a third-party watermark).
const SKIP = new Set(['IMG_2155.JPG', 'IMG_2161.JPG']);

const isImage = (f) => /\.(jpe?g|png|tiff?|webp|heic)$/i.test(f);

async function prepare(input, output, extraRotation = 0) {
  let img = sharp(input, { failOn: 'none' }).rotate(); // honour EXIF orientation
  if (extraRotation) {
    // rotate() can only be used once per pipeline, so bake the first step into a buffer.
    img = sharp(await img.toBuffer()).rotate(extraRotation);
  }
  await img
    .resize({ width: LONG_EDGE, height: LONG_EDGE, fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 90, mozjpeg: true, chromaSubsampling: '4:4:4' })
    .toFile(output); // sharp drops all metadata unless .withMetadata() is called
}

let written = 0;
let skipped = 0;
for (const [folder, slug] of Object.entries(FOLDERS)) {
  const dir = join(SRC, folder);
  if (!existsSync(dir)) continue;
  mkdirSync(join(OUT, slug), { recursive: true });
  for (const file of readdirSync(dir).filter(isImage).sort()) {
    if (SKIP.has(file)) {
      skipped++;
      continue;
    }
    const target = join(OUT, slug, `${basename(file, extname(file))}.jpg`);
    if (existsSync(target) && !force) continue;
    await prepare(join(dir, file), target, MANUAL_ROTATION[file] ?? 0);
    written++;
    console.log(`  ${slug}/${basename(target)}`);
  }
}

// Avatar: keep its own size, just strip metadata and fix orientation.
const avatarSrc = join(SRC, 'Selfie', '94100001.jpg');
const avatarOut = resolve('src/assets/avatar.jpg');
if (existsSync(avatarSrc) && (force || !existsSync(avatarOut))) {
  await sharp(avatarSrc).rotate().jpeg({ quality: 92, mozjpeg: true }).toFile(avatarOut);
  written++;
  console.log('  avatar.jpg');
}

console.log(`Done: ${written} written, ${skipped} skipped on purpose.`);
