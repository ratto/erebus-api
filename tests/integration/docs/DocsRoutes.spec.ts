import express from 'express';
import type { OpenAPIV3_1 } from 'openapi-types';
import request from 'supertest';
import { describe, expect, it } from 'vitest';

import { createDocsRouter } from '../../../src/routes/docs.routes.js';

describe('docs routes <-> Swagger UI', () => {
  const document: OpenAPIV3_1.Document = {
    openapi: '3.1.0',
    info: { title: 'Fake API', version: '0.0.1' },
    paths: {},
  };
  const app = express().use('/api/docs', createDocsRouter(document));

  it('redirects /api/docs to the page', async () => {
    const response = await request(app).get('/api/docs');

    expect(response.status).toBe(301);
    expect(response.headers['location']).toBe('/api/docs/');
  });

  it.each([
    '/api/docs/index.html',
    '/api/docs/%69ndex.html',
    '/api/docs/index%2Ehtml',
    '/api/docs//index.html',
    '/api/docs/./index.html',
    '/api/docs/INDEX.HTML',
    '/api/docs/swagger-initializer.js',
  ])('does not serve the sample page of swagger-ui-dist at %s', async (url) => {
    const response = await request(app).get(url);

    expect(response.status).toBe(404);
  });

  it.each([
    'favicon-16x16.png',
    'favicon-32x32.png',
    'swagger-ui-bundle.js',
    'swagger-ui-standalone-preset.js',
    'swagger-ui.css',
  ])('serves the page asset %s', async (asset) => {
    const response = await request(app).get(`/api/docs/${asset}`);

    expect(response.status).toBe(200);
  });

  it('serves the Swagger UI page', async () => {
    const response = await request(app).get('/api/docs/');

    expect(response.status).toBe(200);
    expect(response.text).toContain('<title>Erebus API</title>');
    expect(response.text).toContain('swagger-ui-init.js');
  });

  it('embeds the document and disables the external validator', async () => {
    const response = await request(app).get('/api/docs/swagger-ui-init.js');

    expect(response.text).toContain('"title": "Fake API"');
    expect(response.text).toContain('"validatorUrl": null');
  });

  it('serves the OpenAPI document as JSON', async () => {
    const response = await request(app).get('/api/docs/openapi.json');

    expect(response.status).toBe(200);
    expect(response.body).toEqual(document);
  });
});
