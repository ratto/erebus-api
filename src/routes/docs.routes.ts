import { Router } from 'express';
import type { OpenAPIV3_1 } from 'openapi-types';
import swaggerUi from 'swagger-ui-express';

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
  // Without this, the static assets answer with the sample page of swagger-ui-dist,
  // which loads a document from an external site.
  router.get('/index.html', (_req, res) => {
    res.redirect(301, './');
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
