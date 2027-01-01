// Must stay the first import: decorated classes need the Reflect metadata API when they are defined.
import 'reflect-metadata';

import { Container } from 'inversify';

import { HealthController } from '../controllers/HealthController.js';
import { HealthService, type IHealthService } from '../services/HealthService.js';
import { TYPES } from './types.js';

/**
 * Builds the dependency injection container that wires Controllers and Services (ADR-006).
 *
 * @returns A new container with every application binding.
 */
export function createContainer(): Container {
  const container = new Container();

  container.bind<IHealthService>(TYPES.HealthService).to(HealthService);
  container.bind<HealthController>(TYPES.HealthController).to(HealthController);

  return container;
}
