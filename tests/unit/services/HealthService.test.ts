import 'reflect-metadata';

import { describe, expect, it } from 'vitest';

import { HealthService } from '../../../src/services/HealthService.js';

describe('HealthService', () => {
  it('reports the exact healthy message', () => {
    expect(new HealthService().getHealth()).toEqual({
      message: 'System is up and running smoothly; grab a mug, the coffee is hot.',
    });
  });
});
