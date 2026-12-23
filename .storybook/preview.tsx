import type { Preview } from '@storybook/nextjs-vite';

import '../src/app/globals.css';

// Sidebar order from docs/ux/atomic-design-system.md, section 7.
const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    options: {
      storySort: {
        order: [
          'Foundations',
          ['Colour', 'Typography', 'Spacing', 'Radius', 'Elevation', 'Motion', 'Breakpoints', 'Focus'],
          'Atoms',
          ['Content', 'Layout'],
          'Molecules',
          'Organisms',
          'Templates',
          'Pages',
        ],
      },
    },
  },
};

export default preview;
