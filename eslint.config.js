import eslint from '@eslint/js';
import ts from 'typescript-eslint';
import globals from 'globals';
import hooks from 'eslint-plugin-react-hooks';
import imports from 'eslint-plugin-import';

export default ts.config(
  { ignores: ['dist', 'test-results', 'playwright-report'] },
  { ...eslint.configs.recommended, files: ['**/*.{ts,tsx,js}'] },
  ...ts.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    plugins: { 'react-hooks': hooks, import: imports },
    settings: { 'import/resolver': { typescript: true } },
    rules: {
      ...hooks.configs.recommended.rules,
      'import/no-cycle': ['error', { ignoreExternal: true }],
      'import/no-restricted-paths': ['error', { zones: [
        { target: './src/shared', from: ['./src/features', './src/app', './src/experience', './src/config'] },
        { target: './src/experience', from: ['./src/features', './src/app', './src/config'] },
        { target: './src/experience/engine', from: ['./src/experience/scenes', './src/experience/assets'] },
        { target: './src/motion', from: ['./src/features', './src/app', './src/experience'] },
        { target: './src/features', from: './src/app' },
      ] }],
    },
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': ['error', { patterns: [
        { regex: '^(?:\\.\\./)+(?:features/[^/]+|cart|checkout|menu|hero|pantry|navigation|delivery|footer)/(?!index$).+', message: 'Import the feature through its public index.' },
      ] }],
    },
  },
);
