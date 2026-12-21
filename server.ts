import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createBackendApp } from './backend/app.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const isProduction = process.env.NODE_ENV === 'production';

async function startServer() {
  const app = createBackendApp();

  if (!isProduction) {
    // Development mode: mount Vite dev middleware so frontend & backend share port 3000
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
        watch: process.env.DISABLE_HMR === 'true' ? null : {},
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Production mode: serve compiled frontend bundle from dist/
    const distDir = path.resolve(__dirname, 'dist');
    const indexHtml = path.join(distDir, 'index.html');

    app.use(express.static(distDir));

    // SPA fallback strictly confined to dist/index.html for non-API GET routes
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api')) {
        next();
        return;
      }
      if (!fs.existsSync(indexHtml)) {
        res.status(404).send('Frontend build not found. Run npm run build first.');
        return;
      }
      const resolved = path.resolve(indexHtml);
      if (!resolved.startsWith(distDir + path.sep)) {
        res.status(403).send('Forbidden');
        return;
      }
      res.sendFile(resolved);
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(`Server listening on http://localhost:${PORT} (${isProduction ? 'production' : 'development'})`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
