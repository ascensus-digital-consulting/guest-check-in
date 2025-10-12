import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';

export async function POST(req: NextRequest) {
  try {
    const { memberId, rawData } = await req.json();

    if (!memberId || !rawData) {
      return NextResponse.json(
        { ok: false, error: 'Missing memberId or rawData' },
        { status: 400 }
      );
    }

    // Hash the raw barcode data for identification
    const hash = crypto.createHash('sha256').update(rawData).digest('hex');

    // Just echo back what would be stored
    return NextResponse.json({
      ok: true,
      memberId,
      hash,
      hashPrefix: hash.slice(0, 8),
      message: 'Hash computed (no DB persistence in PoC).',
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ ok: false, error: 'Server error' }, { status: 500 });
  }
}
