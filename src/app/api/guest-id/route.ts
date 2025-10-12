import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/src/lib/prisma';
import crypto from 'crypto';

const SALT = process.env.ID_HASH_SALT ?? 'CHANGE_ME_BEFORE_PROD';
function hashIdentity(data: {
  issuer?: string;
  documentNumber?: string;
  dob?: string;
  expiry?: string;
  documentType?: string;
}) {
  const normalized = [
    data.issuer ?? '',
    data.documentType ?? '',
    data.documentNumber ?? '',
    data.dob ?? '',
    data.expiry ?? '',
  ]
    .join('|')
    .trim()
    .toUpperCase()
    .replace(/\s+/g, '');
  return crypto
    .createHash('sha256')
    .update(SALT + normalized)
    .digest('hex');
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  if (!body?.memberId || !body?.name?.given || !body?.name?.family) {
    return NextResponse.json(
      { ok: false, error: 'Missing memberId or name' },
      { status: 400 }
    );
  }
  const idHash = hashIdentity({
    issuer: body.issuer,
    documentNumber: body.documentNumber,
    dob: body.dob,
    expiry: body.expiry,
    documentType: body.documentType,
  });
  const idHashPrefix = idHash.slice(0, 8);

  const existing = await prisma.guest.findFirst({
    where: { hostMemberNumber: body.memberId, idHashPrefix },
  });
  const guest = existing
    ? await prisma.guest.update({
        where: { id: existing.id },
        data: {
          firstName: body.name.given,
          lastName: body.name.family,
          idHash,
          idHashPrefix,
        },
      })
    : await prisma.guest.create({
        data: {
          firstName: body.name.given,
          lastName: body.name.family,
          hostMemberNumber: body.memberId,
          idHash,
          idHashPrefix,
        },
      });

  return NextResponse.json({ ok: true, guestId: guest.id });
}
