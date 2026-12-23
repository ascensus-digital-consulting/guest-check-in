import type { Preview } from '@storybook/nextjs-vite';

import '../src/app/globals.css';

const IPAD_LANDSCAPE = {
  name: 'iPad landscape',
  styles: {
    width: '1180px',
    height: '820px',
  },
  type: 'tablet' as const,
};

// Sidebar order from docs/ux/atomic-design-system.md, section 7.
const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    viewport: {
      options: {
        ipadLandscape: IPAD_LANDSCAPE,
      },
    },
    options: {
      storySort: {
        order: [
          'Foundations',
          [
            'Colour',
            'Typography',
            'Spacing',
            'Radius',
            'Elevation',
            'Motion',
            'Canvas',
            'Focus',
          ],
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
  initialGlobals: {
    viewport: { value: 'ipadLandscape', isRotated: false },
  },
};

export default preview;
