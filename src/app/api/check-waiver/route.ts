import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/src/lib/prisma';

export async function POST(req: NextRequest) {
  try {
    const { firstName, lastName, hash } = await req.json();

    const isFailureMode = !firstName || !lastName || !hash
    if (isFailureMode) {
      return NextResponse.json(
        { ok: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Idempotent operation to create guest-id record
    const { id: guestId , last_accepted_waiver_at: lastAcceptedWaiverAt } = await prisma.guest_id.upsert({
      where: { hash },
      update: {},
      create: { first_name: firstName, last_name: lastName, hash },
    })

    // Check if guest needs to accept waiver
    const needsToAcceptWaiver = !lastAcceptedWaiverAt || new Date(lastAcceptedWaiverAt)?.getDate() < new Date().getDate();

    return NextResponse.json({ ok: true, guestId, needsToAcceptWaiver });
  } catch (err) {
    console.error('Error creating guest checkin:', err);
    return NextResponse.json({ ok: false, error: 'Server error' }, { status: 500 });
  }
}
