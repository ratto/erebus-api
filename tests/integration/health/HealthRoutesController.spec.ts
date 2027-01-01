import 'reflect-metadata';

import express from 'express';
import request from 'supertest';
import { describe, expect, it, vi } from 'vitest';

import { HealthController } from '../../../src/controllers/HealthController.js';
import { createHealthRouter } from '../../../src/routes/health.routes.js';
import type { IHealthService } from '../../../src/services/HealthService.js';

describe('health routes <-> HealthController', () => {
  it('answers GET /api/health through the controller', async () => {
    const service = {
      getHealth: vi.fn<IHealthService['getHealth']>().mockReturnValue({ message: 'mocked status' }),
    };
    const app = express().use('/api', createHealthRouter(new HealthController(service)));

    const response = await request(app).get('/api/health');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ message: 'mocked status' });
    expect(service.getHealth).toHaveBeenCalledOnce();
  });
});
