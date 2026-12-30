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

export async function agreeToWaiverCommandDrivenAdapter(
  record: AgreeToWaiverCommandDrivenRecord,
): Promise<void> {
  const pathname = `${RECORD_DIRECTORY}/${recordFileName(record)}`;

  await put(pathname, recordBody(record), {
    access: 'private',
    addRandomSuffix: false,
    contentType: 'application/json',
  });
}
