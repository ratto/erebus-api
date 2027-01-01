import type { Request, Response } from 'express';
import { inject, injectable } from 'inversify';

import { TYPES } from '../container/types.js';
import type { IHelloService } from '../services/HelloService.js';

/**
 * HTTP boundary of the hello world endpoint. Delegates to {@link IHelloService}
 * and builds the JSON response.
 */
@injectable()
export class HelloController {
  private readonly helloService: IHelloService;

  /**
   * @param helloService - Service that provides the greeting.
   */
  constructor(@inject(TYPES.HelloService) helloService: IHelloService) {
    this.helloService = helloService;
  }

  /**
   * Responds with status 200 and the greeting.
   *
   * @param _req - Incoming request; the endpoint takes no input.
   * @param res - Response to write to.
   */
  getHello(_req: Request, res: Response): void {
    res.status(200).json(this.helloService.getHello());
  }
}
