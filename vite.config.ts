import { defineConfig } from "vite";
import path from "path";

export default defineConfig({
  build: {
    ssr: true,
    outDir: "dist",
    emptyOutDir: true,
    lib: {
      entry: path.resolve(__dirname, "src/presentation/cli/index.ts"),
      formats: ["es"],
      // fileName ici est utilisé par Vite seulement dans certains cas ; on force aussi entryFileNames ci‑dessous
      fileName: () => "cli.mjs",
    },
    rollupOptions: {
      external: [
        "@libsql/client",
        "@ngneat/falso",
        "bcrypt",
        "cli-table3",
        "commander",
        "dotenv",
        "drizzle-orm",
        "jsonwebtoken",
        /^node:/,
      ],
      output: {
        entryFileNames: "cli.mjs",

        preserveModules: false,
      },
    },
    target: "node20",
    minify: "terser",
  },
  resolve: {
    alias: { "@": path.resolve(__dirname, "src") },
  },
});
