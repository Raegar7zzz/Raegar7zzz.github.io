// Short updates shown on the About page. While this list is empty the News section is hidden.
// Newest first, e.g.:
//   { date: 'Mar 2027', text: 'VecFast accepted at SIGMOD 2027.' },
// `text` accepts simple HTML for links.

export interface NewsItem {
  date: string;
  text: string;
}

export const news: NewsItem[] = [];
