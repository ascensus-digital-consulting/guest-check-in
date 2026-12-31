import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { put } from '@vercel/blob';
import type { AgreeToWaiverCommandDrivenRecord } from '../port/AgreeToWaiverCommandDrivenPort';

const RECORD_DIRECTORY = 'waiver-agreements';

function recordFileName(record: AgreeToWaiverCommandDrivenRecord): string {
  const agreedAt = record.agreedAt.toISOString().replaceAll(':', '-');
  return `${agreedAt}-${crypto.randomUUID()}.json`;
}

function recordBody(record: AgreeToWaiverCommandDrivenRecord): string {
  return `${JSON.stringify(record, null, 2)}\n`;
}

function blobConfigured() {
  return Boolean(
    process.env.VERCEL ||
    process.env.BLOB_READ_WRITE_TOKEN ||
    process.env.BLOB_STORE_ID,
  );
}

export async function agreeToWaiverCommandDrivenAdapter(
  record: AgreeToWaiverCommandDrivenRecord,
): Promise<void> {
  const pathname = `${RECORD_DIRECTORY}/${recordFileName(record)}`;
  const body = recordBody(record);

  if (blobConfigured()) {
    await put(pathname, body, {
      access: 'private',
      addRandomSuffix: false,
      contentType: 'application/json',
    });
    return;
  }

  const directory = path.join(process.cwd(), '.data', RECORD_DIRECTORY);
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, path.basename(pathname)), body);
}
