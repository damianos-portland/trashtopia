export interface TeamMember {
  name: string;
  role?: string;
  bio?: string;
  links?: ProjectLink[];
}

export interface Studio {
  name: string;
  tagline: string;
  about: string;
  city: string;
  instagram: string;
  email: string;
  heroImage: string;
  team: TeamMember[];
  publications: Publication[];
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Publication {
  date: string;
  title: string;
  outlet?: string;
  url?: string;
}

export interface ProjectMeta {
  context?: string;
  date?: string;
  supervisor?: string;
  advisors?: string[];
}

export interface Project {
  slug: string;
  n: string;
  title: string;
  emoji: string;
  color: string;
  status: "live" | "wip";
  year?: string;
  type?: string;
  blurb?: string;
  body?: string;
  creators?: string[];
  meta?: ProjectMeta;
  note?: string;
  image?: string; // cover (used on the work grid + project hero)
  images?: string[]; // gallery shown on the project page
  links?: ProjectLink[]; // publications / external research links
}

export interface Content {
  studio: Studio;
  projects: Project[];
}
