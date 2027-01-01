import { describe, expect, it } from 'vitest';

import { readEnv } from '../../../src/config/env.js';

describe('readEnv', () => {
  it.each([{}, { PORT: '' }])('defaults the port to 3000 for %o', (source) => {
    expect(readEnv(source)).toEqual({ port: 3000 });
  });

  it('reads the port from PORT', () => {
    expect(readEnv({ PORT: '8080' })).toEqual({ port: 8080 });
  });

  it.each(['abc', '-1', '1.5', '65536'])('rejects PORT=%s', (PORT) => {
    expect(() => readEnv({ PORT })).toThrow(`Invalid PORT: "${PORT}"`);
  });
});
