import 'reflect-metadata';

import type { Request, Response } from 'express';
import { describe, expect, it, vi } from 'vitest';

import { HealthController } from '../../../src/controllers/HealthController.js';
import type { IHealthService } from '../../../src/services/HealthService.js';

describe('HealthController', () => {
  it('responds 200 with the status of the service', () => {
    const dto = { message: 'mocked status' };
    const service = { getHealth: vi.fn<IHealthService['getHealth']>().mockReturnValue(dto) };
    const res = {
      status: vi.fn<Response['status']>().mockReturnThis(),
      json: vi.fn<Response['json']>(),
    };

    new HealthController(service).getHealth({} as Request, res as unknown as Response);

    expect(service.getHealth).toHaveBeenCalledOnce();
    expect(res.status).toHaveBeenCalledExactlyOnceWith(200);
    expect(res.json).toHaveBeenCalledExactlyOnceWith(dto);
  });
});
