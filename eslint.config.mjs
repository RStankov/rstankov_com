import tailwind from 'eslint-plugin-tailwindcss';
import tsParser from '@typescript-eslint/parser';

export default [
  tailwind.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      parser: tsParser,
    },
    settings: {
      tailwindcss: {
        cssConfigPath: './screens/layout/styles.css',
      },
    },
    rules: {
      'tailwindcss/classnames-order': 'off',
      'tailwindcss/no-custom-classname': 'error',
    },
  },
];
