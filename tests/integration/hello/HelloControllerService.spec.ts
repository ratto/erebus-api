import 'reflect-metadata';

import type { Request, Response } from 'express';
import { describe, expect, it, vi } from 'vitest';

import { HelloController } from '../../../src/controllers/HelloController.js';
import { HelloService } from '../../../src/services/HelloService.js';

describe('HelloController <-> HelloService', () => {
  it('responds with the greeting produced by the service', () => {
    const service = new HelloService();
    const getHello = vi.spyOn(service, 'getHello');
    const res = {
      status: vi.fn<Response['status']>().mockReturnThis(),
      json: vi.fn<Response['json']>(),
    };

    new HelloController(service).getHello({} as Request, res as unknown as Response);

    expect(getHello).toHaveBeenCalledOnce();
    expect(res.status).toHaveBeenCalledExactlyOnceWith(200);
    expect(res.json).toHaveBeenCalledExactlyOnceWith({ message: 'Hello, Erebus' });
  });
});
