import { mkdir, writeFile } from 'node:fs/promises';
import { put } from '@vercel/blob';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { AgreeToWaiverCommandDrivenRecord } from '../port/AgreeToWaiverCommandDrivenPort';
import { agreeToWaiverCommandDrivenAdapter } from './agreeToWaiverCommandDrivenAdapter';

vi.mock('@vercel/blob', () => ({
  put: vi.fn(),
}));

vi.mock('node:fs/promises', () => ({
  mkdir: vi.fn(),
  writeFile: vi.fn(),
}));

const record: AgreeToWaiverCommandDrivenRecord = {
  name: 'Ada Lovelace',
  waiver: 'Club waiver text',
  agreedAt: new Date('2026-12-30T18:54:00.000Z'),
};

describe('agreeToWaiverCommandDrivenAdapter', () => {
  const originalEnv = { ...process.env };

  beforeEach(() => {
    vi.mocked(put).mockReset();
    vi.mocked(mkdir).mockReset();
    vi.mocked(writeFile).mockReset();
    process.env = { ...originalEnv };
    delete process.env.VERCEL;
    delete process.env.BLOB_READ_WRITE_TOKEN;
    delete process.env.BLOB_STORE_ID;
  });

  afterEach(() => {
    process.env = { ...originalEnv };
  });

  it('writes a private blob when blob storage is configured', async () => {
    process.env.BLOB_READ_WRITE_TOKEN = 'token';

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
    expect(writeFile).not.toHaveBeenCalled();
  });

  it('writes a local record when blob storage is not configured', async () => {
    await agreeToWaiverCommandDrivenAdapter(record);

    expect(put).not.toHaveBeenCalled();
    expect(mkdir).toHaveBeenCalledTimes(1);
    expect(writeFile).toHaveBeenCalledTimes(1);
    expect(writeFile).toHaveBeenCalledWith(
      expect.stringMatching(
        /waiver-agreements\/2026-12-30T18-54-00\.000Z-[0-9a-f-]+\.json$/,
      ),
      `${JSON.stringify(record, null, 2)}\n`,
    );
  });
});
