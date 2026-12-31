import { Router } from 'express';

import type { HelloController } from '../controllers/HelloController.js';

/**
 * Maps the hello world route to its controller.
 *
 * @param controller - Controller that handles the requests.
 * @returns A router exposing `GET /hello`, to be mounted under the API prefix.
 */
export function createHelloRouter(controller: HelloController): Router {
  const router = Router();

  router.get('/hello', (req, res) => {
    controller.getHello(req, res);
  });

  return router;
}
