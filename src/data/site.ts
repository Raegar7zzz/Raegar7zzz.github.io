// Site-wide settings and the top navigation.
// To add a page to the nav (e.g. a separate Projects page), add one object to `nav`.

export interface NavItem {
  label: string;
  href: string;
  /** Set for links that leave the page flow, like the CV PDF. */
  external?: boolean;
}

export const site = {
  title: 'Chen Yang',
  description:
    'Chen Yang works with Professor Dennis Shasha at New York University on concurrent vector search.',
  url: 'https://raegar7zzz.github.io',
  /** Public CV path. Replace the file at public/cv/Chen-Yang-CV.pdf to update it. */
  cvPath: '/cv/Chen-Yang-CV.pdf',
  copyright: `© ${new Date().getFullYear()} Chen Yang`,
};

export const nav: NavItem[] = [
  { label: 'About', href: '/' },
  { label: 'Research', href: '/research/' },
  { label: 'Photography', href: '/photography/' },
  { label: 'CV', href: site.cvPath, external: true },
];
