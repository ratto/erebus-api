import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // Restricted to tests/ so that compiled files in dist/ are never picked up.
    include: ['tests/**/*.{test,spec}.ts'],
    mockReset: true,
  },
});
