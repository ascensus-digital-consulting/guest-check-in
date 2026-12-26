import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, within } from 'storybook/test';
import { ReadingLicenceSurface } from './ReadingLicenceSurface';

const meta = {
  title: 'Organisms/ReadingLicenceSurface',
  component: ReadingLicenceSurface,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof ReadingLicenceSurface>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Reading: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole('heading', { name: 'Reading your licence' }),
    ).toBeVisible();
    await expect(canvas.getByRole('status')).toBeVisible();
    await expect(canvas.queryByRole('button')).toBeNull();
  },
};
