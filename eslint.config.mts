import js from "@eslint/js";
import { defineConfig } from "eslint/config";


import tsParser from '@typescript-eslint/parser';
import { importX } from 'eslint-plugin-import-x';

const config = defineConfig([
  js.configs.recommended,
  importX.flatConfigs.recommended,
  importX.flatConfigs.typescript,
  {
    files: ['**/*.{js,mjs,cjs,jsx,mjsx,ts,tsx,mtsx}'],
    languageOptions: {
      parser: tsParser,
      ecmaVersion: 'latest',
      sourceType: 'module',
    },
    rules: {
      'import-x/no-dynamic-require': 'warn',
      'import-x/no-nodejs-modules': 'warn',
      'import-x/no-duplicates': ['warn', { 'prefer-inline': true }]
    },
  },
])

export default config
