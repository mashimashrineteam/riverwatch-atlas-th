import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'

// Lints the browser app (src/) — the code every visitor runs. The data build scripts (scripts/) only run on a
// maintainer's machine; CI just syntax-checks them.
export default [
  { ignores: ['dist', 'node_modules', 'data', 'public', 'scripts'] },
  js.configs.recommended,
  {
    files: ['src/**/*.{js,jsx}'],
    languageOptions: { globals: globals.browser, parserOptions: { ecmaFeatures: { jsx: true } } },
    plugins: { 'react-hooks': reactHooks },
    rules: {
      ...reactHooks.configs.flat.recommended.rules,
      // Capitalized names are React components used in JSX, which core ESLint doesn't count as a use
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
    },
  },
  { files: ['*.config.js'], languageOptions: { globals: globals.node } },
]
