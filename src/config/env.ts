const DEFAULT_PORT = 3000;
const MAX_PORT = 65535;

/**
 * Reads the API configuration from environment variables.
 *
 * @param source - Environment to read, usually `process.env`.
 * @returns The configuration; `port` comes from `PORT` and defaults to 3000.
 * @throws {Error} If `PORT` is set to something other than an integer from 0 to 65535.
 */
export function readEnv(source: NodeJS.ProcessEnv): Readonly<{ port: number }> {
  const rawPort = source['PORT'];

  if (rawPort === undefined || rawPort === '') {
    return { port: DEFAULT_PORT };
  }

  const port = Number(rawPort);

  if (!Number.isInteger(port) || port < 0 || port > MAX_PORT) {
    throw new Error(`Invalid PORT: "${rawPort}"`);
  }

  return { port };
}
