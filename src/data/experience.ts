// Timeline entries on the About page. Newest first: add a new entry at the top of the list.
// `description` accepts simple HTML (<em>, <a>).

export interface TimelineEntry {
  date: string;
  title: string;
  /** Second line: organisation · advisor · place */
  org: string;
  description?: string;
  /** Optional "read more" link under the entry. */
  more?: { label: string; href: string };
}

export const experience: TimelineEntry[] = [
  {
    date: 'Apr 2026 – Present',
    title: 'Research Assistant',
    org: 'New York University · Advisor: Prof. Dennis Shasha · New York, NY',
    description: `Working on <em>VecFast</em>, a concurrent sharded vector database. Built the concurrent
      read/write evaluation benchmark against dynamically updated ground truth, investigated
      cross-node performance skew and Python GIL bottlenecks, and evaluated the team’s C++ engine.`,
    more: { label: 'Read details in Research & Projects →', href: '/research/#research' },
  },
  {
    date: 'Jul 2023 – Aug 2023',
    title: 'Software Engineer Intern',
    org: 'China Mobile Communications Group Co., Ltd. · Wuhan, China',
    description: `Built a Python polling service and FastAPI backend for automated telecom fault triage across Wuhan,
      handling classification, deduplication, rate-limited alert routing, and escalation for 30+ field engineers.`,
  },
];

export const education: TimelineEntry[] = [
  {
    date: '2024 – 2026',
    title: 'New York University',
    org: 'M.S. in Computer and Information Sciences · New York, NY',
  },
  {
    date: '2020 – 2024',
    title: 'Huazhong University of Science and Technology (HUST)',
    org: 'B.E. in Computer Science and Technology · Wuhan, China',
  },
];
