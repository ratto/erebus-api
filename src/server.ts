/**
 * Composition root: wires the container and the application and starts listening.
 */
import { createApp } from './app.js';
import { readEnv } from './config/env.js';
import { createContainer } from './container/index.js';

const { port } = readEnv(process.env);

createApp(createContainer()).listen(port, (error) => {
  if (error) {
    throw error;
  }

  console.log(`erebus-api listening on http://localhost:${port}`);
});
