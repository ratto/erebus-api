import knex, { type Knex } from 'knex';

/**
 * Creates a Knex instance for the embedded SQLite catalog (ADR-003).
 * No schema or repository uses it yet, so it is not bound in the container.
 *
 * @param filename - Path of the SQLite database file, or `:memory:`.
 * @returns A Knex instance; the caller is responsible for calling `destroy()`.
 */
export function createDatabase(filename: string): Knex {
  return knex({
    client: 'better-sqlite3',
    connection: { filename },
    useNullAsDefault: true,
  });
}
