// Who you are: name, short identity lines, the About text and contact links.
// `about` paragraphs accept simple HTML for links: <a href="/research/">…</a>.

import { site } from './site';

export type SocialIcon = 'email' | 'github' | 'linkedin' | 'instagram' | 'scholar' | 'cv' | 'link';

export interface SocialLink {
  label: string;
  href: string;
  icon: SocialIcon;
}

export const profile = {
  firstName: 'Chen',
  lastName: 'Yang',
  /** Lines under the name in the sidebar card. */
  roleLines: ['Research Assistant, NYU', 'Amateur street photographer'],
  location: 'New York, NY',
  avatarAlt: 'Chen Yang holding a camera on a city street',
  about: [
    `I am a graduate researcher working with Professor Dennis Shasha at New York University
     on concurrent vector search. I’m interested in how a vector index can keep answering
     queries accurately while new data arrives.`,
    `I earned my M.S. in Computer and Information Sciences at NYU and my B.E. in Computer
     Science and Technology at Huazhong University of Science and Technology. Beyond systems
     research, I am an amateur photographer drawn to street photography and urban light—wandering
     cities with a camera to catch quiet moments on digital and 35mm film. You can explore my
     <a class="text-link" href="/research/">research &amp; projects</a>
     or browse selected frames in my
     <a class="text-link" href="/photography/">photography</a> gallery.`,
  ],
};

// Order here is the order in the sidebar. Add Google Scholar with one line:
//   { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=…', icon: 'scholar' },
export const socialLinks: SocialLink[] = [
  { label: 'Email', href: 'mailto:chenyang2002.cs@gmail.com', icon: 'email' },
  { label: 'GitHub', href: 'https://github.com/Raegar7zzz', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/chenyang2002nyu/', icon: 'linkedin' },
  { label: 'Instagram', href: 'https://www.instagram.com/raegaryang/', icon: 'instagram' },
  { label: 'CV (PDF)', href: site.cvPath, icon: 'cv' },
];
