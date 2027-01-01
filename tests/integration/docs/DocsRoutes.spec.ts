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

  it('redirects index.html to the page, away from the sample of swagger-ui-dist', async () => {
    const response = await request(app).get('/api/docs/index.html');

    expect(response.status).toBe(301);
    expect(response.headers['location']).toBe('./');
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
