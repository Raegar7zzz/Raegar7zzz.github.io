// Research entries on /research/. Add a new object for each new project or paper.
// Leave `links` empty until there is a public paper or code to point to.

export interface ResearchEntry {
  /** Small pill above the title, e.g. "Manuscript in preparation" or "SIGMOD 2027". */
  status?: string;
  title: string;
  meta: string;
  paragraphs: string[];
  links?: { label: string; href: string }[];
}

export const researchSection = {
  heading: 'Research',
  subheading: 'Database & Vector Systems',
};

export const research: ResearchEntry[] = [
  {
    status: 'Manuscript in preparation',
    title: 'VecFast — Concurrent Vector Search',
    meta: 'New York University · Advisor: Dennis Shasha',
    paragraphs: [
      `How do you measure search accuracy when the nearest neighbors change during a benchmark?
       For VecFast, I built a concurrent read/write benchmark that tracks throughput, tail latency,
       and recall against dynamically updated ground truth. I used it to compare VecFast with other
       approximate nearest neighbor systems.`,
      `I also investigated why identical runs produced different throughput across cluster nodes.
       I interleaved runs on the same node to control for those differences, isolated a bottleneck
       with Python’s GIL enabled and disabled, and evaluated the team’s C++ engine at matched recall.`,
    ],
    links: [],
  },
];
