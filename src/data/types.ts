export type ArtKind = "prune" | "search" | "photo" | "chat" | "gan" | "caption" | "pathology" | "medical" | "spam";
export type ProjectCategory = "ml" | "nlp" | "cloud";
export const CATEGORY_LABEL: Record<ProjectCategory, string> = { ml: "ML & Vision", nlp: "NLP & IR", cloud: "Cloud & Serverless" };

export interface Stat {
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
}

export interface BulletGroup {
  title?: string;
  bullets: string[];
}

export interface Job {
  id: string;
  company: string;
  color: string;
  logo: string;
  short: string;
  role: string;
  dates: string;
  location: string;
  summary: string;
  groups?: BulletGroup[];
  tags: string[];
}

export interface Project {
  slug: string;
  title: string;
  short: string;
  dates: string;
  context?: string;
  collaborators?: { name: string; url?: string }[];
  category: ProjectCategory;
  art: ArtKind;
  repo?: string;
  highlights: { value: string; label: string }[];
  bullets: string[];
  stack: string[];
  featured?: boolean;
}

export interface ArchiveRepo {
  name: string;
  description: string;
  url?: string;
}

export interface Education {
  school: string;
  logo: string;
  degree: string;
  dates: string;
  detail: string;
  courses: string;
}

export interface Honor {
  title: string;
  text?: string;
  link?: string;
}

export interface Profile {
  name: string;
  location: string;
  headline: string;
  roles: string[];
  tagline: string;
  about: string[];
  emails: string[];
  links: { linkedin: string; github: string; resume: string };
  stats: Stat[];
  skills: Record<string, { name: string; icon?: string }[]>;
  education: Education[];
  honors: Honor[];
  certifications: string[];
  languages: { name: string; level: string; pct: number }[];
  offTheClock: { title: string; text: string }[];
}
