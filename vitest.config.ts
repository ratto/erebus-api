import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // Restricted to tests/ so that compiled files in dist/ are never picked up.
    include: ['tests/**/*.{test,spec}.ts'],
    mockReset: true,
    // Report only: no thresholds, so low coverage never fails the command.
    coverage: {
      provider: 'v8',
      // Lists every source file, including those no test imports.
      include: ['src/**/*.ts'],
      reporter: ['text', 'html', 'json-summary'],
    },
  },
});
