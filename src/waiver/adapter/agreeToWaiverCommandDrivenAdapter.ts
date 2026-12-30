import { put } from '@vercel/blob';
import type { WaiverAgreement } from '../domain/WaiverAgreement';

const RECORD_DIRECTORY = 'waiver-agreements';

function recordFileName(agreement: WaiverAgreement): string {
  const agreedAt = agreement.agreedAt.toISOString().replaceAll(':', '-');
  return `${agreedAt}-${crypto.randomUUID()}.json`;
}

function recordBody(agreement: WaiverAgreement): string {
  return `${JSON.stringify(agreement, null, 2)}\n`;
}

export async function agreeToWaiverCommandDrivenAdapter(
  agreement: WaiverAgreement,
): Promise<void> {
  const pathname = `${RECORD_DIRECTORY}/${recordFileName(agreement)}`;

  await put(pathname, recordBody(agreement), {
    access: 'private',
    addRandomSuffix: false,
    contentType: 'application/json',
  });
}
