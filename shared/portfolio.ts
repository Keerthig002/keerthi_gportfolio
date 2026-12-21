export interface ProjectLink {
  label: string;
  url: string;
}

export interface ArchitectureNode {
  title: string;
  detail: string;
}

export type ProjectCategory = 'Full Stack' | 'Machine Learning' | 'Backend & APIs';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  tags: string[];
  summary: string;
  highlights: string[];
  architecture: ArchitectureNode[];
  links: ProjectLink[];
  year: string;
  role: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  score: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
}

export interface CodePreviewTab {
  id: string;
  label: string;
  filename: string;
  stack: string;
  snippet: string;
}

export interface WorkflowStep {
  id: string;
  stepNumber: string;
  title: string;
  subtitle: string;
  description: string;
  tools: string[];
}

export interface KeyMetric {
  value: string;
  label: string;
}

export interface ProfileData {
  name: string;
  brandWordmark: string;
  role: string;
  rotatingRoles: string[];
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  resumeUrl: string;
  portraitPrimary: string;
  portraitFallback: string;
  headline: string;
  summary: string;
  aboutExtended: string;
}

export interface PortfolioPayload {
  profile: ProfileData;
  workflowSteps: WorkflowStep[];
  keyMetrics: KeyMetric[];
  codePreviews: CodePreviewTab[];
  experience: ExperienceItem[];
  education: EducationItem[];
  projects: ProjectItem[];
  skillGroups: SkillGroup[];
}

export interface ContactRequest {
  name: string;
  email: string;
  message: string;
}

export interface ContactResponse {
  ok: true;
  referenceId: string;
  receivedAt: string;
  message: string;
}

export interface ApiErrorResponse {
  ok: false;
  error: string;
  fields?: Partial<Record<'name' | 'email' | 'message', string>>;
}
