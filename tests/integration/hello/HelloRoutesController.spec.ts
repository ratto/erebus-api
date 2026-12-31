import 'reflect-metadata';

import express from 'express';
import request from 'supertest';
import { describe, expect, it, vi } from 'vitest';

import { HelloController } from '../../../src/controllers/HelloController.js';
import { createHelloRouter } from '../../../src/routes/hello.routes.js';
import type { IHelloService } from '../../../src/services/HelloService.js';

describe('hello routes <-> HelloController', () => {
  it('answers GET /api/hello through the controller', async () => {
    const service = {
      getHello: vi.fn<IHelloService['getHello']>().mockReturnValue({ message: 'mocked greeting' }),
    };
    const app = express().use('/api', createHelloRouter(new HelloController(service)));

    const response = await request(app).get('/api/hello');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ message: 'mocked greeting' });
    expect(service.getHello).toHaveBeenCalledOnce();
  });
});
