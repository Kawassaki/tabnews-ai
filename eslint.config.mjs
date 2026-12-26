import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";
import vitest from "@vitest/eslint-plugin";

const mensagemSemMocks =
  "Não use mocks: os testes E2E usam o servidor e o banco de verdade (veja o AGENTS.md).";

const eslintConfig = defineConfig([
  js.configs.recommended,
  ...nextVitals,
  {
    files: ["tests/**/*.test.js"],
    ...vitest.configs.recommended,
    rules: {
      ...vitest.configs.recommended.rules,
      "vitest/no-restricted-vi-methods": [
        "error",
        {
          mock: mensagemSemMocks,
          doMock: mensagemSemMocks,
          importMock: mensagemSemMocks,
          mockObject: mensagemSemMocks,
          fn: mensagemSemMocks,
          spyOn: mensagemSemMocks,
          stubGlobal: mensagemSemMocks,
          stubEnv: mensagemSemMocks,
        },
      ],
    },
  },
  prettier,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
