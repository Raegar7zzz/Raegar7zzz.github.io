// Selected projects on /research/ (or on a future /projects/ page). Shown in this order.

export interface Project {
  title: string;
  stack: string;
  description: string;
  links: { label: string; href: string }[];
}

export const projectsSection = {
  heading: 'Selected Projects',
  subheading: 'Systems & Retrieval',
  /** Line under the list; set to '' to hide. */
  moreNote: 'Additional coursework and systems repositories are available on',
  moreHref: 'https://github.com/Raegar7zzz',
};

export const projects: Project[] = [
  {
    title: 'Semantic Search for Lecture Videos',
    stack: 'Embeddings · Qdrant · Gradio',
    description: `Ask a question about a recorded lecture and find the relevant video segment by timestamp.
      The project uses sentence embeddings and Qdrant to retrieve subtitle passages through a Gradio interface.`,
    links: [
      { label: 'Code', href: 'https://github.com/Raegar7zzz/NYU_25fall_AI_CS-GY-6613/tree/main/Project' },
      {
        label: 'Report',
        href: 'https://github.com/Raegar7zzz/NYU_25fall_AI_CS-GY-6613/blob/main/Project/Report_Chen%20Yang_cy2846.pdf',
      },
    ],
  },
  {
    title: 'Multithreaded GitHub Trending Crawler',
    stack: 'Java · Concurrency · SQLite',
    description: `A Java crawler collects trending repositories, issues, and contributors using a shared task queue
      and worker pool. It deduplicates tasks, rate-limits requests, and stores results in SQLite for
      exploration through an interactive CLI.`,
    links: [
      { label: 'Code & README', href: 'https://github.com/Raegar7zzz/JavaFinalProject/tree/main/github-crawler' },
      {
        label: 'Concurrency code',
        href: 'https://github.com/Raegar7zzz/JavaFinalProject/blob/main/github-crawler/src/main/java/com/githubcrawler/crawler/CrawlManager.java',
      },
    ],
  },
  {
    title: 'StayBooking — Geospatial Rental Search',
    stack: 'React · Spring Boot · PostGIS',
    description: `A rental platform built with React, Spring Boot, and PostgreSQL/PostGIS. A single spatial query
      finds nearby listings that fit the guest count and are available throughout the requested stay.`,
    links: [
      { label: 'Code', href: 'https://github.com/Raegar7zzz/StayBooking' },
      {
        label: 'SQL query',
        href: 'https://github.com/Raegar7zzz/StayBooking/blob/main/staybooking/src/main/java/com/laioffer/staybooking/repository/ListingRepository.java',
      },
    ],
  },
];
