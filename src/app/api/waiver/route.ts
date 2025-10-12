import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  // For prototype: pretend we sent a waiver link or checked status
  return NextResponse.json({ ok: true, status: 'sent' });
}
