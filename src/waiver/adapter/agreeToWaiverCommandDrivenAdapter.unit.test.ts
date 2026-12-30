import { put } from '@vercel/blob';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { AgreeToWaiverCommandDrivenRecord } from '../port/AgreeToWaiverCommandDrivenPort';
import { agreeToWaiverCommandDrivenAdapter } from './agreeToWaiverCommandDrivenAdapter';

vi.mock('@vercel/blob', () => ({
  put: vi.fn(),
}));

const record: AgreeToWaiverCommandDrivenRecord = {
  name: 'Ada Lovelace',
  waiver: 'Club waiver text',
  agreedAt: new Date('2026-12-30T18:54:00.000Z'),
};

describe('agreeToWaiverCommandDrivenAdapter', () => {
  beforeEach(() => {
    vi.mocked(put).mockReset();
  });

  it('writes a private blob', async () => {
    await agreeToWaiverCommandDrivenAdapter(record);

    expect(put).toHaveBeenCalledTimes(1);
    expect(put).toHaveBeenCalledWith(
      expect.stringMatching(
        /^waiver-agreements\/2026-12-30T18-54-00\.000Z-[0-9a-f-]+\.json$/,
      ),
      `${JSON.stringify(record, null, 2)}\n`,
      {
        access: 'private',
        addRandomSuffix: false,
        contentType: 'application/json',
      },
    );
  });
});
