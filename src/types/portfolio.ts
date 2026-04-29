export type SectionId =
  | "home"
  | "about"
  | "difference"
  | "skills"
  | "projects"
  | "experience"
  | "certificates"
  | "languages"
  | "contact";

export type SocialKey = "github" | "linkedin" | "leetcode" | "x";

export type SkillCategoryId =
  | "backend"
  | "database"
  | "tools"
  | "business"
  | "engineering";

export interface SocialLink {
  key: SocialKey;
  label: string;
  href: string;
}

export interface SkillItem {
  name: string;
  level: number; // 0-100
}

export interface SkillCategory {
  id: SkillCategoryId;
  title: string;
  description: string;
  items: SkillItem[];
}

export type ProjectCategoryId =
  | "Healthcare"
  | "Workflow Systems"
  | "Backend Platform"
  | "Operations";

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  category: ProjectCategoryId;
  tech: string[];
  imageSrc: string; // path under /public
  links: {
    github?: ProjectLink;
    live?: ProjectLink;
  };
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  location?: string;
  start: string;
  end: string;
  achievements: string[];
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  imageSrc: string; // path under /public
  credentialUrl?: string;
}

