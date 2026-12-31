import 'reflect-metadata';

import type { Request, Response } from 'express';
import { describe, expect, it, vi } from 'vitest';

import { HelloController } from '../../../src/controllers/HelloController.js';
import type { IHelloService } from '../../../src/services/HelloService.js';

describe('HelloController', () => {
  it('responds 200 with the greeting of the service', () => {
    const dto = { message: 'mocked greeting' };
    const service = { getHello: vi.fn<IHelloService['getHello']>().mockReturnValue(dto) };
    const res = {
      status: vi.fn<Response['status']>().mockReturnThis(),
      json: vi.fn<Response['json']>(),
    };

    new HelloController(service).getHello({} as Request, res as unknown as Response);

    expect(service.getHello).toHaveBeenCalledOnce();
    expect(res.status).toHaveBeenCalledExactlyOnceWith(200);
    expect(res.json).toHaveBeenCalledExactlyOnceWith(dto);
  });
});
