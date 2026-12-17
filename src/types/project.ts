export type Project = {
  slug: string;
  title: string;
  description: string;
  image: string;
  techStack: string[];
  badge?: string;
  /** Live deployment. Omit when there is no working public demo. */
  url?: string;
  repo?: string;
};
