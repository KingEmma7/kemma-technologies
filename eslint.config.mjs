import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    // vinext / Workers build output
    "dist/**",
    ".vinext/**",
    ".wrangler/**",
    ".cloudflare/**",
    "next-env.d.ts",
    "public/demo-sites/**",
    "lib/generated/content-fragments.mjs",
    // Local verification artifacts are ignored by Git and never deployed.
    "qa/**",
    // Cloudflare runtime has its own package and standalone checks.
    "worker/brief-storage/**",
  ]),
]);

export default eslintConfig;
