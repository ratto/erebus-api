import 'reflect-metadata';

import type { Request, Response } from 'express';
import type { Container } from 'inversify';
import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { createApp } from '../../../src/app.js';
import { TYPES } from '../../../src/container/types.js';

describe('app <-> API routes', () => {
  const getHealth = vi.fn<(req: Request, res: Response) => void>();
  const get = vi.fn<(identifier: symbol) => unknown>();

  beforeEach(() => {
    getHealth.mockImplementation((_req, res) => {
      res.status(200).json({ message: 'mocked status' });
    });
    get.mockReturnValue({ getHealth });
  });

  it('mounts the Health Check under /api', async () => {
    const response = await request(createApp({ get } as unknown as Container)).get('/api/health');

    expect(response.status).toBe(200);
    expect(get).toHaveBeenCalledExactlyOnceWith(TYPES.HealthController);
    expect(getHealth).toHaveBeenCalledOnce();
  });

  it('mounts the documentation under /api/docs', async () => {
    const response = await request(createApp({ get } as unknown as Container)).get(
      '/api/docs/openapi.json',
    );

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty(['paths', '/health']);
  });

  it('no longer answers GET /api/hello', async () => {
    const response = await request(createApp({ get } as unknown as Container)).get('/api/hello');

    expect(response.status).toBe(404);
    expect(getHealth).not.toHaveBeenCalled();
  });
});
