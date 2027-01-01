import { injectable } from 'inversify';

import { HEALTH_MESSAGE, type HealthDto } from '../dtos/HealthDto.js';

/**
 * Application logic behind the Health Check.
 */
export interface IHealthService {
  /**
   * @returns The health status of the API process.
   */
  getHealth(): HealthDto;
}

/**
 * Default {@link IHealthService}. Being able to answer is the whole check: it has no
 * collaborators and says nothing about the database or the engine.
 */
@injectable()
export class HealthService implements IHealthService {
  /**
   * @returns The fixed healthy message.
   */
  getHealth(): HealthDto {
    return { message: HEALTH_MESSAGE };
  }
}
