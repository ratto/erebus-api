import 'reflect-metadata';

import { describe, expect, it } from 'vitest';

import { HelloService } from '../../../src/services/HelloService.js';

describe('HelloService', () => {
  it('returns the greeting', () => {
    expect(new HelloService().getHello()).toEqual({ message: 'Hello, Erebus' });
  });
});
