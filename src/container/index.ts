// Must stay the first import: decorated classes need the Reflect metadata API when they are defined.
import 'reflect-metadata';

import { Container } from 'inversify';

import { HelloController } from '../controllers/HelloController.js';
import { HelloService, type IHelloService } from '../services/HelloService.js';
import { TYPES } from './types.js';

/**
 * Builds the dependency injection container that wires Controllers and Services (ADR-006).
 *
 * @returns A new container with every application binding.
 */
export function createContainer(): Container {
  const container = new Container();

  container.bind<IHelloService>(TYPES.HelloService).to(HelloService);
  container.bind<HelloController>(TYPES.HelloController).to(HelloController);

  return container;
}
