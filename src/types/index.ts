export type ThemeMode = "light" | "dark";

export interface NavItem {
  label: string;
  href: string;
}

export interface CapabilityCategory {
  id: string;
  index: string;
  title: string;
  tagline: string;
  summary: string;
  deliverables: string[];
  businessProblem: string;
  technologicalApproach: string;
  whatCanBeDeveloped: string[];
  expectedOutcomes: string[];
}

export interface EngagementModel {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  bestFor: string[];
}

export interface VentureItem {
  id: string;
  name: string;
  status: "ACTIVE PRODUCT" | "IN DEVELOPMENT" | "FUTURE EXPLORATION";
  category: string;
  tagline: string;
  description: string;
  url?: string;
  focusAreas: string[];
  featured?: boolean;
}

export interface ProcessStage {
  step: string;
  title: string;
  description: string;
  detail: string;
}

export interface PrincipleItem {
  number: string;
  title: string;
  description: string;
}
