import { defineConfig } from "vite";
import path from "node:path";

export default defineConfig({
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },

  build: {
    ssr: true,
    target: "node20",

    outDir: "dist",
    emptyOutDir: true,

    minify: "terser",

    rollupOptions: {
      input: {
        cli: path.resolve(__dirname, "src/presentation/cli/index.ts"),
        api: path.resolve(__dirname, "src/presentation/api/index.ts"),
      },

      external: [/^node:/, "bcrypt"],

      output: {
        entryFileNames: "[name].mjs",
      },
    },
  },
});
