import { injectable } from 'inversify';

import type { HelloDto } from '../dtos/HelloDto.js';

/**
 * Application logic behind the hello world endpoint.
 */
export interface IHelloService {
  /**
   * @returns The greeting of the API.
   */
  getHello(): HelloDto;
}

/**
 * Default {@link IHelloService}. It returns a static greeting and has no collaborators.
 */
@injectable()
export class HelloService implements IHelloService {
  /**
   * @returns The greeting of the API.
   */
  getHello(): HelloDto {
    return { message: 'Hello, Erebus' };
  }
}
