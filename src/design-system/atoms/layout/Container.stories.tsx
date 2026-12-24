import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, within } from 'storybook/test';
import { Heading } from '@/design-system/atoms/content/Heading';
import { Text } from '@/design-system/atoms/content/Text';
import { Container } from './Container';

const meta = {
  title: 'Atoms/Layout/Container',
  component: Container,
  parameters: { layout: 'fullscreen' },
  args: {
    children: (
      <>
        <Heading>Surface title</Heading>
        <Text>Supporting copy sits in the centred canvas column.</Text>
      </>
    ),
  },
} satisfies Meta<typeof Container>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('main')).toBeVisible();
    await expect(
      canvas.getByRole('heading', { name: 'Surface title' }),
    ).toBeVisible();
  },
};

export const LongContent: Story = {
  args: {
    children: (
      <>
        <Heading>
          A deliberately long heading that should wrap cleanly on the iPad
          landscape canvas
        </Heading>
        <Text>
          Supporting copy that is long enough to wrap across more than one line
          while staying centred in the canvas column.
        </Text>
      </>
    ),
  },
};
