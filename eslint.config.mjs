import eslintPluginAstro from 'eslint-plugin-astro'
import tseslint from 'typescript-eslint'

const tsUnusedVarsRule = {
  '@typescript-eslint/no-unused-vars': [
    'error',
    { argsIgnorePattern: '^_', destructuredArrayIgnorePattern: '^_' }
  ]
}

export default [
  { ignores: ['dist/**', '.astro/**', '.netlify/**', 'public/**', '.claude/worktrees/**'] },
  ...eslintPluginAstro.configs['flat/recommended'],
  ...eslintPluginAstro.configs['flat/jsx-a11y-strict'],
  {
    ...tseslint.configs.base,
    files: ['**/*.{ts,tsx}'],
    rules: tsUnusedVarsRule
  },
  {
    files: ['**/*.astro'],
    plugins: { '@typescript-eslint': tseslint.plugin },
    rules: {
      'astro/no-set-html-directive': 'error',
      'astro/jsx-a11y/click-events-have-key-events': 'off',
      'astro/jsx-a11y/no-static-element-interactions': 'off',
      ...tsUnusedVarsRule
    }
  }
]
