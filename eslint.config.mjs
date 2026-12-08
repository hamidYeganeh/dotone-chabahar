import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import boundaries from "eslint-plugin-boundaries";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    ".next/**",
    "public/maplibre-gl-worker.mjs", // Copied verbatim from maplibre-gl by next.config.ts.
    "src/lib/vendor/transitions/text-image-generation.js",
    "out/**",
    "build/**",
    "coverage/**",
    "next-env.d.ts",
    "**/*.d.json.ts",
    ".husky/_/**",
  ]),
  {
    linterOptions: { reportUnusedDisableDirectives: "error" },
    rules: {
      "no-debugger": "error",
      eqeqeq: ["error", "always", { null: "ignore" }],
      "prefer-const": "error",
    },
  },
  {
    files: ["**/*.{ts,tsx,mts,cts}"],
    rules: {
      "@typescript-eslint/consistent-type-imports": "error",
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          args: "all",
          argsIgnorePattern: "^_",
          caughtErrors: "all",
          caughtErrorsIgnorePattern: "^_",
        },
      ],
    },
  },
  {
    files: ["src/**/*.{js,jsx,ts,tsx,mjs,cjs,mts,cts}"],
    plugins: { boundaries },
    settings: {
      "boundaries/root-path": import.meta.dirname,
      "import/resolver": {
        typescript: { project: import.meta.dirname + "/tsconfig.json" },
      },
      "boundaries/files": [{ pattern: "src/proxy.ts", category: "app" }],
      "boundaries/elements": [
        { type: "app", pattern: "src/app" },
        {
          type: "feature",
          pattern: "src/features/*",
          capture: ["feature"],
        },
        { type: "i18n", pattern: "src/i18n" },
        { type: "ui", pattern: "src/components" },
        { type: "lib", pattern: "src/lib" },
        { type: "messages", pattern: "messages" },
      ],
    },
    rules: {
      "boundaries/dependencies": [
        "error",
        {
          default: "disallow",
          policies: [
            {
              from: { element: { type: "app" } },
              allow: {
                to: [
                  { element: { type: ["app", "i18n", "ui", "lib"] } },
                  {
                    element: { type: "feature", fileInternalPath: "index.ts" },
                  },
                ],
              },
            },
            {
              from: { element: { type: "feature" } },
              allow: {
                to: [
                  { element: { type: ["ui", "lib"] } },
                  {
                    element: {
                      type: "feature",
                      captured: {
                        feature: "{{ from.element.captured.feature }}",
                      },
                    },
                  },
                ],
              },
            },
            {
              from: { element: { type: "i18n" } },
              allow: {
                to: [
                  { element: { type: ["i18n", "lib", "messages"] } },
                  {
                    element: {
                      type: "feature",
                      fileInternalPath: "messages/*.json",
                    },
                  },
                ],
              },
            },
            {
              from: { element: { type: "ui" } },
              allow: { to: { element: { type: ["ui", "lib"] } } },
            },
            {
              from: { element: { type: "lib" } },
              allow: { to: { element: { type: "lib" } } },
            },
          ],
        },
      ],
      "boundaries/no-unknown-files": "error",
      "boundaries/no-unknown-dependencies": "error",
    },
  },
]);
