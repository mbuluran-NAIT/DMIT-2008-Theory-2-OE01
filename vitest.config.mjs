import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
// Using transformWithOxc because Vite 8 deprecated transformWithEsbuild (requires separate esbuild)
import { transformWithOxc } from "vite";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  plugins: [
    {
      name: "treat-src-js-as-jsx",
      enforce: "pre",
      async transform(code, id) {
        if (!/src[\\/].*\.js$/.test(id) || id.includes("node_modules")) {
          return null;
        }

        return transformWithOxc(code, id, {
          lang: "jsx",
          jsx: { runtime: "automatic" },
        });
      },
    },
    react({
      include: /\.[jt]sx?$/,
    }),
  ],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setupTests.js"],
    globals: true,
    css: true,
    restoreMocks: true,
  },
});