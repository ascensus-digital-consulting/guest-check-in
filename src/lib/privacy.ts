import crypto from 'crypto';

const SALT = process.env.ID_HASH_SALT ?? 'CHANGE_ME_BEFORE_PROD';

export function hashIdentity(data: {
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
