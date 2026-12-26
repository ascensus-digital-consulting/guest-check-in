import { defineMain } from '@storybook/nextjs-vite/node';

export default defineMain({
  stories: [
    '../src/design-system/**/*.mdx',
    '../src/design-system/**/*.stories.@(ts|tsx)',
    '../src/adapters/**/*.mdx',
    '../src/adapters/**/*.stories.@(ts|tsx)',
    '../src/app/**/*.stories.@(ts|tsx)',
  ],
  addons: ['@storybook/addon-a11y', '@storybook/addon-docs'],
  framework: '@storybook/nextjs-vite',
  staticDirs: ['../public'],
});
