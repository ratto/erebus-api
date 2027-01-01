import 'reflect-metadata';

import type { Router } from 'express';
import type { Container } from 'inversify';
import { describe, expect, it, vi } from 'vitest';

import { createOpenApiDocument } from '../../../src/docs/openapi.js';
import { createApiRouter } from '../../../src/routes/index.js';

const HTTP_METHODS = ['get', 'put', 'post', 'delete', 'options', 'head', 'patch', 'trace'];

/** Lists `METHOD /path` of every route of a router and of the routers mounted in it. */
function listRoutes(router: Router): string[] {
  return router.stack.flatMap((layer) => {
    const { route, handle } = layer;

    if (route) {
      const path = route.path.replaceAll(/:(\w+)/g, '{$1}');

      return route.stack.map((handler) => `${handler.method.toUpperCase()} ${path}`);
    }

    return 'stack' in handle ? listRoutes(handle as unknown as Router) : [];
  });
}

describe('API routes <-> OpenAPI document', () => {
  it('documents every route, and only existing routes', () => {
    const container = { get: vi.fn<() => unknown>() } as unknown as Container;
    const routes = new Set(listRoutes(createApiRouter(container)));

    const documented = Object.entries(createOpenApiDocument().paths ?? {}).flatMap(([path, item]) =>
      Object.keys(item ?? {})
        .filter((key) => HTTP_METHODS.includes(key))
        .map((method) => `${method.toUpperCase()} ${path}`),
    );

    expect(routes.size).toBeGreaterThan(0);
    expect([...routes].toSorted()).toEqual(documented.toSorted());
  });
});
