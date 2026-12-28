import js from '@eslint/js';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import importPlugin from 'eslint-plugin-import';
import unicorn from 'eslint-plugin-unicorn';
import globals from 'globals';

export default [
  {
    ignores: ['build/**', 'node_modules/**'],
  },
  js.configs.recommended,
  react.configs.flat.recommended,
  jsxA11y.flatConfigs.recommended,
  importPlugin.flatConfigs.recommended,
  {
    // ESLint 9 only matches *.js by default, so without this every .jsx component went unlinted.
    files: ['**/*.{js,jsx}'],
    plugins: {
      'react-hooks': reactHooks,
      unicorn,
    },
    languageOptions: {
      ...react.configs.flat.recommended.languageOptions,
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    settings: {
      react: {
        version: 'detect',
      },
      // so that `import x from '../intro'` finds intro/index.jsx
      'import/resolver': {
        node: { extensions: ['.js', '.jsx'] },
      },
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'no-console': ['error', { allow: ['warn', 'error', 'time', 'timeEnd'] }],
      'no-unused-vars': ['error', { args: 'none' }],
      'import/prefer-default-export': 'warn',
      // `@style` is the style picked at build time and `@horoscope` the sibling package's sources (vite.config.js aliases)
      'import/no-unresolved': ['error', { ignore: ['^@style$', '^@horoscope/'] }],
      'react/jsx-props-no-spreading': 'off',
      'react/prop-types': 'off',
      'react/jsx-uses-react': 'off',
      'react/react-in-jsx-scope': 'off',
      // every folder/file we author must be kebab-case - see AGENTS.md
      'unicorn/filename-case': ['error', { case: 'kebabCase' }],
    },
  },
];
