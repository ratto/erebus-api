import { Router } from 'express';

import type { HealthController } from '../controllers/HealthController.js';

/**
 * Maps the Health Check route to its controller.
 *
 * @param controller - Controller that handles the requests.
 * @returns A router exposing `GET /health`, to be mounted by {@link createApiRouter}.
 */
export function createHealthRouter(controller: HealthController): Router {
  const router = Router();

  router.get('/health', (req, res) => {
    controller.getHealth(req, res);
  });

  return router;
}
