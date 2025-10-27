// Minimal flat ESLint config to ensure `npx eslint` runs non-interactively in this environment.
// This avoids shareable "extends" usage which can trigger interactive installs.
// Minimal flat ESLint config to ensure `npx eslint` runs non-interactively in this environment.
// This avoids shareable "extends" usage which can trigger interactive installs.
module.exports = [
  {
    ignores: ["node_modules/**", ".next/**"],
  },
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    languageOptions: {
      parser: require("@typescript-eslint/parser"),
      parserOptions: {
        ecmaVersion: 2024,
        sourceType: "module",
        ecmaFeatures: { jsx: true },
        // Keep `project: false` to avoid expensive type-aware parsing by default.
        // If you want stronger type-aware rules later, change to ['./tsconfig.json'].
        project: false,
      },
    },
    plugins: {
      "@typescript-eslint": require("@typescript-eslint/eslint-plugin"),
    },
    rules: {
      // Keep this minimal; we will run `--fix` for simple stylistic issues.
      // Enable a TypeScript-aware unused-vars rule and ignore args starting with _.
      "no-unused-vars": "off",
      "no-undef": "off",
      "no-console": "off",
      "@typescript-eslint/no-unused-vars": ["warn", { "argsIgnorePattern": "^_" }],
    },
  },
];

