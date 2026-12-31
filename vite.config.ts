import cloudflare from "@cloudflare/oxlint-config/vite-plus";
import { defineConfig } from "vite-plus";

// Vite+ only lints and formats this project. Wrangler builds and runs the Worker.
export default defineConfig({
  fmt: {
    printWidth: 80,
    sortPackageJson: false,
    ignorePatterns: ["worker-configuration.d.ts"],
  },
  lint: {
    extends: [cloudflare],
    env: cloudflare.env,
    ignorePatterns: [
      ...cloudflare.ignorePatterns,
      "dist/**",
      ".wrangler/**",
      "worker-configuration.d.ts",
    ],
    rules: {
      // Carried over from the previous ESLint config. The preset skips arguments.
      "eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],

      // Style only. Fixing these would change many lines of payment and token code.
      "eslint/no-promise-executor-return": "off",
      "quality/no-conditional-empty-object-spread": "off",
      "typescript/array-type": "off",
      "unicorn/prefer-set-has": "off",
      "unicorn/prefer-string-replace-all": "off",
      "unicorn/prefer-string-slice": "off",

      // Bot detection IDs are easier to look up without separators.
      "unicorn/numeric-separators-style": "off",

      // Stored JSON, JWT payloads, `cf` data and Hono contexts are untyped or
      // asserted today. Typing them needs its own review.
      "typescript/no-unsafe-argument": "off",
      "typescript/no-unsafe-assignment": "off",
      "typescript/no-unsafe-member-access": "off",
      "typescript/no-unsafe-type-assertion": "off",
    },
    overrides: [
      {
        // Existing imports. Changing them conflicts with open pull requests.
        files: ["src/auth.ts", "src/index.ts"],
        rules: {
          "import/consistent-type-specifier-style": "off",
          "typescript/consistent-type-imports": "off",
        },
      },
      {
        files: ["**/*.test.ts"],
        rules: {
          // Carried over from the previous ESLint config. The preset turns these
          // off in tests.
          "typescript/no-explicit-any": "error",
          "typescript/no-non-null-assertion": "error",

          // The node:test runner waits for the promise that `test()` returns.
          "typescript/no-floating-promises": [
            "error",
            {
              allowForKnownSafeCalls: [
                { from: "package", name: "test", package: "node:test" },
              ],
            },
          ],
          // The local RPC server uses an async request listener.
          "typescript/no-misused-promises": [
            "error",
            { checksVoidReturn: { arguments: false } },
          ],
          "unicorn/consistent-function-scoping": "off", // Helpers stay local.
        },
      },
    ],
  },
});
