import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const config = defineConfig([
  globalIgnores([".next/**", "out/**", "coverage/**", "node_modules/**", "next-env.d.ts", "scripts/**", "submit-indexnow.js"]),
  ...nextVitals,
  ...nextTs,
  {
    files: ["app/**/*.tsx", "components/**/*.tsx"],
    rules: {
      "react/no-unescaped-entities": "off",
    },
  },
]);

export default config;