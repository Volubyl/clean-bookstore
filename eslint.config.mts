import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import json from "@eslint/json";
import markdown from "@eslint/markdown";
import { defineConfig, globalIgnores } from "eslint/config";
import eslintPluginPrettierRecommended from "eslint-plugin-prettier/recommended";

export default defineConfig([
  {
    files: ["**/*.md"],
    plugins: { markdown },
    language: "markdown/gfm",
    extends: ["markdown/recommended"],
  },
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts}"],
    plugins: { js },

    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    ...js.configs.recommended,
    ...eslintPluginPrettierRecommended,
  },
  tseslint.configs.recommended,
  {
    files: ["**/*.json"],
    plugins: { json },
    language: "json/json",
    extends: ["json/recommended"],
  },

  {
    rules: {
      // Sometimes it his required to write unsued vars like in "catch (e){}"
      // unusded vars starting by "_" will be ignored
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
          ignoreRestSiblings: true,
        },
      ],
      // Console calls are forbidden everywhere EXCEPT in the presentation layer
      "no-console": "error",
    },
  },
  {
    files: ["src/presentation/**/*.{js,mjs,cjs,ts,mts,cts}"],
    rules: {
      "no-console": "off",
    },
  },

  globalIgnores([
    "src/infrastructure/database/migrations/*",
    "package-lock.json",
    "dist/*",
  ]),
]);
