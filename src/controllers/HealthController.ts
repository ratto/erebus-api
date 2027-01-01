import type { Request, Response } from 'express';
import { inject, injectable } from 'inversify';

import { TYPES } from '../container/types.js';
import type { IHealthService } from '../services/HealthService.js';

/**
 * HTTP boundary of the Health Check. Delegates to {@link IHealthService}
 * and builds the JSON response.
 */
@injectable()
export class HealthController {
  private readonly healthService: IHealthService;

  /**
   * @param healthService - Service that reports the health status.
   */
  constructor(@inject(TYPES.HealthService) healthService: IHealthService) {
    this.healthService = healthService;
  }

  /**
   * Responds with status 200 and the health status.
   *
   * @param _req - Incoming request; the endpoint takes no input.
   * @param res - Response to write to.
   */
  getHealth(_req: Request, res: Response): void {
    res.status(200).json(this.healthService.getHealth());
  }
}
