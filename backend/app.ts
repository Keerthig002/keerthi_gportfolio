import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import { portfolioRouter } from './routes/portfolioRoutes.ts';
import { contactRouter } from './routes/contactRoutes.ts';

export function createBackendApp() {
  const app = express();

  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  // Baseline security headers for API and HTML responses
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // Strict JSON payload size cap to protect API routes
  app.use(express.json({ limit: '16kb' }));

  // Mount backend REST API routers under /api
  app.use('/api', portfolioRouter);
  app.use('/api', contactRouter);

  // Handle malformed JSON bodies cleanly
  app.use((err: unknown, req: Request, res: Response, next: NextFunction) => {
    if (
      req.path.startsWith('/api') &&
      typeof err === 'object' &&
      err !== null &&
      'type' in err &&
      (err as { type?: string }).type === 'entity.parse.failed'
    ) {
      res.status(400).json({ ok: false, error: 'Invalid JSON request body.' });
      return;
    }
    next(err);
  });

  // JSON 404 handler for unknown /api routes
  app.use('/api', (_req, res) => {
    res.status(404).json({ ok: false, error: 'API endpoint not found.' });
  });

  // Generic error handler so stack traces are never leaked
  app.use((_err: unknown, req: Request, res: Response, _next: NextFunction) => {
    if (req.path.startsWith('/api')) {
      res.status(500).json({ ok: false, error: 'Internal server error.' });
      return;
    }
    res.status(500).send('Something went wrong.');
  });

  return app;
}
