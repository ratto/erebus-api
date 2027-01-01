import 'reflect-metadata';

import type { Request, Response } from 'express';
import { describe, expect, it, vi } from 'vitest';

import { HealthController } from '../../../src/controllers/HealthController.js';
import { HealthService } from '../../../src/services/HealthService.js';

describe('HealthController <-> HealthService', () => {
  it('responds with the message produced by the service', () => {
    const service = new HealthService();
    const getHealth = vi.spyOn(service, 'getHealth');
    const res = {
      status: vi.fn<Response['status']>().mockReturnThis(),
      json: vi.fn<Response['json']>(),
    };

    new HealthController(service).getHealth({} as Request, res as unknown as Response);

    expect(getHealth).toHaveBeenCalledOnce();
    expect(res.status).toHaveBeenCalledExactlyOnceWith(200);
    expect(res.json).toHaveBeenCalledExactlyOnceWith({
      message: 'System is up and running smoothly; grab a mug, the coffee is hot.',
    });
  });
});
