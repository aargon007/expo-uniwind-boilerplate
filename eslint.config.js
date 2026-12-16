const { defineConfig } = require('eslint/config');
const { fixupConfigRules } = require('@eslint/compat');
const expoConfig = require('eslint-config-expo/flat');
const tanstackQuery = require('@tanstack/eslint-plugin-query');
const globals = require('globals');

module.exports = defineConfig([
    { ignores: ['node_modules/', 'dist/', '.expo/', 'android/', 'ios/'] },
    // Node.js globals for root config files (metro.config.js, jest.config.js, etc.)
    {
        files: ['*.config.js', '*.config.ts', '*.config.mjs', 'jest.setup.js'],
        languageOptions: { globals: globals.node },
    },
    ...fixupConfigRules(expoConfig),
    tanstackQuery.configs['flat/recommended'],
    {
        rules: {
            'import/order': 0,
            'import/namespace': 0,
            'import/no-named-as-default': 0,
            'no-duplicate-imports': 'error',
            // apiClient is a stable Axios instance passed as a fn arg — not a query param
            '@tanstack/query/exhaustive-deps': 0,
        },
    },
    {
        files: ['**/__tests__/**/*.{js,jsx,ts,tsx}', 'jest.setup.js'],
        rules: {
            '@typescript-eslint/no-require-imports': 0,
        },
    },
]);
