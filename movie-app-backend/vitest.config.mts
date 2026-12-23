import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: true,
    include: ["src/**/__tests__/**/*.ts"],
    exclude: ["src/__tests__/setup.ts"],
    testTimeout: 60_000,
    hookTimeout: 60_000,
  },
});
