// Photo collections on /photography/.
//
// Adding a collection (e.g. Tokyo):
//   1. put the prepared .jpg files in src/assets/photography/tokyo/
//      (or add `Tokyo: 'tokyo'` to FOLDERS in scripts/prepare-photos.mjs and run `npm run photos`)
//   2. add an object below with slug 'tokyo'.
//
// `photos` sets the order. Files in the folder that are not listed are added at the end,
// so a new photo shows up even if you forget to list it. Per photo you can set:
//   span: 2          -> landscape that spans both columns on desktop
//   caption, location, year -> shown under the photo and in the full view
//   alt              -> description for screen readers (defaults to "<Collection> photograph N")
//   originalUrl      -> adds a "View original ↗" link in the full view
//   hidden: true     -> keeps the file in the repo but off the page

export interface PhotoEntry {
  file: string;
  span?: 1 | 2;
  caption?: string;
  location?: string;
  year?: string | number;
  alt?: string;
  originalUrl?: string;
  hidden?: boolean;
}

export interface Collection {
  slug: string;
  title: string;
  description: string;
  /** File name of the cover image inside the collection folder. */
  cover: string;
  photos: PhotoEntry[];
}

const files = (names: string): PhotoEntry[] =>
  names
    .trim()
    .split(/\s+/)
    .map((n) => (n.endsWith('*') ? { file: n.slice(0, -1), span: 2 } : { file: n }));

// Shorthand used below: a trailing * means span: 2. Replace an entry with a full object
// such as { file: 'DSCF1112.jpg', span: 2, caption: 'Midtown at dusk' } to add details.
export const collections: Collection[] = [
  {
    slug: 'nyc',
    title: 'New York City',
    description: 'Street & film frames around New York.',
    cover: 'DSCF1112.jpg',
    photos: files(`
      DSCF1112.jpg* 90210024.jpg DSCF0011.jpg 000036760023.jpg 90210006.jpg DSCF0040.jpg
      DSCF0101.jpg 90210008.jpg 90210022.jpg DSCF0233.jpg DSCF0702.jpg 90210030.jpg
      90210035.jpg DSCF1127.jpg DSCF4115.jpg 94100001.jpg 94100036.jpg DSCF0120.jpg
      DSCF0155.jpg DSCF0240.jpg DSCF0244.jpg DSCF0281.jpg DSCF0413.jpg DSCF0610.jpg
      DSCF0718.jpg DSCF1072.jpg DSCF1082.jpg DSCF1101.jpg*
    `),
  },
  {
    slug: 'chicago',
    title: 'Chicago',
    description: 'Architecture, lakefront, and city light.',
    cover: 'DSCF4333.jpg',
    photos: files(`
      DSCF4333.jpg* 000653840002.jpg 000653840004.jpg 000653840025.jpg DSCF4284.jpg
      000653840006.jpg DSCF4466.jpg DSCF4285.jpg DSCF4315.jpg DSCF4322.jpg DSCF4363.jpg
      DSCF4403.jpg DSCF4410.jpg DSCF4509.jpg DSCF4534.jpg DSCF4580.jpg DSCF4588.jpg
      DSCF4595.jpg DSCF4953.jpg DSCF5036.jpg*
    `),
  },
  {
    slug: 'boston',
    title: 'Boston',
    description: 'Autumn walks, brick streets, and harbor views.',
    cover: 'IMG_2151.jpg',
    photos: files(`
      IMG_2151.jpg* DSCF1294.jpg DSCF1301.jpg DSCF1271.jpg DSCF1284.jpg IMG_2152.jpg IMG_2153.jpg
    `),
  },
  {
    slug: 'sakura',
    title: 'Sakura',
    description: 'Spring cherry blossoms on 35mm film.',
    cover: '01720012.jpg',
    photos: files(`
      01720012.jpg* 01720007.jpg 01720008.jpg 01720011.jpg 01720014.jpg
    `),
  },
];
