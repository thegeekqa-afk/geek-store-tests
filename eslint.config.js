const js = require('@eslint/js');
const globals = require('globals');
const pluginCypress = require('eslint-plugin-cypress');

module.exports = [
  {
    ignores: ['node_modules/**', 'cypress/reports/**', 'cypress/screenshots/**', 'cypress/videos/**'],
  },
  js.configs.recommended,
  {
    files: ['cypress.config.js', 'eslint.config.js', 'scripts/**/*.js'],
    languageOptions: {
      sourceType: 'commonjs',
      globals: { ...globals.node },
    },
  },
  {
    files: ['cypress/**/*.js'],
    ...pluginCypress.configs.recommended,
    languageOptions: {
      ...pluginCypress.configs.recommended.languageOptions,
      sourceType: 'module',
    },
    rules: {
      ...pluginCypress.configs.recommended.rules,
      'cypress/no-unnecessary-waiting': 'error',
      'cypress/no-force': 'warn',
      'cypress/no-pause': 'error',
      'cypress/assertion-before-screenshot': 'warn',
      'no-unused-expressions': 'off',
    },
  },
];
