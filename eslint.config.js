const js = require("@eslint/js");
const globals = require("globals");

// Trim global names: some versions of "globals" contain keys with
// leading/trailing whitespace, which ESLint >= 9 rejects.
const cleanGlobals = (obj) =>
  Object.fromEntries(
    Object.entries(obj || {}).map(([key, value]) => [key.trim(), value])
  );
const docusaurus = require("@docusaurus/eslint-plugin");
const json = require("eslint-plugin-json");
const react = require("eslint-plugin-react");
const prettier = require("eslint-config-prettier");

module.exports = [
  {
    ignores: ["build/**", ".docusaurus/**"],
  },
  js.configs.recommended,
  {
    files: ["**/*.{js,jsx,mjs,cjs}"],
    languageOptions: {
      globals: {
        ...cleanGlobals(globals.browser),
        ...cleanGlobals(globals.node),
        ...cleanGlobals(globals.es2021),
      },
      parserOptions: {
        ecmaFeatures: { jsx: true },
        ecmaVersion: 2021,
        sourceType: "module",
      },
    },
    plugins: {
      react,
    },
    settings: {
      react: {
        // Pin the version: "detect" relies on a legacy context API that
        // eslint-plugin-react 7.37.x no longer has under ESLint 10.
        version: "18.3.1",
      },
    },
    rules: {
      ...react.configs.flat.recommended.rules,
    },
  },
  {
    ...docusaurus.configs.recommended,
    plugins: {
      "@docusaurus": docusaurus,
    },
  },
  {
    ...json.configs.recommended,
    plugins: {
      json,
    },
  },
  prettier,
];
