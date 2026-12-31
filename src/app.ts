import express, { type Express } from 'express';
import type { Container } from 'inversify';

import { TYPES } from './container/types.js';
import type { HelloController } from './controllers/HelloController.js';
import { createHelloRouter } from './routes/hello.routes.js';

/**
 * Builds the Express application and mounts its routes under `/api`.
 * It does not listen; see `server.ts`.
 *
 * @param container - Container the controllers are resolved from.
 * @returns The configured application.
 */
export function createApp(container: Container): Express {
  const app = express();

  app.use('/api', createHelloRouter(container.get<HelloController>(TYPES.HelloController)));

  return app;
}
