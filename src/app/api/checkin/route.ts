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

    const guest = await prisma.guest_checkins.create({
      data: {
        first_name: firstName,
        last_name: lastName,
        member_id: memberId,
        hash,
        // check_in_time will auto-default via schema
      },
    });

    return NextResponse.json({ ok: true, guest });
  } catch (err) {
    console.error('Error creating guest checkin:', err);
    return NextResponse.json({ ok: false, error: 'Server error' }, { status: 500 });
  }
}
