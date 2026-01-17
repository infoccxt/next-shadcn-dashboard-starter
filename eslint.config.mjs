import next from 'eslint-config-next';
import tseslint from '@typescript-eslint/eslint-plugin';

const config = [
  ...next,
  {
    plugins: {
      '@typescript-eslint': tseslint
    },
    rules: {
      '@typescript-eslint/no-unused-vars': 'warn',
      'no-console': 'warn',
      'react-hooks/exhaustive-deps': 'warn'
    }
  },
  {
    files: ['src/components/ui/**/*.{ts,tsx}'],
    rules: {
      'react-hooks/purity': 'off',
      '@typescript-eslint/no-unused-vars': 'off',
      'react-hooks/exhaustive-deps': 'off'
    }
  },
  {
    ignores: ['_reference/**']
  }
];

export default config;
