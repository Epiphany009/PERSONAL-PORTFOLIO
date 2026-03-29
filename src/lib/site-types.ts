export type ServiceIcon = "neural" | "automation" | "product" | "architecture";

export type SkillGroup = {
  title: string;
  skills: string[];
};

export type Service = {
  slug: string;
  title: string;
  description: string;
  icon: ServiceIcon;
  href: string;
};

export type ServiceDetail = Service & {
  summary: string;
  image: string;
  whatItIncludes: string[];
  deliverables: string[];
  engagementLength: string;
  idealFor: string[];
  outcomes: string[];
};

export type Project = {
  slug: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  outcome: string;
};

export type Insight = {
  slug: string;
  title: string;
  summary: string;
  href: string;
};

export type InsightDetail = Insight & {
  perspective: string;
  keyShifts: string[];
  playbook: string[];
  pitfalls: string[];
};

export type HeroMetric = {
  value: string;
  label: string;
};

export type ProcessStep = {
  title: string;
  description: string;
};

export type CaseMetric = {
  value: string;
  label: string;
};

export type ProjectCaseStudy = {
  slug: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  outcome: string;
  challenge: string;
  approach: string[];
  impact: CaseMetric[];
};
