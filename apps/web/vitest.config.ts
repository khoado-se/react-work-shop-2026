import { mergeConfig } from "vite";
import { defineConfig } from "vitest/config";
import viteConfig from "./vite.config";

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      environment: "jsdom",
      globals: true,
      include: ["src/**/*.{test,spec}.{ts,tsx}"],
      passWithNoTests: true,
      setupFiles: ["src/test/setup.ts"],
      coverage: {
        provider: "v8",
        reporter: ["text", "json-summary", "html"],
        include: [
          "src/api.ts",
          "src/stores/cart-store.ts",
          "src/features/cart/**/*.{ts,tsx}",
          "src/features/products/**/*.{ts,tsx}"
        ],
        exclude: [
          "src/**/*.test.{ts,tsx}",
          "src/test/**"
        ],
        thresholds: {
          statements: 70,
          branches: 70,
          functions: 70,
          lines: 70
        }
      }
    }
  })
);
