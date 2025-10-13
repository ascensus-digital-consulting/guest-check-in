import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/src/lib/prisma';

export async function POST(req: NextRequest) {
  try {
    const { firstName, lastName, memberId, hash } = await req.json();

    const isFailureMode = !firstName || !lastName || !memberId || !hash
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

    const needsToAcceptWaiver = !lastAcceptedWaiverAt || new Date(lastAcceptedWaiverAt)?.getDate() < new Date().getDate();

    if (needsToAcceptWaiver) {
      return NextResponse.json({ ok: false, error: 'Guest must accept waiver' }, { status: 400 });
    }

    const checkin = await prisma.guest_checkin.create({
      data: {
        member_id: memberId,
        guest_id: guestId
      },
    });

    return NextResponse.json({ ok: true, checkin, needsToAcceptWaiver });
  } catch (err) {
    console.error('Error creating guest checkin:', err);
    return NextResponse.json({ ok: false, error: 'Server error' }, { status: 500 });
  }
}
