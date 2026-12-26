import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { put } from '@vercel/blob';
import { agreedWaiverText } from '@/design-system/organisms/waiverText';

const ID_TYPE = 'US driving license';

type WaiverAgreementRecord = {
  agreed: true;
  agreedAt: string;
  idType: typeof ID_TYPE;
  waiverText: string;
};

function blobConfigured() {
  return Boolean(
    process.env.VERCEL ||
    process.env.BLOB_READ_WRITE_TOKEN ||
    process.env.BLOB_STORE_ID,
  );
}

async function saveRecord(pathname: string, record: WaiverAgreementRecord) {
  const body = `${JSON.stringify(record, null, 2)}\n`;

  if (blobConfigured()) {
    await put(pathname, body, {
      access: 'private',
      addRandomSuffix: false,
      contentType: 'application/json',
    });
    return;
  }

  const directory = path.join(process.cwd(), '.data', 'waiver-agreements');
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, path.basename(pathname)), body);
}

export async function POST(request: Request) {
  let guestName = '';

  try {
    const body: unknown = await request.json();
    if (
      typeof body === 'object' &&
      body !== null &&
      'guestName' in body &&
      typeof body.guestName === 'string'
    ) {
      guestName = body.guestName.trim();
    }
  } catch {
    return Response.json({ error: 'Invalid request' }, { status: 400 });
  }

  if (!guestName) {
    return Response.json({ error: 'Invalid request' }, { status: 400 });
  }

  const record: WaiverAgreementRecord = {
    agreed: true,
    agreedAt: new Date().toISOString(),
    idType: ID_TYPE,
    waiverText: agreedWaiverText(guestName),
  };
  const pathname = `waiver-agreements/${record.agreedAt.replaceAll(':', '-')}-${crypto.randomUUID()}.json`;

  try {
    await saveRecord(pathname, record);
  } catch {
    return Response.json(
      { error: 'Unable to save agreement' },
      { status: 500 },
    );
  }

  return Response.json({ ok: true });
}
