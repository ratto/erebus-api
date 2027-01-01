import { readFileSync } from 'node:fs';

import { beforeEach, describe, expect, it, vi } from 'vitest';

import { createOpenApiDocument } from '../../../src/docs/openapi.js';

vi.mock('node:fs', () => ({ readFileSync: vi.fn<() => string>() }));

describe('createOpenApiDocument', () => {
  beforeEach(() => {
    vi.mocked(readFileSync).mockReturnValue('{ "version": "9.8.7" }');
  });

  it('takes the version from package.json', () => {
    expect(createOpenApiDocument().info.version).toBe('9.8.7');
    expect(readFileSync).toHaveBeenCalledExactlyOnceWith(
      new URL('../../../package.json', import.meta.url),
      'utf8',
    );
  });

  it('describes the Health Check under the /api server', () => {
    const document = createOpenApiDocument();

    expect(document.servers).toEqual([{ url: '/api' }]);
    expect(Object.keys(document.paths ?? {})).toEqual(['/health']);
    expect(document.paths?.['/health']?.get?.operationId).toBe('getHealth');
    expect(document.components?.schemas).toHaveProperty('HealthDto');
  });

  it('throws when package.json has no version', () => {
    vi.mocked(readFileSync).mockReturnValue('{}');

    expect(() => createOpenApiDocument()).toThrow('package.json has no version');
  });
});
