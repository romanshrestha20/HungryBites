import { readdirSync } from 'node:fs';
import { URL } from 'node:url';
import eslint from '@eslint/js';
import ts from 'typescript-eslint';
import globals from 'globals';
import hooks from 'eslint-plugin-react-hooks';
import imports, { createNodeResolver } from 'eslint-plugin-import-x';

const features = readdirSync(new URL('./src/features/', import.meta.url), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map(({ name }) => `./src/features/${name}`);
const featureBoundaries = features.map((feature) => ({
  target: ['./src/app', './src/infrastructure', ...features.filter((other) => other !== feature)],
  from: feature,
  except: ['./index.ts', './index.tsx'],
}));

export default ts.config(
  { ignores: ['dist', 'test-results', 'playwright-report', '.p1-baseline', '.pnpm-store', '.github/modernize/.runtime', 'docs/archive/earlier-prototype/source/**'] },
  { ...eslint.configs.recommended, files: ['**/*.{ts,tsx,js}'] },
  ...ts.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    plugins: { 'react-hooks': hooks, 'import-x': imports },
    settings: {
      'import-x/extensions': ['.ts', '.tsx', '.js', '.mjs'],
      'import-x/resolver-next': [createNodeResolver({ extensions: ['.ts', '.tsx', '.js', '.mjs', '.json'] })],
    },
    rules: {
      ...hooks.configs.recommended.rules,
      'import-x/no-cycle': ['error', { ignoreExternal: true, includeTypes: true }],
      'import-x/no-restricted-paths': ['error', { zones: [
        { target: './src/shared', from: ['./src/features', './src/app', './src/experience', './src/config', './src/infrastructure', './src/motion'] },
        { target: './src/experience', from: ['./src/features', './src/app', './src/config', './src/infrastructure'] },
        { target: './src/experience/engine', from: ['./src/experience/scenes', './src/experience/assets'] },
        { target: './src/motion', from: ['./src/features', './src/app', './src/experience', './src/config', './src/infrastructure'] },
        { target: './src/features', from: ['./src/app', './src/infrastructure'] },
        ...featureBoundaries,
      ] }],
    },
  },
);
