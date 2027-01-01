import { readFileSync } from 'node:fs';

import type { OpenAPIV3_1 } from 'openapi-types';

import { healthPaths, healthSchemas } from './paths/health.js';

/**
 * Reads the API version from `package.json`, two levels above this file both in `src/` and in `dist/`.
 *
 * @returns The `version` field of the manifest.
 * @throws {Error} If the manifest cannot be read or has no version.
 */
function readApiVersion(): string {
  const manifest: unknown = JSON.parse(
    readFileSync(new URL('../../package.json', import.meta.url), 'utf8'),
  );

  if (
    typeof manifest === 'object' &&
    manifest !== null &&
    'version' in manifest &&
    typeof manifest.version === 'string'
  ) {
    return manifest.version;
  }

  throw new Error('package.json has no version');
}

/**
 * Builds the OpenAPI description of the API. Every public endpoint must be described here,
 * through a module of `paths/`; `OpenApiCoverage.spec.ts` fails otherwise.
 *
 * @returns The OpenAPI 3.1 document.
 * @throws {Error} If the API version cannot be read.
 */
export function createOpenApiDocument(): OpenAPIV3_1.Document {
  return {
    openapi: '3.1.0',
    info: {
      title: 'Erebus API',
      version: readApiVersion(),
      description: 'Public REST API of the Erebus ecosystem, for Sistema Daemon. No authentication is required.',
      license: { name: 'GPL-2.0-only' },
    },
    servers: [{ url: '/api' }],
    tags: [{ name: 'Health', description: 'Availability of the API.' }],
    paths: { ...healthPaths },
    components: { schemas: { ...healthSchemas } },
  };
}
