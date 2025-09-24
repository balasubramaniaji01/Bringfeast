import { defineConfig } from "eslint/config";
import js from "@eslint/js";
import pluginReact from "eslint-plugin-react";
import pluginImport from "eslint-plugin-import";
import pluginA11y from "eslint-plugin-jsx-a11y";

export default defineConfig([
  // JavaScript rules
  {
    files: ["**/*.{js,jsx}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: { browser: true },
    },
    plugins: { js },
    extends: ["js/recommended"],
  },

  // React + import + a11y rules
  {
    files: ["**/*.{js,jsx}"],
    plugins: {
      react: pluginReact,
      import: pluginImport,
      "jsx-a11y": pluginA11y,
    },
    rules: {
      // React
      "react/react-in-jsx-scope": "off",
      "react/prop-types": "off",

      // General
      "no-unused-vars": "warn",
      "no-console": "warn",
      eqeqeq: "error",
      curly: "error",
      semi: ["error", "always"],
      quotes: ["error", "single"],
      indent: ["error", 2],
      "comma-dangle": ["error", "always-multiline"],

      // Imports
      "import/no-unresolved": ["error", { caseSensitive: true }],
      "import/order": [
        "warn",
        {
          groups: ["builtin", "external", "internal", "parent", "sibling", "index"],
          "newlines-between": "always",
        },
      ],

      // Accessibility
      "jsx-a11y/alt-text": "error",
      "jsx-a11y/anchor-is-valid": "error",
      "jsx-a11y/no-autofocus": "warn",
      "jsx-a11y/click-events-have-key-events": "warn",
      "jsx-a11y/label-has-associated-control": "error",

      // Formatting
      "no-multiple-empty-lines": ["error", { max: 1, maxEOF: 0 }],
    },
    settings: { react: { version: "detect" } },
  },
]);
