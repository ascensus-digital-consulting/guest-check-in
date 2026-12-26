import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect } from 'storybook/test';
import {
  CANADIAN_DRIVING_LICENCE_PAYLOAD,
  CONCATENATED_US_DRIVING_LICENCE_PAYLOAD,
  REALISTIC_US_DRIVING_LICENCE_PAYLOAD,
  US_DRIVING_LICENCE_PAYLOAD,
} from './usDrivingLicence.fixture';
import {
  diagnoseUsDrivingLicencePayload,
  guestDisplayName,
  parseUsDrivingLicenceName,
} from './parseUsDrivingLicenceName';

function ParserHarness() {
  return <p>US driving licence name parser</p>;
}

const meta = {
  title: 'Adapters/UsDrivingLicenceName',
  component: ParserHarness,
} satisfies Meta<typeof ParserHarness>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ReadsFirstAndLastName: Story = {
  play: async () => {
    const name = parseUsDrivingLicenceName(US_DRIVING_LICENCE_PAYLOAD);
    await expect(name).toEqual({ firstName: 'Jane', lastName: 'Smith' });
    await expect(guestDisplayName(name!)).toBe('Jane Smith');
  },
};

export const ReadsRealisticAamvaSample: Story = {
  play: async () => {
    await expect(
      parseUsDrivingLicenceName(REALISTIC_US_DRIVING_LICENCE_PAYLOAD),
    ).toEqual({ firstName: 'Michael', lastName: 'Sample' });
  },
};

export const ReadsPayloadWithoutLineBreaks: Story = {
  play: async () => {
    await expect(
      parseUsDrivingLicenceName(CONCATENATED_US_DRIVING_LICENCE_PAYLOAD),
    ).toEqual({ firstName: 'Michael', lastName: 'Sample' });
  },
};

export const RejectsUnreadablePayload: Story = {
  play: async () => {
    await expect(parseUsDrivingLicenceName('not a licence')).toBeUndefined();
    await expect(diagnoseUsDrivingLicencePayload('not a licence').reason).toBe(
      'missing-ansi-header',
    );
  },
};

export const RejectsNonUsLicence: Story = {
  play: async () => {
    await expect(
      parseUsDrivingLicenceName(CANADIAN_DRIVING_LICENCE_PAYLOAD),
    ).toBeUndefined();
    await expect(
      diagnoseUsDrivingLicencePayload(CANADIAN_DRIVING_LICENCE_PAYLOAD).reason,
    ).toBe('non-us-country');
  },
};

export const DiagnosesReadablePayloadWithoutValues: Story = {
  play: async () => {
    const { name, ...facts } = diagnoseUsDrivingLicencePayload(
      US_DRIVING_LICENCE_PAYLOAD,
    );
    await expect(name).toEqual({ firstName: 'Jane', lastName: 'Smith' });
    await expect(facts.reason).toBe('readable');
    await expect(facts.hasAnsiHeader).toBe(true);
    await expect(facts.hasFirstName).toBe(true);
    await expect(facts.hasLastName).toBe(true);
    await expect(facts.foundFieldCodes).toEqual(['DAC', 'DAD', 'DCG', 'DCS']);
    await expect(JSON.stringify(facts)).not.toContain('JANE');
    await expect(JSON.stringify(facts)).not.toContain('SMITH');
    await expect(JSON.stringify(facts)).not.toContain('Jane');
    await expect(JSON.stringify(facts)).not.toContain('D1234567');
  },
};
