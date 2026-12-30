import { ensuresNonEmptyString } from '@internal/branded-types';
import { put } from '@vercel/blob';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { WaiverAgreement } from '../domain/WaiverAgreement';
import { agreeToWaiverCommandDrivenAdapter } from './agreeToWaiverCommandDrivenAdapter';

vi.mock('@vercel/blob', () => ({
  put: vi.fn(),
}));

const agreement: WaiverAgreement = {
  name: ensuresNonEmptyString('Ada Lovelace'),
  waiver: ensuresNonEmptyString('Club waiver text'),
  agreedAt: new Date('2026-12-30T18:54:00.000Z'),
};

describe('agreeToWaiverCommandDrivenAdapter', () => {
  beforeEach(() => {
    vi.mocked(put).mockReset();
  });

  it('writes a private blob', async () => {
    await agreeToWaiverCommandDrivenAdapter(agreement);

    expect(put).toHaveBeenCalledTimes(1);
    expect(put).toHaveBeenCalledWith(
      expect.stringMatching(
        /^waiver-agreements\/2026-12-30T18-54-00\.000Z-[0-9a-f-]+\.json$/,
      ),
      `${JSON.stringify(agreement, null, 2)}\n`,
      {
        access: 'private',
        addRandomSuffix: false,
        contentType: 'application/json',
      },
    );
  });
});
