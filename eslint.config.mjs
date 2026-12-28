// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
import storybook from 'eslint-plugin-storybook';
import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import boundaries from 'eslint-plugin-boundaries';
import importX from 'eslint-plugin-import-x';

// Layers from docs/ux/atomic-design-system.md and docs/architecture/hexagonal.md.
// A layer may import only from the layers listed in its policy, plus external packages.
const ELEMENTS = [
  { type: 'foundations', pattern: 'src/design-system/foundations/**' },
  { type: 'base', pattern: 'src/design-system/base/**' },
  { type: 'atoms', pattern: 'src/design-system/atoms/**' },
  { type: 'molecules', pattern: 'src/design-system/molecules/**' },
  { type: 'organisms', pattern: 'src/design-system/organisms/**' },
  { type: 'templates', pattern: 'src/design-system/templates/**' },
  { type: 'application', pattern: 'src/application/**' },
  { type: 'adapters', pattern: 'src/adapters/**' },
  { type: 'lib', pattern: 'src/lib/**' },
  { type: 'app', pattern: 'src/app/**' },
];

const ALL_TYPES = ELEMENTS.map((e) => e.type);

// Each entry: [layer, layers it may import from (its own layer is always allowed)].
const LAYER_RULES = [
  ['foundations', []],
  ['base', []],
  ['lib', []],
  ['application', []],
  ['atoms', ['base', 'foundations', 'lib']],
  ['molecules', ['atoms', 'lib']],
  ['organisms', ['molecules', 'atoms', 'lib']],
  ['templates', ['organisms', 'molecules', 'atoms', 'lib']],
  ['adapters', ['application', 'lib']],
  ['app', ALL_TYPES.filter((t) => t !== 'app')],
];

const policies = [
  // Every element may import external packages.
  {
    from: { element: { types: ALL_TYPES } },
    allow: { to: { origin: 'external' } },
  },
  ...LAYER_RULES.map(([layer, allowed]) => ({
    from: { element: { type: layer } },
    allow: { to: { element: { types: [layer, ...allowed] } } },
  })),
];

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    plugins: {
      boundaries,
      'import-x': importX,
    },
    settings: {
      'boundaries/elements': ELEMENTS,
      'import-x/parsers': {
        '@typescript-eslint/parser': ['.ts', '.tsx'],
      },
      'import-x/resolver': {
        typescript: { project: './tsconfig.json' },
      },
    },
    rules: {
      'boundaries/dependencies': [2, { default: 'disallow', policies }],
      'import-x/no-cycle': ['error', { maxDepth: Infinity }],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    '.next/**',
    'out/**',
    'build/**',
    'storybook-static/**',
    'next-env.d.ts',
  ]),
  ...storybook.configs['flat/recommended'],
  {
    files: ['**/*.{ts,tsx,mts}'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector: "Literal[value='']",
          message:
            'Use Empty from @internal/empty instead of an empty string literal.',
        },
      ],
    },
  },
  {
    files: ['packages/empty/src/empty.ts'],
    rules: {
      'no-restricted-syntax': 'off',
    },
  },
]);

export default eslintConfig;
