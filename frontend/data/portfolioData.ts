// Frontend fallback snapshot and shared type re-exports.
// Live data is served from the Express backend at GET /api/portfolio.
// Authoritative backend data lives in: /backend/data/portfolioData.ts

import { PORTFOLIO_DATA } from '../../backend/data/portfolioData.ts';
import type { PortfolioPayload } from '../../shared/portfolio.ts';

export type {
  ArchitectureNode,
  CodePreviewTab,
  ContactRequest,
  ContactResponse,
  EducationItem,
  ExperienceItem,
  KeyMetric,
  PortfolioPayload,
  ProfileData,
  ProjectCategory,
  ProjectItem,
  ProjectLink,
  SkillGroup,
  WorkflowStep,
} from '../../shared/portfolio.ts';

export const INITIAL_PORTFOLIO_DATA: PortfolioPayload = PORTFOLIO_DATA;
