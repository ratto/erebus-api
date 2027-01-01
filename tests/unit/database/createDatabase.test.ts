import knex from 'knex';
import { describe, expect, it, vi } from 'vitest';

import { createDatabase } from '../../../src/database/createDatabase.js';

vi.mock('knex', () => ({ default: vi.fn<typeof knex>() }));

describe('createDatabase', () => {
  it('configures Knex for SQLite on the given file', () => {
    createDatabase('catalog.sqlite');

    expect(knex).toHaveBeenCalledExactlyOnceWith({
      client: 'better-sqlite3',
      connection: { filename: 'catalog.sqlite' },
      useNullAsDefault: true,
    });
  });
});
