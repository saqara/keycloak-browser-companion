import js from '@eslint/js'

export default [
  {
    ignores: ['dist/', 'dist-ssr/', 'coverage/', 'cypress/videos/', 'cypress/screenshots/'],
  },
  js.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: 'latest',
    },
    rules: {
      indent: ['error', 2],
      quotes: ['warn', 'single'],
      semi: ['warn', 'never'],
      'no-unused-vars': [
        'error',
        { vars: 'all', args: 'after-used', ignoreRestSiblings: true, caughtErrors: 'none' },
      ],
      'comma-dangle': ['warn', 'always-multiline'],
      'no-undef': 'off',
    },
  },
]
