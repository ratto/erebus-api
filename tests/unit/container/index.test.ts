import type * as Inversify from 'inversify';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { createContainer } from '../../../src/container/index.js';
import { TYPES } from '../../../src/container/types.js';
import { HelloController } from '../../../src/controllers/HelloController.js';
import { HelloService } from '../../../src/services/HelloService.js';

const { bind, to } = vi.hoisted(() => ({
  bind: vi.fn<(serviceIdentifier: symbol) => unknown>(),
  to: vi.fn<(implementation: unknown) => void>(),
}));

vi.mock('inversify', async (importOriginal) => ({
  ...(await importOriginal<typeof Inversify>()),
  Container: class {
    bind = bind;
  },
}));

describe('createContainer', () => {
  beforeEach(() => {
    bind.mockReturnValue({ to });
  });

  it('binds the service and the controller to their identifiers', () => {
    createContainer();

    expect(bind.mock.calls).toEqual([[TYPES.HelloService], [TYPES.HelloController]]);
    expect(to.mock.calls).toEqual([[HelloService], [HelloController]]);
  });
});
