import { Router } from 'express';
import type { OpenAPIV3_1 } from 'openapi-types';
import swaggerUi from 'swagger-ui-express';

/**
 * Paths the Swagger UI page needs. Everything else in `swagger-ui-dist` stays unreachable:
 * its sample page loads a document from an external site, and `express.static` accepts many
 * spellings of the same file, so the files are allowed by exact name instead of blocked.
 */
const PAGE_PATHS: ReadonlySet<string> = new Set([
  '/',
  '/favicon-16x16.png',
  '/favicon-32x32.png',
  '/swagger-ui-bundle.js',
  '/swagger-ui-init.js',
  '/swagger-ui-standalone-preset.js',
  '/swagger-ui.css',
]);

/**
 * Serves the API documentation: the OpenAPI document and the Swagger UI page that renders it.
 *
 * @param document - Description of the API.
 * @returns A router exposing `GET /` (page and its assets) and `GET /openapi.json`.
 */
export function createDocsRouter(document: OpenAPIV3_1.Document): Router {
  const router = Router();

  router.get('/openapi.json', (_req, res) => {
    res.json(document);
  });
  router.use((req, res, next) => {
    if (PAGE_PATHS.has(req.path)) {
      next();
    } else {
      res.sendStatus(404);
    }
  });
  router.use(swaggerUi.serve);
  router.get(
    '/',
    swaggerUi.setup(document, {
      customSiteTitle: 'Erebus API',
      // Keeps the page from calling the external validator of Swagger.
      swaggerOptions: { validatorUrl: null },
    }),
  );

  return router;
}
