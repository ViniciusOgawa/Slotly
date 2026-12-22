import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// Atomic Design: cada nível só pode usar os níveis abaixo dele.
const levels = ["atoms", "molecules", "organisms", "templates"];
const atomicDesignRules = levels.map((level, index) => ({
  files: [`components/${level}/**/*.{ts,tsx}`],
  rules: {
    "no-restricted-imports": [
      "error",
      {
        patterns: [
          {
            group: [
              ...levels.slice(index + 1).map((l) => `**/${l}/**`),
              "@/app/**",
              // As ações do servidor (app/actions) são a única exceção.
              "!@/app/actions",
              "!@/app/actions/**",
            ],
            message: `Componentes de "${level}" só podem usar níveis abaixo deles (veja o README).`,
          },
        ],
      },
    ],
  },
}));

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  ...atomicDesignRules,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "lib/generated/**",
  ]),
]);

export default eslintConfig;
