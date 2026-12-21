import { Router } from 'express';
import { PORTFOLIO_DATA } from '../data/portfolioData.ts';

export const portfolioRouter = Router();

portfolioRouter.get('/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'keerthi-portfolio-api',
    timestamp: new Date().toISOString(),
  });
});

portfolioRouter.get('/portfolio', (_req, res) => {
  res.json(PORTFOLIO_DATA);
});

portfolioRouter.get('/projects', (req, res) => {
  const rawCategory = typeof req.query.category === 'string' ? req.query.category.trim() : '';
  const rawQuery = typeof req.query.q === 'string' ? req.query.q.trim().toLowerCase() : '';

  const filtered = PORTFOLIO_DATA.projects.filter((project) => {
    const matchesCategory =
      !rawCategory || rawCategory === 'All' || project.category === rawCategory;
    if (!matchesCategory) {
      return false;
    }
    if (!rawQuery) {
      return true;
    }
    const searchable = [project.title, project.subtitle, project.summary, ...project.tags]
      .join(' ')
      .toLowerCase();
    return searchable.includes(rawQuery);
  });

  res.json({
    ok: true,
    total: filtered.length,
    projects: filtered,
  });
});

portfolioRouter.get('/projects/:id', (req, res) => {
  const project = PORTFOLIO_DATA.projects.find((item) => item.id === req.params.id);
  if (!project) {
    res.status(404).json({
      ok: false,
      error: 'Project not found.',
    });
    return;
  }

  res.json({ ok: true, project });
});

portfolioRouter.get('/skills', (req, res) => {
  const rawGroup = typeof req.query.group === 'string' ? req.query.group.trim() : '';
  const groups =
    !rawGroup || rawGroup === 'all'
      ? PORTFOLIO_DATA.skillGroups
      : PORTFOLIO_DATA.skillGroups.filter((group) => group.id === rawGroup);

  res.json({
    ok: true,
    skillGroups: groups,
  });
});
