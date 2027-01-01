import express, { type Express } from 'express';
import type { Container } from 'inversify';

import { createOpenApiDocument } from './docs/openapi.js';
import { createDocsRouter } from './routes/docs.routes.js';
import { createApiRouter } from './routes/index.js';

/**
 * Builds the Express application: the documentation under `/api/docs` and the API under `/api`.
 * It does not listen; see `server.ts`.
 *
 * @param container - Container the controllers are resolved from.
 * @returns The configured application.
 */
export function createApp(container: Container): Express {
  const app = express();

  app.use('/api/docs', createDocsRouter(createOpenApiDocument()));
  app.use('/api', createApiRouter(container));

  return app;
}
