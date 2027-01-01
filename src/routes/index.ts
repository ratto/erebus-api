import { Router } from 'express';
import type { Container } from 'inversify';

import type { HealthController } from '../controllers/HealthController.js';
import { TYPES } from '../container/types.js';
import { createHealthRouter } from './health.routes.js';

/**
 * Gathers every documented route of the API.
 *
 * Feature routers are mounted without a path and declare their full paths themselves,
 * so the routes can be compared with the OpenAPI document (see `docs/openapi.ts`).
 *
 * @param container - Container the controllers are resolved from.
 * @returns The router to be mounted under `/api`.
 */
export function createApiRouter(container: Container): Router {
  const router = Router();

  router.use(createHealthRouter(container.get<HealthController>(TYPES.HealthController)));

  return router;
}
